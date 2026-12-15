// Program Budget — the fixture behind the standalone budget-tracking app
// (/prototypes/program-budget). One program (the Yolo Bypass Comprehensive Study),
// its agencies, disciplines, programs, cost categories, the organizations that bill
// it, their contracts, the invoice review queue, and 37 months of reconciled cost.
//
// Names follow the Figma source the user supplied (2026-12-03, kept as designed at
// the user's request). Every figure is invented but internally consistent: discipline
// totals sum to spent-to-date, the last six months average the forecast's monthly
// rate, and contract run-out dates are derived from remaining ÷ monthly average, not
// typed. Anything a user can change (approvals, contract values, forecast cells,
// settings) lives in src/lib/program-budget-store.ts and is layered over this.

/* ------------------------------------------------------------------ routes */

const ROOT = '/prototypes/program-budget';
export const ROUTES = {
  overview: ROOT,
  invoices: `${ROOT}/invoices`,
  invoice: (id: string) => `${ROOT}/invoices/${id}`,
  contracts: `${ROOT}/contracts`,
  forecast: `${ROOT}/forecast`,
  settings: `${ROOT}/settings`,
};

/* ----------------------------------------------------------------- program */

export const PROGRAM = {
  id: 'yolo-bypass',
  name: 'Yolo Bypass Comprehensive Study',
  approvedBudget: 13_900_000,
  budgetSource: 'Oct 2026 Funding Summary',
  /** Last day of reconciled actuals; forecast months start the month after. */
  dataThrough: '2026-10-31',
  /** Study window, as YYYY-MM. Fiscal years run Oct–Sep (FY24 = Oct 2023–Sep 2024). */
  studyStart: '2023-10',
  studyEnd: '2028-09',
};

export const CURRENT_USER = { name: 'Dana Whitfield', initials: 'DW' };

/* ------------------------------------------------------- chart color slots */

// Six category colors, assigned by ORDER among active entries and never cycled: the
// seventh active entry is drawn gray as "Other" (settings explains this when it
// happens). Values are keys of the spoke's --bcn-mark-* ramp; read them as
// `var(--bcn-mark-${key})` in CSS, or resolve with getComputedStyle for a canvas.
export const CHART_SLOTS = ['magenta', 'cyan', 'blue', 'teal', 'violet', 'fuchsia'] as const;
export const OTHER_SLOT = 'slate';
export type MarkKey = (typeof CHART_SLOTS)[number] | typeof OTHER_SLOT;

/** Color for each id in an ordered list of ACTIVE ids. */
export function slotColors(activeIds: string[]): Record<string, MarkKey> {
  const out: Record<string, MarkKey> = {};
  activeIds.forEach((id, i) => (out[id] = CHART_SLOTS[i] ?? OTHER_SLOT));
  return out;
}

/* ---------------------------------------------------------------- settings */

export interface Discipline {
  id: string;
  name: string;
  code: string;
  keywords: string;
  /** Program ids this discipline is used in. */
  programs: string[];
  active: boolean;
}

export const DISCIPLINES: Discipline[] = [
  { id: 'plm', name: 'Planning & management', code: 'PLM', keywords: 'Project management, meetings, schedule, QA/QC, reporting', programs: ['fs', 'cmp', 'pse', 'other'], active: true },
  { id: 'env', name: 'Environmental & permitting', code: 'ENV', keywords: 'CEQA, NEPA, Section 404, biological and cultural surveys', programs: ['fs', 'cmp'], active: true },
  { id: 'hyd', name: 'Hydraulic modeling', code: 'HYD', keywords: 'HEC-RAS, TUFLOW, flood routing, sediment transport', programs: ['fs', 'cmp'], active: true },
  { id: 'geo', name: 'Geotechnical', code: 'GEO', keywords: 'Borings, CPTs, boring logs, lab testing, settlement analysis', programs: ['fs', 'pse'], active: true },
  { id: 'lvw', name: 'Levee & weir design', code: 'LVW', keywords: 'Levee raise, weir notch, embankment, seepage cutoff', programs: ['pse'], active: true },
  { id: 'pmp', name: 'Pump station design', code: 'PMP', keywords: 'Pumps, intake structures, electrical, SCADA controls', programs: ['pse'], active: true },
  { id: 'cul', name: 'Cultural resources', code: 'CUL', keywords: 'Archaeological survey, tribal consultation', programs: ['fs', 'cmp'], active: false },
];

export interface Agency {
  id: string;
  name: string;
  short: string;
  level: 'State' | 'Local' | 'Federal';
  divisions: string[];
  costShareRole: 'Non-federal sponsor' | 'Federal partner';
  /** Default for a new cost line's Creditable flag; the reviewer can override any line. */
  workInKind: boolean;
  /** Most work-in-kind credit the cost-share agreement allows over the study ($; 0 = none).
   *  A ceiling: creditable cost past it cannot be credited. */
  wikLimit: number;
  active: boolean;
}

