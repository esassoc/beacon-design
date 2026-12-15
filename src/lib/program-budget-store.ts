// Program Budget — everything a user can change, and every figure derived from it.
//
// The fixture (src/data/program-budget.ts) is the seed; this module layers the user's
// edits over it — invoice approvals and per-line decisions, typed contract values,
// forecast method and typed cells, settings order/toggles/added disciplines — and
// derives what the pages show from the combination, so the overview, contracts and
// forecast always agree with each other.
//
// Saved in localStorage (try/caught, in-memory fallback) under one key; in the product
// a server write every user of the program sees. Every write fires CHANGE_EVENT on
// document with `detail.area`, and sections re-draw from it.
//
// Pure derivations take no DOM and run at build time too, so a section can render its
// first paint from the seed and hydrate from saved state on the client.

import {
  ACTUAL_MONTHS,
  AGENCIES,
  APPROVED_INVOICE_COUNT,
  CONTRACTS,
  COST_RECORDS,
  DISCIPLINES,
  FIRST_FORECAST,
  FORECAST_DEFAULTS,
  INVOICES,
  LAST_ACTUAL,
  ORGANIZATIONS,
  PROGRAM,
  PRELIMINARY_TO_DATE,
  SPENT_TO_DATE,
  addMonths,
  fiscalQuarter,
  fiscalYear,
  monthRange,
  monthsBetween,
  CHART_SLOTS,
  OTHER_SLOT,
  divisionsOf,
  getAgency,
  getDivision,
  slotColors,
  suggestCreditable,
  suggestDivision,
  type Agency,
  type Contract,
  type CostLine,
  type CostRecord,
  type Discipline,
  type ForecastMethod,
  type Invoice,
  type MarkKey,
  type Organization,
} from '../data/program-budget';

export const CHANGE_EVENT = 'program-budget:change';
export type ChangeArea = 'invoices' | 'contracts' | 'forecast' | 'settings' | 'reset';

/* ------------------------------------------------------------------ state */

export interface LineDecision {
  disciplineId?: string;
  agencyId?: string;
  programId?: string;
  category?: string;
  divisionId?: string;
  creditable?: boolean;
}

export interface InvoiceState {
  status?: 'approved' | 'rejected' | 'draft';
  /** Per line number: fields the user changed from the AI suggestion. */
  lines?: Record<number, LineDecision>;
}

export interface ForecastState {
  method: ForecastMethod;
  editsFrom: Exclude<ForecastMethod, 'edited'>;
  avgMonths: number;
  through: string;
  cells: Record<string, number>;
}

export interface SettingsState {
  /** Ordered ids — the order sets each entry's chart color. */
  disciplineOrder: string[];
  agencyOrder: string[];
  orgOrder: string[];
  /** id → active, only where the user toggled it. */
  active: Record<string, boolean>;
  /** Agency id → work-in-kind, only where toggled. */
  workInKind: Record<string, boolean>;
  /** Agency id → typed work-in-kind limit, only where changed. */
  wikLimits: Record<string, number>;
  /** Disciplines added in the dialog. */
  addedDisciplines: Discipline[];
}

export interface BudgetState {
  invoices: Record<string, InvoiceState>;
  /** Contract id → typed value. */
  contractValues: Record<string, number>;
  forecast: ForecastState;
  settings: SettingsState;
}

const KEY = 'program-budget:state:v1';

function seed(): BudgetState {
  return {
    invoices: {},
    contractValues: Object.fromEntries(CONTRACTS.filter((c) => c.originalValue != null).map((c) => [c.id, c.value])),
    forecast: { ...FORECAST_DEFAULTS, cells: { ...FORECAST_DEFAULTS.cells } },
    settings: {
      disciplineOrder: DISCIPLINES.map((d) => d.id),
      agencyOrder: AGENCIES.map((a) => a.id),
      orgOrder: ORGANIZATIONS.map((o) => o.id),
      active: {},
      workInKind: {},
      wikLimits: {},
      addedDisciplines: [],
    },
  };
}

let memory: BudgetState | null = null;

/** Current state. Seed at build time; seed + saved edits in the browser. */
export function getState(): BudgetState {
  if (memory) return memory;
  let state = seed();
  if (typeof localStorage !== 'undefined') {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const saved = JSON.parse(raw) as Partial<BudgetState>;
        state = {
          ...state,
          ...saved,
          forecast: { ...state.forecast, ...saved.forecast },
          settings: { ...state.settings, ...saved.settings },
        };
      }
    } catch {
      /* private window — seed only */
    }
  }
  memory = state;
  return state;
}

