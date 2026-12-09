// COMPENSATORY MITIGATION — invented data run through the real calculation.
//
// Everything named or numbered here is made up: components, start dates, impacts,
// ratios, permit maximums, sites, acres. Nothing is copied or scaled from a client
// file. Only the arithmetic is real:
//
//   Acres Needed by a year = min(permit maximum, impacts to date × ratio × 1.1)
//
// Impacts land in the year a component starts. The 10% stay-ahead does not apply on
// CDFW Lands. A habitat's deficit carries into the next year as Prior Deficit, and
// acres left over after a year stay available for the next one.
//
// Two halves. The SCHEDULE (components, start dates, impacts) is another plan's record and
// is fixed here. The MITIGATION PLAN (habitats, sites, habitat groups, credits) is what the
// page edits: one per revision, the newest editable. src/lib/comp-mitigation-edit.ts holds
// the edits and their rules; everything below is pure over whichever plan it is given.

export interface Habitat {
  id: string;
  species: string;
  habitatType: string;
  /** Acres of mitigation per acre of impact. */
  ratio: number;
  /** The most acres the permit can ask for. */
  permitMaximum: number;
  lands: Lands;
  governingPermit: GoverningPermit;
  /** Land covers this habitat can be mitigated on. */
  landCovers: readonly LandCover[];
  /** Habitat ids that cannot be in a group with this one. Always held on both sides. */
  cantShare: readonly string[];
}

export type Lands = (typeof LANDS)[number];
export type GoverningPermit = (typeof PERMITS)[number];
export type LandCover = (typeof LAND_COVERS)[number];

/** One land cover at one site. */
export interface Site {
  id: string;
  name: string;
  landCover: LandCover;
  acres: number;
}

/** Acres counted for a habitat, by the year they were assigned. */
export type AcresByYear = Readonly<Record<number, number>>;

export interface GroupMember {
  habitat: string;
  /** Left out, the habitat counts all of the group's acres from its Year Available. */
  assigned?: AcresByYear;
}

/** Acres at one site that several habitats count at once. */
export interface HabitatGroup {
  id: string;
  name: string;
  site: string;
  acres: number;
  yearAvailable: number;
  members: readonly GroupMember[];
}

/** Acres bought or sought from elsewhere. One credit serves one habitat. */
export interface Credit {
  id: string;
  source: string;
  habitat: string;
  status: 'Purchased' | 'Targeted';
  acres: number;
  yearAvailable: number | null;
  assigned: AcresByYear;
}

export interface MitigationPlan {
  habitats: readonly Habitat[];
  sites: readonly Site[];
  groups: readonly HabitatGroup[];
  credits: readonly Credit[];
}

export interface ScheduleComponent {
  id: string;
  name: string;
  /** Acres of surface impact by habitat id. */
  impacts: Readonly<Record<string, number>>;
}

export interface ScheduleRevision {
  id: string;
  name: string;
  published: string;
  /** Construction start by component id, YYYY-MM-DD. */
  starts: Readonly<Record<string, string>>;
}

/** Acres a habitat can count from one group or credit, from a year on. */
export interface Supply {
  id: string;
  kind: 'group' | 'credit';
  source: string;
  acres: number;
  year: number;
}

export interface SourceAcres {
  id: string;
  source: string;
  acres: number;
}

export interface HabitatYear {
  habitat: Habitat;
  newNeed: number;
  priorDeficit: number;
  /** New need plus prior deficit. */
  needed: number;
  available: number;
  covered: number;
  /** Available minus needed: below zero is a deficit. */
  difference: number;
  sources: SourceAcres[];
}

export type YearStatus = 'on-track' | 'off-track' | 'not-started';

export interface PlanYear {
  year: number;
  status: YearStatus;
  newNeed: number;
  priorDeficit: number;
  needed: number;
  covered: number;
  /** Sum of habitat deficits, as a negative number. A surplus never offsets another habitat. */
  difference: number;
  habitatsNeeding: number;
  habitatsInDeficit: number;
  habitats: HabitatYear[];
}

export const STAY_AHEAD = 1.1;
export const YEARS: readonly number[] = [2029, 2030, 2031, 2032, 2033, 2034, 2035, 2036, 2037, 2038];

export const STATUS_LABEL: Record<YearStatus, string> = {
  'on-track': 'On Track',
  'off-track': 'Off Track',
  'not-started': 'Not Started',
};

