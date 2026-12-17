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
export type Fuel = 'Diesel' | 'Renewable Diesel' | 'Hybrid' | 'Electric' | 'Hydrogen' | 'Gasoline';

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
  /** A fuel factor set that replaces the class set's CO2 factor (renewable diesel,
   *  zero emission). The class set's diesel factor then becomes the BASELINE: what
   *  conventional diesel would have emitted, so the difference is the reduction
   *  (mitigation measure GHG-1; Valley Water, 2026-12-03). */
  fuelSetId?: string;
  /** The equation's method when it is not implied by the factor set (on-road trips,
   *  worker commutes). */
  method?: MethodId;
  /** The standing distance per trip or per worker, for on-road methods. */
  distance?: number;
  /** Where that distance comes from (an EIR assumption, a route). */
  distanceSource?: string;
}

/* ── Method library: the shapes an equation can take ─────────────────────
   Maintained by the emissions specialist. A method is an ordered set of typed slots
   whose units multiply out to t CO2e; it lists the modifiers it allows. Modifiers are
   unitless multipliers, so adding one never breaks the units. The source picks the
   method and its standing modifiers; a daily line changes values, never structure. */
export type MethodId = 'hours' | 'miles' | 'fuel' | 'trips' | 'commute';
export interface MethodSlot {
  key: 'hp' | 'lf' | 'activity' | 'distance' | 'rate';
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
    modifiers: ['deterioration', 'control', 'utilization'],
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
    modifiers: [],
  },
  {
    // Haul trucks and the worker shuttle: trips counted at check-in, each at a trip
    // length (logged when the specs require it, else the EIR's).
    id: 'trips',
    name: 'Trips (haul trucks, shuttle)',
    rateUnit: 'g/mi',
    slots: [
      { key: 'activity', label: 'trips', name: 'Trips', unit: 'trips' },
      { key: 'distance', label: 'mi/trip', name: 'Trip Length', unit: 'mi' },
      { key: 'rate', label: 'g/mi', name: 'CO2 Factor', unit: 'g/mi' },
    ],
    divisor: 1_000_000,
    modifiers: [],
  },
  {
    // Worker commutes: headcount is the only daily input; the round trip per worker
    // comes from the EIR (or CARB and NPFAC defaults).
    id: 'commute',
    name: 'Worker commutes (headcount)',
    rateUnit: 'g/mi',
    slots: [
      { key: 'activity', label: 'workers', name: 'Workers', unit: 'workers' },
      { key: 'distance', label: 'mi/worker', name: 'Round Trip', unit: 'mi' },
      { key: 'rate', label: 'g/mi', name: 'CO2 Factor', unit: 'g/mi' },
    ],
    divisor: 1_000_000,
    modifiers: [],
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
    modifiers: [],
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
  source: 'OFFROAD2017' | 'EMFAC2021' | 'EPA GHG Hub' | 'Rincon feasibility draft';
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
  /** The line as a composition, when its shape is not engine hours or miles (on-road
   *  trips, worker commutes). The report table reads it as is. */
  composition?: {
    unitId: string;
    measure: MethodId;
    factorSetId: string | null;
    hp: { value: number | null; how: string };
    lf: { value: number | null; how: string };
    activity: { value: number | null; how: string; assumptionId?: string };
    distance?: { value: number | null; how: string };
    rate: { value: number | null; how: string };
    modifiers?: { id: string; value: number; how?: string }[];
  };
}

/** What kind of source document a report row is. Daily reports stream in; the others
 *  are uploaded as they arrive (Valley Water, 2026-12-03). */
export type DocType = 'Daily Report' | 'Haul Truck Log' | 'Headcount Sheet';

