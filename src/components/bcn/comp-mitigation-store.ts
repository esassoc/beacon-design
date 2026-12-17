// Shared state for Compensatory Mitigation. Every component on the page subscribes, so one
// edit repaints the Plan tab, the grids, the habitat dialog and the history together.
//
// A mitigation revision holds one plan under one project schedule. A new schedule is
// published first, so the current plan can be compared with it, and becomes the current
// revision only when someone makes it so: the plan carries over and the last one is kept as
// it stood.
//
// Revision and comparison live in the URL so a view can be linked. Edits and schedules live
// in this browser (localStorage); ?reset=1 puts the starting data back.
import { DATASET, HISTORY, PLANS, REVISIONS, documentsOf, habitatName, noYearSpecies, noYearTotal, planYears, realmOf } from '../../data/comp-mitigation';
import type { Habitat, HabitatYear, MitigationPlan, NoYearSpecies, NoYearTotal, PlanYear, ScheduleRevision, YearStatus } from '../../data/comp-mitigation';
import { carryOver } from '../../lib/comp-mitigation-schedule';
import type { Change, Edit, HistoryEntry, Saved } from '../../lib/comp-mitigation-edit';

export type View = 'all' | YearStatus;

export interface MitigationState {
  revision: string;
  /** The schedule to compare against, or '' for none. Only the current revision compares. */
  compare: string;
  view: View;
  query: string;
  /** Source documents picked in the Document filter; empty is every one. */
  documents: readonly string[];
  /** Terrestrial, Aquatic, or both when empty. */
  realms: readonly string[];
  species: readonly string[];
}

export interface MitigationResult {
  state: MitigationState;
  revision: ScheduleRevision;
  /** Newest first; the first is current and the rest are read-only. */
  revisions: readonly ScheduleRevision[];
  /** A published schedule that is not the current revision yet. */
  next: ScheduleRevision | null;
  /** The revision to go back to, until the current one is first edited. */
  undo: ScheduleRevision | null;
  /** The plan the revision holds, with any edits. */
  plan: MitigationPlan;
  /** Only the current revision can be edited. */
  editable: boolean;
  /** Newest first. */
  history: readonly HistoryEntry[];
  /** Every year of the plan under its own schedule. */
  all: PlanYear[];
  /** What the Plan tab shows: the same years, or with a comparison on, the newer schedule's. */
  shown: PlanYear[];
  /** Those after the View filter. */
  years: PlanYear[];
  /** The habitats the filters and search leave. */
  habitats: readonly Habitat[];
  /** Species whose At Least total is more than the shown schedule's years need. */
  noYear: NoYearSpecies[];
  /** No Year's figures added up, when the year list and table show it: every status, and a species owing some. */
  noYearShown: NoYearTotal | null;
  comparison: Comparison | null;
  /** Sites whose construction start moved when this revision was made current, until dismissed. */
  moved: readonly MovedDate[];
  /** Changes the habitat dialog holds and hasn't saved; null when it holds none. */
  draft: { count: number } | null;
  /** The plan as last saved, without the changes the habitat dialog holds. */
  saved: MitigationPlan;
  /** How many changes the habitat dialog's last save made, while it can be undone. */
  lastSave: number;
}

/** A site whose start moved on Make Current, and the Year Available its groups went from and to. */
export interface MovedDate {
  site: string;
  before: string | null;
  after: string | null;
  was: number;
  year: number;
  groups: readonly { id: string; name: string }[];
}

/** One plan under two schedules, the older one first whichever is current. */
export interface Comparison {
  older: ScheduleRevision;
  newer: ScheduleRevision;
  /** Under the older schedule, by year. */
  before: Map<number, PlanYear>;
}

/** Who the prototype is signed in as: AppShell's default user. */
const PERSON = 'Andy Lovseth';