export const LANDS = ['Other Lands', 'CDFW Lands'] as const;
export const PERMITS = ['Incidental Take Permit', 'Biological Opinion', 'Environmental Impact Report'] as const;
export const LAND_COVERS = ['Cropland', 'Freshwater Marsh', 'Grassland', 'Open Water', 'Riparian', 'Seasonal Wetland'] as const;

const other = 'Other Lands' as const;
const cdfw = 'CDFW Lands' as const;
const ITP = PERMITS[0];
const BIOP = PERMITS[1];
const EIR = PERMITS[2];

const HABITATS: readonly Habitat[] = [
  { id: 'hawk-forage', species: "Swainson's Hawk", habitatType: 'Foraging Habitat', ratio: 1, permitMaximum: 2100, lands: other, governingPermit: ITP, landCovers: ['Cropland', 'Grassland', 'Seasonal Wetland'], cantShare: [] },
  { id: 'hawk-nest', species: "Swainson's Hawk", habitatType: 'Nesting Habitat', ratio: 3, permitMaximum: 165, lands: other, governingPermit: ITP, landCovers: ['Riparian'], cantShare: [] },
  { id: 'owl', species: 'Western Burrowing Owl', habitatType: 'Nesting and Foraging Habitat', ratio: 2, permitMaximum: 1650, lands: other, governingPermit: ITP, landCovers: ['Cropland', 'Grassland'], cantShare: ['fox', 'badger'] },
  { id: 'crane-forage', species: 'Greater Sandhill Crane', habitatType: 'Foraging Habitat', ratio: 1, permitMaximum: 1400, lands: other, governingPermit: EIR, landCovers: ['Cropland', 'Grassland', 'Seasonal Wetland'], cantShare: [] },
  { id: 'crane-roost', species: 'Greater Sandhill Crane', habitatType: 'Roosting Habitat', ratio: 2, permitMaximum: 220, lands: other, governingPermit: ITP, landCovers: ['Freshwater Marsh', 'Seasonal Wetland'], cantShare: [] },
  { id: 'blackbird', species: 'Tricolored Blackbird', habitatType: 'Foraging Habitat', ratio: 1, permitMaximum: 900, lands: other, governingPermit: ITP, landCovers: ['Cropland', 'Freshwater Marsh', 'Grassland'], cantShare: [] },
  { id: 'snake-aquatic', species: 'Giant Garter Snake', habitatType: 'Aquatic Habitat', ratio: 2, permitMaximum: 310, lands: other, governingPermit: BIOP, landCovers: ['Freshwater Marsh', 'Open Water'], cantShare: ['salamander-aquatic'] },
  { id: 'snake-upland', species: 'Giant Garter Snake', habitatType: 'Upland Habitat', ratio: 2, permitMaximum: 420, lands: other, governingPermit: BIOP, landCovers: ['Cropland', 'Grassland'], cantShare: [] },
  { id: 'turtle-upland', species: 'Western Pond Turtle', habitatType: 'Upland Habitat', ratio: 1, permitMaximum: 260, lands: other, governingPermit: EIR, landCovers: ['Grassland', 'Riparian'], cantShare: [] },
  { id: 'turtle-aquatic', species: 'Western Pond Turtle', habitatType: 'Aquatic Habitat', ratio: 1, permitMaximum: 120, lands: other, governingPermit: BIOP, landCovers: ['Freshwater Marsh', 'Open Water'], cantShare: [] },
  { id: 'salamander-upland', species: 'California Tiger Salamander', habitatType: 'Upland Habitat', ratio: 3, permitMaximum: 400, lands: other, governingPermit: ITP, landCovers: ['Grassland', 'Seasonal Wetland'], cantShare: [] },
  { id: 'salamander-aquatic', species: 'California Tiger Salamander', habitatType: 'Aquatic Habitat', ratio: 2, permitMaximum: 44, lands: other, governingPermit: ITP, landCovers: ['Seasonal Wetland'], cantShare: ['snake-aquatic'] },
  { id: 'frog', species: 'California Red-Legged Frog', habitatType: 'Dispersal Habitat', ratio: 2, permitMaximum: 180, lands: other, governingPermit: BIOP, landCovers: ['Grassland', 'Riparian'], cantShare: [] },
  { id: 'fox', species: 'San Joaquin Kit Fox', habitatType: 'Low Quality Habitat', ratio: 1, permitMaximum: 200, lands: other, governingPermit: BIOP, landCovers: ['Grassland'], cantShare: ['owl'] },
  { id: 'badger', species: 'American Badger', habitatType: 'Modeled Habitat', ratio: 1, permitMaximum: 240, lands: other, governingPermit: EIR, landCovers: ['Grassland'], cantShare: ['owl'] },
  { id: 'beetle', species: 'Valley Elderberry Longhorn Beetle', habitatType: 'Riparian Habitat', ratio: 3, permitMaximum: 140, lands: other, governingPermit: BIOP, landCovers: ['Riparian'], cantShare: [] },
  { id: 'cuckoo', species: 'Western Yellow-Billed Cuckoo', habitatType: 'Migratory Habitat', ratio: 2, permitMaximum: 90, lands: other, governingPermit: BIOP, landCovers: ['Riparian'], cantShare: [] },
  { id: 'lilaeopsis', species: "Mason's Lilaeopsis", habitatType: 'Modeled Habitat', ratio: 1, permitMaximum: 12, lands: cdfw, governingPermit: ITP, landCovers: ['Freshwater Marsh', 'Open Water'], cantShare: [] },
];