export const AGENCIES: Agency[] = [
  { id: 'dwr', name: 'California Department of Water Resources', short: 'DWR', level: 'State', divisions: ['DMI', 'DFPI'], costShareRole: 'Non-federal sponsor', workInKind: true, wikLimit: 4_750_000, active: true },
  { id: 'safca', name: 'Sacramento Area Flood Control Agency', short: 'SAFCA', level: 'Local', divisions: [], costShareRole: 'Non-federal sponsor', workInKind: true, wikLimit: 1_400_000, active: true },
  { id: 'cvfpb', name: 'Central Valley Flood Protection Board', short: 'CVFPB', level: 'State', divisions: [], costShareRole: 'Non-federal sponsor', workInKind: false, wikLimit: 0, active: true },
  { id: 'usace', name: 'U.S. Army Corps of Engineers', short: 'USACE', level: 'Federal', divisions: [], costShareRole: 'Federal partner', workInKind: false, wikLimit: 0, active: true },
];

export interface Division {
  /** Unique across agencies. */
  id: string;
  agencyId: string;
  short: string;
  name: string;
}

/** Divisions an agency's cost can be split by on the dashboard (DWR only today). */
export const DIVISIONS: Division[] = [
  { id: 'dmi', agencyId: 'dwr', short: 'DMI', name: 'Division of Multibenefit Initiatives' },
  { id: 'dfpi', agencyId: 'dwr', short: 'DFPI', name: 'Division of Flood Planning and Implementation' },
];
export const divisionsOf = (agencyId: string) => DIVISIONS.filter((d) => d.agencyId === agencyId);
export const getDivision = (id: string) => DIVISIONS.find((d) => d.id === id);

/**
 * The division a DWR cost most likely belongs to: the contract's sponsoring division
 * when it has one, else by discipline (environmental and planning work sits with DMI,
 * engineering with DFPI). Null for an agency without divisions.
 */
const CONTRACT_DIVISION: Record<string, string> = { icf: 'dfpi', esa: 'dmi', lwa: 'dmi' };
export function suggestDivision(agencyId: string, disciplineId: string | null, contractId?: string): string | null {
  const divs = divisionsOf(agencyId);
  if (!divs.length) return null;
  if (contractId && CONTRACT_DIVISION[contractId]) return CONTRACT_DIVISION[contractId];
  return disciplineId === 'env' || disciplineId === 'cul' ? 'dmi' : 'dfpi';
}

/**
 * Whether a cost line is creditable toward work in kind by default: the agency has
 * work in kind on, the program is cost-shared, and it is not an incidental expense.
 * Any line can be overridden by the reviewer.
 */
export const suggestCreditable = (agencyWik: boolean, programId: string, category: string) =>
  agencyWik && programId !== 'other' && category !== 'Expenses';

export interface Program {
  id: string;
  name: string;
}

export const PROGRAMS: Program[] = [
  { id: 'fs', name: 'Feasibility Study' },
  { id: 'cmp', name: 'Comprehensive Mgmt Plan' },
  { id: 'pse', name: '35% PS&E' },
  { id: 'other', name: 'Other / non-cost-share' },
];

export const COST_CATEGORIES = ['Labor', 'Subconsultants', 'Field & survey', 'Expenses', 'Equipment', 'Agency staff time'] as const;
export type CostCategory = (typeof COST_CATEGORIES)[number];

export interface Organization {
  id: string;
  name: string;
  type: 'Consultant' | 'Agency staff';
  invoicePrefix: string;
  role: 'Prime' | 'In-house';
  active: boolean;
}

export const ORGANIZATIONS: Organization[] = [
  { id: 'hdr', name: 'HDR', type: 'Consultant', invoicePrefix: 'HDR-', role: 'Prime', active: true },
  { id: 'icf', name: 'ICF', type: 'Consultant', invoicePrefix: 'ICF-', role: 'Prime', active: true },
  { id: 'esa', name: 'ESA', type: 'Consultant', invoicePrefix: 'ESA-', role: 'Prime', active: true },
  { id: 'lwa', name: 'Larry Walker Associates', type: 'Consultant', invoicePrefix: 'LWA-', role: 'Prime', active: true },
  { id: 'dwr-inhouse', name: 'DWR in-house', type: 'Agency staff', invoicePrefix: 'DWR-JV-', role: 'In-house', active: true },
  { id: 'usace-inhouse', name: 'USACE in-house', type: 'Agency staff', invoicePrefix: 'USACE-', role: 'In-house', active: true },
];

/* --------------------------------------------------------------- contracts */

