// Program Budget — chart builders for <BcnBudgetChart>.
//
// Pure: (state, controls, palette) → everything one <esa-chart> needs, plus the
// paired "View as data" table and the heading/period line the card shows. No DOM;
// the caller hands in a `ChartPalette` that resolves colour keys to real colours
// (a canvas cannot read a custom property — see esa-chart's header), so the same
// builder runs at build time for the first-paint heading and in the browser for
// the chart itself.
//
// Five charts:
//   spend-by          overview — stacked columns by agency/program/discipline;
//                     forecast periods drawn as translucent dashed stacks.
//   cumulative        overview — cumulative spend vs the approved budget.
//   spend-share       overview — study-to-date spend as a donut by agency/program/
//                     discipline, the total in the hole.
//   run-out           contracts — each contract's remaining balance falling at
//                     its monthly average until it hits zero or the contract ends.
//   forecast-preview  forecast — quarterly stacked columns by discipline.
//   contribution      overview — one horizontal bar per program or discipline, stacked
//                     by agency (DWR as one or by division), in $ or % of the bar.
//
// spend-by alone carries the credit lens (Controls.credit: all / creditable work in
// kind / non-creditable); spend-by and contribution can show DWR as one or by division.
// Every other chart is all spend.
//
// AG Charts notes that shaped the options (v14, Community):
//   - Explicit `fill`/`stroke` on a series beat esa-chart's categorical palette
//     (decorateSeries only fills what the caller left undefined).
//   - A shared `legendItemName` does NOT fold bar series into one legend item (it
//     drew every key twice), so forecast series set `showInLegend: false`; the
//     dashed, translucent marks and the "Forecast →" label carry that reading.
//   - A bottom legend pages once it outgrows its default max height; the line
//     charts raise `maxHeight` so every key shows at once.
//   - A category-axis `line` cross line sits on the CENTRE of a band, never between
//     bands. The actual/forecast boundary is therefore drawn as the edge of a
//     `range` over the actual periods (its end line falls exactly in the gap), with
//     the "Forecast →" label on a second, unstroked range over the forecast periods.

import {
  ACTUAL_MONTHS,
  LAST_ACTUAL,
  OTHER_SLOT,
  PROGRAM,
  PROGRAMS,
  addMonths,
  divisionsOf,
  fiscalYear,
  fyLabel,
  getDiscipline,
  getProgram,
  monthLabel,
  monthLabelLong,
  monthRange,
  monthsBetween,
  money,
  moneyShort,
  quarterLabel,
  slotColors,
  type MarkKey,
} from '../data/program-budget';
import {
  actualsBy,
  agencies,
  agencyKeyColors,
  agencyKeyLabel,
  crossTotals,
  totalsBy,
  contractColors,
  contractRows,
  disciplineColors,
  disciplines,
  forecastBy,
  getState,
  type BudgetState,
  type CreditScope,
  type Dimension,
} from './program-budget-store';

/* ---------------------------------------------------------------- controls */

export type TimeScale = 'month' | 'quarter' | 'fy';
/** '6+4' = last 6 actual months + next 4 forecast; 'fytd' = the current fiscal year. */
export type PeriodPreset = '6+4' | '12+6' | 'fytd' | 'study';

export interface Controls {
  timeScale: TimeScale;
  period: PeriodPreset;
  groupBy: Dimension;
  /** Include preliminary (approved, not yet reconciled) cost in the actuals. */
  preliminary: boolean;
  /** Draw forecast periods. */
  forecast: boolean;
  /** Which spend counts: all, only creditable (work in kind), or only non-creditable. */
  credit: CreditScope;
  /** Show agencies with divisions (DWR) split into them. */
  splitDivisions: boolean;
}

export const DEFAULT_CONTROLS: Controls = {
  timeScale: 'month',
  period: '6+4',
  groupBy: 'agency',
  preliminary: true,
  forecast: true,
  credit: 'all',
  splitDivisions: false,
};

/** Fired on `document` by <BcnSpendControls>; `detail` is the full Controls object. */
export const CONTROLS_EVENT = 'program-budget:controls';

export const CREDIT_OPTIONS: { value: CreditScope; label: string }[] = [
  { value: 'all', label: 'All spend' },
  { value: 'creditable', label: 'Creditable (WIK)' },
  { value: 'non-creditable', label: 'Non-creditable' },
];

export const DIVISION_OPTIONS = [
  { value: 'one', label: 'As one' },
  { value: 'split', label: 'By division' },
];

/** What the money is called under each credit lens — spend-by's heading and tooltips. */
const SCOPE_NOUN: Record<CreditScope, { title: string; lower: string; verb: string }> = {
  all: { title: 'Spend', lower: 'spend', verb: 'spent' },
  creditable: { title: 'Creditable spend', lower: 'creditable spend', verb: 'creditable' },
  'non-creditable': { title: 'Non-creditable spend', lower: 'non-creditable spend', verb: 'non-creditable' },
};

