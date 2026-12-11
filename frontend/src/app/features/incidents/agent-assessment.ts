import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject, input, signal } from '@angular/core';
import { AgentAssessment, EvidenceItem, InvestigationState, RagSource } from '../../core/models/incident.model';
import { Tone } from '../../core/utils/labels';
import { IconComponent } from '../../shared/components/icon/icon';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge';
import { PctPipe } from '../../shared/pipes/format.pipes';
import { AgentMarkdownComponent } from './agent-markdown';

/** Execution state of one agent, derived from the investigation report (no extra API field). */
export type AgentRunStatus = 'completed' | 'running' | 'queued' | 'failed' | 'not-run' | 'unavailable';

export const AGENT_RUN_STATUS: Record<AgentRunStatus, { label: string; tone: Tone }> = {
  completed: { label: 'Completed', tone: 'success' },
  running: { label: 'In progress', tone: 'info' },
  queued: { label: 'Queued', tone: 'offline' },
  failed: { label: 'Failed', tone: 'critical' },
  'not-run': { label: 'Not run', tone: 'offline' },
  unavailable: { label: 'No output', tone: 'offline' },
};

/**
 * @param hasOutput   the agent output is present in the report
 * @param state       LangGraph investigation state
 * @param upstreamOk  the previous agent produced its output (always true for the first agent)
 */
export function agentRunStatus(hasOutput: boolean, state: InvestigationState | undefined, upstreamOk: boolean): AgentRunStatus {
  if (hasOutput) return 'completed';
  switch (state) {
    case 'NOT_STARTED':
      return 'queued';
    case 'RUNNING':
      return 'running';
    case 'FAILED':
    case 'PARTIAL':
      return upstreamOk ? 'failed' : 'not-run';
    default:
      return 'unavailable';
  }
}

// ---------------------------------------------------------------------------
// Markdown assembly from the structured fields (reports produced before the
// Markdown prompts, and the "structured evidence" disclosure).
// ---------------------------------------------------------------------------

/** Reports written with the Markdown prompts contain headings; legacy plain-text reasoning has none. */
function isMarkdownReport(text: string | null): boolean {
  return !!text && /^ {0,3}#{1,3}\s+\S/m.test(text);
}

/** A literal value (metric reading) must not be interpreted as Markdown. */
function literal(v: string): string {
  const shown = /^-?\d+\.\d{5,}$/.test(v) ? String(Number(Number(v).toFixed(4))) : v;
  return shown.replace(/([\\`*_[\]<>|])/g, '\\$1');
}

function oneLine(s: string): string {
  return s.replace(/\s+/g, ' ').trim();
}

function evidenceLine(e: EvidenceItem): string {
  const parts: string[] = [];
  if (e.metric) parts.push(`\`${e.metric.replace(/`/g, '')}\``);
  if (e.observed !== null) parts.push(`${e.metric ? '= ' : ''}**${literal(e.observed)}**`);
  if (e.expected !== null) parts.push(`(expected ${literal(e.expected)})`);
  const head = parts.join(' ');
  return `- ${head ? `${head} — ` : ''}${oneLine(e.description)}`;
}

function evidenceSection(title: string, items: EvidenceItem[]): string[] {
  return [title, '', ...(items.length ? items.map(evidenceLine) : ['_None returned._']), ''];
}

function listSection(title: string, items: string[], ordered: boolean): string[] {
  if (!items.length) return [];
  return [title, '', ...items.map((x, i) => `${ordered ? `${i + 1}.` : '-'} ${oneLine(x)}`), ''];
}

/** Readable Markdown built from the existing fields when `reasoning` is plain text. */
function legacyReport(a: AgentAssessment): string {
  return [
    ...(a.reasoning ? ['## Technical analysis', '', a.reasoning.trim(), ''] : []),
    ...evidenceSection('## Supporting evidence', a.supporting),
    ...evidenceSection('## Contradicting evidence', a.contradicting),
    ...listSection('## Alternative explanations', a.alternatives, false),
    ...listSection('## Recommendations', a.recommendations, true),
  ].join('\n');
}