export interface DailyReport {
  id: string;
  docType?: DocType;
  /** For a document covering several days: "Jan 11 to 15, 2027". */
  period?: string;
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

/* ── GHG settings: which of the project's components the GHG tool tracks ──
   A project carries every component it has (construction years and civil works alike);
   the tenant admin marks the few the GHG tool reports on, and sets each one's targets.
   Untracked components stay in the project; they only stay out of the GHG views. Valley
   Water's component label is "Year", so the settings card speaks in years even where a
   component is a civil work (slice 5 of the GHG epic; Jamie, 2026-12-17). */

/** The tenant's term for a component (Terminology settings). */
export const COMPONENT_TERM = { singular: 'Year', plural: 'Years' } as const;

/** Where a target came from, so it stays traceable to the EIR. */
export type EirSource =
  | { kind: 'document'; documentId: string; page: string }
  | { kind: 'note'; note: string };

/** Project source documents a target can cite (the project's Source Documents). */
export const EIR_DOCUMENTS = [
  { id: 'feir', title: 'Anderson Dam Seismic Retrofit Project Final EIR' },
  { id: 'feir-app-e', title: 'Final EIR Appendix E, Air Quality and GHG Calculations' },
  { id: 'mmrp', title: 'Mitigation Monitoring and Reporting Program' },
  { id: 'rincon-memo', title: 'Rincon GHG Reduction Feasibility Memo (draft)' },
] as const;
export const eirDocumentTitle = (id: string) => EIR_DOCUMENTS.find((d) => d.id === id)?.title ?? id;

export interface GhgComponent {
  id: string;
  name: string;
  /** Month labels; null when the component has no dates set. */
  start: string | null;
  end: string | null;
  tracked: boolean;
  /** EIR estimate, t CO2e; null until set. */
  eir: number | null;
  /** Offset credits purchased, t CO2e; null until set. */
  credits: number | null;
  eirSource?: EirSource;
  /** Reports filed under the component; stopping tracking keeps them. */
  reports: number;
}

const C = (id: string, name: string, start: string | null, end: string | null, extra: Partial<GhgComponent> = {}): GhgComponent => ({
  id, name, start, end, tracked: false, eir: null, credits: null, reports: 0, ...extra,
});

/** Anderson Dam's 18 components, in the project's own order. Four are tracked: three
 *  with targets, one (Year 3) still waiting on them. */
export const GHG_COMPONENTS: GhgComponent[] = [
  C('year-0', 'Year 0', 'Jan 2026', 'Dec 2026', {
    tracked: true, eir: 2180, credits: 2200, reports: 212,
    eirSource: { kind: 'note', note: 'Pre-construction year, not in the EIR tables. Rincon estimate from the early-works schedule, Nov 2025.' },
  }),
  C('year-1', 'Year 1', 'Jan 2027', 'Dec 2027', {
    tracked: true, eir: 6040, credits: 6000, reports: 14,
    eirSource: { kind: 'document', documentId: 'feir', page: '3.9-41, Table 3.9-7' },
  }),
  C('year-2', 'Year 2', 'Jan 2028', 'Dec 2028', {
    tracked: true, eir: 7450, credits: 7400,
    eirSource: { kind: 'document', documentId: 'feir', page: '3.9-41, Table 3.9-7' },
  }),
  C('year-3', 'Year 3', 'Jan 2029', 'Dec 2029', { tracked: true }),
  C('year-4', 'Year 4', 'Jan 2030', 'Dec 2030'),
  C('year-5', 'Year 5', 'Jan 2031', 'Dec 2031'),
  C('year-6', 'Year 6', 'Jan 2032', 'Dec 2032'),
  C('year-7', 'Year 7', 'Jan 2033', 'Dec 2033'),
  C('year-8', 'Year 8', 'Jan 2034', 'Dec 2034'),
  C('spillway', 'Spillway', 'Mar 2027', 'Oct 2029'),
  C('outlet-works', 'Outlet works', 'Jan 2027', 'Dec 2028'),
  C('main-embankment', 'Main dam embankment', 'Jun 2028', 'Nov 2032'),
  C('pipeline-relocation', 'Pipeline relocation', null, null),
  C('ogier-ponds', 'Ogier Ponds', 'Apr 2031', 'Dec 2033'),
  C('staging-area', 'Staging area', 'Jan 2026', 'Dec 2034'),
  C('access-road', 'Access road', null, null),
  C('borrow-area', 'Borrow area', 'Sep 2027', 'Dec 2030'),
  C('utility-relocation', 'Utility relocation', null, null),
];
export const ghgComponent = (name: string) => GHG_COMPONENTS.find((c) => c.name === name) ?? null;
/** "Jan 2027 to Dec 2027", or null when the component has no dates. */
export const componentDates = (c: Pick<GhgComponent, 'start' | 'end'>) =>
  c.start && c.end ? `${c.start} to ${c.end}` : c.start ?? c.end ?? null;
export const GHG_SETTINGS_HREF = withBase('/prototypes/ghg-emissions/settings');

/** The GHG page's year selector lists only the tracked components (the picker itself
 *  stays standard; it has no "track another" item). Each wears its identity mark (prod). */
export const YEAR_COMPONENTS = GHG_COMPONENTS.filter((c) => c.tracked).map((c) => c.name);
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
  { id: 'fs-fan-100', name: 'Ventilation Fans, 100 to 175 hp', fuel: 'Diesel', tier: 'Tier 4 Final', co2: 530, co2Unit: 'g/bhp-hr', ch4: 0.021, n2o: 0.004, loadFactor: 0.43, source: 'OFFROAD2017', version: 1, setBy: 'R. Lin (Rincon)', setOn: 'Jan 4, 2027' },
  // Fuel sets: they replace a class set's CO2 factor, and the class set's diesel factor
  // becomes the baseline. Renewable diesel per Rincon's draft feasibility report (about
  // a 98 to 99 percent cut in fossil CO2 against conventional diesel); electric and
  // hydrogen count as zero for now (no charging on site).
  { id: 'fs-fuel-rd', name: 'Renewable Diesel', fuel: 'Renewable Diesel', tier: '', co2: 8, co2Unit: 'g/bhp-hr', ch4: 0.021, n2o: 0.004, loadFactor: null, source: 'Rincon feasibility draft', version: 1, setBy: 'R. Lin (Rincon)', setOn: 'Dec 3, 2026' },
  { id: 'fs-fuel-zero', name: 'Zero Emission (electric, hydrogen)', fuel: 'Electric', tier: '', co2: 0, co2Unit: 'g/bhp-hr', ch4: 0, n2o: 0, loadFactor: null, source: 'Rincon feasibility draft', version: 1, setBy: 'R. Lin (Rincon)', setOn: 'Dec 3, 2026' },
  // On-road classes (EMFAC2021, illustrative).
  { id: 'fs-hhdt', name: 'Haul Trucks, heavy-heavy duty', fuel: 'Diesel', tier: 'MY 2020', co2: 1650, co2Unit: 'g/mi', ch4: 0.005, n2o: 0.05, loadFactor: null, source: 'EMFAC2021', version: 1, setBy: 'R. Lin (Rincon)', setOn: 'Jan 4, 2027' },
  { id: 'fs-ldv', name: 'Passenger Vehicles, light duty', fuel: 'Gasoline', tier: 'Fleet mix', co2: 330, co2Unit: 'g/mi', ch4: 0.01, n2o: 0.01, loadFactor: null, source: 'EMFAC2021', version: 1, setBy: 'R. Lin (Rincon)', setOn: 'Jan 4, 2027' },
  { id: 'fs-bus', name: 'Shuttle Buses, diesel', fuel: 'Diesel', tier: 'MY 2022', co2: 1300, co2Unit: 'g/mi', ch4: 0.005, n2o: 0.04, loadFactor: null, source: 'EMFAC2021', version: 1, setBy: 'R. Lin (Rincon)', setOn: 'Jan 4, 2027' },
];
export const factorSet = (id: string | null) => FACTOR_SETS.find((f) => f.id === id) ?? null;
/** The CO2 factor a source burns at: its fuel set's, else its class set's. */
export const co2For = (u: { factorSetId: string | null; fuelSetId?: string; co2Override?: number }) =>
  u.co2Override ?? factorSet(u.fuelSetId ?? null)?.co2 ?? factorSet(u.factorSetId)?.co2 ?? null;
