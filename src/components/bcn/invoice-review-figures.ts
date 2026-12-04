// Shared helpers for the Program Budget invoice review sections
// (BcnInvoiceReviewHeader, BcnInvoiceFilePreview, BcnCostLines). Pure functions run at
// build time for first paint and again in the browser over saved state; the split store
// touches localStorage only when called from a client script.

import { money2, type CostLine, type Invoice } from '../../data/program-budget';
import { disciplines, type QueueStatus } from '../../lib/program-budget-store';

/** Fired on document when a cost line row gains focus or is clicked. detail: { lineNo }. */
export const LINE_FOCUS_EVENT = 'program-budget:line-focus';
/** Fired on document when the split store changes. detail: { invoiceId }. */
export const SPLITS_EVENT = 'program-budget:splits';

/** Lucide `sparkles` — not in esa-icon's registry yet. */
export const SPARKLES_PATHS =
  '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>';

type BadgeVariant = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

export function statusBadge(status: QueueStatus): { label: string; variant: BadgeVariant } {
  switch (status) {
    case 'approved':
      return { label: 'Approved', variant: 'success' };
    case 'rejected':
      return { label: 'Rejected', variant: 'danger' };
    case 'needs-review':
      return { label: 'Needs review', variant: 'warning' };
    case 'processing':
      return { label: 'Processing', variant: 'neutral' };
    default:
      return { label: 'AI suggested', variant: 'neutral' };
  }
}

const cents = (n: number) => Math.round(n * 100);
export const lineTotal = (lines: CostLine[]) => lines.reduce((a, l) => a + cents(l.amount), 0) / 100;
/** AI-suggested lines (the AI chose a discipline) at 90% or higher. */
export const highConfidence = (inv: Invoice) => inv.lines.filter((l) => l.disciplineId && l.confidence >= 90).length;

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** The header's live figures: approve label + enablement and the alert's two sentences. */
export function headerFigures(inv: Invoice, lines: CostLine[], undecided: number) {
  const total = lineTotal(lines);
  const diff = inv.amount == null ? 0 : cents(inv.amount) - cents(total);
  const match =
    diff === 0
      ? 'That matches the invoice total.'
      : `That is ${money2(Math.abs(diff) / 100)} ${diff > 0 ? 'less' : 'more'} than the invoice total.`;
  const high = highConfidence(inv);
  const highText = `${plural(high, 'suggestion is', 'suggestions are')} high confidence.`;
  const decideText = undecided
    ? `${plural(undecided, 'line needs', 'lines need')} your decision before you can approve.`
    : 'Every line has a discipline.';
  return {
    canApprove: undecided === 0 && lines.length > 0,
    approveLabel: `Approve ${plural(lines.length, 'line', 'lines')}`,
    found: `AI found ${plural(lines.length, 'cost line', 'cost lines')} totalling ${money2(total)}. ${match}`,
    decide: `${highText} ${decideText}`,
  };
}

/** First undecided line, else line 1. */
export const defaultFocusLine = (lines: CostLine[]) => (lines.find((l) => !l.disciplineId) ?? lines[0])?.no ?? 1;

/* ------------------------------------------------------------------ splits */

export interface SplitPart {
  disciplineId: string;
  amount: number;
}
type SplitStore = Record<string, Record<number, SplitPart[]>>;

const SPLITS_KEY = 'program-budget:splits:v1';
let memory: SplitStore | null = null;

function readSplits(): SplitStore {
  if (memory) return memory;
  memory = {};
  try {
    const raw = localStorage.getItem(SPLITS_KEY);
    if (raw) memory = JSON.parse(raw) as SplitStore;
  } catch {
    /* private window — in-memory only */
  }
  return memory;
}

function writeSplits(invoiceId: string) {
  try {
    localStorage.setItem(SPLITS_KEY, JSON.stringify(memory));
  } catch {
    /* in-memory only */
  }
  document.dispatchEvent(new CustomEvent(SPLITS_EVENT, { detail: { invoiceId } }));
}

export const getSplit = (invoiceId: string, lineNo: number): SplitPart[] | undefined => readSplits()[invoiceId]?.[lineNo];

export function setSplit(invoiceId: string, lineNo: number, parts: SplitPart[] | null) {
  const all = readSplits();
  const inv = (all[invoiceId] ??= {});
  if (parts) inv[lineNo] = parts;
  else delete inv[lineNo];
  writeSplits(invoiceId);
}

/** "Geotechnical $5,000.00 · Levee & weir design $4,480.00" */
export function splitText(parts: SplitPart[]) {
  const names = new Map(disciplines().map((d) => [d.id, d.name]));
  return parts.map((p) => `${names.get(p.disciplineId) ?? p.disciplineId} ${money2(p.amount)}`).join(' · ');
}
