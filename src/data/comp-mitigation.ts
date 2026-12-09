// COMPENSATORY MITIGATION — the records and the calculation over them. The data itself is
// in ./comp-mitigation-sample.
//
//   Acres Needed by a year = min(permit maximum, impacts to date × ratio × 1.1)
//
// Impacts land in the year a component starts. The 10% stay-ahead does not apply on
// CDFW Lands. A habitat's deficit carries into the next year as Prior Deficit, and
// acres left over after a year stay available for the next one.
//
// Two halves. The SCHEDULE (components, start dates, impacts) is another plan's record and
// arrives as a file; src/lib/comp-mitigation-schedule.ts matches a new one to the last. The
// MITIGATION PLAN (habitats, sites, habitat groups, credits) is what the page edits: one per
// revision, the current one editable. src/lib/comp-mitigation-edit.ts holds the edits and
// their rules; everything below is pure over whichever plan it is given.

import { YEARS } from './comp-mitigation-sample';
export { DATASET, HISTORY, INCOMING, LAND_COVERS, PLANS, REVISIONS, YEARS } from './comp-mitigation-sample';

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
  /** Impacts the permit caps separately but the plan covers together, by impact id. */
  parts?: readonly { id: string; name?: string; permitMaximum: number }[];
}

export type Lands = (typeof LANDS)[number];
export type GoverningPermit = (typeof PERMITS)[number];
export type LandCover = string;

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
  /** Construction start, YYYY-MM-DD or a bare year; null until there is one. */
  start: string | null;
  /** Acres of surface impact by habitat id. */
  impacts: Readonly<Record<string, number>>;
  /** Names of the mitigation sites this component builds. Set here, never in the file. */
  builds?: readonly string[];
  /** Impacts no component in the file accounts for. */
  unscheduled?: boolean;
}

export interface ScheduleRevision {
  id: string;
  name: string;
  published?: string;
  components: readonly ScheduleComponent[];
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
  /** Every habitat's Acres Available, a surplus included. */
  available: number;
  /** Sum of habitat deficits, as a negative number. A surplus never offsets another habitat. */
  difference: number;
  habitatsNeeding: number;
  habitatsInDeficit: number;
  habitats: HabitatYear[];
}

export const STAY_AHEAD = 1.1;

export const STATUS_LABEL: Record<YearStatus, string> = {
  'on-track': 'On Track',
  'off-track': 'Off Track',
  'not-started': 'Not Started',
};

export const LANDS = ['Other Lands', 'CDFW Lands'] as const;
export const PERMITS = ['Incidental Take Permit', 'Biological Opinion', 'Environmental Impact Report'] as const;
/**
 * Where a credit's acres come from besides the plan's own sites, which the Source list adds
 * from the data. The glossary's "None" is for habitats, not credits.
 */
export const CREDIT_SOURCES = ['Mitigation Bank', 'Third-Party Procurement'] as const;

// Whole-acre inputs times 1.1 leave float dust; a hundredth of an acre is plenty.
export const tidy = (n: number) => Math.round(n * 100) / 100;

// Each component's impact counts at the hundredth it shows, and each part's need is rounded
// before the parts are summed, so every row of the breakdown adds up by hand.
const impactOf = (c: ScheduleComponent, id: string): number => tidy(c.impacts[id] ?? 0);
const impactsOf = (id: string, schedule: ScheduleRevision, year: number): number =>
  tidy(schedule.components.reduce((sum, c) => (c.start && Number(c.start.slice(0, 4)) <= year ? sum + impactOf(c, id) : sum), 0));
const partNeed = (p: { id: string; permitMaximum: number }, schedule: ScheduleRevision, year: number, rate: number): number =>
  tidy(Math.min(p.permitMaximum, impactsOf(p.id, schedule, year) * rate));

/** Acres of impact from every component started by a year. */
export function impactsToDate(h: Habitat, schedule: ScheduleRevision, year: number): number {
  return tidy((h.parts ?? [h]).reduce((sum, p) => sum + impactsOf(p.id, schedule, year), 0));
}

