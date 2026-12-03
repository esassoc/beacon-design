// GHG Emissions — Valley Water, Anderson Dam Seismic Retrofit (ADSRP).
//
// The data behind the Monitoring › GHG Emissions prototype: contractor daily reports
// turned into a construction-year emissions estimate, with every assumption kept.
// Model: the system model doc for Mitigation Measure GHG-2 (esa homebase,
// projects/beacon/tenants/valley-water/ghg/research.md). The math is the EIR's own:
//   grams = horsepower × load factor × hours × CO2 factor (g/bhp-hr); tons = grams ÷ 1,000,000
//
// EVERYTHING HERE IS INVENTED except the EIR figures (Table 3.9-7: 6,040 MT CO2e for
// EIR Year 1) and the method names. Contractors, people, units and report numbers are
// fictional. Factor values are ILLUSTRATIVE round numbers, not chosen factors: the method
// is an open question for Rincon, and every surface that shows a factor says so.
//
// Deterministic: no Math.random(), no Date.now().

import { withBase } from '../lib/base';

/* ── Types ─────────────────────────────────────────────────────────────── */

/** Where a term's value came from. Drives a piece's color in the equation strip. */
export type TermKind = 'known' | 'assumed' | 'missing' | 'result' | 'adjusted' | 'input';

export interface Term {
  value: string;
  /** Short label under the value: "hp", "load factor", "hours", "g/bhp-hr", "t CO2e". */
  label: string;
  kind: TermKind;
  /** Popover content: what the term is and where the value came from. */
  term?: string;
  definition?: string;
  source?: string;
}

/** An equation strip: terms joined by slim operator pieces. */
export type StripPart = Term | '×' | '=';

export type ReportStatus = 'needs-look' | 'ready' | 'locked';
export type UnitBasis = 'logged' | 'mobilized' | 'not-reported' | 'fuel-based';
export type Fuel = 'Diesel' | 'Renewable Diesel' | 'Hybrid' | 'Electric';

export interface Contractor {
  id: string;
  name: string;
  workArea: string;
}

export interface EquipmentUnit {
  id: string;
  /** Shown before the unit is in the inventory ("New"). */
  isNew?: boolean;
  type: string;
  contractorId: string;
  fuel: Fuel;
  /** null until the submittal or CARB DOORS supplies it. */
  horsepower: number | null;
  tier: string;
  factorSetId: string | null;
  onSiteFrom: string;
  /** Where the rated horsepower came from. */
  hpSource?: string;
  /** This source's own load factor or CO2 factor, in place of its factor set's. */
  lfOverride?: number;
  co2Override?: number;
  /** The standing rule when a daily report gives no hours or miles (an assumption id);
   *  absent means the line is left for review. */
  whenMissing?: string;
  /** Standing multipliers this source's equation carries (see MODIFIERS). */
  modifiers?: { id: string; value: number }[];
}

/* ── Method library: the shapes an equation can take ─────────────────────
   Maintained by the emissions specialist. A method is an ordered set of typed slots
   whose units multiply out to t CO2e; it lists the modifiers it allows. Modifiers are
   unitless multipliers, so adding one never breaks the units. The source picks the
   method and its standing modifiers; a daily line changes values, never structure. */
export type MethodId = 'hours' | 'miles' | 'fuel';
export interface MethodSlot {
  key: 'hp' | 'lf' | 'activity' | 'rate';
  label: string;
  name: string;
  unit: string;
}
export interface Method {
  id: MethodId;
  name: string;
  /** The factor set unit this method takes. */
  rateUnit: 'g/bhp-hr' | 'g/mi' | 'kg/gal';
  slots: MethodSlot[];
  /** Divide the product by this to reach metric tons. */
  divisor: number;
  modifiers: string[];
}
export const METHODS: Method[] = [
  {
    id: 'hours',
    name: 'Engine hours (off-road equipment)',
    rateUnit: 'g/bhp-hr',
    slots: [
      { key: 'hp', label: 'hp', name: 'Horsepower', unit: 'hp' },
      { key: 'lf', label: 'load factor', name: 'Load Factor', unit: '' },
      { key: 'activity', label: 'hours', name: 'Hours', unit: 'h' },
      { key: 'rate', label: 'g/bhp-hr', name: 'CO2 Factor', unit: 'g/bhp-hr' },
    ],
    divisor: 1_000_000,
    modifiers: ['renewable-diesel', 'deterioration', 'control', 'utilization'],
  },
  {
    id: 'miles',
    name: 'Miles driven (on-road vehicles)',
    rateUnit: 'g/mi',
    slots: [
      { key: 'activity', label: 'miles', name: 'Miles', unit: 'mi' },
      { key: 'rate', label: 'g/mi', name: 'CO2 Factor', unit: 'g/mi' },
    ],
    divisor: 1_000_000,
    modifiers: ['renewable-diesel'],
  },
  {
    id: 'fuel',
    name: 'Fuel used',
    rateUnit: 'kg/gal',
    slots: [
      { key: 'activity', label: 'gallons', name: 'Gallons', unit: 'gal' },
      { key: 'rate', label: 'kg/gal', name: 'CO2 Factor', unit: 'kg/gal' },
    ],
    divisor: 1_000,
    modifiers: ['renewable-diesel'],
  },
];
export const method = (id: MethodId) => METHODS.find((m) => m.id === id)!;

