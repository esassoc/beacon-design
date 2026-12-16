// COMPENSATORY MITIGATION — the records and the calculation over them. The data itself is
// in ./comp-mitigation-sample.
//
//   Acres Needed by a year = min(permit maximum, impacts to date × ratio × (1 + stay-ahead))
//
// The ratio and the permit maximum are the highest of the habitat's permit terms, one row per
// source document. Impacts land in the year a component starts. The stay-ahead, 10% unless the
// plan says otherwise, does not apply on CDFW Lands. A habitat's deficit carries into the next year as Prior Deficit, and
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
  /** Aquatic requirements are tracked apart; semi-aquatic species count as Terrestrial. Left out, Terrestrial. */
  realm?: Realm;
}

export const REALMS = ['Terrestrial', 'Aquatic'] as const;
export type Realm = (typeof REALMS)[number];
export const realmOf = (h: Pick<Habitat, 'realm'>): Realm => h.realm ?? 'Terrestrial';

/**
 * What a source document requires for a whole species, across its habitats: a Biological
 * Opinion often names the species and not its habitats. At Least is owed however few the
 * impacts; At Most caps the species' need, shared across its habitats by their own need.
 */
export interface SpeciesTotal {
  id: string;
  species: string;
  document: GoverningPermit;
  applies: SpeciesTotalApplies;
  acres: number;
}
export const APPLIES = ['At Least', 'At Most'] as const;
export type SpeciesTotalApplies = (typeof APPLIES)[number];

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

/** What one source document says about one habitat. A blank is a document that is silent. */
export interface PermitTerm {
  habitat: string;
  document: GoverningPermit;
  ratio: number | null;
  /** Acres of impact the document assessed. */
  impact: number | null;
  /** Acres of mitigation the document requires: its cap on Acres Needed. */
  required: number | null;
}

export interface MitigationPlan {
  habitats: readonly Habitat[];
  sites: readonly Site[];
  groups: readonly HabitatGroup[];
  credits: readonly Credit[];
  /**
   * Every habitat's terms by document. Left out, each habitat has one: its governing permit's
   * ratio and maximum. A habitat's ratio and permit maximum are kept equal to the highest here.
   */
  terms?: readonly PermitTerm[];
  /** Added to the ratio off CDFW Lands, as a fraction: 0.1 is 10%. Left out, 10%. */
  stayAhead?: number;
  /** Totals a document sets for a whole species. Left out, none. */
  speciesTotals?: readonly SpeciesTotal[];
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
  /** The deficit, split by what in the plan will still cover it and what nothing does yet. */
  shortfall: Shortfall;
}

/**
 * A deficit, split: acres the habitat's groups hold that it doesn't count yet (later Year
 * Available, or not assigned), the same for its credits, Targeted or not, and the rest.
 */
export interface Shortfall {
  sites: number;
  credits: number;
  /** Acres no site or credit in the plan covers: what is left to buy. */
  still: number;
  /** The groups and credits holding acres the habitat doesn't count yet, and how many. */
  pending: SourceAcres[];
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
  /** Sum of every habitat's Still to Secure. */
  stillToSecure: number;
  /** The year's deficit split the same way as a habitat's: what sites and not-yet-counted credits will cover, then the rest. */
  shortfall: Omit<Shortfall, 'pending'>;
  habitatsNeeding: number;
  habitatsInDeficit: number;
  habitats: HabitatYear[];
}

/** The stay-ahead a plan starts with. */
export const STAY_AHEAD = 0.1;
export const stayAheadOf = (plan: Pick<MitigationPlan, 'stayAhead'>): number => plan.stayAhead ?? STAY_AHEAD;
const tidyRate = (n: number) => Math.round(n * 10_000) / 10_000;
/** Ratio × (1 + stay-ahead), or the ratio alone on CDFW Lands. */
export const rateOf = (h: Habitat, plan: Pick<MitigationPlan, 'stayAhead'>): number =>
  tidyRate(h.ratio * (h.lands === 'CDFW Lands' ? 1 : 1 + stayAheadOf(plan)));

export const STATUS_LABEL: Record<YearStatus, string> = {
  'on-track': 'On Track',
  'off-track': 'Off Track',
  'not-started': 'Not Started',
};