export interface Contract {
  id: string;
  orgId: string;
  /** Short name shown as the row title (the organization). */
  name: string;
  /** Contract number or budget name under it. */
  reference: string;
  /** Agency the contract is held by. */
  agencyId: string;
  /** Value as set up; the user can type over it on the Contracts page. */
  value: number;
  /** Value before the seeded edit, when the fixture ships one already typed. */
  originalValue?: number;
  /** Spent to date including preliminary (unreconciled) October costs. */
  spent: number;
  /** Average monthly spend over the last six months. */
  avgMonthly: number;
  /** YYYY-MM. */
  end: string;
  /** Task orders invoices bill against. */
  taskOrders: string[];
}

export const CONTRACTS: Contract[] = [
  { id: 'hdr', orgId: 'hdr', name: 'HDR', reference: 'SAFCA 2023-014', agencyId: 'safca', value: 3_730_000, spent: 2_240_500, avgMonthly: 78_000, end: '2028-09', taskOrders: ['TO-09', 'TO-14'] },
  { id: 'icf', orgId: 'icf', name: 'ICF', reference: 'DWR 4600015123', agencyId: 'dwr', value: 1_720_000, originalValue: 1_620_000, spent: 1_318_900, avgMonthly: 42_000, end: '2027-09', taskOrders: ['TO-03'] },
  { id: 'esa', orgId: 'esa', name: 'ESA', reference: 'DWR 4600015124', agencyId: 'dwr', value: 2_200_000, spent: 1_054_200, avgMonthly: 33_500, end: '2028-09', taskOrders: ['TO-07'] },
  { id: 'lwa', orgId: 'lwa', name: 'LWA', reference: 'DWR 4600014877', agencyId: 'dwr', value: 790_000, spent: 395_600, avgMonthly: 12_400, end: '2028-09', taskOrders: ['TO-02'] },
  { id: 'dwr-inhouse', orgId: 'dwr-inhouse', name: 'DWR in-house', reference: 'DWR staff budget', agencyId: 'dwr', value: 2_030_000, spent: 1_055_300, avgMonthly: 35_800, end: '2028-09', taskOrders: [] },
  { id: 'usace-inhouse', orgId: 'usace-inhouse', name: 'USACE in-house', reference: 'Federal labor budget', agencyId: 'usace', value: 730_000, spent: 527_700, avgMonthly: 18_200, end: '2027-09', taskOrders: [] },
];

/* ------------------------------------------------------------- time helpers */

/** YYYY-MM → { y, m } (m 1–12). */
const parseYm = (ym: string) => ({ y: Number(ym.slice(0, 4)), m: Number(ym.slice(5, 7)) });
const fmtYm = (y: number, m: number) => `${y}-${String(m).padStart(2, '0')}`;

export function addMonths(ym: string, n: number): string {
  const { y, m } = parseYm(ym);
  const t = y * 12 + (m - 1) + n;
  return fmtYm(Math.floor(t / 12), (t % 12) + 1);
}

export function monthsBetween(fromYm: string, toYm: string): number {
  const a = parseYm(fromYm);
  const b = parseYm(toYm);
  return (b.y - a.y) * 12 + (b.m - a.m);
}

/** Inclusive list of YYYY-MM from → to. */
export function monthRange(fromYm: string, toYm: string): string[] {
  const n = monthsBetween(fromYm, toYm);
  return Array.from({ length: n + 1 }, (_, i) => addMonths(fromYm, i));
}

const MONTH_ABBR = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** "2026-05" → "May 26". */
export const monthLabel = (ym: string) => `${MONTH_ABBR[parseYm(ym).m - 1]} ${ym.slice(2, 4)}`;
/** "2026-05" → "May 2026". */
export const monthLabelLong = (ym: string) => `${MONTH_ABBR[parseYm(ym).m - 1]} ${ym.slice(0, 4)}`;

/** Fiscal year (Oct–Sep) a month falls in, e.g. "2026-10" → 2027. */
export const fiscalYear = (ym: string) => {
  const { y, m } = parseYm(ym);
  return m >= 10 ? y + 1 : y;
};
/** Fiscal quarter 1–4 (Q1 = Oct–Dec). */
export const fiscalQuarter = (ym: string) => Math.floor(((parseYm(ym).m + 2) % 12) / 3) + 1;
/** "2026-11" → "Q1 FY27". */
export const quarterLabel = (ym: string) => `Q${fiscalQuarter(ym)} FY${String(fiscalYear(ym)).slice(2)}`;
/** "2026-11" → "FY27". */
export const fyLabel = (ym: string) => `FY${String(fiscalYear(ym)).slice(2)}`;

/** Last actual month and first forecast month. */
export const LAST_ACTUAL = PROGRAM.dataThrough.slice(0, 7); // 2026-10
export const FIRST_FORECAST = addMonths(LAST_ACTUAL, 1); // 2026-11

/* ------------------------------------------------------------ cost records */

// Reconciled cost, Oct 2023 → Oct 2026, by month × discipline × agency × program.
// Built deterministically (no Math.random): monthly totals ramp up over the study,
// with the last six months fixed so they average $219,900; discipline shares wobble
// month to month and are then fitted so each discipline's study-to-date total is
// exactly its target. October 2026 carries $148,000 of preliminary (approved but not
// yet reconciled) cost.