export function neededToDate(h: Habitat, schedule: ScheduleRevision, year: number): number {
  const rate = h.ratio * (h.lands === 'CDFW Lands' ? 1 : STAY_AHEAD);
  const needed = (h.parts ?? [h]).reduce((sum, p) => sum + partNeed(p, schedule, year, rate), 0);
  return tidy(Math.min(h.permitMaximum, needed));
}

/** One separately capped part of a habitat, by a year. */
export interface NeededPart {
  id: string;
  name: string;
  impacts: number;
  /** Impacts × rate, before the part's own maximum. */
  uncapped: number;
  permitMaximum: number;
  needed: number;
}

export interface NeededComponent {
  id: string;
  name: string;
  start: string | null;
  impacts: number;
  /** For a habitat capped in parts, the part this impact counts toward. */
  part?: string;
}

/** Everything behind a habitat's Acres Needed in a year, each figure as the calculation uses it. */
export interface NeededBreakdown {
  /** Ratio times 1.1, or the ratio alone on CDFW Lands. */
  rate: number;
  stayAhead: boolean;
  impacts: number;
  /** Impacts × rate; for a habitat in parts, the parts' needs summed, each within its own maximum. */
  uncapped: number;
  /** Acres Needed to Date by the year: uncapped, up to the permit maximum. */
  toDate: number;
  /** The year before in the schedule, and Acres Needed to Date by then; null in the first year. */
  priorYear: number | null;
  before: number;
  newNeed: number;
  priorDeficit: number;
  needed: number;
  /** Only for habitats the permit caps in parts. */
  parts: NeededPart[] | null;
  started: NeededComponent[];
  later: NeededComponent[];
  undated: NeededComponent[];
}

const startYear = (c: { start: string | null }) => (c.start ? Number(c.start.slice(0, 4)) : null);

export function neededBreakdown(h: Habitat, schedule: ScheduleRevision, plan: MitigationPlan, year: number): NeededBreakdown {
  const stayAhead = h.lands !== 'CDFW Lands';
  const rate = h.ratio * (stayAhead ? STAY_AHEAD : 1);
  const parts = h.parts
    ? h.parts.map((p, i) => {
        const impacts = impactsOf(p.id, schedule, year);
        return { id: p.id, name: p.name ?? `Part ${i + 1}`, impacts, uncapped: tidy(impacts * rate), permitMaximum: p.permitMaximum, needed: partNeed(p, schedule, year, rate) };
      })
    : null;
  const i = YEARS.indexOf(year);
  const row = habitatYears(h, schedule, plan)[i];
  const components: NeededComponent[] = schedule.components
    .flatMap((c) =>
      h.parts
        ? h.parts.map((p) => ({ id: `${c.id}:${p.id}`, name: c.name, start: c.start, impacts: impactOf(c, p.id), part: p.id }))
        : [{ id: c.id, name: c.name, start: c.start, impacts: impactOf(c, h.id) }],
    )
    .filter((c) => c.impacts > 0)
    .sort((a, b) => (a.start ?? '9999').localeCompare(b.start ?? '9999') || b.impacts - a.impacts);
  const at = (c: NeededComponent) => startYear(c);
  return {
    rate,
    stayAhead,
    impacts: impactsToDate(h, schedule, year),
    uncapped: parts ? tidy(parts.reduce((s, p) => s + p.needed, 0)) : tidy(impactsToDate(h, schedule, year) * rate),
    toDate: neededToDate(h, schedule, year),
    priorYear: i > 0 ? YEARS[i - 1] : null,
    before: i > 0 ? neededToDate(h, schedule, YEARS[i - 1]) : 0,
    newNeed: row.newNeed,
    priorDeficit: row.priorDeficit,
    needed: row.needed,
    parts,
    started: components.filter((c) => at(c) !== null && at(c)! <= year),
    later: components.filter((c) => at(c) !== null && at(c)! > year),
    undated: components.filter((c) => at(c) === null),
  };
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
export function planYears(plan: MitigationPlan, schedule: ScheduleRevision, habitats: readonly Habitat[] = plan.habitats): PlanYear[] {
  const byHabitat = habitats.map((h) => habitatYears(h, schedule, plan));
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
      available: sum((r) => r.available),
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