/** Mutate state, save, and tell the page. */
export function update(area: ChangeArea, mutate: (s: BudgetState) => void) {
  const s = getState();
  mutate(s);
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* in-memory only */
  }
  document.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: { area } }));
}

/** Back to the fixture as designed. */
export function resetAll() {
  memory = seed();
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* nothing saved */
  }
  document.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: { area: 'reset' } }));
}

/** Subscribe a re-draw; returns the unsubscribe. */
export function onChange(fn: (area: ChangeArea) => void) {
  const h = (e: Event) => fn((e as CustomEvent).detail.area);
  document.addEventListener(CHANGE_EVENT, h);
  return () => document.removeEventListener(CHANGE_EVENT, h);
}

/* --------------------------------------------------------------- settings */

const isActive = (s: BudgetState, id: string, seeded: boolean) => s.settings.active[id] ?? seeded;

/** Every discipline in the user's order, with its effective active flag. */
export function disciplines(s = getState()): Discipline[] {
  const all = [...DISCIPLINES, ...s.settings.addedDisciplines];
  const byId = new Map(all.map((d) => [d.id, d]));
  const order = [...s.settings.disciplineOrder, ...all.map((d) => d.id).filter((id) => !s.settings.disciplineOrder.includes(id))];
  return order.map((id) => byId.get(id)).filter((d): d is Discipline => !!d).map((d) => ({ ...d, active: isActive(s, d.id, d.active) }));
}

export function agencies(s = getState()): Agency[] {
  const byId = new Map(AGENCIES.map((a) => [a.id, a]));
  return s.settings.agencyOrder
    .map((id) => byId.get(id))
    .filter((a): a is Agency => !!a)
    .map((a) => ({
      ...a,
      active: isActive(s, a.id, a.active),
      workInKind: s.settings.workInKind[a.id] ?? a.workInKind,
      wikLimit: s.settings.wikLimits?.[a.id] ?? a.wikLimit,
    }));
}

export function organizations(s = getState()): Organization[] {
  const byId = new Map(ORGANIZATIONS.map((o) => [o.id, o]));
  return s.settings.orgOrder.map((id) => byId.get(id)).filter((o): o is Organization => !!o).map((o) => ({ ...o, active: isActive(s, o.id, o.active) }));
}

/** Chart color for each discipline (active ones by order; inactive → none). */
export const disciplineColors = (s = getState()): Record<string, MarkKey> =>
  slotColors(disciplines(s).filter((d) => d.active).map((d) => d.id));
export const agencyColors = (s = getState()): Record<string, MarkKey> => slotColors(agencies(s).filter((a) => a.active).map((a) => a.id));
/**
 * Agency colors when divisions are split out: each agency keeps its own slot, its first
 * division inherits it, and further divisions take the slots no active agency uses, so
 * SAFCA is the same color whether DWR is shown as one or by division.
 */
export function agencyKeyColors(s = getState()): Record<string, MarkKey> {
  const base = agencyColors(s);
  const used = new Set(Object.values(base));
  const spare = CHART_SLOTS.filter((c) => !used.has(c));
  const out: Record<string, MarkKey> = { ...base };
  for (const a of agencies(s).filter((x) => x.active)) {
    divisionsOf(a.id).forEach((d, i) => {
      out[`${a.id}:${d.id}`] = i === 0 ? base[a.id] ?? OTHER_SLOT : spare.shift() ?? OTHER_SLOT;
    });
  }
  return out;
}
/** Contracts are colored in their table order. */
export const contractColors = (): Record<string, MarkKey> => slotColors(CONTRACTS.map((c) => c.id));

/* --------------------------------------------------------------- invoices */

/** A cost line with the user's decisions applied. */
export function effectiveLine(inv: Invoice, line: CostLine, s = getState()): CostLine {
  const d = s.invoices[inv.id]?.lines?.[line.no];
  if (!d) return line;
  const out: CostLine = {
    ...line,
    disciplineId: d.disciplineId ?? line.disciplineId,
    agencyId: d.agencyId ?? line.agencyId,
    programId: d.programId ?? line.programId,
    category: (d.category as CostLine['category']) ?? line.category,
  };
  // A line moved to another agency, program or category takes that coding's defaults
  // for the fields the reviewer has not set themselves.
  const recoded = out.agencyId !== line.agencyId || out.programId !== line.programId || out.category !== line.category;
  const agencyMoved = out.agencyId !== line.agencyId;
  out.divisionId =
    d.divisionId && divisionsOf(out.agencyId).some((x) => x.id === d.divisionId)
      ? d.divisionId
      : agencyMoved
        ? suggestDivision(out.agencyId, out.disciplineId, inv.contractId)
        : line.divisionId ?? null;
  const wik = agencies(s).find((a) => a.id === out.agencyId)?.workInKind ?? false;
  out.creditable = d.creditable ?? (recoded ? suggestCreditable(wik, out.programId, out.category) : line.creditable ?? false);
  return out;
}

