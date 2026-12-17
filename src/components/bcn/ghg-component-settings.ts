// Controller for <BcnGhgComponentSettings>: tracking, the Add drawer, the Edit drawer,
// and the Stop tracking confirmation. State is the component list the page rendered
// (a JSON island), changed in place for the session; nothing persists.
import { paintLabel, wireOptionLabels } from './list-add';
import { toast } from '../../lib/snackbar';
import type { EirSource, GhgComponent } from '../../data/ghg-emissions';

type Drawer = HTMLElement & { open: boolean; heading: string };
type Valued = HTMLElement & { value: string };
type Checkbox = HTMLElement & { checked: boolean };
type Confirm = HTMLElement & { open: boolean; heading: string; message: string };

const tons = (n: number) => `${n.toLocaleString('en-US')} t`;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`;
const dates = (c: GhgComponent) => (c.start && c.end ? `${c.start} to ${c.end}` : c.start ?? c.end ?? null);

export function setupGhgComponentSettings(): void {
  const root = document.querySelector<HTMLElement>('[data-bcn-ghg-settings]');
  if (!root) return;
  const state: GhgComponent[] = JSON.parse(root.querySelector('[data-cs-state]')?.textContent ?? '[]');
  const byId = new Map(state.map((c) => [c.id, c]));
  const one = root.dataset.one ?? 'year';
  const many = root.dataset.many ?? 'years';
  const $ = <T extends HTMLElement = HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const rowOf = (id: string) => root.querySelector<HTMLElement>(`[data-cs-row="${id}"]`);
  const optOf = (id: string) => root.querySelector<HTMLElement>(`[data-cs-opt="${id}"]`);

  // esa-button paints its disabled look from a wrapper class; state and look move together.
  const setEnabled = (btn: HTMLButtonElement | null, on: boolean) => {
    if (!btn) return;
    btn.disabled = !on;
    btn.closest('.esa-button')?.classList.toggle('esa-button--disabled', !on);
  };

  /* ── The list ── */
  function paintCount() {
    const n = state.filter((c) => c.tracked).length;
    $('[data-cs-count]').textContent = `${n} of ${state.length} tracked`;
    $('[data-cs-empty]').hidden = n > 0;
    $('[data-cs-colhead]').hidden = n === 0;
  }
  function paintRow(c: GhgComponent) {
    const row = rowOf(c.id);
    if (!row) return;
    row.hidden = !c.tracked;
    const has = c.eir !== null || c.credits !== null;
    row.querySelectorAll<HTMLElement>('[data-cs-has-targets]').forEach((el) => (el.hidden = !has));
    row.querySelector<HTMLElement>('[data-cs-no-targets]')!.hidden = has;
    row.querySelector<HTMLElement>('[data-cs-eir]')!.textContent = c.eir === null ? '—' : tons(c.eir);
    row.querySelector<HTMLElement>('[data-cs-credits]')!.textContent = c.credits === null ? '—' : tons(c.credits);
    const opt = optOf(c.id);
    if (opt) opt.hidden = c.tracked;
  }

  // The figures box (or "Add EIR estimate") opens the year; the circle-x stops tracking it.
  $('[data-cs-list]').addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    const row = target.closest<HTMLElement>('[data-cs-row]');
    if (!row) return;
    const id = row.dataset.csRow!;
    if (target.closest('[data-cs-stop]')) stop(id);
    else if (target.closest('[data-cs-open]')) openEdit(id);
  });

  /* ── Stop tracking ── */
  const confirm = $<Confirm>('[data-cs-confirm]');
  let pendingStop: string | null = null;
  function doStop(id: string) {
    const c = byId.get(id);
    if (!c) return;
    c.tracked = false;
    paintRow(c);
    paintCount();
    toast(`${c.name} is no longer tracked`, 'info');
  }
  function stop(id: string) {
    const c = byId.get(id);
    if (!c) return;
    if (c.reports === 0) {
      doStop(id);
      return;
    }
    pendingStop = id;
    confirm.heading = `Stop tracking ${c.name}?`;
    confirm.message =
      `${c.name}'s ${plural(c.reports, 'report')} are kept, but ${c.name} leaves the GHG views: ` +
      `the ${one} selector, the Annual Summary and Activity. You can add it back any time.`;
    confirm.open = true;
  }
  confirm.addEventListener('confirm', () => {
    if (pendingStop) {
      editDrawer.open = false;
      doStop(pendingStop);
    }
    pendingStop = null;
  });
  confirm.addEventListener('cancel', () => (pendingStop = null));

  /* ── Add years ── */
  const addDrawer = $<Drawer>('[data-cs-add-drawer]');
  const tree = $('[data-cs-tree]');
  const search = root.querySelector<Valued>('esa-text-field[name="cs-search"]');
  const addBtn = root.querySelector<HTMLButtonElement>('button[data-cs-add-confirm]');
  wireOptionLabels(tree);
  const opts = () => [...tree.querySelectorAll<HTMLElement>('[data-cs-opt]')];
  const available = () => opts().filter((o) => !byId.get(o.dataset.csOpt!)?.tracked);
  const boxOf = (o: HTMLElement) => o.querySelector('esa-checkbox') as Checkbox | null;
  const checked = () => available().filter((o) => boxOf(o)?.checked);
  const syncSelected = () => {
    const n = checked().length;
    $('[data-cs-n]').textContent = String(n);
    setEnabled(addBtn, n > 0);
  };
  tree.addEventListener('change', syncSelected);
  const needle = () => (search?.value ?? '').trim().toLowerCase();
  function filter() {
    const q = needle();
    let shown = 0;
    for (const o of opts()) {
      const open = !byId.get(o.dataset.csOpt!)?.tracked;
      const hit = open && (!q || (o.dataset.label ?? '').toLowerCase().includes(q));
      o.hidden = !hit;
      paintLabel(o, hit ? q : '');
      if (hit) shown += 1;
    }
    const none = available().length === 0;
    $('[data-cs-none]').hidden = !none;
    $('[data-cs-nomatch]').hidden = none || shown > 0;
    if (search) search.style.display = none ? 'none' : '';
  }
  search?.addEventListener('input', filter);
  search?.addEventListener('change', filter);
  function openAdd() {
    Promise.all(['esa-side-dialog', 'esa-text-field', 'esa-checkbox'].map((t) => customElements.whenDefined(t))).then(() => {
      for (const o of opts()) {
        const box = boxOf(o);
        if (box) box.checked = false;
      }
      if (search) search.value = '';
      filter();
      syncSelected();
      addDrawer.open = true;
    });
  }
  root.querySelectorAll('[data-cs-add]').forEach((b) => b.addEventListener('click', openAdd));
  root.querySelector('[data-cs-add-cancel]')?.addEventListener('click', () => (addDrawer.open = false));
  addBtn?.addEventListener('click', () => {
    const picked = checked().map((o) => byId.get(o.dataset.csOpt!)!);
    if (!picked.length) return;
    for (const c of picked) {
      c.tracked = true;
      paintRow(c);
    }
    paintCount();
    addDrawer.open = false;
    toast(picked.length === 1 ? `${picked[0].name} added` : `${picked.length} ${many} added`, 'success');
  });

  /* ── Edit ── */
  const editDrawer = $<Drawer>('[data-cs-edit-drawer]');
  const eirField = root.querySelector<Valued>('esa-text-field[name="eir"]')!;
  const creditsField = root.querySelector<Valued>('esa-text-field[name="credits"]')!;
  const kind = $<Valued>('[data-cs-source-kind]');
  const doc = $<Valued>('[data-cs-doc]');
  const page = $<Valued>('[data-cs-page]');
  const note = $<Valued>('[data-cs-note]');
  let editing: string | null = null;

  const showKind = (k: string) =>
    root.querySelectorAll<HTMLElement>('[data-cs-source]').forEach((el) => (el.hidden = el.dataset.csSource !== k));
  kind.addEventListener('change', () => showKind(kind.value));

  function openEdit(id: string) {
    const c = byId.get(id);
    if (!c) return;
    editing = id;
    const tags = ['esa-side-dialog', 'esa-text-field', 'esa-select', 'esa-radio-group', 'esa-textarea'];
    Promise.all(tags.map((t) => customElements.whenDefined(t))).then(() => {
      editDrawer.heading = c.name;
      const d = dates(c);
      $('[data-cs-edit-sub]').textContent = [d ?? 'No dates', c.reports ? plural(c.reports, 'report') : 'No reports yet'].join('  ·  ');
      eirField.value = c.eir === null ? '' : String(c.eir);
      creditsField.value = c.credits === null ? '' : String(c.credits);
      const src = c.eirSource;
      kind.value = src?.kind ?? 'document';
      doc.value = src?.kind === 'document' ? src.documentId : '';
      page.value = src?.kind === 'document' ? src.page : '';
      note.value = src?.kind === 'note' ? src.note : '';
      showKind(kind.value);
      $('[data-cs-stop-text]').textContent =
        c.reports > 0
          ? `${c.name} leaves the GHG views. Its ${plural(c.reports, 'report')} are kept, and you can add it back any time.`
          : `${c.name} leaves the GHG views. It has no reports yet, and you can add it back any time.`;
      editDrawer.open = true;
    });
  }

  const num = (v: string) => (v.trim() === '' || Number.isNaN(Number(v)) ? null : Number(v));
  function save() {
    const c = editing ? byId.get(editing) : null;
    if (!c) return;
    c.eir = num(eirField.value);
    c.credits = num(creditsField.value);
    const src: EirSource | undefined =
      kind.value === 'note'
        ? note.value.trim()
          ? { kind: 'note', note: note.value.trim() }
          : undefined
        : doc.value
          ? { kind: 'document', documentId: doc.value, page: page.value.trim() }
          : undefined;
    c.eirSource = src;
    paintRow(c);
    editDrawer.open = false;
    toast(`${c.name} saved`, 'success');
  }
  root.querySelector('[data-cs-save]')?.addEventListener('click', save);
  $('[data-cs-form]').addEventListener('submit', (e) => {
    e.preventDefault();
    save();
  });
  root.querySelector('[data-cs-cancel]')?.addEventListener('click', () => (editDrawer.open = false));
  root.querySelector('[data-cs-edit-stop]')?.addEventListener('click', () => {
    if (!editing) return;
    const c = byId.get(editing);
    if (c && c.reports === 0) editDrawer.open = false;
    stop(editing);
  });
  editDrawer.addEventListener('close', (e) => {
    if (e.target === editDrawer) editing = null;
  });

  // Deep link: ?edit=<componentId> opens that year's drawer.
  const deep = new URLSearchParams(location.search).get('edit');
  if (deep && byId.get(deep)?.tracked) openEdit(deep);
}
