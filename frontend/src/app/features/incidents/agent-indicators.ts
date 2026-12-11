import { Tone } from '../../core/utils/labels';

/**
 * Semantic indicators that the Hypothesis / Confirmation agents embed in their
 * Markdown reports, e.g. "[WARNING] No historical baseline is available."
 * (agentic/detection/prompts.py and agentic/confirmation/prompts.py → SEMANTIC INDICATORS).
 *
 * Single source of truth for how a tag is styled. The tone only restyles the
 * agent's own word: it never adds a conclusion the agent did not write.
 */
export interface IndicatorStyle {
  tone: Tone;
  /** Tooltip shown on hover. */
  hint: string;
  /** Dashed outline: the tag reports absent data rather than a level. */
  absent?: boolean;
}

export const AGENT_INDICATORS: Readonly<Record<string, IndicatorStyle>> = {
  // Levels
  CRITICAL: { tone: 'critical', hint: 'Critical level, as assessed by the agent' },
  HIGH: { tone: 'high', hint: 'High level, as assessed by the agent' },
  MODERATE: { tone: 'warning', hint: 'Moderate level, as assessed by the agent' },
  MEDIUM: { tone: 'warning', hint: 'Medium level, as assessed by the agent' },
  LOW: { tone: 'info', hint: 'Low level, as assessed by the agent' },
  // Evidence verification (Confirmation Agent)
  VALID: { tone: 'success', hint: 'Evidence matches the observation snapshot' },
  PARTIAL: { tone: 'warning', hint: 'Only partially verified or available' },
  INVALID: { tone: 'critical', hint: 'Evidence does not match the observation snapshot' },
  // Notes
  WARNING: { tone: 'warning', hint: 'Warning raised by the agent' },
  SUCCESS: { tone: 'success', hint: 'Check passed' },
  INFO: { tone: 'info', hint: 'Informational note' },
  INCONCLUSIVE: { tone: 'offline', hint: 'Evidence is insufficient or contradictory' },
  // Absent data
  MISSING: { tone: 'offline', hint: 'Required data is not available', absent: true },
  UNDETERMINED: { tone: 'offline', hint: 'Could not be determined from the available data', absent: true },
  UNKNOWN: { tone: 'offline', hint: 'Not known from the available data', absent: true },
};

/** Neutral style for a tag outside the supported list (e.g. [NOTE], or a forbidden [CONFIRMED]). */
const FALLBACK: IndicatorStyle = { tone: 'offline', hint: 'Indicator reported by the agent' };

export function indicatorStyle(code: string): IndicatorStyle {
  return AGENT_INDICATORS[code] ?? FALLBACK;
}