export const effectiveLines = (inv: Invoice, s = getState()) => inv.lines.map((l) => effectiveLine(inv, l, s));
/** Lines still without a discipline. */
export const undecidedLines = (inv: Invoice, s = getState()) => effectiveLines(inv, s).filter((l) => !l.disciplineId);

export type QueueStatus = 'ai-suggested' | 'needs-review' | 'processing' | 'approved' | 'rejected';

export function invoiceStatus(inv: Invoice, s = getState()): QueueStatus {
  const st = s.invoices[inv.id]?.status;
  if (st === 'approved' || st === 'rejected') return st;
  if (inv.status === 'processing') return 'processing';
  return undecidedLines(inv, s).length ? 'needs-review' : 'ai-suggested';
}

/** Invoices still in the review queue (not approved or rejected). */
export const reviewQueue = (s = getState()) => INVOICES.filter((i) => !['approved', 'rejected'].includes(invoiceStatus(i, s)));
export const approvedInvoices = (s = getState()) => INVOICES.filter((i) => invoiceStatus(i, s) === 'approved');
export const approvedCount = (s = getState()) => APPROVED_INVOICE_COUNT + approvedInvoices(s).length;
/** Cost lines across the queue that still need a discipline. */
export const linesNeedingCategory = (s = getState()) => reviewQueue(s).reduce((n, i) => n + undecidedLines(i, s).length, 0);

export function approveInvoice(id: string) {
  update('invoices', (s) => {
    s.invoices[id] = { ...s.invoices[id], status: 'approved' };
  });
}

export function rejectInvoice(id: string) {
  update('invoices', (s) => {
    s.invoices[id] = { ...s.invoices[id], status: 'rejected' };
  });
}

export function setLineCreditable(id: string, lineNo: number, value: boolean) {
  update('invoices', (s) => {
    const inv = (s.invoices[id] ??= {});
    const lines = (inv.lines ??= {});
    lines[lineNo] = { ...lines[lineNo], creditable: value };
  });
}

export function setLineField(id: string, lineNo: number, field: Exclude<keyof LineDecision, 'creditable'>, value: string) {
  update('invoices', (s) => {
    const inv = (s.invoices[id] ??= {});
    const lines = (inv.lines ??= {});
    lines[lineNo] = { ...lines[lineNo], [field]: value };
  });
}

/* ------------------------------------------------------------------- cost */

/**
 * All cost records: reconciled history, plus each approved queue invoice's lines as
 * PRELIMINARY cost in its billing month (approve sends lines to Records as Preliminary).
 */
export function costRecords(s = getState()): CostRecord[] {
  const added: CostRecord[] = approvedInvoices(s).flatMap((inv) =>
    effectiveLines(inv, s)
      .filter((l) => l.disciplineId)
      .map((l) => ({
        month: inv.period,
        disciplineId: l.disciplineId!,
        agencyId: l.agencyId,
        divisionId: l.divisionId ?? undefined,
        programId: l.programId,
        amount: l.amount,
        preliminary: true,
        creditable: !!l.creditable,
      })),
  );
  return [...COST_RECORDS, ...added];
}

export function spentToDate(s = getState()) {
  const extra = approvedInvoices(s).reduce((a, i) => a + (i.amount ?? 0), 0);
  return { total: SPENT_TO_DATE + extra, preliminary: PRELIMINARY_TO_DATE + extra };
}

export type Dimension = 'agency' | 'program' | 'discipline';

/** Which cost counts: all of it, only what is credited as work in kind, or only what is not. */
export type CreditScope = 'all' | 'creditable' | 'non-creditable';

/** The dashboard-wide view: credit scope, and whether agencies with divisions split into them. */
export interface Scope {
  credit: CreditScope;
  splitDivisions: boolean;
}
export const DEFAULT_SCOPE: Scope = { credit: 'all', splitDivisions: false };