/** The conventional diesel factor a source is compared against, when it burns another fuel. */
export const baselineFor = (u: { factorSetId: string | null; fuelSetId?: string }) =>
  u.fuelSetId ? factorSet(u.factorSetId)?.co2 ?? null : null;
/** The method a factor set implies by its unit. */
export const methodForUnit = (unit: string | undefined): MethodId => (unit === 'g/mi' ? 'miles' : unit === 'kg/gal' ? 'fuel' : 'hours');
/** A source's method: its own when set (on-road trips, commutes), else its factor set's. */
export const methodOfUnit = (u: { method?: MethodId; factorSetId: string | null }) => u.method ?? methodForUnit(factorSet(u.factorSetId)?.co2Unit);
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
  { id: 'EX-11', type: 'Large Excavator', contractorId: 'gr', fuel: 'Renewable Diesel', horsepower: 505, tier: 'Tier 4 Final', factorSetId: 'fs-exc-300', fuelSetId: 'fs-fuel-rd', onSiteFrom: 'Jan 4, 2027', hpSource: 'Contractor submittal' },
  { id: 'HT-03', type: 'Off-Highway Haul Truck', contractorId: 'gr', fuel: 'Diesel', horsepower: 760, tier: 'Tier 4 Final', factorSetId: 'fs-truck-600', onSiteFrom: 'Jan 4, 2027' },
  { id: 'HT-04', type: 'Off-Highway Haul Truck', contractorId: 'gr', fuel: 'Diesel', horsepower: 760, tier: 'Tier 4 Final', factorSetId: 'fs-truck-600', onSiteFrom: 'Jan 4, 2027' },
  { id: 'LD-02', type: 'Wheel Loader', contractorId: 'gr', fuel: 'Renewable Diesel', horsepower: 350, tier: 'Tier 4 Final', factorSetId: 'fs-loader-300', fuelSetId: 'fs-fuel-rd', onSiteFrom: 'Jan 4, 2027' },
  { id: 'CR-01', type: 'Crawler Crane', contractorId: 'gr', fuel: 'Diesel', horsepower: 440, tier: 'Tier 4 Interim', factorSetId: 'fs-crane-300', onSiteFrom: 'Jan 6, 2027', hpSource: 'Manufacturer specification', lfOverride: 0.29, whenMissing: 'mobilized', modifiers: [{ id: 'deterioration', value: 1.05 }] },
  { id: 'VF-01', type: 'Ventilation Fan', contractorId: 'gr', fuel: 'Electric', horsepower: 150, tier: '', factorSetId: 'fs-fan-100', fuelSetId: 'fs-fuel-zero', onSiteFrom: 'Jan 4, 2027' },
  // On-road sources. Haul trucks come off the check-in log; worker commutes from the
  // headcount (daily report personnel line, or the weekly headcount sheet); the shuttle
  // from its run log. Distances fall back to the EIR (Valley Water, 2026-12-03).
  { id: 'HT-21', type: 'Haul Trucks, on-road', contractorId: 'ng', fuel: 'Diesel', horsepower: null, tier: 'MY 2020', factorSetId: 'fs-hhdt', method: 'trips', distance: 18.6, distanceSource: 'EIR Appendix E, haul trip length', onSiteFrom: 'Jan 4, 2027' },
  { id: 'WK-NG', type: 'Worker Commutes', contractorId: 'ng', fuel: 'Gasoline', horsepower: null, tier: '', factorSetId: 'fs-ldv', method: 'commute', distance: 28.4, distanceSource: 'EIR Appendix E, worker round trip', onSiteFrom: 'Jan 4, 2027' },
  { id: 'WK-GR', type: 'Worker Commutes', contractorId: 'gr', fuel: 'Gasoline', horsepower: null, tier: '', factorSetId: 'fs-ldv', method: 'commute', distance: 28.4, distanceSource: 'EIR Appendix E, worker round trip', onSiteFrom: 'Jan 4, 2027' },
  { id: 'SH-01', type: 'Worker Shuttle', contractorId: 'gr', fuel: 'Diesel', horsepower: null, tier: 'MY 2022', factorSetId: 'fs-bus', method: 'trips', distance: 12.4, distanceSource: 'Shuttle route, park-and-ride to site', onSiteFrom: 'Jan 4, 2027' },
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