const DISCIPLINE_TOTALS: Record<string, number> = {
  plm: 1_620_000,
  env: 1_380_000,
  hyd: 1_210_000,
  geo: 1_050_000,
  lvw: 920_000,
  pmp: 677_000,
};
export const SPENT_TO_DATE = Object.values(DISCIPLINE_TOTALS).reduce((a, b) => a + b, 0); // 6,857,000
export const PRELIMINARY_TO_DATE = 148_000;

const LAST_SIX = [205_000, 222_400, 191_800, 236_500, 251_300, 212_400]; // May–Oct 2026

const AGENCY_SHARE: Record<string, number> = { dwr: 0.62, safca: 0.22, cvfpb: 0.07, usace: 0.09 };

/** Each agency's lean across programs (×weight): USACE funds the feasibility study, SAFCA
 *  the design work, CVFPB the management plan, so contribution mixes differ by agency. */
const AGENCY_PROGRAM_TILT: Record<string, Record<string, number>> = {
  dwr: { fs: 1, cmp: 1, pse: 1, other: 1 },
  safca: { fs: 0.7, cmp: 0.6, pse: 1.6, other: 1 },
  cvfpb: { fs: 0.8, cmp: 1.9, pse: 0.6, other: 1 },
  usace: { fs: 2.1, cmp: 0.7, pse: 0.35, other: 0.4 },
};

/** Program mix per discipline, early in the study vs late (blended by month index). */
const PROGRAM_MIX: Record<string, { early: Record<string, number>; late: Record<string, number> }> = {
  plm: { early: { fs: 0.6, cmp: 0.25, pse: 0.05, other: 0.1 }, late: { fs: 0.2, cmp: 0.3, pse: 0.4, other: 0.1 } },
  env: { early: { fs: 0.7, cmp: 0.3 }, late: { fs: 0.45, cmp: 0.55 } },
  hyd: { early: { fs: 0.8, cmp: 0.2 }, late: { fs: 0.5, cmp: 0.5 } },
  geo: { early: { fs: 0.7, pse: 0.3 }, late: { fs: 0.15, pse: 0.85 } },
  lvw: { early: { pse: 1 }, late: { pse: 1 } },
  pmp: { early: { pse: 1 }, late: { pse: 1 } },
};

export interface CostRecord {
  month: string;
  disciplineId: string;
  agencyId: string;
  /** Set for an agency with divisions (DWR). */
  divisionId?: string;
  programId: string;
  amount: number;
  preliminary: boolean;
  /** Credited toward the agency's work in kind. */
  creditable: boolean;
}

/** DMI's share of DWR cost per discipline; DFPI carries the rest. */
const DMI_SHARE: Record<string, number> = { plm: 0.5, env: 0.72, hyd: 0.34, geo: 0.28, lvw: 0.22, pmp: 0.18 };
/** Historical share of each agency's cost-shared spend that was credited as work in kind. */
const CREDIT_RATIO: Record<string, number> = { dwr: 0.62, safca: 0.58, cvfpb: 0, usace: 0 };

/** Split one cost cell into division × creditable parts (amounts sum to the input). */
function splitRecord(base: Omit<CostRecord, 'creditable' | 'divisionId'>, mi: number, di: number): CostRecord[] {
  const divs: [string | undefined, number][] =
    base.agencyId === 'dwr'
      ? [
          ['dmi', DMI_SHARE[base.disciplineId] ?? 0.5],
          ['dfpi', 1 - (DMI_SHARE[base.disciplineId] ?? 0.5)],
        ]
      : [[undefined, 1]];
  const ratio = base.programId === 'other' ? 0 : Math.min(1, (CREDIT_RATIO[base.agencyId] ?? 0) * (1 + 0.12 * Math.sin(mi * 0.45 + di * 1.1)));
  const out: CostRecord[] = [];
  for (const [divisionId, share] of divs) {
    const amt = base.amount * share;
    if (ratio > 0) out.push({ ...base, divisionId, amount: amt * ratio, creditable: true });
    if (ratio < 1) out.push({ ...base, divisionId, amount: amt * (1 - ratio), creditable: false });
  }
  return out;
}

export const ACTUAL_MONTHS = monthRange(PROGRAM.studyStart, LAST_ACTUAL); // 37 months