export const LANDS = ['Other Lands', 'CDFW Lands'] as const;
/** Source documents, in the order the terms list them. */
export const PERMITS = ['Biological Opinion', 'Incidental Take Permit', 'Environmental Impact Report'] as const;
export const PERMIT_SHORT: Record<GoverningPermit, string> = { 'Biological Opinion': 'BO', 'Incidental Take Permit': 'ITP', 'Environmental Impact Report': 'EIR' };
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

type NeedPlan = Pick<MitigationPlan, 'stayAhead' | 'speciesTotals' | 'habitats'>;

/** A habitat's need by a year on its own terms: impacts × rate, up to its permit maximum. */
function ownNeedToDate(h: Habitat, schedule: ScheduleRevision, year: number, plan: Pick<MitigationPlan, 'stayAhead'>): number {
  const rate = rateOf(h, plan);
  const needed = (h.parts ?? [h]).reduce((sum, p) => sum + partNeed(p, schedule, year, rate), 0);
  return tidy(Math.min(h.permitMaximum, needed));
}

/** A species total, the highest each way when documents differ. */
export function speciesTotal(plan: Pick<MitigationPlan, 'speciesTotals'>, species: string, applies: SpeciesTotalApplies): SpeciesTotal | null {
  const mine = (plan.speciesTotals ?? []).filter((t) => t.species === species && t.applies === applies && t.acres > 0);
  return mine.length ? mine.reduce((a, b) => (b.acres > a.acres ? b : a)) : null;
}

/** Every habitat of a species by a year, each on its own terms, before any species total. */
export function speciesNeed(plan: NeedPlan, species: string, schedule: ScheduleRevision, year: number): number {
  return tidy(plan.habitats.filter((x) => x.species === species).reduce((sum, x) => sum + ownNeedToDate(x, schedule, year, plan), 0));
}

/** An At Most species total the species' own need has passed by a year. */
export interface SpeciesCap {
  total: SpeciesTotal;
  /** Every habitat of the species, each on its own terms. */
  needed: number;
}
export function speciesCap(h: Habitat, schedule: ScheduleRevision, year: number, plan: NeedPlan): SpeciesCap | null {
  const total = speciesTotal(plan, h.species, 'At Most');
  if (!total) return null;
  const needed = speciesNeed(plan, h.species, schedule, year);
  return needed > total.acres ? { total, needed } : null;
}

/**
 * Under an At Most species total, the total is used up in the order the need arrives: each
 * year's new need for the species fits in what is left of it, shared among its habitats by
 * their own new need that year. A habitat's need never goes down from one year to the next.
 */
function sharedNeedToDate(h: Habitat, schedule: ScheduleRevision, year: number, plan: NeedPlan, total: SpeciesTotal): number {
  const mine = plan.habitats.filter((x) => x.species === h.species);
  const years = [...YEARS.filter((y) => y < year), year];
  let room = total.acres;
  let kept = 0;
  const before = new Map(mine.map((x) => [x.id, 0]));
  for (const y of years) {
    const fresh = mine.map((x) => {
      const own = ownNeedToDate(x, schedule, y, plan);
      const n = Math.max(0, own - before.get(x.id)!);
      before.set(x.id, own);
      return { id: x.id, n };
    });
    const all = fresh.reduce((sum, f) => sum + f.n, 0);
    const fits = Math.min(room, all);
    room -= fits;
    if (all > 0) kept += (fresh.find((f) => f.id === h.id)!.n * fits) / all;
  }
  return tidy(kept);
}