/** An on-road line (trips or worker commutes): activity × distance × g/mi. */
function roadLine(
  unitId: string,
  m: 'trips' | 'commute',
  activity: number,
  reportText: string,
  basis: UnitBasis = 'logged',
): ReportLine {
  const u = EQUIPMENT.find((x) => x.id === unitId)!;
  const fs = factorSet(u.factorSetId)!;
  const dist = u.distance ?? 0;
  const tons = (activity * dist * fs.co2) / 1_000_000;
  const actLabel = m === 'trips' ? 'trips' : 'workers';
  const distLabel = m === 'trips' ? 'mi/trip' : 'mi/worker';
  return {
    unitId,
    basis,
    reportText,
    parts: [
      { value: String(activity), label: actLabel, kind: 'known', term: m === 'trips' ? 'Trips' : 'Workers', definition: m === 'trips' ? 'Trips counted for the period.' : 'Workers on site, from the headcount.', source: 'Source document' },
      '×',
      { value: dist.toFixed(1), label: distLabel, kind: 'assumed', term: m === 'trips' ? 'Trip Length' : 'Round Trip', definition: 'Distance per trip or per worker.', source: u.distanceSource ?? 'EIR' },
      '×',
      { value: fs.co2.toLocaleString('en-US'), label: 'g/mi', kind: 'known', term: 'CO2 Factor', definition: 'Grams of CO2 per mile. Illustrative value.', source: `${fs.name}, ${fs.source}` },
      '=',
      resultTerm(tons),
    ],
    tons,
    composition: {
      unitId,
      measure: m,
      factorSetId: u.factorSetId,
      hp: { value: null, how: 'inventory' },
      lf: { value: null, how: 'factor-set' },
      activity: { value: activity, how: 'report' },
      distance: { value: dist, how: 'source' },
      rate: { value: fs.co2, how: 'factor-set' },
      modifiers: [],
    },
  };
}