function buildCostRecords(): CostRecord[] {
  const months = ACTUAL_MONTHS;
  const early = months.length - LAST_SIX.length;
  // Month totals: ramp for the early months, normalized to what remains.
  const earlyTarget = SPENT_TO_DATE - LAST_SIX.reduce((a, b) => a + b, 0);
  const ramp = Array.from({ length: early }, (_, i) => 1 + (0.9 * i) / (early - 1) + 0.08 * Math.sin(i * 1.7));
  const rampSum = ramp.reduce((a, b) => a + b, 0);
  const monthTotals = [...ramp.map((w) => (w / rampSum) * earlyTarget), ...LAST_SIX];

  // Discipline × month matrix, wobbled, then fitted to both margins (IPF).
  const dIds = Object.keys(DISCIPLINE_TOTALS);
  const m = months.map((_, mi) =>
    dIds.map((d, di) => (DISCIPLINE_TOTALS[d] / SPENT_TO_DATE) * monthTotals[mi] * (1 + 0.14 * Math.sin(mi * 0.9 + di * 1.3))),
  );
  for (let pass = 0; pass < 12; pass++) {
    m.forEach((row, mi) => {
      const s = row.reduce((a, b) => a + b, 0);
      row.forEach((_, di) => (row[di] *= monthTotals[mi] / s));
    });
    dIds.forEach((d, di) => {
      const s = m.reduce((a, row) => a + row[di], 0);
      m.forEach((row) => (row[di] *= DISCIPLINE_TOTALS[d] / s));
    });
  }

  const records: CostRecord[] = [];
  const octPrelimShare = PRELIMINARY_TO_DATE / LAST_SIX[LAST_SIX.length - 1];
  months.forEach((month, mi) => {
    const t = mi / (months.length - 1);
    dIds.forEach((d, di) => {
      const cell = m[mi][di];
      const mix = PROGRAM_MIX[d];
      const programs = Object.keys({ ...mix.early, ...mix.late });
      Object.entries(AGENCY_SHARE).forEach(([agencyId, share], ai) => {
        const aw = share * (1 + 0.1 * Math.sin(mi * 0.7 + ai * 2.1 + di));
        programs.forEach((programId) => {
          const pw = ((mix.early[programId] ?? 0) * (1 - t) + (mix.late[programId] ?? 0) * t) * (AGENCY_PROGRAM_TILT[agencyId]?.[programId] ?? 1);
          const amount = cell * aw * pw;
          if (amount < 1) return;
          const isOct = month === LAST_ACTUAL;
          if (isOct) {
            records.push(...splitRecord({ month, disciplineId: d, agencyId, programId, amount: amount * (1 - octPrelimShare), preliminary: false }, mi, di));
            records.push(...splitRecord({ month, disciplineId: d, agencyId, programId, amount: amount * octPrelimShare, preliminary: true }, mi, di));
          } else {
            records.push(...splitRecord({ month, disciplineId: d, agencyId, programId, amount, preliminary: false }, mi, di));
          }
        });
      });
      // Agency weights were wobbled independently of the cell; re-fit this cell's split.
      const cellRecords = records.filter((r) => r.month === month && r.disciplineId === d);
      const s = cellRecords.reduce((a, r) => a + r.amount, 0);
      cellRecords.forEach((r) => (r.amount *= cell / s));
    });
  });
  return records;
}

export const COST_RECORDS: CostRecord[] = buildCostRecords();

/* ---------------------------------------------------------------- invoices */

export type InvoiceStatus = 'ai-suggested' | 'needs-review' | 'processing';

export interface CostLine {
  no: number;
  description: string;
  amount: number;
  /** AI suggestion. A null discipline = the AI could not decide; the user must. */
  disciplineId: string | null;
  agencyId: string;
  programId: string;
  category: CostCategory;
  /** AI suggestion: the agency's division, for an agency that has them. Filled in below INVOICES. */
  divisionId?: string | null;
  /** AI suggestion: credited toward work in kind. Filled in below INVOICES. */
  creditable?: boolean;
  /** 0–100. */
  confidence: number;
  /** For an undecided line: the candidates the AI weighed, best first. */
  candidates?: { disciplineId: string; confidence: number }[];
  /** For an undecided line: why it could not choose. */
  reasoning?: string;
}

export interface Invoice {
  id: string;
  orgId: string;
  contractId: string;
  /** "SAFCA 2023-014 · TO-14", or the budget name for in-house charges. */
  contractLabel: string;
  /** YYYY-MM billed. */
  period: string;
  amount: number | null;
  status: InvoiceStatus;
  fileName: string;
  pages: number;
  uploaded: string;
  lines: CostLine[];
}