export const inScope = (r: { creditable: boolean }, credit: CreditScope = 'all') =>
  credit === 'all' || (credit === 'creditable') === r.creditable;

/** "dwr" — or "dwr:dmi" when divisions are split out and the record has one. */
export const agencyKey = (r: Pick<CostRecord, 'agencyId' | 'divisionId'>, split: boolean) =>
  split && r.divisionId ? `${r.agencyId}:${r.divisionId}` : r.agencyId;

/** "DWR" / "DWR · DMI". */
export function agencyKeyLabel(key: string): string {
  const [a, d] = key.split(':');
  const short = getAgency(a)?.short ?? a;
  return d ? `${short} · ${getDivision(d)?.short ?? d}` : short;
}

const dimKey = (r: CostRecord, dim: Dimension, split = false) =>
  dim === 'agency' ? agencyKey(r, split) : dim === 'program' ? r.programId : r.disciplineId;

export interface SumOptions {
  preliminary?: boolean;
  credit?: CreditScope;
  splitDivisions?: boolean;
}

/** Sum of cost by month → key, for months in range. */
export function actualsBy(dim: Dimension, months: string[], opts: SumOptions = {}, s = getState()) {
  const want = new Set(months);
  const out: Record<string, Record<string, number>> = Object.fromEntries(months.map((m) => [m, {}]));
  for (const r of costRecords(s)) {
    if (!want.has(r.month)) continue;
    if (opts.preliminary === false && r.preliminary) continue;
    if (!inScope(r, opts.credit)) continue;
    const k = dimKey(r, dim, opts.splitDivisions);
    out[r.month][k] = (out[r.month][k] ?? 0) + r.amount;
  }
  return out;
}

/** Study-to-date totals per key. */
export function totalsBy(dim: Dimension, s = getState(), opts: SumOptions = {}) {
  const out: Record<string, number> = {};
  for (const r of costRecords(s)) {
    if (!inScope(r, opts.credit)) continue;
    const k = dimKey(r, dim, opts.splitDivisions);
    out[k] = (out[k] ?? 0) + r.amount;
  }
  return out;
}

/** Study-to-date totals by agency (or division) → program or discipline. */
export function crossTotals(segment: Exclude<Dimension, 'agency'>, opts: SumOptions = {}, s = getState()) {
  const out: Record<string, Record<string, number>> = {};
  for (const r of costRecords(s)) {
    if (!inScope(r, opts.credit)) continue;
    const a = agencyKey(r, !!opts.splitDivisions);
    const k = dimKey(r, segment);
    (out[a] ??= {})[k] = (out[a][k] ?? 0) + r.amount;
  }
  return out;
}

/* --------------------------------------------------------------- contracts */

export interface ContractRow extends Contract {
  remaining: number;
  pctSpent: number;
  /** YYYY-MM the money runs out at the monthly average; null if it never does. */
  runOut: string | null;
  /** Months the run-out falls before the contract end (positive = runs out early). */
  monthsShort: number;
  edited: boolean;
}

export function contractRows(s = getState()): ContractRow[] {
  return CONTRACTS.map((c) => {
    const value = s.contractValues[c.id] ?? (c.originalValue ?? c.value);
    const remaining = value - c.spent;
    const months = c.avgMonthly > 0 ? remaining / c.avgMonthly : Infinity;
    const runOut = Number.isFinite(months) ? addMonths(LAST_ACTUAL, Math.max(0, Math.ceil(months))) : null;
    const monthsShort = runOut ? monthsBetween(runOut, c.end) : -Infinity;
    const edited = s.contractValues[c.id] != null && s.contractValues[c.id] !== (c.originalValue ?? c.value);
    return { ...c, value, remaining, pctSpent: value > 0 ? c.spent / value : 1, runOut, monthsShort, edited };
  });
}

export function setContractValue(id: string, value: number | null) {
  update('contracts', (s) => {
    if (value == null) delete s.contractValues[id];
    else s.contractValues[id] = value;
  });
}

export function resetContractValues() {
  update('contracts', (s) => {
    s.contractValues = {};
  });
}

/* ---------------------------------------------------------------- forecast */

export interface Quarter {
  /** "FY27-Q1" */
  key: string;
  /** "Q1 FY27" */
  label: string;
  /** Forecast months in this quarter (the first may be partial: Nov–Dec). */
  months: string[];
}