export interface Modifier {
  id: string;
  name: string;
  /** The short label under its value in a strip. */
  label: string;
  value: number;
  definition: string;
}
export const MODIFIERS: Modifier[] = [
  { id: 'renewable-diesel', name: 'Renewable Diesel Adjustment', label: 'renewable diesel', value: 0.85, definition: 'Share of fossil CO2 left when the unit burns renewable diesel. Illustrative value.' },
  { id: 'deterioration', name: 'Engine Deterioration', label: 'deterioration', value: 1.05, definition: 'Raises emissions for an engine past its rated hours. Illustrative value.' },
  { id: 'control', name: 'Emissions Control Device', label: 'control device', value: 0.9, definition: 'Reduction from a retrofit control device. Illustrative value.' },
  { id: 'utilization', name: 'Utilization', label: 'utilization', value: 0.9, definition: 'Share of reported hours the engine actually ran under load. Illustrative value.' },
];
export const modifier = (id: string) => MODIFIERS.find((m) => m.id === id) ?? null;

export interface FactorSet {
  id: string;
  name: string;
  fuel: Fuel;
  tier: string;
  /** g/bhp-hr, or g/mi for on-road. Illustrative. */
  co2: number;
  co2Unit: 'g/bhp-hr' | 'g/mi' | 'kg/gal';
  ch4: number;
  n2o: number;
  loadFactor: number | null;
  source: 'OFFROAD2017' | 'EMFAC2021' | 'EPA GHG Hub';
  version: number;
  setBy: string;
  setOn: string;
}

export interface Assumption {
  id: string;
  name: string;
  /** The situation that triggers it, read from a report line. */
  appliesWhen: string;
  /** The term it fills. */
  fills: 'Hours';
  /** The method as a strip of input pieces, e.g. 10 planned h/day × 0.9 utilization = 9.0 hours. */
  method: StripPart[];
  rule: string;
  why: string;
  setBy: string;
  effective: string;
  daysApplied: number;
  source: string;
  replaced?: { name: string; on: string; by: string };
}

/** One unit on one report: its strip and its basis. */
export interface ReportLine {
  unitId: string;
  basis: UnitBasis;
  /** The report text Beacon read for this unit; null when the report does not mention it. */
  reportText: string | null;
  assumptionId?: string;
  parts: StripPart[];
  /** Tons CO2e; null while a term is missing. */
  tons: number | null;
}

export interface DailyReport {
  id: string;
  date: string;
  dateLabel: string;
  contractorId: string;
  status: ReportStatus;
  units: number;
  assumed: string;
  tons: number;
  file: string;
  /** Present on the reports with a built detail page. */
  lines?: ReportLine[];
}

/* ── Page chrome ───────────────────────────────────────────────────────── */

/** Monitoring's links with GHG Emissions among them (AppShell sectionItems). */
export const MONITORING_NAV = [
  { id: 'mp-dashboard', label: 'Monitoring Portal', href: withBase('/prototypes/monitoring/dashboard') },
  { id: 'ghg-emissions', label: 'GHG Emissions', href: withBase('/prototypes/ghg-emissions') },
  { id: 'mp-data', label: 'Data', href: withBase('/prototypes/monitoring/data') },
];

/** The H1 glyph, in brand color: Lucide chart-column-decreasing, columns stepping down
 *  left to right (Andy, 2026-12-01: "charts/emissions… going down ltr"). */
export const CHART_DECREASING =
  '<path d="M13 17V9"/><path d="M18 17v-3"/><path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M8 17V5"/>';

/** Anderson Dam's components are construction years; each wears its identity mark (prod). */
export const YEAR_COMPONENTS = ['Year 0', 'Year 1', 'Year 2', 'Year 3'];
export const YEAR_MARKS: Record<string, { glyph: string; color: string; style: 'fill' }> = {
  'Year 0': { glyph: 'home', color: 'red', style: 'fill' },
  'Year 1': { glyph: 'sun', color: 'orange', style: 'fill' },
  'Year 2': { glyph: 'mountain', color: 'teal', style: 'fill' },
  'Year 3': { glyph: 'waves', color: 'blue', style: 'fill' },
};

/* ── Fixed facts ───────────────────────────────────────────────────────── */

export const PROJECT = {
  tenant: 'Valley Water',
  project: 'Anderson Dam Seismic Retrofit',
  component: 'Year 1',
  constructionYear: 'Year 1, 2027',
  eirYearEstimate: 6040,
  yearToDate: 42.9,
  pastSevenDays: 22.5,
  asOf: 'Jan 15, 2027',
  specialist: 'Rincon Consultants',
  method: 'OFFROAD2017 and EMFAC2021',
} as const;

export const CONTRACTORS: Contractor[] = [
  { id: 'ng', name: 'Northgate Constructors', workArea: 'Main Dam Embankment' },
  { id: 'gr', name: 'Granite-Ruiz JV', workArea: 'Spillway and Outlet Works' },
];
export const contractorName = (id: string) => CONTRACTORS.find((c) => c.id === id)?.name ?? id;