const HDR_3137_LINES: CostLine[] = [
  { no: 1, description: 'Geotechnical engineer – labor, 142.5 hrs', amount: 28_640, disciplineId: 'geo', agencyId: 'safca', programId: 'pse', category: 'Labor', confidence: 98 },
  { no: 2, description: 'Pump station design – senior engineer, 96 hrs', amount: 21_312, disciplineId: 'pmp', agencyId: 'safca', programId: 'pse', category: 'Labor', confidence: 97 },
  { no: 3, description: 'Subconsultant – drilling and sampling', amount: 18_950, disciplineId: 'geo', agencyId: 'safca', programId: 'pse', category: 'Subconsultants', confidence: 94 },
  {
    no: 4,
    description: 'Boring logs – west levee alignment',
    amount: 9_480,
    disciplineId: null,
    agencyId: 'safca',
    programId: 'pse',
    category: 'Field & survey',
    confidence: 52,
    candidates: [
      { disciplineId: 'geo', confidence: 52 },
      { disciplineId: 'lvw', confidence: 41 },
    ],
    reasoning: 'Boring logs are usually Geotechnical, but this task order bills west-levee work to Levee & weir design. Pick one, or split the amount.',
  },
  { no: 5, description: 'Mileage and field vehicle', amount: 1_214.5, disciplineId: 'lvw', agencyId: 'safca', programId: 'pse', category: 'Expenses', confidence: 91 },
  { no: 6, description: 'Levee & weir design – project engineer, 38 hrs', amount: 6_346, disciplineId: 'lvw', agencyId: 'safca', programId: 'pse', category: 'Labor', confidence: 96 },
  { no: 7, description: 'Project management – 22 hrs', amount: 4_180, disciplineId: 'plm', agencyId: 'safca', programId: 'pse', category: 'Labor', confidence: 98 },
  { no: 8, description: 'QA/QC review – 35% design memo', amount: 2_640, disciplineId: 'plm', agencyId: 'safca', programId: 'pse', category: 'Labor', confidence: 95 },
  { no: 9, description: 'Lab testing – Atterberg limits and consolidation', amount: 2_415, disciplineId: 'geo', agencyId: 'safca', programId: 'pse', category: 'Subconsultants', confidence: 93 },
  { no: 10, description: 'CAD drafting – pump station plan sheets', amount: 1_890, disciplineId: 'pmp', agencyId: 'safca', programId: 'pse', category: 'Labor', confidence: 92 },
  { no: 11, description: 'Settlement analysis – senior engineer, 6 hrs', amount: 1_128, disciplineId: 'geo', agencyId: 'safca', programId: 'pse', category: 'Labor', confidence: 90 },
  { no: 12, description: 'Printing and plan reproduction', amount: 217, disciplineId: 'plm', agencyId: 'safca', programId: 'pse', category: 'Expenses', confidence: 90 },
];

/** Deterministic line split for the invoices the Figma does not itemize. */
function linesFor(
  amount: number,
  agencyId: string,
  specs: { d: string; p: string; c: CostCategory; text: string; w: number; conf: number; undecided?: [string, string] }[],
): CostLine[] {
  const wSum = specs.reduce((a, s) => a + s.w, 0);
  let left = Math.round(amount * 100);
  return specs.map((s, i) => {
    const cents = i === specs.length - 1 ? left : Math.round((amount * 100 * s.w) / wSum);
    left -= cents;
    const line: CostLine = {
      no: i + 1,
      description: s.text,
      amount: cents / 100,
      disciplineId: s.undecided ? null : s.d,
      agencyId,
      programId: s.p,
      category: s.c,
      confidence: s.conf,
    };
    if (s.undecided) {
      const [a, b] = s.undecided;
      line.candidates = [
        { disciplineId: a, confidence: s.conf },
        { disciplineId: b, confidence: 100 - s.conf - 9 },
      ];
      line.reasoning = `The description fits both ${DISCIPLINES.find((x) => x.id === a)!.name} and ${DISCIPLINES.find((x) => x.id === b)!.name}. Pick one, or split the amount.`;
    }
    return line;
  });
}

