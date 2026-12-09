// A new project schedule against the last one: which component is which, what moved, and the
// revision that results. Pure, like comp-mitigation-edit.ts; the store keeps the result.
import type { Habitat, MitigationPlan, ScheduleComponent, ScheduleRevision } from '../data/comp-mitigation';
import { saveGroup } from './comp-mitigation-edit';
import type { Change, Edit, Saved } from './comp-mitigation-edit';

/** Component id in the new file to component id in the last revision; '' is a new component. */
export type Matches = Readonly<Record<string, string>>;

const listed = (s: ScheduleRevision) => s.components.filter((c) => !c.unscheduled);
const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();
const words = (name: string) => new Set(name.toLowerCase().match(/[a-z0-9]+/g) ?? []);

/** Share of the shorter name's words found in the other. */
function likeness(a: string, b: string): number {
  const [x, y] = [words(a), words(b)];
  return [...x].filter((w) => y.has(w)).length / Math.min(x.size, y.size);
}

/** Same name first, then the closest name left over when at least half its words agree. */
export function suggestMatches(incoming: ScheduleRevision, last: ScheduleRevision): Matches {
  const matches: Record<string, string> = {};
  const left = new Set(listed(last));
  const take = (c: ScheduleComponent, found: ScheduleComponent | undefined) => {
    matches[c.id] = found?.id ?? '';
    if (found) left.delete(found);
  };
  for (const c of listed(incoming)) {
    const exact = [...left].find((x) => same(x.name, c.name));
    if (exact) take(c, exact);
  }
  const pairs = listed(incoming)
    .filter((c) => !(c.id in matches))
    .flatMap((c) => [...left].map((x) => ({ c, x, score: likeness(c.name, x.name) })))
    .filter((p) => p.score >= 0.5)
    .sort((a, b) => b.score - a.score);
  for (const { c, x } of pairs) if (!(c.id in matches) && left.has(x)) take(c, x);
  for (const c of listed(incoming)) matches[c.id] ??= '';
  return matches;
}

export type RowStatus = 'new' | 'renamed' | 'undated' | 'dated' | 'moved' | 'same' | 'removed';

export interface ReviewRow {
  id: string;
  name: string;
  /** The matched component in the last revision; for a removed one, itself. */
  last: ScheduleComponent | null;
  start: string | null;
  status: RowStatus;
}

export interface Review {
  /** No component of the same name in the last revision: a person settles these. */
  open: ReviewRow[];
  matched: ReviewRow[];
  removed: ReviewRow[];
  /** Habitats with impacts in the last revision and none in this file. */
  habitats: Habitat[];
}

const hasImpacts = (h: Habitat, s: ScheduleRevision) => (h.parts ?? [h]).some((p) => s.components.some((c) => c.impacts[p.id]));

export function review(incoming: ScheduleRevision, last: ScheduleRevision, matches: Matches, habitats: readonly Habitat[]): Review {
  const rows = listed(incoming).map((c): ReviewRow => {
    const from = listed(last).find((x) => x.id === matches[c.id]) ?? null;
    const status = !c.start ? 'undated' : !from ? 'new' : !same(from.name, c.name) ? 'renamed' : !from.start ? 'dated' : from.start !== c.start ? 'moved' : 'same';
    return { id: c.id, name: c.name, last: from, start: c.start, status };
  });
  const known = (r: ReviewRow) => listed(last).some((x) => same(x.name, r.name));
  const used = new Set(Object.values(matches));
  return {
    open: rows.filter((r) => !known(r)),
    matched: rows.filter(known),
    removed: listed(last).filter((x) => !used.has(x.id)).map((x) => ({ id: x.id, name: x.name, last: x, start: null, status: 'removed' })),
    habitats: habitats.filter((h) => hasImpacts(h, last) && !hasImpacts(h, incoming)),
  };
}

/** The revision to keep: a matched component keeps its id and the mitigation sites it builds. */
export function settle(incoming: ScheduleRevision, last: ScheduleRevision, matches: Matches): ScheduleRevision {
  return {
    ...incoming,
    components: incoming.components.map((c) => {
      const from = last.components.find((x) => x.id === matches[c.id]);
      return from ? { ...c, id: from.id, ...(from.builds && { builds: from.builds }) } : c;
    }),
  };
}

/** What the history says about a schedule: the names that changed, never every date. */
export function scheduleEdit(schedule: ScheduleRevision, r: Review, file: string): Edit {
  const all = [...r.open, ...r.matched];
  const change = (field: string, before: string, after: string): Change => ({ field, before, after });
  return {
    action: 'Published',
    record: 'Schedule',
    recordId: schedule.id,
    name: schedule.name,
    habitats: [],
    changes: [
      change('File', '', file),
      ...all.filter((x) => x.last && !same(x.last.name, x.name)).map((x) => change('Component Renamed', x.last!.name, x.name)),
      ...all.filter((x) => !x.last).map((x) => change('Component Added', '', x.name)),
      ...r.removed.map((x) => change('Component Removed', '', x.name)),
    ],
  };
}

/** Habitat groups at one site that share a Year Available. */
export interface SiteYear {
  key: string;
  site: string;
  year: number;
  groups: readonly { id: string; name: string }[];
}
export interface MovedSite {
  component: ScheduleComponent;
  before: string | null;
  after: string | null;
  years: SiteYear[];
}

/** Mitigation sites whose construction start differs between two revisions. */
export function movedSites(plan: MitigationPlan, last: ScheduleRevision, next: ScheduleRevision): MovedSite[] {
  return last.components
    .filter((c) => c.builds?.length)
    .flatMap((c) => {
      const after = next.components.find((x) => x.id === c.id)?.start ?? null;
      if (after === c.start) return [];
      const years = new Map<string, SiteYear>();
      for (const name of c.builds!) {
        for (const g of plan.groups.filter((x) => plan.sites.find((s) => s.id === x.site)?.name === name)) {
          const key = `${name}|${g.yearAvailable}`;
          const held = years.get(key);
          years.set(key, { key, site: name, year: g.yearAvailable, groups: [...(held?.groups ?? []), { id: g.id, name: g.name }] });
        }
      }
      return [{ component: c, before: c.start, after, years: [...years.values()].sort((a, b) => a.site.localeCompare(b.site) || a.year - b.year) }];
    });
}

/** The plan as the next revision starts with it: carried over, with any new Year Available. */
export function carryOver(plan: MitigationPlan, last: ScheduleRevision, next: ScheduleRevision, years: Readonly<Record<string, number>>): Saved {
  let after = plan;
  const edits: Edit[] = [];
  for (const [id, yearAvailable] of Object.entries(years)) {
    const group = after.groups.find((g) => g.id === id);
    if (!group || group.yearAvailable === yearAvailable) continue;
    const saved = saveGroup(after, { ...group, yearAvailable });
    after = saved.plan;
    edits.push(...saved.edits);
  }
  edits.push({ action: 'Made Current', record: 'Revision', recordId: next.id, name: next.name, habitats: [], changes: [{ field: 'Carried Over From', before: '', after: last.name }] });
  return { plan: after, edits };
}