export const DR_0115_LINES: ReportLine[] = [
  { unitId: 'DZ-02', basis: 'logged', reportText: 'Cat D6 dozer, unit DZ-02: 7.5 hours, excavation and spreading.', parts: dz.parts, tons: dz.tons },
  { unitId: 'EX-04', basis: 'mobilized', reportText: 'Cat 336 excavator, unit EX-04: mobilized, on standby pending survey.', assumptionId: 'mobilized', parts: ex.parts, tons: ex.tons },
  { unitId: 'WT-01', basis: 'not-reported', reportText: null, assumptionId: 'unreported', parts: wt.parts, tons: wt.tons },
  { unitId: 'GN-01', basis: 'logged', reportText: '60 kW portable generator (light plant at the spillway): ran full shift.', parts: gn.parts, tons: gn.tons },
  // The personnel line gives the headcount; the round trip comes from the EIR.
  roadLine('WK-NG', 'commute', 12, '14 on site, including 2 Valley Water inspectors.'),
];

/** Documents other than daily reports, uploaded as they arrive. */
export const HL_0115_LINES: ReportLine[] = [roadLine('HT-21', 'trips', 63, 'Haul trucks checked out to Stockpile B, Jan 11 to 15: 63 loads.')];
export const HC_0115_LINES: ReportLine[] = [
  roadLine('WK-GR', 'commute', 205, 'Worker-days on site, Jan 11 to 15: 205 (41 a day).'),
  roadLine('SH-01', 'trips', 50, 'Shuttle runs, park-and-ride to site, Jan 11 to 15: 50.'),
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
  id, docType: 'Daily Report', date, dateLabel, contractorId, status, units, assumed, tons, file: `${id}.pdf`,
});
/** A report's total is the sum of its counted lines, so the queue, header and Total agree. */
const sumTons = (lines: ReportLine[]) => Math.round(lines.reduce((s, l) => s + (l.tons ?? 0), 0) * 100) / 100;

const RAW_REPORTS: DailyReport[] = [
  // Its total is the sum of its counted lines, so the queue, the header and the Total row agree.
  { ...R('DR-0115', '2027-01-15', 'Jan 15, 2027', 'ng', 'needs-look', 5, '2', sumTons(DR_0115_LINES)), file: DR_0115_DOCUMENT.file, lines: DR_0115_LINES },
  // Uploaded documents: a weekly haul truck check-in log and a weekly headcount sheet.
  { ...R('HL-0115', '2027-01-15', 'Jan 15, 2027', 'ng', 'ready', 1, '—', sumTons(HL_0115_LINES)), docType: 'Haul Truck Log', period: 'Jan 11 to 15, 2027', file: 'HL-0115_Northgate_haul-log.xlsx', lines: HL_0115_LINES },
  { ...R('HC-0115', '2027-01-15', 'Jan 15, 2027', 'gr', 'ready', 2, '—', sumTons(HC_0115_LINES)), docType: 'Headcount Sheet', period: 'Jan 11 to 15, 2027', file: 'HC-0115_Granite-Ruiz_headcount.xlsx', lines: HC_0115_LINES },
  R('DR-2215', '2027-01-15', 'Jan 15, 2027', 'gr', 'ready', 7, '1', 3.42),
  R('DR-0114', '2027-01-14', 'Jan 14, 2027', 'ng', 'locked', 4, '—', 1.18),
  R('DR-2214', '2027-01-14', 'Jan 14, 2027', 'gr', 'locked', 7, '1', 3.87),
  R('DR-0113', '2027-01-13', 'Jan 13, 2027', 'ng', 'locked', 3, '—', 0.98),
  R('DR-2213', '2027-01-13', 'Jan 13, 2027', 'gr', 'locked', 7, '—', 2.94),
  R('DR-0112', '2027-01-12', 'Jan 12, 2027', 'ng', 'locked', 4, '—', 1.04),
  R('DR-2212', '2027-01-12', 'Jan 12, 2027', 'gr', 'locked', 7, '2', 3.56),
  R('DR-0111', '2027-01-11', 'Jan 11, 2027', 'ng', 'locked', 4, 'Fuel-based', 1.12),
  R('DR-2211', '2027-01-11', 'Jan 11, 2027', 'gr', 'locked', 7, '—', 3.31),
  R('DR-2208', '2027-01-08', 'Jan 8, 2027', 'gr', 'locked', 7, '—', 3.02),
  R('DR-0108', '2027-01-08', 'Jan 8, 2027', 'ng', 'locked', 3, '—', 0.91),
];
/** Every report with its lines, and its total as the sum of them (renewable diesel and
 *  zero-emission sources pull a report below its diesel-equivalent figure). */