export const COMPONENTS: readonly ScheduleComponent[] = [
  { id: 'test-borings', name: 'Test Borings', impacts: {} },
  { id: 'access-road', name: 'Levee Access Road', impacts: { 'hawk-forage': 60, owl: 20, 'snake-upland': 20, badger: 10, fox: 10 } },
  { id: 'power', name: 'Power Line Relocation', impacts: { 'hawk-forage': 90, owl: 45, 'crane-forage': 40, frog: 10, 'salamander-upland': 10 } },
  { id: 'south-shaft', name: 'South Launch Shaft', impacts: { 'hawk-forage': 410, 'hawk-nest': 10, owl: 160, 'crane-forage': 120, blackbird: 170, 'snake-aquatic': 20, 'snake-upland': 40, 'turtle-upland': 50, beetle: 10, lilaeopsis: 3 } },
  { id: 'north-intake', name: 'North Intake', impacts: { 'hawk-forage': 140, 'hawk-nest': 20, 'crane-forage': 260, 'crane-roost': 20, blackbird: 80, 'snake-aquatic': 30, 'turtle-aquatic': 20, beetle: 20, cuckoo: 10, lilaeopsis: 4 } },
  { id: 'pumping-plant', name: 'Pumping Plant', impacts: { owl: 190, 'salamander-upland': 60, 'salamander-aquatic': 10, frog: 40, fox: 80, badger: 90, blackbird: 60 } },
  { id: 'aqueduct', name: 'Aqueduct Pipeline', impacts: { owl: 120, 'salamander-upland': 50, 'salamander-aquatic': 10, frog: 30, fox: 50, badger: 60, 'hawk-forage': 120 } },
  { id: 'south-intake', name: 'South Intake', impacts: { 'hawk-forage': 180, 'hawk-nest': 20, 'crane-forage': 310, 'crane-roost': 40, 'snake-aquatic': 40, 'turtle-aquatic': 30, beetle: 10, cuckoo: 20, lilaeopsis: 5 } },
  { id: 'maintenance-shafts', name: 'Maintenance Shafts', impacts: { 'hawk-forage': 130, 'crane-forage': 90, 'snake-upland': 30, 'turtle-upland': 40, blackbird: 70 } },
  { id: 'discharge', name: 'Discharge Structure', impacts: { owl: 30, frog: 10, 'turtle-aquatic': 10, badger: 10 } },
];

/** Newest first. The first one is current; the rest are read-only. */
export const REVISIONS: readonly ScheduleRevision[] = [
  {
    id: 'rev-4',
    name: 'Rev 4',
    published: '2026-11-12',
    starts: {
      'test-borings': '2029-04-02', 'access-road': '2031-03-10', power: '2032-05-03', 'south-shaft': '2033-02-14',
      'pumping-plant': '2034-01-16', 'north-intake': '2034-09-05', aqueduct: '2035-06-04', 'south-intake': '2036-04-07',
      'maintenance-shafts': '2037-03-02', discharge: '2038-07-12',
    },
  },
  {
    id: 'rev-3',
    name: 'Rev 3',
    published: '2026-06-24',
    starts: {
      'test-borings': '2029-04-02', 'access-road': '2031-03-10', power: '2031-10-06', 'south-shaft': '2032-08-16',
      'pumping-plant': '2034-01-16', 'north-intake': '2033-05-09', aqueduct: '2036-02-04', 'south-intake': '2035-04-02',
      'maintenance-shafts': '2036-09-14', discharge: '2037-07-13',
    },
  },
  {
    id: 'rev-2',
    name: 'Rev 2',
    published: '2025-12-10',
    starts: {
      'test-borings': '2029-01-08', 'access-road': '2030-06-03', power: '2031-04-07', 'south-shaft': '2031-11-03',
      'pumping-plant': '2033-03-07', 'north-intake': '2032-05-10', aqueduct: '2034-08-07', 'south-intake': '2034-03-06',
      'maintenance-shafts': '2035-09-03', discharge: '2037-02-02',
    },
  },
];

