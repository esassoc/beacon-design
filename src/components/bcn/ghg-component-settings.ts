// Controller for <BcnGhgComponentSettings>: the list, the Configure Years panel, the
// Targets drawer, and the Stop tracking confirmation. State is the component list the
// page rendered (a JSON island), changed in place for the session; nothing persists.
import { paintLabel } from './list-add';
import { toast } from '../../lib/snackbar';
import type { GhgComponent } from '../../data/ghg-emissions';

type Drawer = HTMLElement & { open: boolean; heading: string };
type Valued = HTMLElement & { value: string };
type Switch = HTMLElement & { checked: boolean };
type Confirm = HTMLElement & { open: boolean; heading: string; message: string };

const tons = (n: number) => `${n.toLocaleString('en-US')} t`;
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`;
/** "Year 0", "Year 0 and Year 1", "Year 0, Year 1 and Year 2". */
const names = (list: GhgComponent[]) =>
  list.length < 2 ? (list[0]?.name ?? '') : `${list.slice(0, -1).map((c) => c.name).join(', ')} and ${list.at(-1)!.name}`;

export function setupGhgComponentSettings(): void {
  const root = document.querySelector<HTMLElement>('[data-bcn-ghg-settings]');
  if (!root) return;
  const state: GhgComponent[] = JSON.parse(root.querySelector('[data-cs-state]')?.textContent ?? '[]');
  const byId = new Map(state.map((c) => [c.id, c]));
  const one = root.dataset.one ?? 'year';
  const many = root.dataset.many ?? 'years';
  const $ = <T extends HTMLElement = HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const rowOf = (id: string) => root.querySelector<HTMLElement>(`[data-cs-row="${id}"]`);

  /* ── The list ── */
  function paintCount() {
    const n = state.filter((c) => c.tracked).length;
    $('[data-cs-count]').textContent = `${n} of ${state.length} ${many} tracked`;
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
  }

  // The targets box (or "Add targets") opens the year; the circle-x stops tracking it.
  $('[data-cs-list]').addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    const row = target.closest<HTMLElement>('[data-cs-row]');
    if (!row) return;
    const id = row.dataset.csRow!;
    if (target.closest('[data-cs-stop]')) stop(id);
    else if (target.closest('[data-cs-open]')) openEdit(id);
  });

  /* ── The confirmation: turning off years that have reports ── */
  const confirm = $<Confirm>('[data-cs-confirm]');
  let onConfirm: (() => void) | null = null;
  function ask(withReports: GhgComponent[], then: () => void) {
    const who = names(withReports);
    const n = withReports.reduce((sum, c) => sum + c.reports, 0);
    const single = withReports.length === 1;
    confirm.heading = `Stop tracking ${who}?`;
    confirm.message =
      `${single ? `${who}'s` : 'Their'} ${plural(n, 'report')} are kept, but ${single ? 'it leaves' : 'they leave'} the GHG views: ` +
      `the ${one} selector, the Annual Summary and Activity. You can track ${single ? 'it' : 'them'} again any time.`;
    onConfirm = then;
    confirm.open = true;
  }
  confirm.addEventListener('confirm', () => {
    onConfirm?.();
    onConfirm = null;
  });
  confirm.addEventListener('cancel', () => (onConfirm = null));

  function stop(id: string) {
    const c = byId.get(id);
    if (!c) return;
    const go = () => {
      c.tracked = false;
      paintRow(c);
      paintCount();
      toast(`${c.name} is no longer tracked`, 'info');
    };
    if (c.reports > 0) ask([c], go);
    else go();
  }

  /* ── Configure Years: switches are a draft until Save ── */
  const panel = $<Drawer>('[data-cs-add-drawer]');
  const list = $('[data-cs-tree]');
  const search = root.querySelector<Valued>('esa-text-field[name="cs-search"]');
  const picks = () => [...list.querySelectorAll<HTMLElement>('[data-cs-opt]')];
  const switchOf = (o: HTMLElement) => o.querySelector('esa-switch-toggle') as Switch | null;
  const draft = () =>
    picks().map((o) => ({ c: byId.get(o.dataset.csOpt!)!, on: !!switchOf(o)?.checked }));
  const changes = () => {
    const d = draft();
    return {
      added: d.filter((x) => x.on && !x.c.tracked).map((x) => x.c),
      removed: d.filter((x) => !x.on && x.c.tracked).map((x) => x.c),
    };
  };
  function paintPending() {
    const { added, removed } = changes();
    const parts = [added.length && `${added.length} added`, removed.length && `${removed.length} removed`].filter(Boolean);
    $('[data-cs-pending]').textContent = parts.join(', ');
  }
  list.addEventListener('change', paintPending);
  // A click on the row's name, dates or count flips its switch, as a label would.
  list.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    if (target.closest('esa-switch-toggle')) return;
    const sw = target.closest<HTMLElement>('[data-cs-opt]') && switchOf(target.closest<HTMLElement>('[data-cs-opt]')!);
    if (!sw) return;
    sw.checked = !sw.checked;
    sw.dispatchEvent(new CustomEvent('change', { detail: { checked: sw.checked }, bubbles: true, composed: true }));
  });

  function filter() {
    const q = (search?.value ?? '').trim().toLowerCase();
    let shown = 0;
    for (const o of picks()) {
      const hit = !q || (o.dataset.label ?? '').toLowerCase().includes(q);
      o.hidden = !hit;
      paintLabel(o, hit ? q : '');
      if (hit) shown += 1;
    }
    $('[data-cs-nomatch]').hidden = shown > 0;
  }
  search?.addEventListener('input', filter);
  search?.addEventListener('change', filter);

  function openPanel() {
    Promise.all(['esa-side-dialog', 'esa-text-field', 'esa-switch-toggle'].map((t) => customElements.whenDefined(t))).then(() => {
      for (const o of picks()) {
        const sw = switchOf(o);
        if (sw) sw.checked = !!byId.get(o.dataset.csOpt!)?.tracked;
      }
      if (search) search.value = '';
      filter();
      paintPending();
      panel.open = true;
    });
  }
  root.querySelectorAll('[data-cs-add]').forEach((b) => b.addEventListener('click', openPanel));
  root.querySelector('[data-cs-add-cancel]')?.addEventListener('click', () => (panel.open = false));
  root.querySelector('[data-cs-add-confirm]')?.addEventListener('click', () => {
    const { added, removed } = changes();
    const apply = () => {
      for (const c of added) c.tracked = true;
      for (const c of removed) c.tracked = false;
      [...added, ...removed].forEach(paintRow);
      paintCount();
      panel.open = false;
      const parts = [added.length && `${plural(added.length, one)} added`, removed.length && `${plural(removed.length, one)} removed`].filter(Boolean);
      if (parts.length) toast(`Tracked ${many} saved: ${parts.join(', ')}`, 'success');
    };
    const withReports = removed.filter((c) => c.reports > 0);
    if (withReports.length) ask(withReports, apply);
    else apply();
  });

  /* ── Targets ── */
  const editDrawer = $<Drawer>('[data-cs-edit-drawer]');
  const eirField = root.querySelector<Valued>('esa-text-field[name="eir"]')!;
  const creditsField = root.querySelector<Valued>('esa-text-field[name="credits"]')!;
  const notes = $<Valued>('[data-cs-notes]');
  let editing: string | null = null;

  function openEdit(id: string) {
    const c = byId.get(id);
    if (!c) return;
    editing = id;
    Promise.all(['esa-side-dialog', 'esa-text-field', 'esa-textarea'].map((t) => customElements.whenDefined(t))).then(() => {
      editDrawer.heading = `${c.name} Targets`;
      eirField.value = c.eir === null ? '' : String(c.eir);
      creditsField.value = c.credits === null ? '' : String(c.credits);
      notes.value = c.notes ?? '';
      editDrawer.open = true;
    });
  }

  const num = (v: string) => (v.trim() === '' || Number.isNaN(Number(v)) ? null : Number(v));
  function save() {
    const c = editing ? byId.get(editing) : null;
    if (!c) return;
    c.eir = num(eirField.value);
    c.credits = num(creditsField.value);
    c.notes = notes.value.trim() || undefined;
    paintRow(c);
    editDrawer.open = false;
    toast(`${c.name} targets saved`, 'success');
  }
  root.querySelector('[data-cs-save]')?.addEventListener('click', save);
  $('[data-cs-form]').addEventListener('submit', (e) => {
    e.preventDefault();
    save();
  });
  root.querySelector('[data-cs-cancel]')?.addEventListener('click', () => (editDrawer.open = false));
  editDrawer.addEventListener('close', (e) => {
    if (e.target === editDrawer) editing = null;
  });

  // Deep link: ?edit=<componentId> opens that year's drawer.
  const deep = new URLSearchParams(location.search).get('edit');
  if (deep && byId.get(deep)?.tracked) openEdit(deep);
}