export const TIME_SCALE_OPTIONS: { value: TimeScale; label: string }[] = [
  { value: 'month', label: 'Month' },
  { value: 'quarter', label: 'Quarter' },
  { value: 'fy', label: 'Fiscal year' },
];

export const PERIOD_OPTIONS: { value: PeriodPreset; label: string }[] = [
  { value: '6+4', label: 'Last 6 months + next 4' },
  { value: '12+6', label: 'Last 12 months + next 6' },
  { value: 'fytd', label: 'This fiscal year' },
  { value: 'study', label: 'Whole study' },
];

export const DIMENSION_OPTIONS: { value: Dimension; label: string }[] = [
  { value: 'agency', label: 'Agency' },
  { value: 'program', label: 'Program' },
  { value: 'discipline', label: 'Discipline' },
];

/* ------------------------------------------------------------------ output */

export type ChartKind = 'spend-by' | 'cumulative' | 'spend-share' | 'run-out' | 'forecast-preview' | 'contribution';

export interface TableColumn {
  label: string;
  /** Money column: right-aligned, formatted with money(); exported raw. */
  num?: boolean;
}

export interface ChartTable {
  columns: TableColumn[];
  rows: (string | number)[][];
}

export interface ChartBuild {
  /** The chart's accessible name (esa-chart `label`). */
  label: string;
  /** Replacement card heading, when the chart retitles itself (spend-by). */
  heading?: string;
  /** Period / units line under the heading. */
  period: string;
  /** True when forecast periods are drawn. */
  hasForecast: boolean;
  data: Record<string, unknown>[];
  series: Record<string, unknown>[];
  options: Record<string, unknown>;
  table: ChartTable;
}

/**
 * Resolves colours for the canvas. `mark('magenta')` → the value of
 * `--bcn-mark-magenta`; `token('--color-content-default')` → that token's value.
 * Both must return a literal colour AG Charts can parse.
 */
export interface ChartPalette {
  mark(key: MarkKey | string): string;
  token(name: string, fallback: string): string;
}

/** Browser palette: reads the live cascade off <html>. */
export function documentPalette(): ChartPalette {
  const css = getComputedStyle(document.documentElement);
  const read = (name: string) => css.getPropertyValue(name).trim();
  return {
    mark: (key) => read(`--bcn-mark-${key}`) || read(`--bcn-mark-${OTHER_SLOT}`) || '#475569',
    token: (name, fallback) => read(name) || fallback,
  };
}

/** Build-time stand-in: colours are irrelevant to the heading/period first paint. */
const INERT_PALETTE: ChartPalette = { mark: () => '#475569', token: (_n, f) => f };

export interface BuildOptions {
  controls?: Controls;
  /** The card's toggle value: cumulative's Total | Agency | Discipline, spend-share's dimension. */
  toggle?: string;
  /** The card's further toggles by key: contribution's unit ($ | %) and divisions. */
  extra?: Record<string, string>;
}

export function buildChart(kind: ChartKind, opts: BuildOptions = {}, palette: ChartPalette = INERT_PALETTE, s: BudgetState = getState()): ChartBuild {
  switch (kind) {
    case 'spend-by':
      return buildSpendBy({ ...DEFAULT_CONTROLS, ...opts.controls }, palette, s);
    case 'cumulative':
      return buildCumulative(opts.toggle === 'agency' || opts.toggle === 'discipline' ? opts.toggle : 'total', palette, s);
    case 'spend-share':
      return buildSpendShare(opts.toggle === 'agency' || opts.toggle === 'program' ? opts.toggle : 'discipline', palette, s);
    case 'contribution':
      return buildContribution(
        opts.toggle === 'discipline' ? 'discipline' : 'program',
        opts.extra?.unit === 'pct' ? 'pct' : 'usd',
        opts.extra?.divisions === 'split',
        palette,
        s,
      );
    case 'run-out':
      return buildRunOut(palette, s);
    case 'forecast-preview':
      return buildForecastPreview(palette, s);
  }
}