interface Edited {
  plan: MitigationPlan;
  history: readonly HistoryEntry[];
}
interface Kept {
  /** Schedules published here, newest first. */
  schedules: readonly ScheduleRevision[];
  /** Id of the current revision. */
  current: string;
  /** Id of the revision that was current before, while making this one current can be undone. */
  undo?: string;
  /** The dates that moved when a revision was made current, kept until dismissed. */
  moved?: { revision: string; rows: readonly MovedDate[] };
  /** The habitat dialog's last save and the plan before it, until anything else is saved. */
  lastSave?: { revision: string; count: number; before: Edited };
  /** Plans and histories that have moved on from the starting data, by revision. */
  edited: Readonly<Record<string, Edited>>;
}
// Bump DATASET when the starting data changes shape, so an old copy is never read into new code.
const KEY = `bcn-comp-mitigation-${DATASET}`;
const params = new URLSearchParams(location.search);

function load(): Kept {
  const start: Kept = { schedules: [], current: REVISIONS[0].id, edited: {} };
  try {
    if (params.has('reset')) localStorage.removeItem(KEY);
    const kept = localStorage.getItem(KEY);
    return kept ? (JSON.parse(kept) as Kept) : start;
  } catch {
    return start;
  }
}
let kept = load();

function keep(next: Kept): void {
  kept = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(kept));
  } catch {
    // Private window or storage blocked: the edit still holds until the page closes.
  }
}

const schedules = () => [...kept.schedules, ...REVISIONS];
const scheduleOf = (id: string) => schedules().find((s) => s.id === id)!;
const known = (id: string | null) => (id && schedules().some((r) => r.id === id) ? id : '');
const heldBy = (id: string): Edited => kept.edited[id] ?? { plan: PLANS[id], history: HISTORY[id] };
/** The current revision and every one before it. */
const revisionsNow = () => schedules().slice(schedules().findIndex((s) => s.id === kept.current));
const nextNow = () => (schedules()[0].id === kept.current ? null : schedules()[0]);

/** A schedule that is not current yet can be compared with, never opened as a revision. */
function allowed(s: MitigationState): MitigationState {
  const revision = revisionsNow().some((r) => r.id === s.revision) ? s.revision : kept.current;
  return { ...s, revision, compare: revision === kept.current && s.compare !== revision ? s.compare : '' };
}
let state = allowed({ revision: known(params.get('revision')), compare: known(params.get('compare')), view: 'all', query: '', documents: ['Incidental Take Permit'], realms: ['Terrestrial'], species: [] });

const listeners = new Set<(r: MitigationResult) => void>();

/**
 * The habitat dialog's changes, each one a step Undo takes back. They show everywhere as if
 * saved, and reach the revision only on Save. Never stored: a reload drops them.
 */
let steps: Saved[] | null = null;

function compute(): MitigationResult {
  const revision = scheduleOf(state.revision);
  const held = heldBy(state.revision);
  const history = held.history;
  const plan = steps?.length && state.revision === kept.current ? steps.at(-1)!.plan : held.plan;
  const words = state.query.toLowerCase().split(/\s+/).filter(Boolean);
  const picked = (list: readonly string[], values: readonly string[]) => !list.length || values.some((v) => list.includes(v));
  // A species no longer in this plan drops out of the filter rather than hiding everything.
  const named = new Set(plan.habitats.map((h) => h.species));
  const species = state.species.filter((s) => named.has(s));
  const habitats = plan.habitats.filter((h) => {
    const name = habitatName(h).toLowerCase();
    return (
      words.every((w) => name.includes(w)) &&
      picked(state.documents, documentsOf(plan, h.id).length ? documentsOf(plan, h.id) : [h.governingPermit]) &&
      picked(state.realms, [realmOf(h)]) &&
      picked(species, [h.species])
    );
  });
  // No habitat matches the search: no years, rather than ten empty ones.
  const under = (s: ScheduleRevision) => (habitats.length ? planYears(plan, s, habitats) : []);
  const all = under(revision);
  const next = nextNow();
  let shown = all;
  let shownSchedule = revision;
  let comparison: Comparison | null = null;
  if (state.compare) {
    const other = scheduleOf(state.compare);
    const theirs = under(other);
    const ahead = other === next;
    shown = ahead ? theirs : all;
    if (ahead) shownSchedule = other;
    comparison = { older: ahead ? revision : other, newer: ahead ? other : revision, before: new Map((ahead ? all : theirs).map((y) => [y.year, y])) };
  }
  // A total from a document the Document filter leaves out stays out of No Year too.
  const noYear = (habitats.length ? noYearSpecies(plan, shownSchedule, habitats) : []).filter((n) => !state.documents.length || state.documents.includes(n.total.document));
  return {
    state,
    revision,
    revisions: revisionsNow(),
    next,
    undo: kept.undo && state.revision === kept.current ? scheduleOf(kept.undo) : null,
    plan,
    editable: state.revision === kept.current,
    history,
    all,
    shown,
    years: state.view === 'all' ? shown : shown.filter((y) => y.status === state.view),
    habitats,
    noYear,
    noYearShown: state.view === 'all' && !comparison && noYear.length ? noYearTotal(noYear) : null,
    comparison,
    moved: kept.moved?.revision === state.revision ? kept.moved.rows : [],
    // A change is one thing done, as Undo takes it back: a Move is one, though it logs two entries.
    draft: steps?.length ? { count: steps.length } : null,
    saved: held.plan,
    lastSave: kept.lastSave?.revision === state.revision && state.revision === kept.current ? kept.lastSave.count : 0,
  };
}

