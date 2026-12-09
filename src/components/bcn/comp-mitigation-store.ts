// Shared state for the Compensatory Mitigation Plan tab. The revision picker, filter
// bar, year table and year list each subscribe; nothing is recomputed twice per change.
// Revision and comparison live in the URL so a view can be linked.
import { CURRENT_REVISION, HABITATS, REVISIONS, planYears, revisionById } from '../../data/comp-mitigation';
import type { PlanYear, ScheduleRevision, YearStatus } from '../../data/comp-mitigation';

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
  /** Every year, before the View filter: what the View counts come from. */
  all: PlanYear[];
  years: PlanYear[];
  /** The same plan against the compared schedule, by year. */
  against: Map<number, PlanYear> | null;
}

const known = (id: string | null) => (id && REVISIONS.some((r) => r.id === id) ? id : '');
const params = new URLSearchParams(location.search);

let state: MitigationState = { revision: known(params.get('revision')) || CURRENT_REVISION.id, compare: known(params.get('compare')), view: 'all', query: '' };
if (state.revision !== CURRENT_REVISION.id || state.compare === state.revision) state.compare = '';

const listeners = new Set<(r: MitigationResult) => void>();

function compute(): MitigationResult {
  const words = state.query.toLowerCase().split(/\s+/).filter(Boolean);
  const habitats = HABITATS.filter((h) => {
    const name = `${h.species} ${h.habitatType}`.toLowerCase();
    return words.every((w) => name.includes(w));
  });
  // No habitat matches the search: no years, rather than ten empty ones.
  const all = habitats.length ? planYears(state.revision, state.revision, habitats) : [];
  return {
    state,
    revision: revisionById(state.revision),
    compared: state.compare ? revisionById(state.compare) : null,
    all,
    years: state.view === 'all' ? all : all.filter((y) => y.status === state.view),
    against: state.compare ? new Map(planYears(state.revision, state.compare, habitats).map((y) => [y.year, y])) : null,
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
  history.replaceState(null, '', url);
  result = compute();
  listeners.forEach((fn) => fn(result));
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

export const escapeHtml = (s: string): string =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** esa-badge is compile-time, so each component renders one of each into a <template>. */
export function badges(root: ParentNode): Record<string, string> {
  return Object.fromEntries([...root.querySelectorAll<HTMLTemplateElement>('template[data-badge]')].map((t) => [t.dataset.badge, t.innerHTML.trim()]));
}
