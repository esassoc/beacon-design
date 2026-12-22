// Daily Monitoring Report QA/QC: the state the index, record and report share.
//
// Kept in sessionStorage, so a status, an edit or a photo checkbox carries from page to
// page in one tab, and a new tab starts from the seeded record.
import {
  CHANGES,
  INSTRUCTIONS,
  PHOTOS,
  SUGGESTIONS,
  TIMES,
  beaconLine,
  changeTitle,
  fieldById,
  photoById,
  type Change,
  type QcStatus,
} from '../data/dmr-qaqc';

export type SuggestionState = 'open' | 'approved' | 'dismissed';
export type CommentState = 'open' | 'accepted' | 'rejected' | 'resolved';

export interface InsertedBlock {
  id: string;
  type: string;
}

export interface DmrQcState {
  status: QcStatus;
  /** Beacon values that differ from the seed, by field id. */
  values: Record<string, string>;
  /** Which side a Changed in Both field uses, once picked. */
  picks: Record<string, 'beacon' | 'fulcrum'>;
  photos: Record<string, boolean>;
  changes: Change[];
  /** Minutes added to the clock, one per edit. */
  tick: number;
  suggestions: Record<string, SuggestionState>;
  suggestionText: Record<string, string>;
  aiRan: boolean;
  instructions: string;
  /** Typed and not saved yet, so moving away never loses it. */
  drafts: Record<string, string>;
  instructionsDraft: string | null;
  highlights: boolean;
  /** When the record was marked QC Complete. */
  qcAt: number | null;
  comments: { suggested: CommentState; photo: CommentState; replies: string[] };
  report: { order: string[]; inserted: InsertedBlock[]; html: Record<string, string>; base: Record<string, string> };
}

const KEY = 'bcn-dmr-qaqc-v2';

export const initialState = (): DmrQcState => ({
  status: 'in-qaqc',
  values: {},
  picks: {},
  photos: Object.fromEntries(PHOTOS.map((p) => [p.id, p.inReport])),
  changes: CHANGES.map((c) => ({ ...c })),
  tick: 0,
  suggestions: Object.fromEntries(SUGGESTIONS.map((s) => [s.id, s.state])),
  suggestionText: {},
  aiRan: false,
  instructions: INSTRUCTIONS,
  drafts: {},
  instructionsDraft: null,
  highlights: false,
  qcAt: null,
  comments: { suggested: 'open', photo: 'open', replies: [] },
  report: { order: ['details', 'activities', 'photos'], inserted: [], html: {}, base: {} },
});

function load(): DmrQcState {
  if (typeof sessionStorage === 'undefined') return initialState();
  try {
    const saved = sessionStorage.getItem(KEY);
    return saved ? { ...initialState(), ...(JSON.parse(saved) as DmrQcState) } : initialState();
  } catch {
    return initialState();
  }
}

class DmrQcStore extends EventTarget {
  state: DmrQcState = load();

  /** Saves and tells the page. `quiet` saves without a re-render (typing in the report). */
  commit(quiet = false) {
    try {
      sessionStorage.setItem(KEY, JSON.stringify(this.state));
    } catch {
      // Private windows can refuse storage; the page still works for this view.
    }
    if (!quiet) this.dispatchEvent(new Event('change'));
  }

  /** Picks up what another page of this tab saved (back/forward cache). */
  reload() {
    this.state = load();
    this.dispatchEvent(new Event('change'));
  }

  beaconValue(id: string): string {
    return this.state.values[id] ?? fieldById(id)?.value ?? '';
  }

  /** The value in use: Beacon's, unless Fulcrum's was picked. */
  value(id: string): string {
    return this.state.picks[id] === 'fulcrum' ? (fieldById(id)?.fulcrumValue ?? '') : this.beaconValue(id);
  }

  change(key: string): Change | undefined {
    return this.state.changes.find((c) => c.key === key);
  }

  get beaconEdits(): number {
    return this.state.changes.filter((c) => c.kind === 'beacon').length;
  }
  get changedInBoth(): number {
    return this.state.changes.filter((c) => c.kind === 'both').length;
  }

  /** 9:02 AM as drawn, or just after the last edit when edits ran later. */
  get qcAt(): number {
    return this.state.qcAt ?? Math.max(TIMES.qcComplete, ...this.state.changes.map((c) => c.at + 1));
  }

  private now(): number {
    return (this.state.aiRan ? TIMES.aiRun + 1 : TIMES.firstEdit) + this.state.tick++;
  }

  private log(key: string, title: string) {
    const at = this.now();
    const existing = this.change(key);
    const others = this.state.changes.filter((c) => c.key !== key);
    const next: Change =
      existing?.kind === 'both'
        ? { ...existing, by: [beaconLine(at), ...existing.by.filter((l) => l.startsWith('Fulcrum'))], at }
        : { key, title, kind: 'beacon', by: [beaconLine(at)], at };
    this.state.changes = [next, ...others].sort((a, b) => b.at - a.at);
  }

  setValue(id: string, value: string) {
    const seed = fieldById(id)?.value;
    if (value === this.beaconValue(id)) return;
    this.state.values[id] = value;
    if (this.state.picks[id]) this.state.picks[id] = 'beacon';
    // Typing the original words back leaves nothing changed.
    if (value === seed && !fieldById(id)?.change) this.state.changes = this.state.changes.filter((c) => c.key !== id);
    else this.log(id, changeTitle(id));
    this.commit();
  }

  /** Keeps what is typed in an open editor; null when it is saved or cancelled. */
  draft(id: string, text: string | null) {
    if (text === null) delete this.state.drafts[id];
    else this.state.drafts[id] = text;
    this.commit(true);
  }

  pick(id: string, side: 'beacon' | 'fulcrum') {
    this.state.picks[id] = side;
    this.commit();
  }

  setPhoto(id: string, inReport: boolean) {
    this.state.photos[id] = inReport;
    const key = `photo.${id}`;
    if (inReport) this.state.changes = this.state.changes.filter((c) => c.key !== key);
    else {
      const p = photoById(id);
      this.log(key, `Photo ${p.time} Left Out · ${p.place}`);
    }
    this.commit();
  }

  setStatus(status: QcStatus) {
    if (status === 'qc-complete') this.state.qcAt ??= this.qcAt;
    this.state.status = status;
    this.commit();
  }

  approve(id: string) {
    const s = SUGGESTIONS.find((x) => x.id === id);
    if (!s) return;
    this.state.suggestions[id] = 'approved';
    const text = this.state.suggestionText[id] ?? s.suggested;
    const before = this.value(s.fieldId);
    // The field may have been edited since the review ran; then only the flagged words change.
    const after = before.includes(s.current)
      ? before.replace(s.current, () => text)
      : s.struck.reduce((v, word, i) => v.replace(word, () => s.added[i]), before);
    this.setValue(s.fieldId, after);
    this.commit();
  }

  dismiss(id: string) {
    this.state.suggestions[id] = 'dismissed';
    this.commit();
  }
}

export const dmrQc = new DmrQcStore();
if (typeof window !== 'undefined') {
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) dmrQc.reload();
  });
}

export const esc = (s: string): string =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