export const FACTOR_SETS: FactorSet[] = [
  { id: 'fs-dozer-300', name: 'Crawler Dozers, 300 to 600 hp', fuel: 'Diesel', tier: 'Tier 4 Final', co2: 530, co2Unit: 'g/bhp-hr', ch4: 0.021, n2o: 0.004, loadFactor: 0.43, source: 'OFFROAD2017', version: 1, setBy: 'R. Lin (Rincon)', setOn: 'Jan 4, 2027' },
  { id: 'fs-exc-175', name: 'Excavators, 175 to 300 hp', fuel: 'Diesel', tier: 'Tier 4 Final', co2: 530, co2Unit: 'g/bhp-hr', ch4: 0.021, n2o: 0.004, loadFactor: 0.38, source: 'OFFROAD2017', version: 1, setBy: 'R. Lin (Rincon)', setOn: 'Jan 4, 2027' },
  { id: 'fs-exc-300', name: 'Excavators, 300 to 600 hp', fuel: 'Renewable Diesel', tier: 'Tier 4 Final', co2: 530, co2Unit: 'g/bhp-hr', ch4: 0.021, n2o: 0.004, loadFactor: 0.38, source: 'OFFROAD2017', version: 1, setBy: 'R. Lin (Rincon)', setOn: 'Jan 4, 2027' },
  { id: 'fs-truck-600', name: 'Off-Highway Trucks, 600 to 750 hp', fuel: 'Diesel', tier: 'Tier 4 Final', co2: 530, co2Unit: 'g/bhp-hr', ch4: 0.021, n2o: 0.004, loadFactor: 0.38, source: 'OFFROAD2017', version: 1, setBy: 'R. Lin (Rincon)', setOn: 'Jan 4, 2027' },
  { id: 'fs-loader-300', name: 'Rubber Tired Loaders, 300 to 600 hp', fuel: 'Renewable Diesel', tier: 'Tier 4 Final', co2: 530, co2Unit: 'g/bhp-hr', ch4: 0.021, n2o: 0.004, loadFactor: 0.36, source: 'OFFROAD2017', version: 1, setBy: 'R. Lin (Rincon)', setOn: 'Jan 4, 2027' },
  { id: 'fs-crane-300', name: 'Cranes, 300 to 600 hp', fuel: 'Diesel', tier: 'Tier 4 Interim', co2: 530, co2Unit: 'g/bhp-hr', ch4: 0.021, n2o: 0.004, loadFactor: 0.29, source: 'OFFROAD2017', version: 1, setBy: 'R. Lin (Rincon)', setOn: 'Jan 4, 2027' },
  { id: 'fs-gen-75', name: 'Generator Sets, 75 to 100 hp', fuel: 'Diesel', tier: 'Tier 4 Final', co2: 568, co2Unit: 'g/bhp-hr', ch4: 0.023, n2o: 0.005, loadFactor: 0.74, source: 'OFFROAD2017', version: 1, setBy: 'R. Lin (Rincon)', setOn: 'Jan 13, 2027' },
  { id: 'fs-comp-175', name: 'Air Compressors, 175 to 300 hp', fuel: 'Hybrid', tier: 'Tier 4 Final', co2: 265, co2Unit: 'g/bhp-hr', ch4: 0.011, n2o: 0.002, loadFactor: 0.48, source: 'OFFROAD2017', version: 1, setBy: 'R. Lin (Rincon)', setOn: 'Jan 4, 2027' },
  { id: 'fs-watertruck', name: 'Water Trucks, heavy-duty', fuel: 'Diesel', tier: 'MY 2019', co2: 1780, co2Unit: 'g/mi', ch4: 0.005, n2o: 0.05, loadFactor: null, source: 'EMFAC2021', version: 1, setBy: 'R. Lin (Rincon)', setOn: 'Jan 4, 2027' },
  { id: 'fs-diesel-fuel', name: 'Diesel Fuel Combustion', fuel: 'Diesel', tier: '', co2: 10.21, co2Unit: 'kg/gal', ch4: 0.0004, n2o: 0.0001, loadFactor: null, source: 'EPA GHG Hub', version: 1, setBy: 'R. Lin (Rincon)', setOn: 'Jan 4, 2027' },
];
export const factorSet = (id: string | null) => FACTOR_SETS.find((f) => f.id === id) ?? null;
/** The method a factor set implies by its unit. */
export const methodForUnit = (unit: string | undefined): MethodId => (unit === 'g/mi' ? 'miles' : unit === 'kg/gal' ? 'fuel' : 'hours');
/** A modifier's term, for a strip. */
export const modifierTerm = (id: string, value: number, kind: Term['kind'] = 'known', source = 'Emission source'): Term => {
  const m = modifier(id);
  return { value: value.toFixed(2), label: m?.label ?? id, kind, term: m?.name ?? id, definition: m?.definition, source };
};