export const CURRENT_REVISION = REVISIONS[0];

// ── The plan as each revision holds it ──────────────────────────────────────
// `since` is the revision that first held a membership or credit; later ones carry it.

const SITES: readonly Site[] = [
  { id: 'heron-grassland', name: 'Heron Tract', landCover: 'Grassland', acres: 780 },
  { id: 'heron-cropland', name: 'Heron Tract', landCover: 'Cropland', acres: 240 },
  { id: 'heron-wetland', name: 'Heron Tract', landCover: 'Seasonal Wetland', acres: 60 },
  { id: 'alder-grassland', name: 'Alder Ponds', landCover: 'Grassland', acres: 260 },
  { id: 'alder-marsh', name: 'Alder Ponds', landCover: 'Freshwater Marsh', acres: 150 },
  { id: 'alder-water', name: 'Alder Ponds', landCover: 'Open Water', acres: 90 },
  { id: 'alder-riparian', name: 'Alder Ponds', landCover: 'Riparian', acres: 110 },
  { id: 'miller-cropland', name: 'Miller Island', landCover: 'Cropland', acres: 900 },
  { id: 'miller-grassland', name: 'Miller Island', landCover: 'Grassland', acres: 120 },
  { id: 'miller-marsh', name: 'Miller Island', landCover: 'Freshwater Marsh', acres: 80 },
  { id: 'miller-riparian', name: 'Miller Island', landCover: 'Riparian', acres: 45 },
];

type Seed<T> = T & { since: string };
type GroupSeed = Omit<HabitatGroup, 'members'> & { members: readonly Seed<GroupMember>[] };

const GROUPS: readonly GroupSeed[] = [
  { id: 'heron-fields', name: 'Heron Grassland', site: 'heron-grassland', acres: 520, yearAvailable: 2032, members: [
    { habitat: 'hawk-forage', since: 'rev-2' }, { habitat: 'owl', assigned: { 2032: 430 }, since: 'rev-2' }, { habitat: 'blackbird', assigned: { 2032: 360 }, since: 'rev-2' } ] },
  { id: 'heron-rise', name: 'Heron Rise', site: 'heron-grassland', acres: 105, yearAvailable: 2032, members: [
    { habitat: 'badger', since: 'rev-2' }, { habitat: 'turtle-upland', assigned: { 2032: 50 }, since: 'rev-2' } ] },
  { id: 'heron-cropland', name: 'Heron Cropland', site: 'heron-cropland', acres: 120, yearAvailable: 2032, members: [{ habitat: 'crane-forage', since: 'rev-3' }] },
  { id: 'heron-edges', name: 'Heron Field Edges', site: 'heron-cropland', acres: 60, yearAvailable: 2033, members: [{ habitat: 'snake-upland', since: 'rev-3' }] },
  { id: 'alder-uplands', name: 'Alder Uplands', site: 'alder-grassland', acres: 140, yearAvailable: 2032, members: [
    { habitat: 'hawk-forage', since: 'rev-3' }, { habitat: 'owl', assigned: { 2032: 110 }, since: 'rev-3' }, { habitat: 'snake-upland', assigned: { 2032: 90 }, since: 'rev-2' }, { habitat: 'turtle-upland', assigned: { 2032: 75 }, since: 'rev-2' } ] },
  { id: 'alder-marsh', name: 'Alder Marsh', site: 'alder-marsh', acres: 130, yearAvailable: 2033, members: [
    { habitat: 'snake-aquatic', since: 'rev-2' }, { habitat: 'turtle-aquatic', assigned: { 2033: 85 }, since: 'rev-2' }, { habitat: 'blackbird', assigned: { 2033: 45 }, since: 'rev-4' } ] },
  { id: 'alder-riparian', name: 'Alder Riparian', site: 'alder-riparian', acres: 99, yearAvailable: 2033, members: [
    { habitat: 'hawk-nest', since: 'rev-2' }, { habitat: 'beetle', assigned: { 2033: 70 }, since: 'rev-2' }, { habitat: 'cuckoo', assigned: { 2033: 30 }, since: 'rev-2' } ] },
  { id: 'miller-cropland', name: 'Miller Cropland', site: 'miller-cropland', acres: 480, yearAvailable: 2033, members: [
    { habitat: 'crane-forage', since: 'rev-2' }, { habitat: 'blackbird', assigned: { 2033: 150 }, since: 'rev-3' } ] },
  { id: 'miller-west', name: 'Miller West Fields', site: 'miller-cropland', acres: 380, yearAvailable: 2034, members: [{ habitat: 'hawk-forage', since: 'rev-2' }] },
  { id: 'miller-levee', name: 'Miller Levee Grassland', site: 'miller-grassland', acres: 65, yearAvailable: 2034, members: [{ habitat: 'owl', since: 'rev-4' }] },
  { id: 'miller-marsh', name: 'Miller Marsh', site: 'miller-marsh', acres: 60, yearAvailable: 2034, members: [{ habitat: 'crane-roost', since: 'rev-2' }] },
  { id: 'miller-shoreline', name: 'Miller Shoreline', site: 'miller-marsh', acres: 12, yearAvailable: 2033, members: [{ habitat: 'lilaeopsis', since: 'rev-2' }] },
  { id: 'miller-riparian', name: 'Miller Riparian', site: 'miller-riparian', acres: 40, yearAvailable: 2034, members: [{ habitat: 'beetle', since: 'rev-4' }] },
];