export const INVOICES: Invoice[] = [
  {
    id: 'HDR-3137', orgId: 'hdr', contractId: 'hdr', contractLabel: 'SAFCA 2023-014 · TO-14', period: '2026-10', amount: 98_412.5,
    status: 'ai-suggested', fileName: 'HDR-3137.pdf', pages: 3, uploaded: '2026-11-04', lines: HDR_3137_LINES,
  },
  {
    id: 'ICF-2047', orgId: 'icf', contractId: 'icf', contractLabel: 'DWR 4600015123 · TO-03', period: '2026-10', amount: 54_880,
    status: 'needs-review', fileName: 'ICF-2047.pdf', pages: 4, uploaded: '2026-11-05',
    lines: linesFor(54_880, 'dwr', [
      { d: 'env', p: 'fs', c: 'Labor', text: 'Environmental planner – CEQA/NEPA document, 118 hrs', w: 30, conf: 97 },
      { d: 'env', p: 'fs', c: 'Labor', text: 'Biologist – special-status species surveys, 64 hrs', w: 17, conf: 96 },
      { d: 'env', p: 'cmp', c: 'Field & survey', text: 'Cultural resources field survey, 3 days', w: 11, conf: 58, undecided: ['env', 'cul'] },
      { d: 'env', p: 'fs', c: 'Labor', text: 'Section 404 permit application – senior planner, 22 hrs', w: 10, conf: 95 },
      { d: 'plm', p: 'fs', c: 'Labor', text: 'Project management and agency coordination, 18 hrs', w: 8, conf: 98 },
      { d: 'env', p: 'cmp', c: 'Labor', text: 'Mitigation monitoring framework – drafting', w: 9, conf: 92 },
      { d: 'env', p: 'fs', c: 'Subconsultants', text: 'Subconsultant – wetland delineation', w: 9, conf: 94 },
      { d: 'plm', p: 'fs', c: 'Labor', text: 'QA/QC – administrative draft review', w: 4, conf: 93 },
      { d: 'env', p: 'fs', c: 'Expenses', text: 'Mileage, field vehicle and per diem', w: 2, conf: 91 },
    ]),
  },
  {
    id: 'ESA-1838', orgId: 'esa', contractId: 'esa', contractLabel: 'DWR 4600015124 · TO-07', period: '2026-10', amount: 41_206.75,
    status: 'ai-suggested', fileName: 'ESA-1838.pdf', pages: 3, uploaded: '2026-11-05',
    lines: linesFor(41_206.75, 'dwr', [
      { d: 'hyd', p: 'fs', c: 'Labor', text: 'Hydraulic engineer – HEC-RAS 2D model runs, 96 hrs', w: 38, conf: 98 },
      { d: 'hyd', p: 'cmp', c: 'Labor', text: 'Sediment transport analysis – senior engineer, 40 hrs', w: 20, conf: 96 },
      { d: 'hyd', p: 'fs', c: 'Labor', text: 'Flood routing alternatives memo', w: 14, conf: 95 },
      { d: 'env', p: 'cmp', c: 'Labor', text: 'Fish passage habitat assessment, 28 hrs', w: 12, conf: 94 },
      { d: 'plm', p: 'fs', c: 'Labor', text: 'Project management, 14 hrs', w: 8, conf: 98 },
      { d: 'hyd', p: 'fs', c: 'Equipment', text: 'Model computing time – cloud cluster', w: 6, conf: 92 },
      { d: 'plm', p: 'fs', c: 'Expenses', text: 'Mileage and meeting expenses', w: 2, conf: 91 },
    ]),
  },
  {
    id: 'LWA-438', orgId: 'lwa', contractId: 'lwa', contractLabel: 'DWR 4600014877 · TO-02', period: '2026-10', amount: 15_950,
    status: 'ai-suggested', fileName: 'LWA-438.pdf', pages: 2, uploaded: '2026-11-06',
    lines: linesFor(15_950, 'dwr', [
      { d: 'env', p: 'cmp', c: 'Labor', text: 'Water quality monitoring plan – senior scientist, 62 hrs', w: 80, conf: 96 },
      { d: 'env', p: 'cmp', c: 'Field & survey', text: 'Grab sampling and lab analysis', w: 20, conf: 93 },
    ]),
  },
  {
    id: 'DWR-JV-138', orgId: 'dwr-inhouse', contractId: 'dwr-inhouse', contractLabel: 'Staff charges', period: '2026-10', amount: 46_120.33,
    status: 'needs-review', fileName: 'DWR-JV-138.xlsx', pages: 1, uploaded: '2026-11-06',
    lines: linesFor(46_120.33, 'dwr', [
      { d: 'plm', p: 'fs', c: 'Agency staff time', text: 'Program manager – 64 hrs', w: 14, conf: 98 },
      { d: 'plm', p: 'cmp', c: 'Agency staff time', text: 'Senior engineer, DFPI – 48 hrs', w: 11, conf: 95 },
      { d: 'hyd', p: 'fs', c: 'Agency staff time', text: 'Engineer, hydrology branch – 52 hrs', w: 10, conf: 94 },
      { d: 'env', p: 'fs', c: 'Agency staff time', text: 'Environmental scientist, DMI – 40 hrs', w: 8, conf: 93 },
      { d: 'plm', p: 'other', c: 'Agency staff time', text: 'Staff counsel – contract review, 12 hrs', w: 4, conf: 62, undecided: ['plm', 'env'] },
      { d: 'geo', p: 'fs', c: 'Agency staff time', text: 'Engineering geologist – 30 hrs', w: 7, conf: 96 },
      { d: 'lvw', p: 'pse', c: 'Agency staff time', text: 'Levee inspection – maintenance area 4', w: 6, conf: 57, undecided: ['lvw', 'geo'] },
      { d: 'env', p: 'cmp', c: 'Agency staff time', text: 'Tribal liaison – consultation meeting', w: 4, conf: 55, undecided: ['env', 'cul'] },
      { d: 'plm', p: 'fs', c: 'Agency staff time', text: 'Budget analyst – 26 hrs', w: 5, conf: 97 },
      { d: 'hyd', p: 'cmp', c: 'Agency staff time', text: 'Engineer, flood operations – 24 hrs', w: 6, conf: 92 },
      { d: 'plm', p: 'fs', c: 'Agency staff time', text: 'Public affairs – outreach materials', w: 4, conf: 91 },
      { d: 'env', p: 'fs', c: 'Agency staff time', text: 'GIS specialist – 20 hrs', w: 5, conf: 90 },
      { d: 'plm', p: 'fs', c: 'Expenses', text: 'Travel – Woodland field office', w: 2, conf: 93 },
      { d: 'plm', p: 'fs', c: 'Agency staff time', text: 'Administrative support – 22 hrs', w: 4, conf: 96 },
    ]),
  },
  {
    id: 'USACE-138', orgId: 'usace-inhouse', contractId: 'usace-inhouse', contractLabel: 'Federal labor budget', period: '2026-10', amount: 21_004,
    status: 'ai-suggested', fileName: 'USACE-138.pdf', pages: 2, uploaded: '2026-11-07',
    lines: linesFor(21_004, 'usace', [
      { d: 'plm', p: 'fs', c: 'Agency staff time', text: 'Project manager, Sacramento District – 56 hrs', w: 40, conf: 97 },
      { d: 'hyd', p: 'fs', c: 'Agency staff time', text: 'Hydraulic engineer – model review, 44 hrs', w: 32, conf: 95 },
      { d: 'env', p: 'fs', c: 'Agency staff time', text: 'Biologist – NEPA review, 24 hrs', w: 18, conf: 94 },
      { d: 'plm', p: 'fs', c: 'Agency staff time', text: 'Cost engineer – estimate review, 10 hrs', w: 10, conf: 92 },
    ]),
  },
  {
    id: 'HDR-3138', orgId: 'hdr', contractId: 'hdr', contractLabel: 'SAFCA 2023-014 · TO-09', period: '2026-10', amount: null,
    status: 'processing', fileName: 'HDR-3138.pdf', pages: 2, uploaded: '2026-11-07', lines: [],
  },
];