export const EQUIPMENT: EquipmentUnit[] = [
  { id: 'DZ-02', type: 'Medium Bulldozer', contractorId: 'ng', fuel: 'Diesel', horsepower: 354, tier: 'Tier 4 Final', factorSetId: 'fs-dozer-300', onSiteFrom: 'Jan 4, 2027', hpSource: 'Contractor submittal', whenMissing: 'mobilized' },
  { id: 'EX-04', type: 'Medium Excavator', contractorId: 'ng', fuel: 'Diesel', horsepower: 247, tier: 'Tier 4 Final', factorSetId: 'fs-exc-175', onSiteFrom: 'Jan 4, 2027', hpSource: 'Contractor submittal', whenMissing: 'mobilized' },
  { id: 'WT-01', type: 'Water Truck', contractorId: 'ng', fuel: 'Diesel', horsepower: 300, tier: 'MY 2019', factorSetId: 'fs-watertruck', onSiteFrom: 'Jan 4, 2027', hpSource: 'CARB DOORS', whenMissing: 'unreported' },
  { id: 'LD-05', type: 'Wheel Loader', contractorId: 'ng', fuel: 'Diesel', horsepower: 320, tier: 'Tier 4 Final', factorSetId: 'fs-loader-300', onSiteFrom: 'Jan 4, 2027' },
  { id: 'EX-07', type: 'Compact Excavator', contractorId: 'ng', fuel: 'Diesel', horsepower: 190, tier: 'Tier 4 Final', factorSetId: 'fs-exc-175', onSiteFrom: 'Jan 11, 2027' },
  { id: 'GN-01', isNew: true, type: 'Generator, 60 kW', contractorId: 'ng', fuel: 'Diesel', horsepower: null, tier: '', factorSetId: 'fs-gen-75', onSiteFrom: 'Jan 15, 2027' },
  { id: 'EX-11', type: 'Large Excavator', contractorId: 'gr', fuel: 'Renewable Diesel', horsepower: 505, tier: 'Tier 4 Final', factorSetId: 'fs-exc-300', onSiteFrom: 'Jan 4, 2027', hpSource: 'Contractor submittal', modifiers: [{ id: 'renewable-diesel', value: 0.85 }] },
  { id: 'HT-03', type: 'Off-Highway Haul Truck', contractorId: 'gr', fuel: 'Diesel', horsepower: 760, tier: 'Tier 4 Final', factorSetId: 'fs-truck-600', onSiteFrom: 'Jan 4, 2027' },
  { id: 'HT-04', type: 'Off-Highway Haul Truck', contractorId: 'gr', fuel: 'Diesel', horsepower: 760, tier: 'Tier 4 Final', factorSetId: 'fs-truck-600', onSiteFrom: 'Jan 4, 2027' },
  { id: 'LD-02', type: 'Wheel Loader', contractorId: 'gr', fuel: 'Renewable Diesel', horsepower: 350, tier: 'Tier 4 Final', factorSetId: 'fs-loader-300', onSiteFrom: 'Jan 4, 2027', modifiers: [{ id: 'renewable-diesel', value: 0.85 }] },
  { id: 'CR-01', type: 'Crawler Crane', contractorId: 'gr', fuel: 'Diesel', horsepower: 440, tier: 'Tier 4 Interim', factorSetId: 'fs-crane-300', onSiteFrom: 'Jan 6, 2027', hpSource: 'Manufacturer specification', lfOverride: 0.29, whenMissing: 'mobilized', modifiers: [{ id: 'deterioration', value: 1.05 }] },
  { id: 'VF-01', type: 'Ventilation Fan', contractorId: 'gr', fuel: 'Electric', horsepower: 150, tier: '', factorSetId: null, onSiteFrom: 'Jan 4, 2027' },
  { id: 'CP-02', type: 'Air Compressor', contractorId: 'gr', fuel: 'Hybrid', horsepower: 185, tier: 'Tier 4 Final', factorSetId: 'fs-comp-175', onSiteFrom: 'Jan 4, 2027' },
];
export const unit = (id: string) => EQUIPMENT.find((u) => u.id === id) ?? null;

/* ── Strip builders ────────────────────────────────────────────────────── */

const fmt = (n: number, d = 2) => n.toFixed(d);
/** grams = hp × LF × h × factor; tons = grams ÷ 1e6. */
export const tonsOf = (hp: number, lf: number, h: number, co2: number) => (hp * lf * h * co2) / 1_000_000;

const hpTerm = (hp: number | null): Term =>
  hp === null
    ? { value: '?', label: 'hp', kind: 'missing', term: 'Horsepower', definition: 'Rated engine power. Not in the inventory yet: add it from the contractor submittal or CARB DOORS.', source: 'Needed' }
    : { value: String(hp), label: 'hp', kind: 'known', term: 'Horsepower', definition: 'Rated engine power of this unit.', source: 'Equipment inventory' };