const CREDITS: readonly Seed<Credit>[] = [
  { id: 'bank-salamander-upland', source: 'Mitigation Bank', habitat: 'salamander-upland', status: 'Purchased', acres: 60, yearAvailable: 2032, assigned: { 2032: 40 }, since: 'rev-3' },
  { id: 'bank-salamander-aquatic', source: 'Mitigation Bank', habitat: 'salamander-aquatic', status: 'Purchased', acres: 44, yearAvailable: 2034, assigned: { 2034: 44 }, since: 'rev-4' },
  { id: 'bank-frog', source: 'Mitigation Bank', habitat: 'frog', status: 'Purchased', acres: 30, yearAvailable: 2032, assigned: { 2032: 30 }, since: 'rev-3' },
  { id: 'bank-fox', source: 'Mitigation Bank', habitat: 'fox', status: 'Purchased', acres: 90, yearAvailable: 2032, assigned: { 2032: 60 }, since: 'rev-3' },
  { id: 'third-owl', source: 'Third-Party Procurement', habitat: 'owl', status: 'Targeted', acres: 700, yearAvailable: null, assigned: {}, since: 'rev-4' },
  { id: 'third-frog', source: 'Third-Party Procurement', habitat: 'frog', status: 'Targeted', acres: 110, yearAvailable: 2035, assigned: {}, since: 'rev-4' },
];

/** The plan a revision was published with: what that one added plus everything carried in. */
function planIn(revision: string): MitigationPlan {
  const age = (id: string) => REVISIONS.findIndex((r) => r.id === id);
  const held = ({ since }: { since: string }) => age(since) >= age(revision);
  const drop = <T extends { since: string }>({ since: _, ...rest }: T) => rest;
  return {
    habitats: HABITATS,
    sites: SITES,
    groups: GROUPS.map((g) => ({ ...g, members: g.members.filter(held).map(drop) })).filter((g) => g.members.length),
    credits: CREDITS.filter(held).map(drop),
  };
}

export const PLANS: Readonly<Record<string, MitigationPlan>> = Object.fromEntries(REVISIONS.map((r) => [r.id, planIn(r.id)]));

export const revisionById = (id: string): ScheduleRevision => REVISIONS.find((r) => r.id === id) ?? CURRENT_REVISION;

// Whole-acre inputs times 1.1 leave float dust; a hundredth of an acre is plenty.
export const tidy = (n: number) => Math.round(n * 100) / 100;

/** Acres of impact from every component started by a year. */
export function impactsToDate(habitat: string, schedule: ScheduleRevision, year: number): number {
  return COMPONENTS.reduce(
    (sum, c) => (Number(schedule.starts[c.id].slice(0, 4)) <= year ? sum + (c.impacts[habitat] ?? 0) : sum),
    0,
  );
}

