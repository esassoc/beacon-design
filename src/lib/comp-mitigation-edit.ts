// Edits to a mitigation plan: the rules each record must meet, the new plan a save makes,
// and what the history says about it. Pure, so the panels and the dialog share one set of
// rules. The store (src/components/bcn/comp-mitigation-store.ts) keeps the result.
import { habitatName, shortName, supplyOf, tidy } from '../data/comp-mitigation';
import type { AcresByYear, Credit, Habitat, HabitatGroup, LandCover, MitigationPlan, Site } from '../data/comp-mitigation';

export type RecordType = 'Habitat' | 'Site' | 'Habitat Group' | 'Credit' | 'Eligibility' | 'Schedule' | 'Revision';
/** A record's own verbs, then a revision's: the words on the button that did it. */
export type Action = 'Added' | 'Changed' | 'Deleted' | 'Published' | 'Made Current' | 'Undid Make Current' | 'Removed' | 'Undid Save';

export interface Change {
  field: string;
  before: string;
  after: string;
}

export interface Edit {
  action: Action;
  record: RecordType;
  recordId: string;
  name: string;
  /** Habitats whose acres or rules the edit touches; their dialog lists it. */
  habitats: readonly string[];
  changes: readonly Change[];
}

export interface HistoryEntry extends Edit {
  id: string;
  /** Local time, YYYY-MM-DDTHH:mm. */
  at: string;
  person: string;
}

export interface Saved {
  plan: MitigationPlan;
  edits: Edit[];
}

/** Message by field name; empty when the record can be saved. */
export type Errors = Record<string, string>;

const ac = (n: number) => `${n.toLocaleString('en-US', { maximumFractionDigits: 2 })} ac`;
const total = (xs: readonly number[]) => tidy(xs.reduce((a, b) => a + b, 0));

export const siteName = (s: Site): string => `${s.name} ${s.landCover}`;
const habitatOf = (plan: MitigationPlan, id: string): Habitat => plan.habitats.find((h) => h.id === id)!;
const names = (plan: MitigationPlan, ids: readonly string[]) => ids.map((id) => shortName(habitatOf(plan, id))).sort();

/** Acres of a site already in groups, leaving out one group while it is being edited. */
export const inGroups = (plan: MitigationPlan, site: string, except = ''): number =>
  total(plan.groups.filter((g) => g.site === site && g.id !== except).map((g) => g.acres));
export const creditUsed = (c: Credit): number => Math.min(c.acres, total(Object.values(c.assigned)));

/** Acres this habitat counts from a group or credit, by the year they start. */
export function assignedByYear(plan: MitigationPlan, habitat: string, source: string): AcresByYear {
  return Object.fromEntries(supplyOf(plan, habitat).filter((s) => s.id === source).map((s) => [s.year, s.acres]));
}

// ── Rules ───────────────────────────────────────────────────────────────────

const REQUIRED = 'Required';
const positive = (n: number) => Number.isFinite(n) && n > 0;

export function checkHabitat(h: Habitat): Errors {
  const e: Errors = {};
  if (!positive(h.ratio)) e.ratio = 'Enter a number above 0';
  if (!positive(h.permitMaximum)) e.permitMaximum = 'Enter acres above 0';
  return e;
}

export function checkSite(plan: MitigationPlan, s: Site): Errors {
  const e: Errors = {};
  const used = inGroups(plan, s.id);
  if (!s.name) e.name = REQUIRED;
  else if (plan.sites.some((x) => x.id !== s.id && siteName(x).toLowerCase() === siteName(s).toLowerCase())) e.name = `${siteName(s)} already exists`;
  if (!positive(s.acres)) e.acres = 'Enter acres above 0';
  else if (s.acres < used) e.acres = `${ac(used)} already in habitat groups`;
  const blocked = plan.groups.filter((g) => g.site === s.id).flatMap((g) => g.members).map((m) => habitatOf(plan, m.habitat)).find((h) => !h.landCovers.includes(s.landCover));
  if (blocked) e.landCover = `${shortName(blocked)} can't use ${s.landCover}`;
  return e;
}

export function checkGroup(plan: MitigationPlan, g: HabitatGroup): Errors {
  const e: Errors = {};
  const site = plan.sites.find((s) => s.id === g.site);
  if (!g.name) e.name = REQUIRED;
  else if (plan.groups.some((x) => x.id !== g.id && x.name.toLowerCase() === g.name.toLowerCase())) e.name = `${g.name} already exists`;
  if (!site) e.site = REQUIRED;
  const room = site ? tidy(site.acres - inGroups(plan, site.id, g.id)) : Infinity;
  if (!positive(g.acres)) e.acres = 'Enter acres above 0';
  else if (g.acres > room) e.acres = `${ac(room)} unassigned at this site`;
  if (!g.yearAvailable) e.yearAvailable = REQUIRED;
  if (!g.members.length) e.members = 'Select at least one habitat';
  return e;
}