export const DAILY_REPORTS: DailyReport[] = RAW_REPORTS.map((r) => {
  if (r.lines) return r;
  const lines = linesFor(r);
  return { ...r, lines, tons: sumTons(lines) };
});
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
  // Hours are solved so each source's DIESEL-equivalent share of the report's tons is
  // equal (realistic run times); renewable diesel and zero-emission sources then emit
  // far less at those hours, which is the reduction.
  const share = report.tons / Math.max(units.length, 1);
  return units.map((u) => {
    const fs = factorSet(u.factorSetId)!;
    // The source's standing equation: its own values where it has them, its fuel's CO2
    // factor (renewable diesel, zero emission), and its modifiers.
    const lf = u.lfOverride ?? fs.loadFactor ?? 0.4;
    const co2 = co2For(u) ?? fs.co2;
    const solveCo2 = baselineFor(u) ?? co2;
    const mods = u.modifiers ?? [];
    const factor = mods.reduce((p, m) => p * m.value, 1);
    const hours = Math.round(((share * 1_000_000) / (u.horsepower! * lf * solveCo2 * factor)) * 10) / 10;
    const setName = (factorSet(u.fuelSetId ?? null) ?? fs).name.split(',')[0].toLowerCase();
    const s = strip(u.horsepower, lf, hoursLogged(hours), co2, setName, mods);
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

/** Construction years against the EIR and the offset credits Valley Water bought early
 *  (Valley Water, 2026-12-03). Actuals are Beacon's estimate; reductions are against
 *  conventional diesel for renewable diesel and zero-emission sources. Illustrative. */
export interface ConstructionYear {
  year: string;
  /** The component id, for a "Set targets" link into GHG settings. */
  componentId: string;
  status: 'closed' | 'current' | 'upcoming';
  /** null until the tenant admin sets the year's targets (GHG settings). */
  eir: number | null;
  actual: number | null;
  credits: number | null;
  reduction: number | null;
}
/** Beacon's side of each tracked year; the targets come from GHG settings. */
const YEAR_ACTUALS: Record<string, Pick<ConstructionYear, 'status' | 'actual' | 'reduction'>> = {
  'Year 0': { status: 'closed', actual: 1945, reduction: 118 },
  'Year 1': { status: 'current', actual: 42.9, reduction: 9.6 },
};
export const CONSTRUCTION_YEARS: ConstructionYear[] = GHG_COMPONENTS.filter((c) => c.tracked).map((c) => ({
  year: c.start ? `${c.name}, ${c.start.slice(-4)}` : c.name,
  componentId: c.id,
  eir: c.eir,
  credits: c.credits,
  ...(YEAR_ACTUALS[c.name] ?? { status: 'upcoming', actual: null, reduction: null }),
}));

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
      { id: 'DR-2215', type: 'Report received', detail: 'Granite-Ruiz JV  ·  7 sources  ·  1 assumed', meta: '5:10 PM', status: { label: 'Ready to Finalize', tone: 'info' }, href: reportHref('DR-2215') },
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