export function neededToDate(h: Habitat, schedule: ScheduleRevision, year: number, plan: NeedPlan): number {
  const total = speciesTotal(plan, h.species, 'At Most');
  return total ? sharedNeedToDate(h, schedule, year, plan, total) : ownNeedToDate(h, schedule, year, plan);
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
  /** Ratio × (1 + stay-ahead), or the ratio alone on CDFW Lands. */
  rate: number;
  stayAhead: boolean;
  /** The plan's stay-ahead as a fraction, whether or not this habitat takes it. */
  stayAheadShare: number;
  impacts: number;
  /** Impacts × rate; for a habitat in parts, the parts' needs summed, each within its own maximum. */
  uncapped: number;
  /** Up to the permit maximum, before any species total. */
  own: number;
  /** An At Most species total that holds this habitat's need down by the year. */
  species: SpeciesCap | null;
  /** Acres Needed to Date by the year: uncapped, up to the permit maximum, then its share of any species total. */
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
  const rate = rateOf(h, plan);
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
    stayAheadShare: stayAheadOf(plan),
    impacts: impactsToDate(h, schedule, year),
    uncapped: parts ? tidy(parts.reduce((s, p) => s + p.needed, 0)) : tidy(impactsToDate(h, schedule, year) * rate),
    own: ownNeedToDate(h, schedule, year, plan),
    species: speciesCap(h, schedule, year, plan),
    toDate: neededToDate(h, schedule, year, plan),
    priorYear: i > 0 ? YEARS[i - 1] : null,
    before: i > 0 ? neededToDate(h, schedule, YEARS[i - 1], plan) : 0,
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
  const all = supplyOf(plan, h.id);
  const supply = all.map((s) => ({ ...s, left: s.acres }));
  // Everything the plan holds for this habitat, counted yet or not: each group it is in, whole,
  // and each credit, whatever its status or year.
  const held = {
    group: tidy(plan.groups.filter((g) => g.members.some((m) => m.habitat === h.id)).reduce((sum, g) => sum + g.acres, 0)),
    credit: tidy(plan.credits.filter((c) => c.habitat === h.id).reduce((sum, c) => sum + c.acres, 0)),
  };
  const countedBy = (kind: Supply['kind'], year: number) => tidy(all.filter((s) => s.kind === kind && s.year <= year).reduce((sum, s) => sum + s.acres, 0));
  // A group counts whole toward what it could still give: groups stack, so its acres are the ceiling, assigned or not.
  const holdings = [
    ...plan.groups.filter((g) => g.members.some((m) => m.habitat === h.id)).map((g) => ({ id: g.id, source: g.name, acres: g.acres })),
    ...plan.credits.filter((c) => c.habitat === h.id).map((c) => ({ id: c.id, source: c.source, acres: c.acres })),
  ];
  const pendingBy = (year: number): SourceAcres[] =>
    holdings
      .map((x) => ({ ...x, acres: tidy(x.acres - all.filter((s) => s.id === x.id && s.year <= year).reduce((sum, s) => sum + s.acres, 0)) }))
      .filter((x) => x.acres > 0);
  let before = 0;
  let deficit = 0;
  return YEARS.map((year) => {
    const toDate = neededToDate(h, schedule, year, plan);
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
    const sites = Math.min(deficit, Math.max(0, tidy(held.group - countedBy('group', year))));
    const credits = Math.min(tidy(deficit - sites), Math.max(0, tidy(held.credit - countedBy('credit', year))));
    const shortfall = { sites, credits, still: tidy(deficit - sites - credits), pending: deficit > 0 ? pendingBy(year) : [] };
    return { habitat: h, newNeed, priorDeficit, needed, available, covered, difference: tidy(available - needed), sources, shortfall };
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
      stillToSecure: sum((r) => r.shortfall.still),
      shortfall: { sites: sum((r) => r.shortfall.sites), credits: sum((r) => r.shortfall.credits), still: sum((r) => r.shortfall.still) },
      habitatsNeeding: rows.filter((r) => r.needed > 0).length,
      habitatsInDeficit: short.length,
      habitats: rows,
    };
  });
}

export const habitatName = (h: Habitat): string => `${h.species} ${h.habitatType}`;
/** "Swainson's Hawk Foraging": every name ends in Habitat, so a list can drop it. */
export const shortName = (h: Habitat): string => habitatName(h).replace(/ Habitat$/, '');

// ── Permit terms ────────────────────────────────────────────────────────────

/** Every habitat's terms: the plan's own, or one row each from its governing permit. */
export function termsOf(plan: MitigationPlan): readonly PermitTerm[] {
  return plan.terms ?? plan.habitats.map((h) => ({ habitat: h.id, document: h.governingPermit, ratio: h.ratio, impact: null, required: h.permitMaximum }));
}

/** One habitat's terms, one per document in order, blank where the plan has none. */
export function termRows(plan: MitigationPlan, habitat: string): PermitTerm[] {
  const mine = termsOf(plan).filter((t) => t.habitat === habitat);
  return PERMITS.map((document) => mine.find((t) => t.document === document) ?? { habitat, document, ratio: null, impact: null, required: null });
}

/** The highest of a value across the documents, and every document that gives it. */
export interface Governing {
  value: number;
  from: GoverningPermit[];
}

function highest(rows: readonly PermitTerm[], pick: (t: PermitTerm) => number | null): Governing | null {
  const given = rows.filter((t) => (pick(t) ?? 0) > 0);
  if (!given.length) return null;
  const value = Math.max(...given.map((t) => pick(t)!));
  return { value, from: given.filter((t) => pick(t) === value).map((t) => t.document) };
}

