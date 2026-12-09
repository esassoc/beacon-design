// Shared state for Compensatory Mitigation. Every component on the page subscribes, so one
// edit repaints the Plan tab, the grids, the habitat dialog and the history together.
//
// Revision and comparison live in the URL so a view can be linked. Edits to the current
// revision live in this browser (localStorage); ?reset=1 puts the starting data back.
import { CURRENT_REVISION, PLANS, REVISIONS, habitatName, planYears, revisionById } from '../../data/comp-mitigation';
import type { HabitatYear, MitigationPlan, PlanYear, ScheduleRevision, YearStatus } from '../../data/comp-mitigation';
import { HISTORY } from '../../data/comp-mitigation-history';
import type { Change, HistoryEntry, Saved } from '../../lib/comp-mitigation-edit';

export type View = 'all' | YearStatus;

export interface MitigationState {
  revision: string;
  /** The schedule to compare against, or '' for none. Only the current revision compares. */
  compare: string;
  view: View;
  query: string;
}

export interface MitigationResult {
  state: MitigationState;
  revision: ScheduleRevision;
  compared: ScheduleRevision | null;
  /** The plan the revision holds, with any edits. */
  plan: MitigationPlan;
  /** Only the current revision can be edited. */
  editable: boolean;
  /** Newest first. */
  history: readonly HistoryEntry[];
  /** Every year, before the View filter: what the View counts come from. */
  all: PlanYear[];
  years: PlanYear[];
  /** The same plan against the compared schedule, by year. */
  against: Map<number, PlanYear> | null;
}

/** Who the prototype is signed in as: AppShell's default user. */
const PERSON = 'Andy Lovseth';

interface Edited {
  plan: MitigationPlan;
  history: readonly HistoryEntry[];
}
// Bump when the starting data changes shape, so an old copy is never read into new code.
const KEY = 'bcn-comp-mitigation-1';

const known = (id: string | null) => (id && REVISIONS.some((r) => r.id === id) ? id : '');
const params = new URLSearchParams(location.search);

let state: MitigationState = { revision: known(params.get('revision')) || CURRENT_REVISION.id, compare: known(params.get('compare')), view: 'all', query: '' };
if (state.revision !== CURRENT_REVISION.id || state.compare === state.revision) state.compare = '';

function load(): Edited {
  const start: Edited = { plan: PLANS[CURRENT_REVISION.id], history: HISTORY[CURRENT_REVISION.id] };
  try {
    if (params.has('reset')) localStorage.removeItem(KEY);
    const kept = localStorage.getItem(KEY);
    return kept ? (JSON.parse(kept) as Edited) : start;
  } catch {
    return start;
  }
}
let edited = load();

const listeners = new Set<(r: MitigationResult) => void>();

function compute(): MitigationResult {
  const editable = state.revision === CURRENT_REVISION.id;
  const plan = editable ? edited.plan : PLANS[state.revision];
  const words = state.query.toLowerCase().split(/\s+/).filter(Boolean);
  const habitats = plan.habitats.filter((h) => {
    const name = habitatName(h).toLowerCase();
    return words.every((w) => name.includes(w));
  });
  // No habitat matches the search: no years, rather than ten empty ones.
  const all = habitats.length ? planYears(plan, state.revision, habitats) : [];
  return {
    state,
    revision: revisionById(state.revision),
    compared: state.compare ? revisionById(state.compare) : null,
    plan,
    editable,
    history: editable ? edited.history : HISTORY[state.revision],
    all,
    years: state.view === 'all' ? all : all.filter((y) => y.status === state.view),
    against: state.compare ? new Map(planYears(plan, state.compare, habitats).map((y) => [y.year, y])) : null,
  };
}

let result = compute();

export const current = (): MitigationResult => result;

export function update(patch: Partial<MitigationState>): void {
  state = { ...state, ...patch };
  if (state.revision !== CURRENT_REVISION.id || state.compare === state.revision) state.compare = '';
  const url = new URL(location.href);
  if (state.revision === CURRENT_REVISION.id) url.searchParams.delete('revision');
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

/** Keep a save: the new plan, and an entry in the history for each thing it changed. */
export function save({ plan, edits }: Saved): void {
  if (!edits.length || !result.editable) return;
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 16);
  const entries = edits.map((e, i): HistoryEntry => ({ ...e, id: `e${now.getTime()}-${i}`, at: local, person: PERSON }));
  edited = { plan, history: [...entries, ...edited.history] };
  try {
    localStorage.setItem(KEY, JSON.stringify(edited));
  } catch {
    // Private window or storage blocked: the edit still holds until the page closes.
  }
  publish();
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

/** Needed against available for one habitat in one year. Styled in BcnMitigationYearList. */
export function meterHtml(r: Pick<HabitatYear, 'needed' | 'available' | 'difference'>): string {
  const short = r.difference < 0;
  const of = short ? r.needed : r.available;
  const width = of ? ((short ? r.available : r.needed) / of) * 100 : 0;
  return `<span class="bcn-myl__meter ${short ? 'is-short' : 'is-over'}" aria-hidden="true"><span style="inline-size:${width.toFixed(2)}%"></span></span>`;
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