/** Forecast quarters from the first forecast month through the horizon. */
export function forecastQuarters(through = getState().forecast.through): Quarter[] {
  const out: Quarter[] = [];
  for (const m of monthRange(FIRST_FORECAST, through)) {
    const key = `FY${String(fiscalYear(m)).slice(2)}-Q${fiscalQuarter(m)}`;
    let q = out.find((x) => x.key === key);
    if (!q) out.push((q = { key, label: `Q${fiscalQuarter(m)} FY${String(fiscalYear(m)).slice(2)}`, months: [] }));
    q.months.push(m);
  }
  return out;
}

/** Each active discipline's average monthly spend over the last N actual months. */
export function monthlyAverages(n = getState().forecast.avgMonths, s = getState()): Record<string, number> {
  const months = ACTUAL_MONTHS.slice(-n);
  const by = actualsBy('discipline', months, {}, s);
  const out: Record<string, number> = {};
  for (const m of months) for (const [k, v] of Object.entries(by[m])) out[k] = (out[k] ?? 0) + v / n;
  return out;
}

/** Monthly rate per discipline under the "budget remaining" method. */
function remainingRates(s: BudgetState): Record<string, number> {
  // Each contract's remaining value spread evenly to its end, then split across
  // disciplines by each discipline's share of the last N months' spend.
  const perMonthTotal = contractRows(s).reduce((a, c) => a + Math.max(0, c.remaining) / Math.max(1, monthsBetween(LAST_ACTUAL, c.end)), 0);
  const avg = monthlyAverages(s.forecast.avgMonths, s);
  const sum = Object.values(avg).reduce((a, b) => a + b, 0) || 1;
  return Object.fromEntries(Object.entries(avg).map(([k, v]) => [k, (perMonthTotal * v) / sum]));
}

export interface ForecastCell {
  value: number;
  /** True when the user typed it (and the method is "edited"). */
  edited: boolean;
}

export interface ForecastGrid {
  quarters: Quarter[];
  rows: { disciplineId: string; monthlyAvg: number; cells: Record<string, ForecastCell>; total: number }[];
  quarterTotals: Record<string, number>;
  monthlyAvgTotal: number;
  total: number;
}

export function forecastGrid(s = getState()): ForecastGrid {
  const f = s.forecast;
  const quarters = forecastQuarters(f.through);
  const avg = monthlyAverages(f.avgMonths, s);
  const base = f.method === 'flat-remaining' || (f.method === 'edited' && f.editsFrom === 'flat-remaining') ? remainingRates(s) : avg;
  const active = disciplines(s).filter((d) => d.active);
  const rows = active.map((d) => {
    const cells: Record<string, ForecastCell> = {};
    let total = 0;
    for (const q of quarters) {
      const typed = f.method === 'edited' ? f.cells[`${d.id}:${q.key}`] : undefined;
      const value = typed ?? Math.round((base[d.id] ?? 0) * q.months.length);
      cells[q.key] = { value, edited: typed != null };
      total += value;
    }
    return { disciplineId: d.id, monthlyAvg: avg[d.id] ?? 0, cells, total };
  });
  const quarterTotals = Object.fromEntries(quarters.map((q) => [q.key, rows.reduce((a, r) => a + r.cells[q.key].value, 0)]));
  return {
    quarters,
    rows,
    quarterTotals,
    monthlyAvgTotal: rows.reduce((a, r) => a + r.monthlyAvg, 0),
    total: rows.reduce((a, r) => a + r.total, 0),
  };
}

/** Forecast spread to months: discipline → month → amount (a quarter's value split evenly). */
export function forecastMonthly(s = getState()): Record<string, Record<string, number>> {
  const g = forecastGrid(s);
  const out: Record<string, Record<string, number>> = {};
  for (const q of g.quarters) {
    out[q.key] = {};
    for (const m of q.months) {
      out[m] = {};
      for (const r of g.rows) out[m][r.disciplineId] = r.cells[q.key].value / q.months.length;
    }
  }
  for (const q of g.quarters) delete out[q.key];
  return out;
}

/**
 * Forecast by another dimension: each discipline's monthly forecast split across
 * agencies or programs by that discipline's mix over the averaging window.
 */