export function checkCredit(plan: MitigationPlan, c: Credit): Errors {
  const e: Errors = {};
  const used = total(Object.values(plan.credits.find((x) => x.id === c.id)?.assigned ?? {}));
  if (!c.source) e.source = REQUIRED;
  if (!c.habitat) e.habitat = REQUIRED;
  if (!positive(c.acres)) e.acres = 'Enter acres above 0';
  else if (c.acres < used) e.acres = `${ac(used)} already used`;
  return e;
}

export function checkEligibility(plan: MitigationPlan, id: string, landCovers: readonly LandCover[], cantShare: readonly string[]): Errors {
  const e: Errors = {};
  if (!landCovers.length) e.landCovers = 'Select at least one land cover';
  for (const g of plan.groups.filter((x) => x.members.some((m) => m.habitat === id))) {
    const cover = plan.sites.find((s) => s.id === g.site)!.landCover;
    if (!landCovers.includes(cover)) e.landCovers ??= `In ${g.name}, which is ${cover}`;
    const other = g.members.find((m) => cantShare.includes(m.habitat));
    if (other) e.cantShare ??= `In ${g.name} with ${shortName(habitatOf(plan, other.habitat))}`;
  }
  return e;
}

// ── Saves ───────────────────────────────────────────────────────────────────

/** A field's value, or a list of names when only what joined or left it is worth saying. */
type Fields<T> = readonly (readonly [string, (r: T) => string | readonly string[]])[];

/** Every field a new record starts with, or only what changed on an existing one. */
function describe<T>(fields: Fields<T>, before: T | undefined, after: T | undefined): Change[] {
  const said = (v: string | readonly string[]) => (typeof v === 'string' ? v : v.join(', ') || 'None');
  return fields
    .flatMap(([field, read]): Change[] => {
      const was = before ? read(before) : '';
      const is = after ? read(after) : '';
      if (typeof was === 'string' || typeof is === 'string') return [{ field, before: said(was), after: said(is) }];
      return [
        { field: `${field} Added`, before: '', after: is.filter((x) => !was.includes(x)).join(', ') },
        { field: `${field} Removed`, before: '', after: was.filter((x) => !is.includes(x)).join(', ') },
      ];
    })
    .filter((c) => c.before !== c.after);
}

const put = <T extends { id: string }>(list: readonly T[], item: T): T[] =>
  list.some((x) => x.id === item.id) ? list.map((x) => (x.id === item.id ? item : x)) : [...list, item];

/** One edit, or none when nothing changed. */
function result(plan: MitigationPlan, edit: Omit<Edit, 'action'>, before: unknown, after: unknown): Saved {
  const action: Action = !before ? 'Added' : !after ? 'Deleted' : 'Changed';
  if (action === 'Changed') return { plan, edits: edit.changes.length ? [{ action, ...edit }] : [] };
  // A whole record's name already says its name field, and a credit's its habitat.
  return { plan, edits: [{ action, ...edit, changes: edit.changes.filter((c) => !edit.name.includes(c.before || c.after)) }] };
}

const HABITAT_FIELDS: Fields<Habitat> = [
  ['Lands', (h) => h.lands],
  ['Governing Permit', (h) => h.governingPermit],
  ['Ratio', (h) => `${h.ratio} to 1`],
  ['Permit Maximum', (h) => ac(h.permitMaximum)],
];

export function saveHabitat(plan: MitigationPlan, h: Habitat): Saved {
  const before = habitatOf(plan, h.id);
  return result({ ...plan, habitats: put(plan.habitats, h) }, { record: 'Habitat', recordId: h.id, name: habitatName(h), habitats: [h.id], changes: describe(HABITAT_FIELDS, before, h) }, before, h);
}

const SITE_FIELDS: Fields<Site> = [
  ['Site', (s) => s.name],
  ['Land Cover', (s) => s.landCover],
  ['Acres', (s) => ac(s.acres)],
];

export function saveSite(plan: MitigationPlan, s: Site): Saved {
  const before = plan.sites.find((x) => x.id === s.id);
  return result({ ...plan, sites: put(plan.sites, s) }, { record: 'Site', recordId: s.id, name: siteName(s), habitats: [], changes: describe(SITE_FIELDS, before, s) }, before, s);
}

export function deleteSite(plan: MitigationPlan, id: string): Saved {
  const s = plan.sites.find((x) => x.id === id)!;
  return result({ ...plan, sites: plan.sites.filter((x) => x.id !== id) }, { record: 'Site', recordId: id, name: siteName(s), habitats: [], changes: describe(SITE_FIELDS, s, undefined) }, s, undefined);
}

const groupFields = (plan: MitigationPlan): Fields<HabitatGroup> => [
  ['Group', (g) => g.name],
  ['Site', (g) => siteName(plan.sites.find((s) => s.id === g.site)!)],
  ['Acres', (g) => ac(g.acres)],
  ['Year Available', (g) => String(g.yearAvailable)],
  ['Habitats', (g) => names(plan, g.members.map((m) => m.habitat))],
];
const members = (...groups: (HabitatGroup | undefined)[]) => [...new Set(groups.flatMap((g) => g?.members.map((m) => m.habitat) ?? []))];