/** LLM-style message presenting a Hypothesis / Confirmation Agent output as a Markdown report. */
@Component({
  selector: 'app-agent-assessment',
  imports: [IconComponent, StatusBadgeComponent, PctPipe, AgentMarkdownComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="msg" [attr.aria-label]="title() + ' response'">
      <span class="msg__avatar"><app-icon [name]="icon()" [size]="16" /></span>

      <header class="msg__head">
        <div class="msg__who">
          <h3 class="msg__name">{{ title() }}</h3>
          <span class="msg__status tone-{{ run().tone }}" [class.is-live]="runStatus() === 'running'">
            <span class="msg__dot"></span>{{ run().label }}
          </span>
          @if (markdown()) {
            <button type="button" class="btn btn--ghost btn--icon btn--sm msg__copy" (click)="copy()" [attr.aria-label]="copied() ? 'Copied' : 'Copy report as Markdown'" [attr.data-tip]="copied() ? 'Copied' : 'Copy Markdown'" data-tip-pos="left">
              <app-icon [name]="copied() ? 'check' : 'copy'" [size]="13" />
            </button>
          }
        </div>
        <div class="msg__ctx">
          @if (subtitle()) {
            <span>{{ subtitle() }}</span>
          }
          @if (incidentId(); as id) {
            <span>Incident <span class="mono" [attr.title]="id">{{ id.length > 13 ? id.slice(0, 8) : id }}</span></span>
          }
          @if (nodeId(); as node) {
            <span>Node <span class="mono">{{ node }}</span></span>
          }
        </div>
      </header>

      <div class="msg__content">
        @if (a(); as a) {
          @if (markdown()) {
            <app-agent-markdown [text]="markdown()" />
          } @else {
            <p class="msg__empty">The agent returned no reasoning text.</p>
          }

          @if (sources().length) {
            <div class="msg__sources" role="list" aria-label="RAG references">
              <span class="msg__label">Sources</span>
              @for (s of sources(); track s.file) {
                <span class="src" role="listitem" [attr.title]="s.title">
                  <app-icon name="file-text" [size]="12" />
                  <span class="src__name">{{ s.file }}</span>
                  @if (s.category) {
                    <span class="src__cat">{{ s.category }}</span>
                  }
                </span>
              }
            </div>
          }

          @if (structuredReport() && (a.supporting.length || a.contradicting.length)) {
            <details class="msg__more">
              <summary>
                <app-icon name="chevron-right" [size]="13" />
                Structured evidence
                <span class="subtle">· {{ a.supporting.length }} supporting · {{ a.contradicting.length }} contradicting</span>
              </summary>
              <app-agent-markdown [text]="evidenceMarkdown()" />
            </details>
          }

          <footer class="msg__foot">
            <span>Agent confidence <b class="mono">{{ a.confidence | pct }}</b></span>
            @if (a.attackHypothesis) {
              <span class="msg__kv">Hypothesis <app-status-badge kind="attack" [value]="a.attackHypothesis" /></span>
            }
            @if (a.verdict) {
              <span class="msg__kv">Agent verdict <app-status-badge kind="verdict" [value]="a.verdict" /></span>
              <span class="msg__note">The final incident verdict is set by the orchestrator (top of page).</span>
            }
          </footer>
        } @else if (runStatus() === 'running') {
          <p class="msg__typing" role="status"><span></span><span></span><span></span> {{ emptyText() }}</p>
        } @else {
          <p class="msg__empty">{{ emptyText() }}</p>
        }
      </div>
    </article>
  `,
  styles: `
    :host { display: block; }
    .msg {
      display: grid;
      grid-template-columns: 32px minmax(0, 1fr);
      grid-template-areas: 'avatar head' '. content';
      column-gap: 14px;
      row-gap: 14px;
      max-width: 800px;
      margin: 0 auto;
      padding: 24px 24px 20px;
    }
    .msg__avatar {
      grid-area: avatar;
      width: 32px;
      height: 32px;
      border-radius: 9px;
      display: grid;
      place-items: center;
      background: var(--eg-primary-50);
      color: var(--eg-primary);
      border: 1px solid var(--eg-primary-100);
    }
    .msg__head { grid-area: head; min-width: 0; display: flex; flex-direction: column; gap: 2px; justify-content: center; min-height: 32px; }
    .msg__who { display: flex; align-items: center; gap: 10px; min-width: 0; }
    .msg__name { margin: 0; font-size: 14.5px; font-weight: 600; color: #101828; }
    .msg__status { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 500; color: var(--tone-text); }
    .msg__dot { width: 7px; height: 7px; border-radius: 50%; background: var(--tone); }
    .msg__status.is-live .msg__dot { animation: msg-pulse 1.4s ease-in-out infinite; }
    .msg__copy { margin-left: auto; color: var(--eg-text-3); }
    .msg__copy:hover { color: var(--eg-text); }
    .msg__ctx { display: flex; flex-wrap: wrap; gap: 2px 14px; font-size: 12.5px; color: var(--eg-text-2); }
    .msg__ctx .mono { color: var(--eg-text); }

    .msg__content { grid-area: content; min-width: 0; display: flex; flex-direction: column; gap: 16px; }
    .msg__empty { margin: 0; color: var(--eg-text-2); font-size: 14px; }

    .msg__sources { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
    .msg__label { font-size: 12px; font-weight: 500; color: var(--eg-text-2); margin-right: 2px; }
    .src {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      max-width: 100%;
      height: 26px;
      padding: 0 9px;
      border-radius: 999px;
      border: 1px solid var(--eg-border);
      background: var(--eg-surface-2);
      font-size: 12px;
      color: var(--eg-text);
      transition: border-color var(--eg-transition), background var(--eg-transition);
    }
    .src:hover { border-color: var(--eg-border-strong); background: var(--eg-surface); }
    .src app-icon { color: var(--eg-text-3); }
    .src__name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .src__cat { color: var(--eg-text-3); }

    .msg__more { border-top: 1px solid var(--eg-border); padding-top: 12px; }
    .msg__more summary {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      cursor: pointer;
      list-style: none;
      font-size: 13px;
      font-weight: 500;
      color: var(--eg-text-2);
      border-radius: var(--eg-radius-sm);
    }
    .msg__more summary::-webkit-details-marker { display: none; }
    .msg__more summary:hover { color: var(--eg-text); }
    .msg__more summary:focus-visible { outline: none; box-shadow: var(--eg-focus-ring); }
    .msg__more summary app-icon { transition: transform var(--eg-transition); }
    .msg__more[open] summary app-icon { transform: rotate(90deg); }
    .msg__more[open] summary { margin-bottom: 10px; }

    .msg__foot { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 16px; font-size: 12.5px; color: var(--eg-text-2); }
    .msg__foot b { color: var(--eg-text); font-weight: 500; }
    .msg__kv { display: inline-flex; align-items: center; gap: 6px; }
    .msg__note { flex-basis: 100%; color: var(--eg-text-3); font-size: 12px; }

    .msg__typing { margin: 0; display: inline-flex; align-items: center; gap: 4px; font-size: 14px; color: var(--eg-text-2); }
    .msg__typing span { width: 6px; height: 6px; border-radius: 50%; background: var(--eg-text-3); animation: msg-blink 1.2s infinite ease-in-out; }
    .msg__typing span:nth-child(2) { animation-delay: 0.15s; }
    .msg__typing span:nth-child(3) { animation-delay: 0.3s; margin-right: 6px; }

    @keyframes msg-pulse { 50% { opacity: 0.35; } }
    @keyframes msg-blink { 0%, 80%, 100% { opacity: 0.25; } 40% { opacity: 1; } }
    @media (prefers-reduced-motion: reduce) {
      .msg__status.is-live .msg__dot, .msg__typing span { animation: none; }
    }

    /* Mobile: the report uses the full width under the avatar + name row. */
    @media (max-width: 640px) {
      .msg { grid-template-areas: 'avatar head' 'content content'; column-gap: 10px; padding: 18px 16px 16px; }
    }
  `,
})
export class AgentAssessmentComponent {
  readonly a = input<AgentAssessment | null>(null);
  readonly title = input.required<string>();
  readonly subtitle = input('');
  readonly icon = input('bot');
  readonly emptyText = input('No output yet.');
  readonly incidentId = input<string | null>(null);
  readonly nodeId = input<string | null>(null);
  readonly runStatus = input<AgentRunStatus>('unavailable');

  readonly run = computed(() => AGENT_RUN_STATUS[this.runStatus()] ?? AGENT_RUN_STATUS.unavailable);

  /** True when `reasoning` already is the agent's full Markdown report. */
  readonly structuredReport = computed(() => isMarkdownReport(this.a()?.reasoning ?? null));

  readonly markdown = computed(() => {
    const a = this.a();
    if (!a) return '';
    return this.structuredReport() ? (a.reasoning ?? '') : legacyReport(a);
  });

  readonly evidenceMarkdown = computed(() => {
    const a = this.a();
    if (!a) return '';
    return [...evidenceSection('### Supporting evidence', a.supporting), ...evidenceSection('### Contradicting evidence', a.contradicting)].join('\n');
  });

  readonly copied = signal(false);
  private copyTimer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.copyTimer));
  }

  copy(): void {
    navigator.clipboard
      ?.writeText(this.markdown())
      .then(() => {
        this.copied.set(true);
        clearTimeout(this.copyTimer);
        this.copyTimer = setTimeout(() => this.copied.set(false), 1500);
      })
      .catch(() => undefined);
  }

  /** RAG chunks grouped by document: one chip per file, every chunk listed in the tooltip. */
  readonly sources = computed(() => {
    const byFile = new Map<string, RagSource[]>();
    for (const s of this.a()?.ragSources ?? []) byFile.set(s.file_name, [...(byFile.get(s.file_name) ?? []), s]);
    return [...byFile].map(([file, chunks]) => ({ file, category: chunks[0].category, title: chunks.map(sourceTitle).join('\n') }));
  });
}

function sourceTitle(s: RagSource): string {
  const parts = [s.source_id ? `Source ${s.source_id}` : null, s.category, s.distance !== null ? `vector distance ${s.distance.toFixed(3)} (lower is closer)` : null];
  return parts.filter(Boolean).join(' · ');
}