let result = compute();

export const current = (): MitigationResult => result;

export function update(patch: Partial<MitigationState>): void {
  state = allowed({ ...state, ...patch });
  const url = new URL(location.href);
  if (state.revision === kept.current) url.searchParams.delete('revision');
  else url.searchParams.set('revision', state.revision);
  if (state.compare) url.searchParams.set('compare', state.compare);
  else url.searchParams.delete('compare');
  url.searchParams.delete('reset');
  history.replaceState(null, '', url);
  publish();
}

function publish(): void {
  result = compute();
  listeners.forEach((fn) => fn(result));
}

function entries(edits: readonly Edit[]): HistoryEntry[] {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 16);
  return edits.map((e, i) => ({ ...e, id: `e${now.getTime()}-${i}`, at: local, person: PERSON }));
}

/**
 * Keep a save: the new plan, and an entry in the history for each thing it changed. While the
 * habitat dialog holds changes, a save from the side panel over it joins them instead.
 */
export function save(saved: Saved): void {
  if (!saved.edits.length || !result.editable) return;
  if (steps) {
    steps = [...steps, saved];
    publish();
    return;
  }
  const history = [...entries(saved.edits), ...heldBy(kept.current).history];
  keep({ ...kept, undo: undefined, lastSave: undefined, edited: { ...kept.edited, [kept.current]: { plan: saved.plan, history } } });
  publish();
}

// ── The habitat dialog's changes ────────────────────────────────────────────

/** Start holding changes; the habitat dialog opens. */
export function beginDraft(): void {
  if (!steps) steps = [];
}
/** True while the habitat dialog holds changes rather than saving them. */
export const drafting = (): boolean => !!steps;
/** Take back the last change held. */
export function undoStep(): void {
  if (!steps?.length) return;
  steps = steps.slice(0, -1);
  publish();
}
/** Drop every change held and stop holding. */
export function discardDraft(): void {
  const had = !!steps?.length;
  steps = null;
  if (had) publish();
}
/** Save every change held as one save the dialog can undo, and stop holding. */
export function commitDraft(): number {
  const held = steps ?? [];
  steps = null;
  const edits = held.flatMap((s) => s.edits);
  if (!edits.length || !result.editable) {
    publish();
    return 0;
  }
  const before = heldBy(kept.current);
  const history = [...entries(edits), ...before.history];
  keep({ ...kept, undo: undefined, lastSave: { revision: kept.current, count: held.length, before }, edited: { ...kept.edited, [kept.current]: { plan: held.at(-1)!.plan, history } } });
  publish();
  return held.length;
}
/** Put the plan back as it was before the dialog's last save. Every event stays, and so does this one. */
export function undoSave(): void {
  const last = kept.lastSave;
  if (!last || last.revision !== kept.current || steps?.length) return;
  const name = scheduleOf(kept.current).name;
  const undid: Edit = { action: 'Undid Save', record: 'Revision', recordId: kept.current, name, habitats: [], changes: [{ field: 'Changes Undone', before: '', after: String(last.count) }] };
  keep({ ...kept, lastSave: undefined, edited: { ...kept.edited, [kept.current]: { plan: last.before.plan, history: [...entries([undid]), ...heldBy(kept.current).history] } } });
  publish();
}