const lfTerm = (lf: number, set: string): Term => ({ value: fmt(lf), label: 'load factor', kind: 'known', term: 'Load Factor', definition: 'The share of rated horsepower an engine averages while it runs.', source: `CalEEMod default, ${set}` });
const co2Term = (co2: number, set: string): Term => ({ value: String(co2), label: 'g/bhp-hr', kind: 'known', term: 'CO2 Factor', definition: 'Grams of CO2 per brake horsepower-hour. Illustrative value.', source: `${set}, OFFROAD2017` });
const hoursLogged = (h: number): Term => ({ value: fmt(h, 1), label: 'hours', kind: 'known', term: 'Hours', definition: 'Engine run time for the day, from the daily report.', source: 'Daily report' });
const hoursAssumed = (h: number, assumption: string, why: string): Term => ({ value: h === 0 ? '0' : fmt(h, 1), label: 'hours', kind: 'assumed', term: 'Hours', definition: why, source: assumption });
const resultTerm = (t: number | null): Term => ({ value: t === null ? '—' : fmt(t), label: 't CO2e', kind: 'result', term: 'Emissions', definition: 'Horsepower × load factor × hours × CO2 factor, divided by 1,000,000 grams per metric ton.', source: 'Calculated by Beacon' });

export function strip(
  hp: number | null,
  lf: number,
  hours: Term,
  co2: number,
  setName: string,
  mods: { id: string; value: number }[] = [],
): { parts: StripPart[]; tons: number | null } {
  const h = Number(hours.value);
  const factor = mods.reduce((p, m) => p * m.value, 1);
  const tons = hp === null || Number.isNaN(h) ? null : tonsOf(hp, lf, h, co2) * factor;
  const modParts = mods.flatMap((m): StripPart[] => ['×', modifierTerm(m.id, m.value)]);
  return { parts: [hpTerm(hp), '×', lfTerm(lf, setName), '×', hours, '×', co2Term(co2, setName), ...modParts, '=', resultTerm(tons)], tons };
}

/* ── Assumptions (standing rules) ──────────────────────────────────────── */

const k = (value: string, label: string): Term => ({ value, label, kind: 'known' });
const a = (value: string, label: string): Term => ({ value, label, kind: 'assumed' });

export const ASSUMPTIONS: Assumption[] = [
  {
    id: 'mobilized',
    name: 'Mobilized, no hours',
    appliesWhen: 'Unit mobilized, no runtime given',
    fills: 'Hours',
    method: [k('10', 'planned h/day'), '×', k('0.9', 'utilization'), '=', a('9.0', 'hours')],
    rule: 'Planned hours × utilization, EIR Appendix E',
    why: "Matches the EIR's inputs, so actuals compare with Table 3.9-7",
    setBy: 'R. Lin (Rincon)',
    effective: 'Jan 14, 2027',
    daysApplied: 12,
    source: 'EIR Appendix E, Table 3',
    replaced: { name: 'Fixed 8 hours', on: 'Jan 14, 2027', by: 'R. Lin (Rincon)' },
  },
  {
    id: 'unreported',
    name: 'On site, not reported',
    appliesWhen: 'Unit on site, missing from the report',
    fills: 'Hours',
    method: [k('Idle', 'status'), '=', a('0', 'hours')],
    rule: 'Idle, zero engine hours',
    why: 'A unit the report leaves out did not run that day',
    setBy: 'R. Lin (Rincon)',
    effective: 'Jan 4, 2027',
    daysApplied: 9,
    source: 'Counted idle',
  },
  {
    id: 'fuel-split',
    name: 'Fuel split',
    appliesWhen: 'One delivery served several units',
    fills: 'Hours',
    method: [k('gallons', 'delivery'), '×', k('hp × days', 'share'), '=', a('hours', 'per unit')],
    rule: 'Split by horsepower × days on site',
    why: 'Shares a delivery in proportion to how much each unit could burn',
    setBy: 'R. Lin (Rincon)',
    effective: 'Jan 4, 2027',
    daysApplied: 3,
    source: 'Fuel deliveries',
  },
  {
    id: 'hp-unknown',
    name: 'Horsepower unknown',
    appliesWhen: 'Unit not yet in the inventory',
    fills: 'Hours',
    method: [k('?', 'hp'), '=', a('not counted', 'until added')],
    rule: 'Not counted until horsepower is added',
    why: 'A ton figure without horsepower would be a guess',
    setBy: 'M. Ochoa (Valley Water)',
    effective: 'Jan 4, 2027',
    daysApplied: 1,
    source: 'Equipment inventory',
  },
];
export const assumption = (id: string) => ASSUMPTIONS.find((x) => x.id === id) ?? null;

/** The rule Nick creates from DR-0115's generator line. Saved, it applies at once (no approval step). */
export const FULL_SHIFT_DRAFT: Assumption = {
  id: 'full-shift',
  name: 'Full shift',
  appliesWhen: 'The report says the unit ran the full shift',
  fills: 'Hours',
  method: [k('7:00 to 17:30', 'shift, report header'), '=', a('10.5', 'hours')],
  rule: 'Shift length from the report header',
  why: 'The report header gives the shift; a full shift means the unit ran all of it',
  setBy: 'You',
  effective: 'Jan 15, 2027',
  daysApplied: 2,
  source: 'DR-0115 header',
};

/** Inputs a rule's method can be built from (the builder palette). */
export const METHOD_INPUTS: { value: string; label: string; id: string }[] = [
  { id: 'shift', value: 'Shift length', label: 'report header' },
  { id: 'planned', value: 'Planned hours/day', label: 'EIR Table 3' },
  { id: 'utilization', value: 'Utilization', label: 'EIR Table 3' },
  { id: 'fixed', value: 'Fixed value', label: 'you enter' },
  { id: 'zero', value: 'Zero', label: 'idle' },
  { id: 'fuel', value: 'Fuel split', label: 'fuel deliveries' },
];