/** A habitat's ratio and permit maximum: the highest across its documents, and where each is from. */
export function governing(plan: MitigationPlan, habitat: string): { ratio: Governing | null; maximum: Governing | null } {
  const rows = termRows(plan, habitat);
  return { ratio: highest(rows, (t) => t.ratio), maximum: highest(rows, (t) => t.required) };
}

/** "ITP" or "BO, ITP": the documents a governing value comes from. */
export const fromText = (g: Governing | null): string => g?.from.map((d) => PERMIT_SHORT[d]).join(', ') ?? '';

// ── Priority and filters ────────────────────────────────────────────────────

/** ITP species are mitigated before construction starts, the Biological Opinion's next, the EIR's last. */
export const PRIORITY: readonly GoverningPermit[] = ['Incidental Take Permit', 'Biological Opinion', 'Environmental Impact Report'];

/** The documents that say anything about a habitat, in priority order. */
export function documentsOf(plan: MitigationPlan, habitat: string): GoverningPermit[] {
  const said = termsOf(plan).filter((t) => t.habitat === habitat && (t.ratio !== null || t.impact !== null || t.required !== null));
  // A species total covers every habitat of its species: a Biological Opinion often names only the species.
  const species = plan.habitats.find((h) => h.id === habitat)?.species;
  const totals = (plan.speciesTotals ?? []).filter((t) => t.species === species);
  return PRIORITY.filter((d) => said.some((t) => t.document === d) || totals.some((t) => t.document === d));
}

/** The highest-priority document that covers a habitat. */
export function tierOf(plan: MitigationPlan, h: Habitat): GoverningPermit {
  return documentsOf(plan, h.id)[0] ?? h.governingPermit;
}

// ── Acres no year accounts for ──────────────────────────────────────────────

/** An At Least species total the schedule's impacts never reach by the last year. */
export interface NoYearSpecies {
  species: string;
  total: SpeciesTotal;
  /** Every habitat of the species by the last year. */
  needed: number;
  /** The total less what the years need: owed, in no year yet. */
  noYear: number;
  /** Acres the species' groups and credits hold beyond what the years use. */
  available: number;
  /** What no site or credit in the plan covers. */
  still: number;
}

/**
 * Acres a habitat's groups and credits hold beyond what the years use, the last year's deficit
 * included: that deficit already counts on whatever is held but not yet counted. Groups count
 * whole, as they stack.
 */
function leftOver(h: Habitat, schedule: ScheduleRevision, plan: MitigationPlan): number {
  const held =
    plan.groups.filter((g) => g.members.some((m) => m.habitat === h.id)).reduce((sum, g) => sum + g.acres, 0) +
    plan.credits.filter((c) => c.habitat === h.id).reduce((sum, c) => sum + c.acres, 0);
  const years = habitatYears(h, schedule, plan);
  const used = years.reduce((sum, r) => sum + r.covered, 0) + Math.max(0, -years[years.length - 1].difference);
  return Math.max(0, tidy(held - used));
}

export interface NoYearTotal {
  needed: number;
  available: number;
  still: number;
}
export const noYearTotal = (list: readonly NoYearSpecies[]): NoYearTotal => {
  const sum = (pick: (s: NoYearSpecies) => number) => tidy(list.reduce((n, s) => n + pick(s), 0));
  return { needed: sum((s) => s.noYear), available: sum((s) => s.available), still: sum((s) => s.still) };
};

/** Species, among the habitats shown, whose At Least total is more than every year's need. */
export function noYearSpecies(plan: MitigationPlan, schedule: ScheduleRevision, habitats: readonly Habitat[] = plan.habitats): NoYearSpecies[] {
  const last = YEARS[YEARS.length - 1];
  return [...new Set(habitats.map((h) => h.species))].flatMap((species) => {
    const total = speciesTotal(plan, species, 'At Least');
    if (!total) return [];
    const mine = plan.habitats.filter((h) => h.species === species);
    const needed = tidy(mine.reduce((sum, h) => sum + neededToDate(h, schedule, last, plan), 0));
    const noYear = tidy(total.acres - needed);
    if (noYear <= 0) return [];
    const available = Math.min(noYear, tidy(mine.reduce((sum, h) => sum + leftOver(h, schedule, plan), 0)));
    return [{ species, total, needed, noYear, available, still: tidy(noYear - available) }];
  });
}