/** Keep a new schedule and show the current plan against it. */
export function addSchedule(schedule: ScheduleRevision, edit: Edit): void {
  const { plan, history } = heldBy(kept.current);
  keep({ ...kept, undo: undefined, lastSave: undefined, schedules: [schedule, ...kept.schedules], edited: { ...kept.edited, [kept.current]: { plan, history: [...entries([edit]), ...history] } } });
  update({ revision: kept.current, compare: schedule.id, view: 'all' });
}

/** Make the new schedule the current revision, starting from today's plan. */
export function makeCurrent(years: Readonly<Record<string, number>>, moved: readonly MovedDate[] = []): void {
  const next = nextNow();
  if (!next) return;
  const { plan, edits } = carryOver(heldBy(kept.current).plan, scheduleOf(kept.current), next, years);
  keep({ ...kept, undo: kept.current, lastSave: undefined, current: next.id, moved: moved.length ? { revision: next.id, rows: moved } : undefined, edited: { ...kept.edited, [next.id]: { plan, history: entries(edits) } } });
  update({ revision: next.id, compare: '', view: 'all' });
}

/** Hide the dates that moved, once each has been looked at. */
export function dismissMoved(): void {
  keep({ ...kept, moved: undefined });
  publish();
}

/**
 * Run a save, asking once first when it is the first edit since Make Current, since it ends
 * Undo Make Current. BcnMitigationRevisionConfirm asks.
 */
export function confirmFirstEdit(revision: string, run: () => void, final = false): void {
  // A change the habitat dialog holds isn't saved yet: it asks once, on the dialog's Save.
  if (!kept.undo || (steps && !final)) return run();
  document.dispatchEvent(new CustomEvent('bcn:mitigation-first-edit', { detail: { revision, run } }));
}

/** Add an entry to a revision's history without touching its plan. */
function note(id: string, edit: Edit): Kept['edited'] {
  const { plan, history } = heldBy(id);
  return { ...kept.edited, [id]: { plan, history: [...entries([edit]), ...history] } };
}

/** Take back a schedule that never became current. */
export function removeSchedule(): void {
  const next = nextNow();
  if (!next) return;
  const edited = note(kept.current, { action: 'Removed', record: 'Schedule', recordId: next.id, name: next.name, habitats: [], changes: [] });
  keep({ ...kept, lastSave: undefined, schedules: kept.schedules.filter((s) => s.id !== next.id), edited });
  update({ revision: kept.current, compare: '', view: 'all' });
}

/** Go back to the last revision. The schedule stays published, waiting as it was before. */
export function undoCurrent(): void {
  const { current: id, undo } = kept;
  if (!undo) return;
  const [from, to] = [scheduleOf(id).name, scheduleOf(undo).name];
  // Every event stays: what the undone revision logged, Made Current among it, goes back with the undo.
  const { [id]: undone, ...rest } = kept.edited;
  const { plan, history } = heldBy(undo);
  const undid: Edit = { action: 'Undid Make Current', record: 'Revision', recordId: id, name: from, habitats: [], changes: [{ field: 'Current Revision', before: from, after: to }] };
  keep({ ...kept, undo: undefined, lastSave: undefined, moved: undefined, current: undo, edited: { ...rest, [undo]: { plan, history: [...entries([undid]), ...(undone?.history ?? []), ...history] } } });
  update({ revision: undo, compare: id, view: 'all' });
}

/** Runs now and after every change. */
export function subscribe(fn: (r: MitigationResult) => void): void {
  listeners.add(fn);
  fn(result);
}

// ── Formatting shared by the table and the list ─────────────────────────────
const EMPTY = '–';
const number = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: Math.abs(n) < 10 ? 1 : 0 });

/** 1,378, or a dash for nothing. */
export const acres = (n: number): string => (n === 0 ? EMPTY : number(n));
/** The same with its unit, for the year figures. */
export const acresUnit = (n: number): string => (n === 0 ? EMPTY : `${number(n)} ac`);
export const signed = (n: number): string => (n === 0 ? '0' : `${n < 0 ? '−' : '+'}${number(Math.abs(n))}`);
export const tone = (n: number): string => (n < 0 ? 'is-negative' : n > 0 ? 'is-positive' : '');
export const plain = number;
/** 3 : 1 */
export const ratioText = (r: number): string => `${Number(r.toFixed(2))} : 1`;
/** 0.1 as 10% */
export const percentText = (share: number): string => `${Number((share * 100).toFixed(2))}%`;
/**
 * A year's Deficit: its habitats' deficits added up, where a surplus never offsets another
 * habitat. Named apart from a habitat's Difference, which can be a surplus.
 */
