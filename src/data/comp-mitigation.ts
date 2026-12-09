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

export interface Habitat {
  id: string;
  species: string;
  habitatType: string;
  /** Acres of mitigation per acre of impact. */
  ratio: number;
  /** The most acres the permit can ask for. */
  permitMaximum: number;
  lands: 'CDFW Lands' | 'Other Lands';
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

/** Acres the plan gives a habitat from one source, counted from a year on. */
export interface Assignment {
  habitat: string;
  source: string;
  acres: number;
  yearAvailable: number;
  /** The mitigation revision that first held this assignment; later ones carry it. */
  since: string;
}

export interface SourceAcres {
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

const other = 'Other Lands' as const;
const cdfw = 'CDFW Lands' as const;

export const HABITATS: readonly Habitat[] = [
  { id: 'hawk-forage', species: "Swainson's Hawk", habitatType: 'Foraging Habitat', ratio: 1, permitMaximum: 2100, lands: other },
  { id: 'hawk-nest', species: "Swainson's Hawk", habitatType: 'Nesting Habitat', ratio: 3, permitMaximum: 165, lands: other },
  { id: 'owl', species: 'Western Burrowing Owl', habitatType: 'Nesting and Foraging Habitat', ratio: 2, permitMaximum: 1650, lands: other },
  { id: 'crane-forage', species: 'Greater Sandhill Crane', habitatType: 'Foraging Habitat', ratio: 1, permitMaximum: 1400, lands: other },
  { id: 'crane-roost', species: 'Greater Sandhill Crane', habitatType: 'Roosting Habitat', ratio: 2, permitMaximum: 220, lands: other },
  { id: 'blackbird', species: 'Tricolored Blackbird', habitatType: 'Foraging Habitat', ratio: 1, permitMaximum: 900, lands: other },
  { id: 'snake-aquatic', species: 'Giant Garter Snake', habitatType: 'Aquatic Habitat', ratio: 2, permitMaximum: 310, lands: other },
  { id: 'snake-upland', species: 'Giant Garter Snake', habitatType: 'Upland Habitat', ratio: 2, permitMaximum: 420, lands: other },
  { id: 'turtle-upland', species: 'Western Pond Turtle', habitatType: 'Upland Habitat', ratio: 1, permitMaximum: 260, lands: other },
  { id: 'turtle-aquatic', species: 'Western Pond Turtle', habitatType: 'Aquatic Habitat', ratio: 1, permitMaximum: 120, lands: other },
  { id: 'salamander-upland', species: 'California Tiger Salamander', habitatType: 'Upland Habitat', ratio: 3, permitMaximum: 400, lands: other },
  { id: 'salamander-aquatic', species: 'California Tiger Salamander', habitatType: 'Aquatic Habitat', ratio: 2, permitMaximum: 44, lands: other },
  { id: 'frog', species: 'California Red-Legged Frog', habitatType: 'Dispersal Habitat', ratio: 2, permitMaximum: 180, lands: other },
  { id: 'fox', species: 'San Joaquin Kit Fox', habitatType: 'Low Quality Habitat', ratio: 1, permitMaximum: 200, lands: other },
  { id: 'badger', species: 'American Badger', habitatType: 'Modeled Habitat', ratio: 1, permitMaximum: 240, lands: other },
  { id: 'beetle', species: 'Valley Elderberry Longhorn Beetle', habitatType: 'Riparian Habitat', ratio: 3, permitMaximum: 140, lands: other },
  { id: 'cuckoo', species: 'Western Yellow-Billed Cuckoo', habitatType: 'Migratory Habitat', ratio: 2, permitMaximum: 90, lands: other },
  { id: 'lilaeopsis', species: "Mason's Lilaeopsis", habitatType: 'Modeled Habitat, CDFW Lands', ratio: 1, permitMaximum: 12, lands: cdfw },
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

const HERON = 'Heron Tract';
const ALDER = 'Alder Ponds';
const MILLER = 'Miller Island';
const BANK = 'Mitigation Bank';

export const ASSIGNMENTS: readonly Assignment[] = [
  { habitat: 'hawk-forage', source: HERON, acres: 520, yearAvailable: 2032, since: 'rev-2' },
  { habitat: 'hawk-forage', source: MILLER, acres: 380, yearAvailable: 2034, since: 'rev-2' },
  { habitat: 'hawk-forage', source: ALDER, acres: 140, yearAvailable: 2032, since: 'rev-3' },
  { habitat: 'hawk-nest', source: ALDER, acres: 99, yearAvailable: 2033, since: 'rev-2' },
  { habitat: 'owl', source: HERON, acres: 430, yearAvailable: 2032, since: 'rev-2' },
  { habitat: 'owl', source: ALDER, acres: 110, yearAvailable: 2032, since: 'rev-3' },
  { habitat: 'owl', source: MILLER, acres: 65, yearAvailable: 2034, since: 'rev-4' },
  { habitat: 'crane-forage', source: MILLER, acres: 480, yearAvailable: 2033, since: 'rev-2' },
  { habitat: 'crane-forage', source: HERON, acres: 120, yearAvailable: 2032, since: 'rev-3' },
  { habitat: 'crane-roost', source: MILLER, acres: 60, yearAvailable: 2034, since: 'rev-2' },
  { habitat: 'blackbird', source: HERON, acres: 360, yearAvailable: 2032, since: 'rev-2' },
  { habitat: 'blackbird', source: MILLER, acres: 150, yearAvailable: 2033, since: 'rev-3' },
  { habitat: 'blackbird', source: ALDER, acres: 45, yearAvailable: 2033, since: 'rev-4' },
  { habitat: 'snake-aquatic', source: ALDER, acres: 130, yearAvailable: 2033, since: 'rev-2' },
  { habitat: 'snake-upland', source: ALDER, acres: 90, yearAvailable: 2032, since: 'rev-2' },
  { habitat: 'snake-upland', source: HERON, acres: 60, yearAvailable: 2033, since: 'rev-3' },
  { habitat: 'turtle-upland', source: ALDER, acres: 75, yearAvailable: 2032, since: 'rev-2' },
  { habitat: 'turtle-upland', source: HERON, acres: 50, yearAvailable: 2032, since: 'rev-2' },
  { habitat: 'turtle-aquatic', source: ALDER, acres: 85, yearAvailable: 2033, since: 'rev-2' },
  { habitat: 'salamander-upland', source: BANK, acres: 40, yearAvailable: 2032, since: 'rev-3' },
  { habitat: 'salamander-aquatic', source: BANK, acres: 44, yearAvailable: 2034, since: 'rev-4' },
  { habitat: 'frog', source: BANK, acres: 30, yearAvailable: 2032, since: 'rev-3' },
  { habitat: 'fox', source: BANK, acres: 60, yearAvailable: 2032, since: 'rev-3' },
  { habitat: 'badger', source: HERON, acres: 105, yearAvailable: 2032, since: 'rev-2' },
  { habitat: 'beetle', source: ALDER, acres: 70, yearAvailable: 2033, since: 'rev-2' },
  { habitat: 'beetle', source: MILLER, acres: 40, yearAvailable: 2034, since: 'rev-4' },
  { habitat: 'cuckoo', source: ALDER, acres: 30, yearAvailable: 2033, since: 'rev-2' },
  { habitat: 'lilaeopsis', source: MILLER, acres: 12, yearAvailable: 2033, since: 'rev-2' },
];

export const revisionById = (id: string): ScheduleRevision => REVISIONS.find((r) => r.id === id) ?? CURRENT_REVISION;

/** The plan as it stood in a revision: what that one added plus everything carried into it. */
function assignmentsIn(planRevision: string): Assignment[] {
  const age = (id: string) => REVISIONS.findIndex((r) => r.id === id);
  return ASSIGNMENTS.filter((a) => age(a.since) >= age(planRevision));
}

// Whole-acre inputs times 1.1 leave float dust; a hundredth of an acre is plenty.
const tidy = (n: number) => Math.round(n * 100) / 100;

function impactsToDate(habitat: string, schedule: ScheduleRevision, year: number): number {
  return COMPONENTS.reduce(
    (sum, c) => (Number(schedule.starts[c.id].slice(0, 4)) <= year ? sum + (c.impacts[habitat] ?? 0) : sum),
    0,
  );
}

export function neededToDate(h: Habitat, schedule: ScheduleRevision, year: number): number {
  const stayAhead = h.lands === 'CDFW Lands' ? 1 : STAY_AHEAD;
  return tidy(Math.min(h.permitMaximum, impactsToDate(h.id, schedule, year) * h.ratio * stayAhead));
}

function habitatYears(h: Habitat, schedule: ScheduleRevision, plan: readonly Assignment[]): HabitatYear[] {
  const supply = plan.filter((a) => a.habitat === h.id).map((a) => ({ ...a, left: a.acres }));
  let before = 0;
  let deficit = 0;
  return YEARS.map((year) => {
    const toDate = neededToDate(h, schedule, year);
    const newNeed = tidy(toDate - before);
    const priorDeficit = deficit;
    const needed = tidy(newNeed + priorDeficit);
    const ready = supply.filter((s) => s.yearAvailable <= year && s.left > 0).sort((a, b) => b.left - a.left);
    const sources = ready.map((s) => ({ source: s.source, acres: s.left }));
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

/** The plan held in one revision, measured against a schedule: its own, or any other. */
export function planYears(planRevision: string, schedule: string, habitats: readonly Habitat[] = HABITATS): PlanYear[] {
  const plan = assignmentsIn(planRevision);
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
