// Program Budget — the figures BcnBudgetStats and BcnDisciplineSpend render.
//
// Pure functions over the store, shared by each component's frontmatter (first paint
// from the seed) and its client <script> (re-draw from seed + saved edits), so the two
// can never disagree about a label or a rounding.

import { CONTRACTS, LAST_ACTUAL, ORGANIZATIONS, PROGRAM, PROGRAMS, monthLabelLong, money, slotColors } from '../../data/program-budget';
import {
  agencies,
  agencyColors,
  contractRows,
  disciplineColors,
  disciplines,
  getState,
  headline,
  totalsBy,
  wikSummary,
  type BudgetState,
  type Dimension,
} from '../../lib/program-budget-store';

export type StatsSource = 'overview' | 'contracts';
export type StatTone = 'success' | 'danger' | null;

export interface StatFigure {
  key: string;
  value: string;
  label: string;
  sub: string;
  tone: StatTone;
}

const pct = (n: number) => `${Math.round(n * 100)}%`;
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
const monthName = (ym: string) => new Date(Number(ym.slice(0, 4)), Number(ym.slice(5, 7)) - 1, 15).toLocaleString('en-US', { month: 'long' });

function overview(s: BudgetState): StatFigure[] {
  const h = headline(s);
  const under = h.variance >= 0;
  const w = wikSummary(s);
  return [
    { key: 'budget', value: money(h.approvedBudget), label: 'Approved budget', sub: PROGRAM.budgetSource, tone: null },
    {
      key: 'spent',
      value: money(h.spent),
      label: 'Spent to date',
      sub: `${pct(h.pctOfBudget)} of budget, incl. ${money(h.preliminary)} preliminary`,
      tone: null,
    },
    {
      key: 'projected',
      value: money(h.projected),
      label: 'Projected at completion',
      sub: `${money(Math.abs(h.variance))} ${under ? 'under' : 'over'} budget at ${monthLabelLong(PROGRAM.studyEnd)}`,
      tone: under ? 'success' : 'danger',
    },
    {
      key: 'creditable',
      value: money(w.credited),
      label: 'Creditable cost to date',
      // The limit is a ceiling: creditable cost past it cannot be credited, so going
      // over is the warning, not falling short.
      sub:
        w.limit > 0
          ? w.credited > w.limit
            ? `${money(w.credited - w.limit)} over the ${money(w.limit)} work-in-kind limit`
            : `${pct(w.credited / w.limit)} of the ${money(w.limit)} work-in-kind limit`
          : 'Work in kind',
      tone: w.limit > 0 && w.credited > w.limit ? 'danger' : null,
    },
  ];
}

function contracts(s: BudgetState): StatFigure[] {
  const rows = contractRows(s);
  const sum = (f: (r: (typeof rows)[number]) => number) => rows.reduce((a, r) => a + f(r), 0);
  const value = sum((r) => r.value);
  const spent = sum((r) => r.spent);
  const remaining = sum((r) => r.remaining);
  const monthly = sum((r) => r.avgMonthly);
  const short = rows.filter((r) => r.monthsShort > 0 && r.runOut);
  const staff = CONTRACTS.filter((c) => ORGANIZATIONS.find((o) => o.id === c.orgId)?.type === 'Agency staff').length;
  return [
    {
      key: 'value',
      value: money(value),
      label: 'Total contract value',
      sub: staff > 0 ? `${rows.length} contracts and agency staff budgets` : plural(rows.length, 'contract', 'contracts'),
      tone: null,
    },
    {
      key: 'spent',
      value: money(spent),
      label: 'Spent to date',
      sub: `${value > 0 ? pct(spent / value) : '0%'} of contract value, incl. ${monthName(LAST_ACTUAL)} preliminary costs`,
      tone: null,
    },
    { key: 'remaining', value: money(remaining), label: 'Remaining', sub: `At ${money(monthly)} a month (last 6 months)`, tone: null },
    {
      key: 'runouts',
      value: String(short.length),
      label: 'Contracts running out before they end',
      sub: short.length ? short.map((r) => `${r.name} (${monthLabelLong(r.runOut!)})`).join(', ') : 'None at the current monthly spend',
      tone: short.length ? 'danger' : null,
    },
  ];
}

export const budgetStats = (source: StatsSource, s: BudgetState = getState()): StatFigure[] =>
  source === 'contracts' ? contracts(s) : overview(s);

/* ------------------------------------------------------------- spend bars */

export interface SpendRow {
  key: string;
  name: string;
  value: number;
  /** CSS color — a --bcn-mark-* var. */
  color: string;
}

export const SPEND_DIMENSIONS: { value: Dimension; label: string; heading: string }[] = [
  { value: 'agency', label: 'Agency', heading: 'Spend by agency' },
  { value: 'program', label: 'Program', heading: 'Spend by program' },
  { value: 'discipline', label: 'Discipline', heading: 'Spend by discipline' },
];

/** Study-to-date totals for one dimension, ranked high → low, zero rows dropped. */
export function spendRows(dim: Dimension, s: BudgetState = getState()): SpendRow[] {
  const totals = totalsBy(dim, s);
  const entries: { id: string; name: string }[] =
    dim === 'discipline'
      ? disciplines(s).map((d) => ({ id: d.id, name: d.name }))
      : dim === 'agency'
        ? agencies(s).map((a) => ({ id: a.id, name: a.short }))
        : PROGRAMS.map((p) => ({ id: p.id, name: p.name }));
  const colors: Record<string, string> =
    dim === 'discipline' ? disciplineColors(s) : dim === 'agency' ? agencyColors(s) : slotColors(PROGRAMS.map((p) => p.id));
  const known = new Set(entries.map((e) => e.id));
  // Any cost keyed to an id the lists no longer carry still counts — it is spent money.
  for (const id of Object.keys(totals)) if (!known.has(id)) entries.push({ id, name: 'Unassigned' });
  return entries
    .map((e) => ({ key: e.id, name: e.name, value: Math.round(totals[e.id] ?? 0), color: `var(--bcn-mark-${colors[e.id] ?? 'slate'})` }))
    .filter((r) => r.value > 0)
    .sort((a, b) => b.value - a.value);
}