export function forecastBy(dim: Dimension, s = getState(), opts: SumOptions = {}): Record<string, Record<string, number>> {
  const fm = forecastMonthly(s);
  const credit = opts.credit ?? 'all';
  if (dim === 'discipline' && credit === 'all') return fm;
  // Each discipline's forecast follows its mix over the averaging window. Only the
  // in-scope part of the mix is kept, over the discipline's WHOLE window spend — so a
  // creditable forecast is each agency's recent creditable share carried forward.
  const window = new Set(ACTUAL_MONTHS.slice(-s.forecast.avgMonths));
  const mix: Record<string, Record<string, number>> = {};
  const sums: Record<string, number> = {};
  for (const r of costRecords(s)) {
    if (!window.has(r.month)) continue;
    sums[r.disciplineId] = (sums[r.disciplineId] ?? 0) + r.amount;
    if (!inScope(r, credit)) continue;
    const k = dimKey(r, dim, opts.splitDivisions);
    (mix[r.disciplineId] ??= {})[k] = (mix[r.disciplineId][k] ?? 0) + r.amount;
  }
  const out: Record<string, Record<string, number>> = {};
  for (const [m, byD] of Object.entries(fm)) {
    out[m] = {};
    for (const [d, v] of Object.entries(byD)) {
      const mx = mix[d] ?? {};
      const sum = sums[d] || 1;
      for (const [k, w] of Object.entries(mx)) out[m][k] = (out[m][k] ?? 0) + (v * w) / sum;
    }
  }
  return out;
}

export function setForecast(patch: Partial<Omit<ForecastState, 'cells'>>) {
  update('forecast', (s) => Object.assign(s.forecast, patch));
}

export function setForecastCell(disciplineId: string, quarterKey: string, value: number | null) {
  update('forecast', (s) => {
    const k = `${disciplineId}:${quarterKey}`;
    if (value == null) delete s.forecast.cells[k];
    else s.forecast.cells[k] = value;
  });
}

export function clearForecastEdits() {
  update('forecast', (s) => {
    s.forecast.cells = {};
  });
}

/* ----------------------------------------------------------- work in kind */

export interface WikRow {
  agencyId: string;
  short: string;
  /** Agreement ceiling; 0 = none set. */
  limit: number;
  credited: number;
}

/** Creditable (work-in-kind) cost to date per agency, with its agreement limit. */
export function wikRows(s = getState()): WikRow[] {
  const credited = totalsBy('agency', s, { credit: 'creditable' });
  return agencies(s)
    .filter((a) => a.active || (credited[a.id] ?? 0) > 0)
    .map((a) => ({ agencyId: a.id, short: a.short, limit: a.wikLimit, credited: credited[a.id] ?? 0 }));
}

export function wikSummary(s = getState()) {
  const rows = wikRows(s);
  return { rows, credited: rows.reduce((a, r) => a + r.credited, 0), limit: rows.reduce((a, r) => a + r.limit, 0) };
}

export function setWikLimit(agencyId: string, value: number | null) {
  update('settings', (s) => {
    s.settings.wikLimits ??= {};
    if (value == null) delete s.settings.wikLimits[agencyId];
    else s.settings.wikLimits[agencyId] = value;
  });
}

/* --------------------------------------------------------------- headlines */

export function headline(s = getState()) {
  const spent = spentToDate(s);
  const forecastTotal = forecastGrid(s).total;
  const projected = spent.total + forecastTotal;
  return {
    approvedBudget: PROGRAM.approvedBudget,
    spent: spent.total,
    preliminary: spent.preliminary,
    pctOfBudget: spent.total / PROGRAM.approvedBudget,
    projected,
    /** Positive = under budget. */
    variance: PROGRAM.approvedBudget - projected,
    awaitingReview: reviewQueue(s).length,
    linesNeedingCategory: linesNeedingCategory(s),
  };
}

/* ---------------------------------------------------------- settings writes */

export function setActive(id: string, active: boolean) {
  update('settings', (s) => {
    s.settings.active[id] = active;
  });
}

export function setWorkInKind(agencyId: string, value: boolean) {
  update('settings', (s) => {
    s.settings.workInKind[agencyId] = value;
  });
}

export function reorder(list: 'disciplineOrder' | 'agencyOrder' | 'orgOrder', ids: string[]) {
  update('settings', (s) => {
    s.settings[list] = ids;
  });
}

export function addDiscipline(d: Omit<Discipline, 'id'>) {
  update('settings', (s) => {
    const id = d.code.toLowerCase();
    s.settings.addedDisciplines = [...s.settings.addedDisciplines.filter((x) => x.id !== id), { ...d, id }];
    if (!s.settings.disciplineOrder.includes(id)) s.settings.disciplineOrder.push(id);
    s.settings.active[id] = d.active;
  });
}