export const deficit = (y: Pick<PlanYear, 'needed' | 'difference'>): string => (!y.needed ? EMPTY : `${number(Math.abs(y.difference))} ac`);

/** 2026-12-04 2:12 PM */
export function dateTime(at: string): string {
  const [day, time] = at.split('T');
  const hour = Number(time.slice(0, 2));
  return `${day} ${hour % 12 || 12}${time.slice(2)} ${hour < 12 ? 'AM' : 'PM'}`;
}

/** "520 ac → 480 ac", or only the value a new or deleted record had. */
export const changeHtml = ({ before, after }: Change): string =>
  before && after ? `${escapeHtml(before)} <span aria-label="to">→</span> ${escapeHtml(after)}` : escapeHtml(after || before);

export const escapeHtml = (s: string): string =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/**
 * Needed against available for one habitat in one year. Short, the rest of the bar splits the
 * deficit: site and credit acres held but not yet counted, then what nothing covers yet.
 * `availableLabel` names the solid segment: a year's figure is capped at each habitat's need, so
 * it can't borrow the row's Acres Available, which counts surplus too. Styled in BcnMitigationYearList.
 */
export function meterHtml(
  r: Pick<HabitatYear, 'needed' | 'available' | 'difference'> & { shortfall?: Omit<HabitatYear['shortfall'], 'pending'> },
  cls = 'bcn-myl__meter',
  availableLabel = 'Acres Available',
): string {
  const short = r.difference < 0;
  const of = short ? r.needed : r.available;
  const pct = (n: number) => (of ? (n / of) * 100 : 0).toFixed(2);
  const bar = (cls: string, n: number) => (n > 0 ? `<span class="${cls}" style="inline-size:${pct(n)}%"></span>` : '');
  if (!short) return `<span class="${cls} is-over" aria-hidden="true">${bar('', r.needed)}</span>`;
  const s = r.shortfall;
  const inner = `${bar('', r.available)}${s ? bar('is-sites', s.sites) + bar('is-uncounted', s.credits) : ''}`;
  if (!s) return `<span class="${cls} is-short" aria-hidden="true">${inner}</span>`;
  const said = [
    [availableLabel, r.available],
    ['Sites Not Yet Counted', s.sites],
    ['Credits Not Yet Counted', s.credits],
    ['Still to Secure', s.still],
  ].map(([label, n]) => `${label} ${n ? number(n as number) : 0} ac`).join(', ');
  return `<esa-tooltip class="bcn-meter-tip" text="${escapeHtml(said)}" position="above"><span class="${cls} is-short" role="img" aria-label="${escapeHtml(said)}">${inner}</span></esa-tooltip>`;
}

/** At most two names (short where one is given), then +N opening the whole list in full. Styled in BcnMitigationYearList. */
export function namesHtml(title: string, items: readonly { name: string; short?: string; value?: string }[]): string {
  const named = items.slice(0, 2).map((i) => escapeHtml(i.short ?? i.name)).join(', ');
  const more = items.length - 2;
  if (more < 1) return named;
  const list = items.map((i) => `<li><span>${escapeHtml(i.name)}</span>${i.value ? `<span>${escapeHtml(i.value)}</span>` : ''}</li>`).join('');
  return `${named} <esa-popover class="bcn-myl__pop" label="${escapeHtml(title)}" has-arrow="false">
    <button type="button" class="bcn-myl__more" aria-label="Show all ${items.length}">+${more}</button>
    <div slot="content" class="bcn-myl__sources"><strong>${escapeHtml(title)}</strong><ul>${list}</ul></div></esa-popover>`;
}

/** esa-badge is compile-time, so each component renders one of each into a <template>. */
export function badges(root: ParentNode): Record<string, string> {
  return Object.fromEntries([...root.querySelectorAll<HTMLTemplateElement>('template[data-badge]')].map((t) => [t.dataset.badge, t.innerHTML.trim()]));
}