export function saveGroup(plan: MitigationPlan, g: HabitatGroup): Saved {
  const before = plan.groups.find((x) => x.id === g.id);
  return result({ ...plan, groups: put(plan.groups, g) }, { record: 'Habitat Group', recordId: g.id, name: g.name, habitats: members(before, g), changes: describe(groupFields(plan), before, g) }, before, g);
}

export function deleteGroup(plan: MitigationPlan, id: string): Saved {
  const g = plan.groups.find((x) => x.id === id)!;
  return result({ ...plan, groups: plan.groups.filter((x) => x.id !== id) }, { record: 'Habitat Group', recordId: id, name: g.name, habitats: members(g), changes: describe(groupFields(plan), g, undefined) }, g, undefined);
}

const creditFields = (plan: MitigationPlan): Fields<Credit> => [
  ['Source', (c) => c.source],
  ['Habitat', (c) => shortName(habitatOf(plan, c.habitat))],
  ['Status', (c) => c.status],
  ['Acres', (c) => ac(c.acres)],
  ['Year Available', (c) => String(c.yearAvailable ?? 'Not Set')],
];
const creditName = (plan: MitigationPlan, c: Credit) => `${c.source}, ${shortName(habitatOf(plan, c.habitat))}`;

export function saveCredit(plan: MitigationPlan, c: Credit): Saved {
  const before = plan.credits.find((x) => x.id === c.id);
  const habitats = [...new Set([before?.habitat ?? c.habitat, c.habitat])];
  return result({ ...plan, credits: put(plan.credits, c) }, { record: 'Credit', recordId: c.id, name: creditName(plan, c), habitats, changes: describe(creditFields(plan), before, c) }, before, c);
}

export function deleteCredit(plan: MitigationPlan, id: string): Saved {
  const c = plan.credits.find((x) => x.id === id)!;
  return result({ ...plan, credits: plan.credits.filter((x) => x.id !== id) }, { record: 'Credit', recordId: id, name: creditName(plan, c), habitats: [c.habitat], changes: describe(creditFields(plan), c, undefined) }, c, undefined);
}

/** Can't Share is held on both habitats, so a change to one is a change to the other. */
export function saveEligibility(plan: MitigationPlan, id: string, landCovers: readonly LandCover[], cantShare: readonly string[]): Saved {
  const before = habitatOf(plan, id);
  const after = { ...before, landCovers, cantShare };
  const habitats = plan.habitats.map((h) => {
    if (h.id === id) return after;
    const others = h.cantShare.filter((x) => x !== id);
    return cantShare.includes(h.id) ? { ...h, cantShare: [...others, id] } : { ...h, cantShare: others };
  });
  const fields: Fields<Habitat> = [
    ['Land Covers', (h) => [...h.landCovers].sort()],
    ["Can't Share", (h) => names(plan, h.cantShare)],
  ];
  return result({ ...plan, habitats }, { record: 'Eligibility', recordId: id, name: habitatName(before), habitats: [id], changes: describe(fields, before, after) }, before, after);
}

/** Acres one habitat counts from each group and credit, starting in one year. */
export function saveAssigned(plan: MitigationPlan, habitat: string, year: number, amounts: Readonly<Record<string, number>>): Saved {
  const edits: Edit[] = [];
  const next = (id: string, record: RecordType, name: string): AcresByYear | null => {
    const now = assignedByYear(plan, habitat, id);
    const before = now[year] ?? 0;
    const after = amounts[id];
    if (after === undefined || after === before) return null;
    edits.push({
      action: 'Changed',
      record,
      recordId: id,
      name,
      habitats: [habitat],
      changes: [
        { field: 'Habitat', before: '', after: shortName(habitatOf(plan, habitat)) },
        { field: 'Year', before: '', after: String(year) },
        { field: 'Acres Assigned', before: ac(before), after: ac(after) },
      ],
    });
    return Object.fromEntries(Object.entries({ ...now, [year]: after }).filter(([, n]) => n > 0));
  };
  const groups = plan.groups.map((g) => {
    const assigned = g.members.some((m) => m.habitat === habitat) && next(g.id, 'Habitat Group', g.name);
    if (!assigned) return g;
    // All of the acres from the first year is the default, so it follows later edits to the group.
    const whole = assigned[g.yearAvailable] === g.acres;
    return { ...g, members: g.members.map((m) => (m.habitat !== habitat ? m : whole ? { habitat } : { habitat, assigned })) };
  });
  const credits = plan.credits.map((c) => {
    const assigned = c.habitat === habitat && next(c.id, 'Credit', creditName(plan, c));
    return assigned ? { ...c, assigned } : c;
  });
  return { plan: { ...plan, groups, credits }, edits };
}