// Division and Creditable suggestions for every line, from the same rules a new line
// gets (suggestDivision / suggestCreditable), so the fixture never disagrees with them.
for (const inv of INVOICES) {
  for (const l of inv.lines) {
    // A DWR in-house line names its division in the description when it has one.
    const named = /\b(DMI|DFPI)\b/.exec(l.description)?.[1]?.toLowerCase();
    l.divisionId ??= named ?? suggestDivision(l.agencyId, l.disciplineId ?? l.candidates?.[0]?.disciplineId ?? null, inv.contractId);
    l.creditable ??= suggestCreditable(AGENCIES.find((a) => a.id === l.agencyId)?.workInKind ?? false, l.programId, l.category);
  }
}

/** Invoices already approved before this queue (counts only — the archive is not itemized). */
export const APPROVED_INVOICE_COUNT = 412;

/** The upload panel's in-flight files when the page opens. */
export const PROCESSING_FILES = [
  { fileName: 'HDR-3137.pdf', state: 'processing' as const, detail: 'Reading line items…', progress: 0.62 },
  { fileName: 'ICF-2047.pdf', state: 'needs-review' as const, detail: '9 cost lines found · 1 needs a category' },
  { fileName: 'DWR-JV-Oct.xlsx', state: 'failed' as const, detail: 'Could not open: file is password-protected' },
];

/* ---------------------------------------------------------------- forecast */

export type ForecastMethod = 'flat-past' | 'flat-remaining' | 'edited';

export const FORECAST_DEFAULTS = {
  method: 'edited' as ForecastMethod,
  /** For "edited": which flat projection the untyped cells follow. */
  editsFrom: 'flat-past' as Exclude<ForecastMethod, 'edited'>,
  avgMonths: 6,
  through: PROGRAM.studyEnd,
  /** Typed cells, keyed `${disciplineId}:${quarterKey}` (quarterKey like "FY27-Q3"). */
  cells: { 'geo:FY27-Q3': 140_000, 'geo:FY27-Q4': 160_000, 'pmp:FY28-Q1': 90_000 } as Record<string, number>,
};

/* ---------------------------------------------------------------- lookups */

export const getDiscipline = (id: string) => DISCIPLINES.find((d) => d.id === id);
export const getAgency = (id: string) => AGENCIES.find((a) => a.id === id);
export const getProgram = (id: string) => PROGRAMS.find((p) => p.id === id);
export const getOrganization = (id: string) => ORGANIZATIONS.find((o) => o.id === id);
export const getContract = (id: string) => CONTRACTS.find((c) => c.id === id);
export const getInvoice = (id: string) => INVOICES.find((i) => i.id === id);

/* ----------------------------------------------------------------- format */

const usd0 = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const usd2 = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 });
/** $1,234,567 */
export const money = (n: number) => usd0.format(Math.round(n));
/** $1,234.50 — invoices and cost lines. */
export const money2 = (n: number) => usd2.format(n);
/** $300K / $1.6M — chart axes. */
export const moneyShort = (n: number) =>
  Math.abs(n) >= 1_000_000 ? `$${+(n / 1_000_000).toFixed(1)}M` : Math.abs(n) >= 1000 ? `$${Math.round(n / 1000)}K` : `$${Math.round(n)}`;
