import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, input } from '@angular/core';
import { Marked } from 'marked';
import { indicatorStyle } from './agent-indicators';

const ESCAPES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ESCAPES[c]);
}

/** `[WARNING]`-style tag: 2–24 upper-case letters or underscores, and not the text of a Markdown link. */
const INDICATOR = /^\[([A-Z][A-Z_]{1,23})\](?![([])/;
const INDICATOR_START = /\[[A-Z][A-Z_]{1,23}\]/;

/**
 * Dedicated Marked instance for agent reports (the global `marked` used by the
 * chat page is left untouched). Security model, in addition to Angular's
 * DomSanitizer on the [innerHTML] binding:
 *  - raw HTML written by the LLM is escaped and shown as text, never interpreted;
 *  - images are reduced to their alt text (no remote loading);
 *  - only http(s) links become anchors, opened with rel="noopener noreferrer".
 */
const agentMarked = new Marked({
  gfm: true,
  breaks: false,
  extensions: [
    {
      name: 'indicator',
      level: 'inline',
      start: (src: string) => {
        const i = src.search(INDICATOR_START);
        return i < 0 ? undefined : i;
      },
      tokenizer: (src: string) => {
        const m = INDICATOR.exec(src);
        return m ? { type: 'indicator', raw: m[0], code: m[1] } : undefined;
      },
      renderer: (token) => {
        const code = String(token['code']);
        const s = indicatorStyle(code);
        const cls = `agent-ind tone-${s.tone}${s.absent ? ' agent-ind--absent' : ''}`;
        return `<span class="${cls}" title="${esc(s.hint)}">${esc(code.replace(/_/g, ' '))}</span>`;
      },
    },
  ],
  renderer: {
    html({ text }) {
      return /^<br\s*\/?>$/i.test(text.trim()) ? '<br>' : esc(text);
    },
    image({ text }) {
      return esc(text);
    },
    link({ href, tokens }) {
      const label = this.parser.parseInline(tokens);
      return /^https?:\/\//i.test(href) ? `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer nofollow">${label}</a>` : label;
    },
  },
  hooks: {
    // Scroll container so wide tables never overflow the page on small screens.
    // Safe: every literal "<table" from the LLM was escaped by the html renderer above.
    postprocess: (html: string) => html.replace(/<table>/g, '<div class="agent-md__table"><table>').replace(/<\/table>/g, '</table></div>'),
  },
});

/** A report wrapped in a ```markdown fence is unwrapped instead of being shown as code. */
function unwrapFence(md: string): string {
  const m = /^\s*```(?:markdown|md)?[ \t]*\n([\s\S]*?)\n```\s*$/i.exec(md);
  return m && /^#{1,3}\s/m.test(m[1]) ? m[1] : md;
}

/** Markdown → HTML for an agent report. Never throws: malformed input is shown as escaped text. */
export function renderAgentMarkdown(md: string | null | undefined): string {
  if (!md?.trim()) return '';
  try {
    return agentMarked.parse(unwrapFence(md), { async: false }) as string;
  } catch {
    return `<p>${esc(md)}</p>`;
  }
}

/** Renders an agent's Markdown report with LLM-style typography and inline indicator badges. */
@Component({
  selector: 'app-agent-markdown',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // [innerHTML] content cannot receive emulated-encapsulation attributes: rules are scoped by `.agent-md` instead.
  encapsulation: ViewEncapsulation.None,
  template: `<div class="agent-md" [innerHTML]="html()"></div>`,
  styles: `
    app-agent-markdown { display: block; min-width: 0; }
    .agent-md {
      font-size: 14.5px;
      line-height: 1.7;
      color: var(--eg-text);
      overflow-wrap: break-word;
    }
    .agent-md > :first-child { margin-top: 0; }
    .agent-md > :last-child { margin-bottom: 0; }
    .agent-md h1 { font-size: 20px; line-height: 1.35; font-weight: 650; letter-spacing: -0.01em; margin: 0 0 14px; color: #101828; }
    .agent-md h2 { font-size: 16px; line-height: 1.4; font-weight: 600; margin: 28px 0 8px; color: #101828; }
    .agent-md h3 { font-size: 14.5px; line-height: 1.45; font-weight: 600; margin: 20px 0 6px; }
    .agent-md h4, .agent-md h5, .agent-md h6 { font-size: 13.5px; font-weight: 600; margin: 16px 0 4px; color: var(--eg-text-2); }
    .agent-md p { margin: 0 0 12px; }
    .agent-md ul, .agent-md ol { margin: 0 0 12px; padding-left: 1.5em; }
    .agent-md li { margin: 5px 0; padding-left: 2px; }
    .agent-md li > ul, .agent-md li > ol { margin: 4px 0 0; }
    .agent-md li > p { margin: 0 0 4px; }
    .agent-md li::marker { color: var(--eg-text-3); }
    .agent-md ol > li::marker { color: var(--eg-text-2); font-weight: 500; font-variant-numeric: tabular-nums; }
    .agent-md strong { font-weight: 600; color: #101828; }
    .agent-md a { color: var(--eg-primary); text-decoration: underline; text-underline-offset: 2px; }
    .agent-md code {
      font-family: var(--eg-font-mono);
      font-size: 0.84em;
      padding: 0.15em 0.4em;
      border-radius: 4px;
      background: var(--eg-surface-3);
      color: #344054;
      overflow-wrap: anywhere;
    }
    .agent-md pre {
      margin: 0 0 14px;
      padding: 12px 14px;
      border-radius: var(--eg-radius-lg);
      background: var(--eg-sidebar);
      color: #e4e7ec;
      overflow-x: auto;
      font-size: 12.5px;
      line-height: 1.55;
    }
    .agent-md pre code { padding: 0; background: none; color: inherit; font-size: inherit; overflow-wrap: normal; }
    .agent-md blockquote {
      margin: 0 0 14px;
      padding: 2px 0 2px 14px;
      border-left: 3px solid var(--eg-border-strong);
      color: var(--eg-text-2);
    }
    .agent-md blockquote p { margin: 0 0 6px; }
    .agent-md blockquote > :last-child { margin-bottom: 0; }
    .agent-md hr { border: 0; border-top: 1px solid var(--eg-border); margin: 22px 0; }
    .agent-md__table { margin: 4px 0 16px; overflow-x: auto; }
    .agent-md table { width: 100%; border-collapse: collapse; font-size: 13.5px; line-height: 1.5; }
    .agent-md th, .agent-md td { padding: 8px 12px 8px 0; border-bottom: 1px solid var(--eg-border); text-align: left; vertical-align: top; }
    .agent-md th { font-size: 12px; font-weight: 600; color: var(--eg-text-2); border-bottom-color: var(--eg-border-strong); white-space: nowrap; }
    .agent-md tr:last-child td { border-bottom: 0; }

    /* Inline semantic indicator, e.g. [WARNING] — tone vars come from the global .tone-* classes. */
    .agent-ind {
      display: inline-flex;
      align-items: center;
      height: 18px;
      padding: 0 6px;
      margin-right: 2px;
      border-radius: 4px;
      font-family: var(--eg-font-sans);
      font-size: 10.5px;
      font-weight: 650;
      letter-spacing: 0.04em;
      line-height: 1;
      white-space: nowrap;
      vertical-align: 1px;
      background: var(--tone-bg);
      color: var(--tone-text);
      border: 1px solid color-mix(in srgb, var(--tone) 28%, transparent);
    }
    .agent-ind--absent { background: transparent; border-style: dashed; border-color: var(--eg-border-strong); }
  `,
})
export class AgentMarkdownComponent {
  readonly text = input<string | null>(null);
  protected readonly html = computed(() => renderAgentMarkdown(this.text()));
}