/** Where a draft rule would apply, shown before saving. */
export const FULL_SHIFT_MATCHES = [
  { date: 'Jan 15, 2027', unitId: 'GN-01', report: 'DR-0115', effect: '10.5 h  ·  counts once horsepower is added' },
  { date: 'Jan 11, 2027', unitId: 'LD-02', report: 'DR-2211', effect: '10.5 h  ·  +0.6 t' },
];

/** Where an existing rule is used (the assumption panel's Used On list). */
export const USED_ON: Record<string, { date: string; unitId: string; report: string; value: string }[]> = {
  mobilized: [
    { date: 'Jan 15, 2027', unitId: 'EX-04', report: 'DR-0115', value: '9.0 h' },
    { date: 'Jan 14, 2027', unitId: 'EX-11', report: 'DR-2214', value: '9.0 h' },
    { date: 'Jan 12, 2027', unitId: 'HT-03', report: 'DR-2212', value: '9.0 h' },
    { date: 'Jan 12, 2027', unitId: 'HT-04', report: 'DR-2212', value: '9.0 h' },
    { date: 'Jan 11, 2027', unitId: 'CR-01', report: 'DR-2211', value: '9.0 h' },
    { date: 'Jan 8, 2027', unitId: 'LD-02', report: 'DR-2208', value: '9.0 h' },
  ],
  unreported: [
    { date: 'Jan 15, 2027', unitId: 'WT-01', report: 'DR-0115', value: '0 h' },
    { date: 'Jan 13, 2027', unitId: 'WT-01', report: 'DR-0113', value: '0 h' },
  ],
};

/* ── DR-0115, the report the flow runs on ─────────────────────────────── */

const dz = strip(354, 0.43, hoursLogged(7.5), 530, 'crawler dozers');
const ex = strip(247, 0.38, hoursAssumed(9, 'Mobilized, no hours', 'Engine run time for the day. The report lists the excavator as mobilized with no hours.'), 530, 'excavators');
// The water truck is on-road: miles × grams per mile (EMFAC), not the off-road formula.
const wt: { parts: StripPart[]; tons: number | null } = {
  parts: [
    { value: '0', label: 'miles', kind: 'assumed', term: 'Miles', definition: 'Miles driven for the day. The water truck is on site but the report does not mention it.', source: 'On site, not reported' },
    '×',
    { value: '1,780', label: 'g/mi', kind: 'known', term: 'CO2 Factor', definition: 'Grams of CO2 per mile for a heavy-duty water truck. Illustrative value.', source: 'Water trucks, EMFAC2021' },
    '=',
    resultTerm(0),
  ],
  tons: 0,
};
const gn = strip(null, 0.74, { value: '?', label: 'hours', kind: 'missing', term: 'Hours', definition: 'The report says the generator "ran full shift". No assumption covers that yet.', source: 'Needed' }, 568, 'generator sets');

export const DR_0115_LINES: ReportLine[] = [
  { unitId: 'DZ-02', basis: 'logged', reportText: 'Cat D6 dozer, unit DZ-02: 7.5 hours, excavation and spreading.', parts: dz.parts, tons: dz.tons },
  { unitId: 'EX-04', basis: 'mobilized', reportText: 'Cat 336 excavator, unit EX-04: mobilized, on standby pending survey.', assumptionId: 'mobilized', parts: ex.parts, tons: ex.tons },
  { unitId: 'WT-01', basis: 'not-reported', reportText: null, assumptionId: 'unreported', parts: wt.parts, tons: wt.tons },
  { unitId: 'GN-01', basis: 'logged', reportText: '60 kW portable generator (light plant at the spillway): ran full shift.', parts: gn.parts, tons: gn.tons },
];

/** The generator's hours once the Full shift rule exists (the flow's end state). */
export const GN_HOURS_FULL_SHIFT: Term = hoursAssumed(10.5, 'Full shift', 'Engine run time for the day. The report says the generator ran the full shift, 7:00 to 17:30.');

/** The source document, as Beacon read it. Highlighted spans carry the unit they fed. */
export const DR_0115_DOCUMENT = {
  file: 'DR-0115_Northgate_2027-01-15.pdf',
  pages: 2,
  letterhead: 'NORTHGATE CONSTRUCTORS',
  title: 'Daily Construction Report No. 0115',
  header: 'Anderson Dam Seismic Retrofit Project, Main Dam Embankment. Date: January 15, 2027. Shift: 7:00 to 17:30. Weather: clear, 48°F.',
  work: 'Stage 2 embankment excavation, stations 14+00 to 16+50. Excavated material hauled to Stockpile B. Dewatering pumps checked.',
  equipment: [
    { unitId: 'DZ-02', text: 'Cat D6 dozer, unit DZ-02: 7.5 hours, excavation and spreading.' },
    { unitId: 'EX-04', text: 'Cat 336 excavator, unit EX-04: mobilized, on standby pending survey.' },
    { unitId: 'GN-01', isNew: true, text: '60 kW portable generator (light plant at the spillway): ran full shift.' },
  ],
  personnel: '14 on site, including 2 Valley Water inspectors. No incidents or spills reported.',
  signoff: 'Submitted by R. Alvarez, Superintendent',
};