/** The table as CSV. Money columns export as whole dollars, not formatted strings. */
export function tableToCsv(table: ChartTable): string {
  const esc = (v: string | number) => {
    const t = typeof v === 'number' ? String(Math.round(v)) : v;
    return /[",\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
  };
  return [table.columns.map((c) => esc(c.label)), ...table.rows.map((r) => r.map(esc))].map((r) => r.join(',')).join('\r\n');
}

/** A table cell as displayed. */
export const formatCell = (v: string | number, col: TableColumn) => (col.num && typeof v === 'number' ? money(v) : String(v));

/* ----------------------------------------------------------------- helpers */

const DIM_NOUN: Record<Dimension, string> = { agency: 'agency', program: 'program', discipline: 'discipline' };

interface KeyDef {
  id: string;
  label: string;
  color: MarkKey;
}

/** Ordered keys for a dimension, with legend label and colour slot. */
function keyDefs(dim: Dimension, s: BudgetState, split = false): KeyDef[] {
  if (dim === 'agency') {
    const colors = agencyKeyColors(s);
    return agencies(s)
      .filter((a) => a.active)
      .flatMap((a) => {
        const divs = split ? divisionsOf(a.id) : [];
        const ids = divs.length ? divs.map((d) => `${a.id}:${d.id}`) : [a.id];
        return ids.map((id) => ({ id, label: agencyKeyLabel(id), color: colors[id] ?? OTHER_SLOT }));
      });
  }
  if (dim === 'program') {
    const colors = slotColors(PROGRAMS.map((p) => p.id));
    return PROGRAMS.map((p) => ({ id: p.id, label: p.name, color: colors[p.id] ?? OTHER_SLOT }));
  }
  const colors = disciplineColors(s);
  return disciplines(s)
    .filter((d) => d.active)
    .map((d) => ({ id: d.id, label: d.name, color: colors[d.id] ?? OTHER_SLOT }));
}

function labelFor(dim: Dimension, id: string): string {
  if (dim === 'agency') return agencyKeyLabel(id);
  if (dim === 'program') return getProgram(id)?.name ?? id;
  return getDiscipline(id)?.name ?? id;
}

/** Keys in `defs` order, plus any key present in the figures but not in defs (drawn as Other). */
function presentKeys(dim: Dimension, defs: KeyDef[], ...tables: Record<string, Record<string, number>>[]): KeyDef[] {
  const totals: Record<string, number> = {};
  for (const t of tables) for (const byKey of Object.values(t)) for (const [k, v] of Object.entries(byKey)) totals[k] = (totals[k] ?? 0) + v;
  const known = defs.filter((d) => (totals[d.id] ?? 0) > 0.5);
  const extra = Object.keys(totals)
    .filter((k) => totals[k] > 0.5 && !defs.some((d) => d.id === k))
    .map((k) => ({ id: k, label: labelFor(dim, k), color: OTHER_SLOT as MarkKey }));
  return [...known, ...extra];
}

const bucketOf = (scale: TimeScale) => (scale === 'month' ? monthLabel : scale === 'quarter' ? quarterLabel : fyLabel);

const horizon = (s: BudgetState) => s.forecast.through;

interface Chrome {
  ink: string;
  subtle: string;
  surface: string;
  danger: string;
  brand: string;
}

function chrome(p: ChartPalette): Chrome {
  return {
    ink: p.token('--color-content-default', '#202020'),
    subtle: p.token('--color-content-default-secondary', '#646464'),
    surface: p.token('--color-background-elevation-raised', '#fcfcfc'),
    danger: p.token('--color-content-utility-danger', '#ce2c31'),
    brand: p.token('--color-content-brand', '#2a7e3b'),
  };
}

const moneyAxis = { formatter: ({ value }: { value: number }) => moneyShort(value) };

/* ------------------------------------------------------ stacked spend columns */

interface StackWindow {
  /** Actual months drawn. */
  actual: string[];
  /** Forecast months drawn. */
  forecast: string[];
}

interface StackResult {
  data: Record<string, unknown>[];
  series: Record<string, unknown>[];
  crossLines: Record<string, unknown>[];
  table: ChartTable;
  hasForecast: boolean;
}

/**
 * Stacked columns per period. A period can hold both actual and forecast months
 * (Q1 FY27 = Oct actual + Nov–Dec forecast): its actual part stacks first, its
 * forecast part on top, because every actual series precedes every forecast one.
 */
function stackedSpend(
  dim: Dimension,
  win: StackWindow,
  scale: TimeScale,
  preliminary: boolean,
  p: ChartPalette,
  s: BudgetState,
  lens: { credit: CreditScope; splitDivisions: boolean } = { credit: 'all', splitDivisions: false },
): StackResult {
  const c = chrome(p);
  const sum = { credit: lens.credit, splitDivisions: lens.splitDivisions };
  const act = actualsBy(dim, win.actual, { preliminary, ...sum }, s);
  const fcAll = forecastBy(dim, s, sum);
  const fc: Record<string, Record<string, number>> = Object.fromEntries(win.forecast.map((m) => [m, fcAll[m] ?? {}]));
  const keys = presentKeys(dim, keyDefs(dim, s, lens.splitDivisions), act, fc);
  const bucket = bucketOf(scale);

  interface B {
    period: string;
    a: Record<string, number>;
    f: Record<string, number>;
    hasA: boolean;
    hasF: boolean;
  }
  const buckets = new Map<string, B>();
  const get = (m: string) => {
    const label = bucket(m);
    let b = buckets.get(label);
    if (!b) buckets.set(label, (b = { period: label, a: {}, f: {}, hasA: false, hasF: false }));
    return b;
  };
  for (const m of win.actual) {
    const b = get(m);
    b.hasA = true;
    for (const [k, v] of Object.entries(act[m] ?? {})) b.a[k] = (b.a[k] ?? 0) + v;
  }
  for (const m of win.forecast) {
    const b = get(m);
    b.hasF = true;
    for (const [k, v] of Object.entries(fc[m] ?? {})) b.f[k] = (b.f[k] ?? 0) + v;
  }
  const list = [...buckets.values()];

  const data = list.map((b) => {
    const row: Record<string, unknown> = { period: b.period };
    for (const k of keys) {
      if (b.a[k.id]) row[`a_${k.id}`] = Math.round(b.a[k.id]);
      if (b.f[k.id]) row[`f_${k.id}`] = Math.round(b.f[k.id]);
    }
    return row;
  });

  const tooltip = {
    renderer: ({ datum, yKey, title }: { datum: Record<string, number | string>; yKey: string; title?: string }) => ({
      heading: String(datum.period),
      title,
      data: [{ label: yKey.startsWith('f_') ? 'Forecast' : 'Actual', value: money(Number(datum[yKey] ?? 0)) }],
    }),
  };

  const series: Record<string, unknown>[] = [
    ...keys.map((k) => ({
      type: 'bar',
      xKey: 'period',
      yKey: `a_${k.id}`,
      yName: k.label,
      legendItemName: k.label,
      stackGroup: 'spend',
      fill: p.mark(k.color),
      // Hairline in the surface colour separates stacked segments.
      stroke: c.surface,
      strokeWidth: 1,
      tooltip,
    })),
    ...keys.map((k) => ({
      type: 'bar',
      xKey: 'period',
      yKey: `f_${k.id}`,
      yName: `${k.label} (forecast)`,
      // AG Charts 14 does not fold a shared legendItemName on bar series — it drew
      // every key twice — so the forecast half stays out of the legend; the
      // "Dashed = forecast" key under the chart carries that reading.
      showInLegend: false,
      stackGroup: 'spend',
      fill: p.mark(k.color),
      fillOpacity: 0.22,
      stroke: p.mark(k.color),
      strokeWidth: 1.5,
      lineDash: [3, 2],
      tooltip,
    })),
  ];

  const crossLines: Record<string, unknown>[] = [];
  const first = list.findIndex((b) => b.hasF);
  if (first >= 0) {
    if (first > 0) {
      crossLines.push({
        type: 'range',
        range: [list[0].period, list[first - 1].period],
        fillOpacity: 0,
        stroke: c.ink,
        strokeWidth: 1.5,
      });
    }
    crossLines.push({
      type: 'range',
      range: [list[first].period, list[list.length - 1].period],
      fillOpacity: 0,
      strokeWidth: 0,
      label: { text: 'Forecast →', placement: 'inside-top-left', color: c.ink, fontWeight: 'bold' },
    });
  }

  const keyCols = keys.map((k) => ({ label: k.label, num: true }));
  const table: ChartTable = {
    columns: [{ label: 'Period' }, ...keyCols, { label: 'Total', num: true }, { label: 'Basis' }],
    rows: list.map((b) => {
      const vals = keys.map((k) => Math.round((b.a[k.id] ?? 0) + (b.f[k.id] ?? 0)));
      return [b.period, ...vals, vals.reduce((x, y) => x + y, 0), b.hasA && b.hasF ? 'Actual + forecast' : b.hasF ? 'Forecast' : 'Actual'];
    }),
  };

  return { data, series, crossLines, table, hasForecast: first >= 0 };
}

function stackedOptions(crossLines: Record<string, unknown>[]) {
  return {
    axes: {
      x: { type: 'category', position: 'bottom', crossLines },
      y: { type: 'number', position: 'left', label: moneyAxis },
    },
    legend: { enabled: true, position: 'bottom' },
  };
}

/** The months a period preset covers, split into actual and forecast. */
function spendWindow(c: Controls, s: BudgetState): StackWindow {
  const last = LAST_ACTUAL;
  const end = horizon(s);
  let actual: string[];
  let forecast: string[];
  switch (c.period) {
    case '12+6':
      actual = ACTUAL_MONTHS.slice(-12);
      forecast = monthRange(addMonths(last, 1), addMonths(last, 6));
      break;
    case 'fytd': {
      const fy = fiscalYear(last);
      const start = `${fy - 1}-10`;
      actual = ACTUAL_MONTHS.filter((m) => m >= start);
      forecast = monthRange(addMonths(last, 1), `${fy}-09`);
      break;
    }
    case 'study':
      actual = ACTUAL_MONTHS;
      forecast = monthRange(addMonths(last, 1), end);
      break;
    default:
      actual = ACTUAL_MONTHS.slice(-6);
      forecast = monthRange(addMonths(last, 1), addMonths(last, 4));
  }
  forecast = forecast.filter((m) => m <= end);
  return { actual, forecast: c.forecast ? forecast : [] };
}

function buildSpendBy(c: Controls, p: ChartPalette, s: BudgetState): ChartBuild {
  const win = spendWindow(c, s);
  const r = stackedSpend(c.groupBy, win, c.timeScale, c.preliminary, p, s, { credit: c.credit, splitDivisions: c.splitDivisions });
  const months = [...win.actual, ...win.forecast];
  const span = months.length ? `${monthLabelLong(months[0])} – ${monthLabelLong(months[months.length - 1])}` : '';
  const heading = `${SCOPE_NOUN[c.credit].title} by ${DIM_NOUN[c.groupBy]}`;
  return {
    label: `${heading}, ${span}`,
    heading,
    period: [
      win.actual.length && `Actuals from ${monthLabelLong(win.actual[0])} to ${monthLabelLong(win.actual[win.actual.length - 1])}`,
      win.forecast.length && `forecasts from ${monthLabelLong(win.forecast[0])} to ${monthLabelLong(win.forecast[win.forecast.length - 1])}`,
    ]
      .filter(Boolean)
      .join(' · '),
    hasForecast: r.hasForecast,
    data: r.data,
    series: r.series,
    options: stackedOptions(r.crossLines),
    table: r.table,
  };
}

function buildForecastPreview(p: ChartPalette, s: BudgetState): ChartBuild {
  const start = '2024-10'; // Q1 FY25
  const win: StackWindow = {
    actual: ACTUAL_MONTHS.filter((m) => m >= start),
    forecast: monthRange(addMonths(LAST_ACTUAL, 1), horizon(s)),
  };
  const r = stackedSpend('discipline', win, 'quarter', true, p, s);
  const span = `${quarterLabel(start)} – ${quarterLabel(horizon(s))}`;
  return {
    label: `Quarterly spend by discipline, ${span}`,
    period: `${span} · forecast from ${monthLabelLong(addMonths(LAST_ACTUAL, 1))}`,
    hasForecast: r.hasForecast,
    data: r.data,
    series: r.series,
    options: stackedOptions(r.crossLines),
    table: r.table,
  };
}

/* -------------------------------------------------------------- cumulative */

function buildCumulative(mode: 'total' | 'agency' | 'discipline', p: ChartPalette, s: BudgetState): ChartBuild {
  const c = chrome(p);
  const months = monthRange(PROGRAM.studyStart, horizon(s));
  const boundary = months.indexOf(LAST_ACTUAL);
  const dim: Dimension = mode === 'agency' ? 'agency' : 'discipline';
  const act = actualsBy(dim, ACTUAL_MONTHS, {}, s);
  const fc = forecastBy(dim, s);
  const defs: KeyDef[] =
    mode === 'total' ? [{ id: 'total', label: 'Total', color: OTHER_SLOT }] : presentKeys(dim, keyDefs(dim, s), act, fc);

  // Cumulative per key, month by month.
  const run: Record<string, number> = {};
  const data = months.map((m, i) => {
    const byKey = i <= boundary ? act[m] ?? {} : fc[m] ?? {};
    const row: Record<string, unknown> = { x: i, month: m };
    for (const d of defs) {
      const add = d.id === 'total' ? Object.values(byKey).reduce((a, b) => a + b, 0) : byKey[d.id] ?? 0;
      run[d.id] = (run[d.id] ?? 0) + add;
      const v = Math.round(run[d.id]);
      if (i <= boundary) row[`a_${d.id}`] = v;
      if (i >= boundary) row[`f_${d.id}`] = v;
    }
    return row;
  });
  const hasForecast = months.length - 1 > boundary;
  const spent = Number(data[boundary]?.[`a_${defs[0]?.id}`] ?? 0);

  const tooltip = {
    renderer: ({ datum, yKey, title }: { datum: Record<string, number | string>; yKey: string; title?: string }) => ({
      heading: monthLabelLong(String(datum.month)),
      title,
      data: [{ label: yKey.startsWith('f_') ? 'Cumulative, forecast' : 'Cumulative', value: money(Number(datum[yKey] ?? 0)) }],
    }),
  };

  const series: Record<string, unknown>[] = [];
  for (const d of defs) {
    const color = mode === 'total' ? c.brand : p.mark(d.color);
    series.push({
      type: mode === 'total' ? 'area' : 'line',
      xKey: 'x',
      yKey: `a_${d.id}`,
      yName: mode === 'total' ? 'Spent' : d.label,
      legendItemName: mode === 'total' ? 'Spent' : d.label,
      stroke: color,
      strokeWidth: 2,
      ...(mode === 'total' ? { fill: color, fillOpacity: 0.12 } : {}),
      marker: { enabled: false },
      tooltip,
    });
  }
  for (const d of defs) {
    const color = mode === 'total' ? c.brand : p.mark(d.color);
    series.push({
      type: 'line',
      xKey: 'x',
      yKey: `f_${d.id}`,
      yName: mode === 'total' ? 'Forecast' : `${d.label} (forecast)`,
      showInLegend: false,
      stroke: color,
      strokeWidth: 2,
      lineDash: [6, 4],
      marker: { enabled: false },
      tooltip,
    });
  }
  const yMax = mode === 'total' ? Math.max(PROGRAM.approvedBudget * 1.08, ...data.map((r) => Number(r.f_total ?? r.a_total ?? 0))) : undefined;
  if (mode === 'total' && yMax) {
    series.push({
      type: 'scatter',
      data: [{ x: boundary, y: spent }],
      xKey: 'x',
      yKey: 'y',
      yName: 'Spent to date',
      fill: c.brand,
      stroke: c.brand,
      size: 8,
      shape: 'circle',
      showInLegend: false,
    });
    // The point's label, carried by an unmarked point below-right of it: centred in the
    // open space under the rising forecast line and right of the filled area, where
    // neither line crosses the text (a scatter label has no offset of its own, and a
    // zero-size point ignores `placement: 'right'`).
    series.push({
      type: 'scatter',
      data: [{ x: boundary + 9, y: spent - yMax * 0.03, note: `${money(spent)} spent` }],
      xKey: 'x',
      yKey: 'y',
      labelKey: 'note',
      label: { enabled: true, placement: 'bottom', color: c.brand, fontWeight: 'bold' },
      size: 0,
      showInLegend: false,
      tooltip: { enabled: false },
    });
  }

  // One tick per fiscal year, centred on its sixth month.
  const fyTicks = months.map((m, i) => ({ m, i })).filter(({ m }) => m.endsWith('-03')).map(({ i }) => i);

  const columns: TableColumn[] = [{ label: 'Month' }, ...defs.map((d) => ({ label: mode === 'total' ? 'Cumulative spend' : d.label, num: true })), { label: 'Basis' }];
  const table: ChartTable = {
    columns,
    rows: data.map((r, i) => [
      monthLabelLong(String(r.month)),
      ...defs.map((d) => Number(r[i <= boundary ? `a_${d.id}` : `f_${d.id}`] ?? 0)),
      i <= boundary ? 'Actual' : 'Forecast',
    ]),
  };

  const span = `${monthLabelLong(months[0])} – ${monthLabelLong(months[months.length - 1])}`;
  return {
    label: `Cumulative spend${mode === 'total' ? ' vs approved budget' : ` by ${mode}`}, ${span}`,
    period: span,
    hasForecast,
    data,
    series,
    options: {
      axes: {
        x: {
          type: 'number',
          position: 'bottom',
          min: 0,
          max: months.length - 1,
          nice: false,
          interval: { values: fyTicks },
          label: { formatter: ({ value }: { value: number }) => (months[value] ? fyLabel(months[value]) : '') },
          gridLine: { enabled: false },
        },
        y: {
          type: 'number',
          position: 'left',
          min: 0,
          ...(yMax ? { max: yMax } : {}),
          label: moneyAxis,
          crossLines:
            mode === 'total'
              ? [
                  {
                    type: 'line',
                    value: PROGRAM.approvedBudget,
                    stroke: c.ink,
                    strokeWidth: 1.5,
                    label: { text: `Approved budget ${money(PROGRAM.approvedBudget)}`, placement: 'top-right', color: c.ink, fontWeight: 'bold' },
                  },
                ]
              : [],
        },
      },
      legend: { enabled: mode !== 'total', position: 'bottom', maxHeight: 120 },
    },
    table,
  };
}

/* ------------------------------------------------------------- spend share */

function buildSpendShare(dim: Dimension, p: ChartPalette, s: BudgetState): ChartBuild {
  const c = chrome(p);
  const totals = totalsBy(dim, s);
  const keys = presentKeys(dim, keyDefs(dim, s), { all: totals });
  const data = keys.map((k) => ({ id: k.id, name: k.label, value: Math.round(totals[k.id] ?? 0) }));
  const total = data.reduce((a, d) => a + d.value, 0);
  const share = (v: number) => (total > 0 ? `${Math.round((v / total) * 100)}%` : '0%');
  const heading = `Spend by ${DIM_NOUN[dim]}`;
  const span = `${monthLabelLong(PROGRAM.studyStart)} – ${monthLabelLong(LAST_ACTUAL)}`;

  return {
    label: `${heading}, study to date, ${span}`,
    heading,
    period: `Study to date · ${span}`,
    hasForecast: false,
    data,
    series: [
      {
        type: 'donut',
        angleKey: 'value',
        legendItemKey: 'name',
        fills: keys.map((k) => p.mark(k.color)),
        // Hairline in the surface colour separates the sectors.
        strokes: keys.map(() => c.surface),
        strokeWidth: 2,
        innerRadiusRatio: 0.62,
        innerLabels: [
          { text: moneyShort(total), fontSize: 22, fontWeight: 'bold', color: c.ink },
          { text: 'spent', fontSize: 14, color: c.subtle },
        ],
        sectorLabel: { enabled: false },
        calloutLabel: { enabled: false },
        tooltip: {
          renderer: ({ datum }: { datum: { name: string; value: number } }) => ({
            title: datum.name,
            data: [{ label: 'Spent', value: `${money(datum.value)} · ${share(datum.value)}` }],
          }),
        },
      },
    ],
    // Bottom, not right: beside the donut the discipline names truncated.
    options: { legend: { enabled: true, position: 'bottom', maxHeight: 120 } },
    table: {
      columns: [{ label: DIM_NOUN[dim][0].toUpperCase() + DIM_NOUN[dim].slice(1) }, { label: 'Spent to date', num: true }, { label: 'Share' }],
      rows: [...data.map((d) => [d.name, d.value, share(d.value)]), ['Total', total, total > 0 ? '100%' : '0%']],
    },
  };
}

/* ------------------------------------------------------------ contribution */

/**
 * One horizontal bar per program (or discipline), stacked by the agencies that paid
 * for it — DWR as one segment or one per division. `pct` normalizes each bar to 100%
 * of that program's spend, so it reads as each agency's share of the program.
 */
function buildContribution(rowDim: 'program' | 'discipline', unit: 'usd' | 'pct', split: boolean, p: ChartPalette, s: BudgetState): ChartBuild {
  const c = chrome(p);
  // crossTotals is agency → row key; turned around here to row key → agency.
  const cross = crossTotals(rowDim, { splitDivisions: split }, s);
  const byRow: Record<string, Record<string, number>> = {};
  for (const [a, byK] of Object.entries(cross)) for (const [k, v] of Object.entries(byK)) (byRow[k] ??= {})[a] = v;
  const rowTotal = (id: string) => Object.values(byRow[id] ?? {}).reduce((x, y) => x + y, 0);
  const rows = presentKeys(rowDim, keyDefs(rowDim, s), { all: Object.fromEntries(Object.keys(byRow).map((k) => [k, rowTotal(k)])) });
  const agencyTotals: Record<string, number> = {};
  for (const [a, byK] of Object.entries(cross)) agencyTotals[a] = Object.values(byK).reduce((x, y) => x + y, 0);
  const segs = presentKeys('agency', keyDefs('agency', s, split), { all: agencyTotals });

  const data = rows.map((r) => {
    const row: Record<string, unknown> = { row: r.label, total: Math.round(rowTotal(r.id)) };
    for (const a of segs) row[a.id] = Math.round(byRow[r.id]?.[a.id] ?? 0);
    return row;
  });

  const pctOf = (v: number, t: number) => (t > 0 ? `${Math.round((v / t) * 100)}%` : '0%');
  const series = segs.map((a) => ({
    type: 'bar',
    direction: 'horizontal',
    xKey: 'row',
    yKey: a.id,
    yName: a.label,
    stackGroup: 'contribution',
    ...(unit === 'pct' ? { normalizedTo: 100 } : {}),
    fill: p.mark(a.color),
    stroke: c.surface,
    strokeWidth: 1,
    tooltip: {
      renderer: ({ datum, yKey, title }: { datum: Record<string, number | string>; yKey: string; title?: string }) => ({
        heading: String(datum.row),
        title,
        data: [{ label: 'Spend', value: `${money(Number(datum[yKey] ?? 0))} · ${pctOf(Number(datum[yKey] ?? 0), Number(datum.total))} of ${datum.row}` }],
      }),
    },
  }));

  const noun = DIM_NOUN[rowDim];
  const heading = `Spend by ${noun} and agency`;
  const span = `${monthLabelLong(PROGRAM.studyStart)} – ${monthLabelLong(LAST_ACTUAL)}`;
  return {
    label: `${heading}, study to date${unit === 'pct' ? `, as each agency's share of the ${noun}` : ''}, ${span}`,
    heading,
    period: `Study to date · ${span}${unit === 'pct' ? ` · each agency's share of the ${noun}` : ''}`,
    hasForecast: false,
    data,
    series,
    options: {
      axes: {
        y: { type: 'category', position: 'left' },
        x: {
          type: 'number',
          position: 'bottom',
          ...(unit === 'pct' ? { max: 100, label: { formatter: ({ value }: { value: number }) => `${value}%` } } : { label: moneyAxis }),
        },
      },
      legend: { enabled: true, position: 'bottom', maxHeight: 120 },
    },
    table: {
      columns: [{ label: noun[0].toUpperCase() + noun.slice(1) }, ...segs.map((a) => ({ label: a.label, num: true })), { label: 'Total', num: true }],
      rows: rows.map((r) => [r.label, ...segs.map((a) => Math.round(byRow[r.id]?.[a.id] ?? 0)), Math.round(rowTotal(r.id))]),
    },
  };
}

/* ----------------------------------------------------------------- run-out */

function buildRunOut(p: ChartPalette, s: BudgetState): ChartBuild {
  const c = chrome(p);
  const colors = contractColors();
  const start = LAST_ACTUAL;
  const last = monthsBetween(start, PROGRAM.studyEnd);
  const rows = contractRows(s);

  const series: Record<string, unknown>[] = [];
  const runsOut: Record<string, unknown>[] = [];
  const ends: Record<string, unknown>[] = [];

  const tooltip = {
    renderer: ({ datum, title }: { datum: { x: number; y: number }; title?: string }) => ({
      heading: monthLabelLong(addMonths(start, Math.round(datum.x))),
      title,
      data: [{ label: 'Remaining', value: money(datum.y) }],
    }),
  };

  for (const r of rows) {
    const rem = Math.max(0, r.remaining);
    const endIdx = monthsBetween(start, r.end);
    const zeroX = r.avgMonthly > 0 ? rem / r.avgMonthly : Infinity;
    const stopX = Math.min(zeroX, endIdx, last);
    const pts: { x: number; y: number }[] = [];
    for (let i = 0; i <= Math.floor(stopX); i++) pts.push({ x: i, y: Math.round(Math.max(0, rem - r.avgMonthly * i)) });
    if (stopX % 1 !== 0) pts.push({ x: stopX, y: Math.round(Math.max(0, rem - r.avgMonthly * stopX)) });
    series.push({
      type: 'line',
      data: pts,
      xKey: 'x',
      yKey: 'y',
      yName: r.name,
      stroke: p.mark(colors[r.id] ?? OTHER_SLOT),
      strokeWidth: 2,
      marker: { enabled: false },
      tooltip,
    });
    if (zeroX < endIdx && zeroX <= last) {
      runsOut.push({ x: zeroX, y: 0, note: `${r.name} · ${r.runOut ? monthLabelLong(r.runOut) : ''}` });
    } else if (endIdx <= last) {
      ends.push({ x: endIdx, y: Math.round(Math.max(0, rem - r.avgMonthly * endIdx)), note: r.name });
    }
  }

  if (runsOut.length) {
    series.push({
      type: 'scatter',
      data: runsOut,
      xKey: 'x',
      yKey: 'y',
      yName: 'Runs out before it ends',
      labelKey: 'note',
      label: { enabled: true, placement: 'top', color: c.danger, fontWeight: 'bold' },
      fill: c.danger,
      stroke: c.danger,
      shape: 'circle',
      size: 8,
      tooltip: {
        renderer: ({ datum }: { datum: { note: string } }) => ({ title: 'Runs out before it ends', data: [{ label: 'Contract', value: datum.note }] }),
      },
    });
  }
  if (ends.length) {
    series.push({
      type: 'scatter',
      data: ends,
      xKey: 'x',
      yKey: 'y',
      yName: 'Contract ends',
      // A vertical tick: the end of the contract, not a data point.
      shape: ({ path, x, y, size }: { path: { moveTo(x: number, y: number): void; lineTo(x: number, y: number): void }; x: number; y: number; size: number }) => {
        path.moveTo(x, y - size / 2);
        path.lineTo(x, y + size / 2);
      },
      size: 14,
      fill: c.ink,
      stroke: c.ink,
      strokeWidth: 2,
      tooltip: {
        renderer: ({ datum }: { datum: { note: string; x: number } }) => ({
          title: 'Contract ends',
          data: [{ label: datum.note, value: monthLabelLong(addMonths(start, datum.x)) }],
        }),
      },
    });
  }

  // Quarterly ticks from the start month.
  const ticks = Array.from({ length: Math.floor(last / 3) + 1 }, (_, i) => i * 3);

  const table: ChartTable = {
    columns: [
      { label: 'Contract' },
      { label: `Remaining, ${monthLabelLong(start)}`, num: true },
      { label: 'Avg / month', num: true },
      { label: 'Money runs out' },
      { label: 'Contract end' },
      { label: 'Before contract end' },
    ],
    rows: rows.map((r) => [
      r.name,
      Math.round(r.remaining),
      Math.round(r.avgMonthly),
      r.runOut ? monthLabelLong(r.runOut) : 'Never',
      monthLabelLong(r.end),
      r.monthsShort > 0 ? `${r.monthsShort} mo early` : 'No',
    ]),
  };

  return {
    label: `Remaining contract balance from ${monthLabelLong(start)} at each contract's monthly average`,
    period: `${monthLabelLong(start)} – ${monthLabelLong(PROGRAM.studyEnd)} · at each contract's ${s.forecast.avgMonths}-month average`,
    hasForecast: false,
    data: [],
    series,
    options: {
      axes: {
        x: {
          type: 'number',
          position: 'bottom',
          min: 0,
          max: last,
          nice: false,
          interval: { values: ticks },
          label: { formatter: ({ value }: { value: number }) => monthLabel(addMonths(start, Math.round(value))) },
          gridLine: { enabled: false },
        },
        y: { type: 'number', position: 'left', min: 0, label: moneyAxis },
      },
      legend: { enabled: true, position: 'bottom' },
    },
    table,
  };
}