export function neededToDate(h: Habitat, schedule: ScheduleRevision, year: number): number {
  const stayAhead = h.lands === 'CDFW Lands' ? 1 : STAY_AHEAD;
  return tidy(Math.min(h.permitMaximum, impactsToDate(h.id, schedule, year) * h.ratio * stayAhead));
}

/** What a habitat can count from one group: its own amounts, or all of the acres. Never
 *  before the group is available, and never more than the group holds. */
function cap(byYear: AcresByYear, acres: number, from: number): { year: number; acres: number }[] {
  let room = acres;
  const out = new Map<number, number>();
  for (const [y, a] of Object.entries(byYear).sort(([x], [z]) => Number(x) - Number(z))) {
    const take = Math.min(a, room);
    room = tidy(room - take);
    const year = Math.max(Number(y), from);
    if (take > 0) out.set(year, tidy((out.get(year) ?? 0) + take));
  }
  return [...out].map(([year, n]) => ({ year, acres: n }));
}

export function supplyOf(plan: MitigationPlan, habitat: string): Supply[] {
  return [
    ...plan.groups.flatMap((g) =>
      g.members
        .filter((m) => m.habitat === habitat)
        .flatMap((m) => cap(m.assigned ?? { [g.yearAvailable]: g.acres }, g.acres, g.yearAvailable))
        .map((s) => ({ ...s, id: g.id, kind: 'group' as const, source: g.name })),
    ),
    ...plan.credits
      .filter((c) => c.habitat === habitat)
      .flatMap((c) => cap(c.assigned, c.acres, c.yearAvailable ?? 0).map((s) => ({ ...s, id: c.id, kind: 'credit' as const, source: c.source }))),
  ];
}

export function habitatYears(h: Habitat, schedule: ScheduleRevision, plan: MitigationPlan): HabitatYear[] {
  const supply = supplyOf(plan, h.id).map((s) => ({ ...s, left: s.acres }));
  let before = 0;
  let deficit = 0;
  return YEARS.map((year) => {
    const toDate = neededToDate(h, schedule, year);
    const newNeed = tidy(toDate - before);
    const priorDeficit = deficit;
    const needed = tidy(newNeed + priorDeficit);
    const ready = supply.filter((s) => s.year <= year && s.left > 0).sort((a, b) => b.left - a.left);
    const sources: SourceAcres[] = [];
    for (const s of ready) {
      const same = sources.find((x) => x.id === s.id);
      if (same) same.acres = tidy(same.acres + s.left);
      else sources.push({ id: s.id, source: s.source, acres: s.left });
    }
    const available = tidy(ready.reduce((sum, s) => sum + s.left, 0));
    const covered = Math.min(needed, available);
    let toUse = covered;
    for (const s of ready) {
      const used = Math.min(s.left, toUse);
      s.left = tidy(s.left - used);
      toUse = tidy(toUse - used);
    }
    before = toDate;
    deficit = tidy(needed - covered);
    return { habitat: h, newNeed, priorDeficit, needed, available, covered, difference: tidy(available - needed), sources };
  });
}

/** A plan measured against a schedule: its own revision's, or any other. */
export function planYears(plan: MitigationPlan, schedule: string, habitats: readonly Habitat[] = plan.habitats): PlanYear[] {
  const byHabitat = habitats.map((h) => habitatYears(h, revisionById(schedule), plan));
  let started = false;
  return YEARS.map((year, i) => {
    const rows = byHabitat.map((h) => h[i]);
    const sum = (pick: (r: HabitatYear) => number) => tidy(rows.reduce((s, r) => s + pick(r), 0));
    const needed = sum((r) => r.needed);
    const short = rows.filter((r) => r.difference < 0);
    started ||= needed > 0;
    return {
      year,
      status: !started ? 'not-started' : short.length ? 'off-track' : 'on-track',
      newNeed: sum((r) => r.newNeed),
      priorDeficit: sum((r) => r.priorDeficit),
      needed,
      covered: sum((r) => r.covered),
      difference: tidy(short.reduce((s, r) => s + r.difference, 0)),
      habitatsNeeding: rows.filter((r) => r.needed > 0).length,
      habitatsInDeficit: short.length,
      habitats: rows,
    };
  });
}

export const habitatName = (h: Habitat): string => `${h.species} ${h.habitatType}`;
/** "Swainson's Hawk Foraging": every name ends in Habitat, so a list can drop it. */
export const shortName = (h: Habitat): string => habitatName(h).replace(/ Habitat$/, '');