/* ── Daily reports queue ──────────────────────────────────────────────── */

const reportHref = (id: string) => withBase(`/prototypes/ghg-emissions/reports/${id.toLowerCase()}`);

const R = (id: string, date: string, dateLabel: string, contractorId: string, status: ReportStatus, units: number, assumed: string, tons: number): DailyReport => ({
  id, date, dateLabel, contractorId, status, units, assumed, tons, file: `${id}.pdf`,
});

export const DAILY_REPORTS: DailyReport[] = [
  // Its total is the sum of its counted lines, so the queue, the header and the Total row agree.
  { ...R('DR-0115', '2027-01-15', 'Jan 15, 2027', 'ng', 'needs-look', 4, '2', Math.round(DR_0115_LINES.reduce((s, l) => s + (l.tons ?? 0), 0) * 100) / 100), file: DR_0115_DOCUMENT.file, lines: DR_0115_LINES },
  R('DR-2215', '2027-01-15', 'Jan 15, 2027', 'gr', 'ready', 6, '1', 3.42),
  R('DR-0114', '2027-01-14', 'Jan 14, 2027', 'ng', 'locked', 4, '—', 1.18),
  R('DR-2214', '2027-01-14', 'Jan 14, 2027', 'gr', 'locked', 6, '1', 3.87),
  R('DR-0113', '2027-01-13', 'Jan 13, 2027', 'ng', 'locked', 3, '—', 0.98),
  R('DR-2213', '2027-01-13', 'Jan 13, 2027', 'gr', 'locked', 6, '—', 2.94),
  R('DR-0112', '2027-01-12', 'Jan 12, 2027', 'ng', 'locked', 4, '—', 1.04),
  R('DR-2212', '2027-01-12', 'Jan 12, 2027', 'gr', 'locked', 6, '2', 3.56),
  R('DR-0111', '2027-01-11', 'Jan 11, 2027', 'ng', 'locked', 4, 'Fuel-based', 1.12),
  R('DR-2211', '2027-01-11', 'Jan 11, 2027', 'gr', 'locked', 6, '—', 3.31),
  R('DR-2208', '2027-01-08', 'Jan 8, 2027', 'gr', 'locked', 6, '—', 3.02),
  R('DR-0108', '2027-01-08', 'Jan 8, 2027', 'ng', 'locked', 3, '—', 0.91),
];
export const reportLink = reportHref;

/**
 * Lines for a report without hand-built ones: the contractor's off-road units with a
 * horsepower and a factor set, each logged, hours solved so the lines sum to the
 * report's tons (equal shares). Deterministic.
 */
export function linesFor(report: DailyReport): ReportLine[] {
  if (report.lines) return report.lines;
  const units = EQUIPMENT.filter(
    (u) => u.contractorId === report.contractorId && !u.isNew && u.horsepower !== null && factorSet(u.factorSetId)?.co2Unit === 'g/bhp-hr',
  ).slice(0, report.units);
  const share = report.tons / Math.max(units.length, 1);
  return units.map((u) => {
    const fs = factorSet(u.factorSetId)!;
    // The source's standing equation: its own values where it has them, and its modifiers.
    const lf = u.lfOverride ?? fs.loadFactor ?? 0.4;
    const co2 = u.co2Override ?? fs.co2;
    const mods = u.modifiers ?? [];
    const factor = mods.reduce((p, m) => p * m.value, 1);
    const hours = Math.round(((share * 1_000_000) / (u.horsepower! * lf * co2 * factor)) * 10) / 10;
    const s = strip(u.horsepower, lf, hoursLogged(hours), co2, fs.name.split(',')[0].toLowerCase(), mods);
    return { unitId: u.id, basis: 'logged' as UnitBasis, reportText: `${u.type}, unit ${u.id}: ${hours.toFixed(1)} hours.`, parts: s.parts, tons: s.tons };
  });
}

/** The assumptions and factor sets a report's lines use, by name: the Daily Reports
 *  grid filters on them, and an assumption's "View All" link lands there. */
export function reportUses(report: DailyReport): { assumptions: string[]; factorSets: string[] } {
  const lines = linesFor(report);
  const assumptionIds = new Set<string>(lines.map((l) => l.assumptionId).filter((x): x is string => !!x));
  for (const [id, uses] of Object.entries(USED_ON)) if (uses.some((u) => u.report === report.id)) assumptionIds.add(id);
  const factorSetIds = new Set(lines.map((l) => unit(l.unitId)?.factorSetId).filter((x): x is string => !!x));
  return {
    assumptions: [...assumptionIds].map((id) => ASSUMPTIONS.find((a) => a.id === id)?.name ?? id),
    factorSets: [...factorSetIds].map((id) => factorSet(id)?.name ?? id),
  };
}

/** The report page's Details card: everything about the report as a record. */
export interface ReportDetails {
  contractor: string;
  workArea: string;
  date: string;
  shift: string;
  submittedBy: string;
  received: string;
  file: string;
  finalizedBy?: string;
  finalizedOn?: string;
}

const SUBMITTERS: Record<string, string> = {
  ng: 'R. Alvarez, Superintendent',
  gr: 'T. Okafor, Site Manager',
};
const RECEIVED: Record<string, string> = { 'DR-0115': '4:52 PM', 'DR-2215': '5:10 PM' };

/** Day after a report's date, for its sign-off ("Jan 16, 2027"). Deterministic. */
const nextDayLabel = (iso: string) => {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
};

export function reportDetails(r: DailyReport): ReportDetails {
  const c = CONTRACTORS.find((x) => x.id === r.contractorId);
  return {
    contractor: c?.name ?? r.contractorId,
    workArea: c?.workArea ?? '',
    date: r.dateLabel,
    shift: '7:00 to 17:30',
    submittedBy: SUBMITTERS[r.contractorId] ?? '',
    received: `${r.dateLabel}, ${RECEIVED[r.id] ?? (r.contractorId === 'ng' ? '4:45 PM' : '5:20 PM')}`,
    file: r.file,
    ...(r.status === 'locked' ? { finalizedBy: 'M. Ochoa (Valley Water)', finalizedOn: nextDayLabel(r.date) } : {}),
  };
}

export const STATUS_LABEL: Record<ReportStatus, string> = { 'needs-look': 'Needs Review', ready: 'Ready to Finalize', locked: 'Finalized' };
export const BASIS_LABEL: Record<UnitBasis, string> = { logged: 'Logged', mobilized: 'Mobilized', 'not-reported': 'Not Reported', 'fuel-based': 'Fuel-based' };

/* ── Year summary ─────────────────────────────────────────────────────── */

export const BASIS_SHARE = [
  { key: 'logged', label: 'Logged', tons: 35.1 },
  { key: 'assumed', label: 'Assumed', tons: 5.6 },
  { key: 'fuel', label: 'Fuel-based', tons: 2.2 },
] as const;

export const WORK_AREAS = [
  { name: 'Spillway and Outlet Works', who: 'Granite-Ruiz JV', parts: [27.4, 4.2, 1.4], total: '33.0 t', note: '77%' },
  { name: 'Main Dam Embankment', who: 'Northgate Constructors', parts: [7.7, 1.4, 0.8], total: '9.9 t', note: '23%' },
  { name: 'Ogier Ponds', who: 'Not started', parts: null, total: '—', note: 'Begins EIR Year 6' },
  { name: 'North Channel and Live Oak Maintenance', who: 'No reports received', parts: null, total: '—', note: 'Included under GHG-2' },
];

/* ── Activity ─────────────────────────────────────────────────────────── */

export interface ActivityEvent {
  id: string;
  /** Unit, report or rule the event is about; isRule renders the neutral badge. */
  isRule?: boolean;
  type: string;
  detail: string;
  meta: string;
  status?: { label: string; tone: 'warning' | 'info' };
  quote?: string;
  href?: string;
}

export const ACTIVITY: { date: string; events: ActivityEvent[] }[] = [
  {
    date: 'Jan 15, 2027',
    events: [
      { id: 'DR-2215', type: 'Report received', detail: 'Granite-Ruiz JV  ·  6 sources  ·  1 assumed', meta: '5:10 PM', status: { label: 'Ready to Finalize', tone: 'info' }, href: reportHref('DR-2215') },
      { id: 'GN-01', type: 'Unit added', detail: 'Generator, 60 kW  ·  from DR-0115', meta: '4:53 PM', status: { label: 'Incomplete', tone: 'warning' } },
      { id: 'DR-0115', type: 'Report received', detail: 'Northgate Constructors  ·  4 sources  ·  2 assumed', meta: '4:52 PM', status: { label: 'Needs Review', tone: 'warning' }, href: reportHref('DR-0115') },
    ],
  },
  {
    date: 'Jan 14, 2027',
    events: [
      { id: 'DR-2214', type: 'Report finalized', detail: 'Granite-Ruiz JV  ·  3.87 t', meta: 'M. Ochoa (Valley Water)' },
      { id: 'DR-0114', type: 'Report finalized', detail: 'Northgate Constructors  ·  1.18 t', meta: 'M. Ochoa (Valley Water)' },
      { id: 'Mobilized, no hours', isRule: true, type: 'Assumption changed', detail: '8 h  →  planned hours × utilization  ·  +0.4 t, 12 days', meta: 'R. Lin (Rincon)', quote: '“Matches the EIR’s own inputs, so actuals compare with Table 3.9-7.”' },
    ],
  },
  {
    date: 'Jan 13, 2027',
    events: [
      { id: 'DR-2213', type: 'Report finalized', detail: 'Granite-Ruiz JV  ·  2.94 t', meta: 'M. Ochoa (Valley Water)' },
      { id: 'Generator Sets, 75 to 100 hp', isRule: true, type: 'Factor set added', detail: 'OFFROAD2017  ·  CO2 568 g/bhp-hr', meta: 'R. Lin (Rincon)' },
    ],
  },
];
