// The record page: draws the shared store onto the server-rendered cards and rail, and runs
// the filters, search, highlights, in-place edits, compare and photo checkboxes.
import {
  CARDS,
  GENERAL,
  PHOTOS,
  QC_STATUS,
  REVIEWER,
  SECTIONS,
  TIMES,
  stamp,
  type Change,
  type ChangeKind,
  type Field,
  type SectionId,
} from '../data/dmr-qaqc';
import { dmrQc, esc } from './dmr-qaqc-store';

type Filter = 'all' | ChangeKind;
type ValueEl = HTMLElement & { value: string; updateComplete: Promise<unknown> };
type CheckEl = HTMLElement & { checked: boolean };

const $ = <T extends HTMLElement = HTMLElement>(root: ParentNode, sel: string) => root.querySelector<T>(sel);
const $$ = <T extends HTMLElement = HTMLElement>(root: ParentNode, sel: string) => [...root.querySelectorAll<T>(sel)];
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

export function mountRecord(root: HTMLElement) {
  let filter: Filter = 'all';
  let query = '';
  let current = 0;
  const open = new Set(CARDS.filter((c) => c.open).map((c) => c.id));
  /** Cards closed by hand while a filter or search has them open. */
  let closedNow = new Set<string>();
  let comparing = false;
  /** Fields with an open editor. An unsaved draft reopens with the page. */
  const editing = new Set(Object.keys(dmrQc.state.drafts));

  const narrowed = () => filter !== 'all' || query !== '';
  const has = (text: string) => query !== '' && text.toLowerCase().includes(query);

  /** Text with its search hits marked. Rebuilt only when it changes, so nothing repaints twice. */
  const paint = (el: HTMLElement | null, text: string) => {
    if (!el) return;
    let html = '';
    let from = 0;
    const lower = text.toLowerCase();
    for (let at = query ? lower.indexOf(query) : -1; at >= 0; at = lower.indexOf(query, from)) {
      html += `${esc(text.slice(from, at))}<mark class="bcn-dq-hit">${esc(text.slice(at, at + query.length))}</mark>`;
      from = at + query.length;
    }
    html += esc(text.slice(from));
    if (el.dataset.html !== html) {
      el.innerHTML = html;
      el.dataset.html = html;
    }
  };

  const changeOf = (id: string) => dmrQc.change(id);
  const shown = (f: Field) => dmrQc.value(f.id) || '—';

  const photoShows = (id: string, whole: boolean): boolean => {
    const p = PHOTOS.find((x) => x.id === id)!;
    if (filter !== 'all' && changeOf(`photo.${id}`)?.kind !== filter) return false;
    return query === '' || whole || has(p.caption) || has(p.time);
  };
  const fieldShows = (f: Field, whole: boolean): boolean => {
    if (f.photos) return f.photos.some((id) => photoShows(id, whole || has(f.label)));
    if (filter !== 'all' && changeOf(f.id)?.kind !== filter) return false;
    return query === '' || whole || has(shown(f)) || has(f.label);
  };

  function paintField(el: HTMLElement, f: Field, visible: boolean, whole: boolean, first: boolean) {
    el.hidden = !visible;
    el.toggleAttribute('data-first', first);
    paint($(el, '[data-label]'), f.label);
    if (f.photos) {
      let n = 0;
      for (const fig of $$(el, '[data-photo]')) {
        const p = PHOTOS.find((x) => x.id === fig.dataset.photo)!;
        const inReport = dmrQc.state.photos[p.id];
        const show = !narrowed() || photoShows(p.id, whole || has(f.label));
        fig.hidden = !show;
        if (show) n++;
        fig.toggleAttribute('data-out', !inReport);
        paint($(fig, '[data-caption]'), p.caption);
        paint($(fig, '[data-time]'), p.time);
        const box = $<CheckEl>(fig, 'esa-checkbox')!;
        if (box.checked !== inReport) box.checked = inReport;
        const label = $(fig, '[data-check-label]')!;
        label.textContent = inReport ? 'In Report' : 'Left Out';
        if (inReport) delete label.dataset.ink;
        else label.dataset.ink = 'beacon';
      }
      $(el, '[data-photo-count]')!.textContent = String(n);
      return;
    }
    const kind = changeOf(f.id)?.kind;
    if (f.tone) paint($(el, '[data-value-badge] [data-badge-label]'), f.value);
    const value = $(el, '[data-value]');
    if (value) {
      paint(value, shown(f));
      if (kind) value.dataset.ink = kind;
      else delete value.dataset.ink;
    }
    for (const badge of $$(el, '[data-change-badge]')) badge.hidden = badge.dataset.change !== kind;
    if (f.fulcrumValue && $(el, '[data-compare-box]')) {
      const pick = dmrQc.state.picks[f.id];
      $(el, '[data-compare-box]')!.hidden = !comparing || editing.has(f.id);
      $(el, '[data-value-wrap]')!.hidden = comparing || editing.has(f.id);
      $(el, '[data-compare]')!.setAttribute('aria-pressed', String(comparing));
      for (const b of $$(el, '.bcn-dq-choice [data-pick]')) b.setAttribute('aria-pressed', String(!comparing && pick === b.dataset.pick));
      for (const b of $$(el, '[role="radio"]')) b.setAttribute('aria-checked', String((pick ?? 'beacon') === b.dataset.pick));
      $(el, '[data-compare-value="beacon"]')!.textContent = dmrQc.beaconValue(f.id);
      const by = changeOf(f.id)?.by.find((l) => l.startsWith('Beacon'));
      if (by) $(el, '[data-compare-by="beacon"]')!.textContent = by.replace('Beacon · ', '').replace(' · ', ', ');
    } else if ($(el, '[data-view]')) {
      $(el, '[data-view]')!.hidden = editing.has(f.id);
    }
    const edit = $(el, '[data-edit]');
    if (edit) edit.hidden = !editing.has(f.id);
  }

  function render() {
    const live = narrowed();
    const visibleCards = new Set<string>();
    const visibleKeys = new Set<string>();
    const collect = (f: Field, whole: boolean) => {
      if (f.photos) f.photos.filter((id) => !live || photoShows(id, whole || has(f.label))).forEach((id) => visibleKeys.add(`photo.${id}`));
      else visibleKeys.add(f.id);
    };

    for (const c of CARDS) {
      const el = $(root, `[data-card="${c.id}"]`)!;
      const fieldHit = c.fields.some((f) => fieldShows(f, false));
      const titleHit = has(c.title) || has(c.meta ?? '');
      // Only the title matches: the card shows whole, or there would be nothing under it.
      const whole = titleHit && !fieldHit;
      const show = !live || fieldHit || (titleHit && c.fields.some((f) => fieldShows(f, true)));
      el.hidden = !show;
      paint($(el, '[data-title]'), c.title);
      if (c.meta) paint($(el, '[data-meta]'), c.meta);
      let first = true;
      for (const f of c.fields) {
        const on = !live || fieldShows(f, whole);
        paintField($(el, `[data-field="${f.id}"]`)!, f, on, whole, on && first);
        if (on) first = false;
        if (show && on) collect(f, whole);
      }
      if (show) visibleCards.add(c.id);
      const isOpen = live ? !closedNow.has(c.id) : open.has(c.id);
      el.toggleAttribute('data-open', isOpen);
      $(el, '[data-body]')!.hidden = !isOpen;
      $(el, '.bcn-dq-card__toggle')!.setAttribute('aria-expanded', String(isOpen));
    }

    const changes = (keys: Set<string>) => dmrQc.state.changes.filter((c) => keys.has(c.key));

    // Section heads and the list on the left
    let anySection = false;
    const items = $$(root, '[data-goto]');
    for (const s of SECTIONS) {
      const cards = CARDS.filter((c) => c.section === s.id && visibleCards.has(c.id));
      const section = $(root, `[data-section="${s.id}"]`)!;
      const item = items.find((i) => i.dataset.goto === s.id)!;
      section.hidden = item.hidden = !cards.length;
      anySection ||= cards.length > 0;
      $(section, '.bcn-dq-section__head [data-count]')!.textContent = String(cards.length);
      $(item, '[data-count]')!.textContent = String(cards.length);
      const allOpen = cards.every((c) => (live ? !closedNow.has(c.id) : open.has(c.id)));
      const all = $(section, `[data-all="${s.id}"]`)!;
      const words = allOpen ? 'Collapse All' : 'Expand All';
      const label = $(all, '.esa-button__label') ?? all;
      if (label.textContent?.trim() !== words) label.textContent = words;
      const keys = new Set(
        cards.flatMap((c) => c.fields.flatMap((f) => f.photos?.map((id) => `photo.${id}`) ?? [f.id])).filter((k) => visibleKeys.has(k)),
      );
      const kinds = new Set(changes(keys).map((c) => c.kind));
      const dots = (['both', 'fulcrum', 'beacon'] as const).filter((k) => kinds.has(k));
      $(item, '[data-dots]')!.innerHTML = dots.map((k) => `<span class="bcn-dq-dot" data-ink="${k}"></span>`).join('');
    }
    if (!items.some((i) => !i.hidden && i.hasAttribute('aria-current'))) {
      items.forEach((i) => i.removeAttribute('aria-current'));
      items.find((i) => !i.hidden)?.setAttribute('aria-current', 'true');
    }

    // General Information
    const general = $(root, '[data-general]')!;
    const generalTitle = has('General Information');
    let any = false;
    for (const f of GENERAL) {
      const on = !live || fieldShows(f, false) || (generalTitle && fieldShows(f, true));
      paintField($(general, `[data-field="${f.id}"]`)!, f, on, false, false);
      if (on) {
        any = true;
        visibleKeys.add(f.id);
      }
    }
    paint($(general, '[data-title]'), 'General Information');
    general.hidden = !any;
    $(root, '[data-dqr-empty]')!.hidden = anySection || any;

    // Map
    for (const pin of $$(document, '[data-pin]')) pin.hidden = !visibleCards.has(pin.dataset.pin!);
    const n = (s: SectionId) => CARDS.filter((c) => c.section === s && c.pin && visibleCards.has(c.id)).length;
    const counts = [
      n('locations') ? plural(n('locations'), 'location') : '',
      n('concerns') ? plural(n('concerns'), 'concern') : '',
    ].filter(Boolean);
    $(root, '[data-map-count]')!.textContent = counts.join(' · ');
    $(root, '[data-map-card]')!.hidden = !counts.length;

    // Changes
    const list = live ? changes(visibleKeys) : dmrQc.state.changes;
    $(root, '[data-changes]')!.innerHTML = list.map(entry).join('');
    $(root, '[data-dqr-tabs] [role="tab"] [data-count]')!.textContent = String(list.length);
    $(root, '[data-activity]')!.innerHTML = activity();

    // Counts on the Show toggle always cover the whole record
    for (const k of ['beacon', 'fulcrum', 'both'] as const) {
      $(root, `[data-dqr-filter] [data-value="${k}"] [data-count]`)!.textContent = String(dmrQc.state.changes.filter((c) => c.kind === k).length);
    }

    root.dataset.highlights = dmrQc.state.highlights ? 'on' : 'off';
    const toggle = $<CheckEl>(root, '[data-dqr-highlights]')!;
    if (toggle.checked !== dmrQc.state.highlights) toggle.checked = dmrQc.state.highlights;

    const comments = dmrQc.state.comments;
    const talking = comments.photo === 'open';
    $(root, '[data-record-comment]')!.hidden = !talking;
    $(root, '[data-record-no-comments]')!.hidden = talking;
    $(root, '#record-tabs-tab-1 [data-count]')!.textContent = talking ? '1' : '0';
    $(root, '[data-record-replies]')!.innerHTML = comments.replies.map((r) => `<div>${esc(r)}</div>`).join('');

    const done = dmrQc.state.status === 'qc-complete' || dmrQc.state.status === 'final';
    const complete = $<HTMLButtonElement>(root, '[data-dqr-complete]')!;
    complete.disabled = done;
    ($(complete, '.esa-button__label') ?? complete).textContent = done ? QC_STATUS[dmrQc.state.status].label : 'Mark QC Complete';
    hits();
  }

  const badge = (kind: ChangeKind) => $<HTMLTemplateElement>(root, `[data-badge="${kind}"]`)!.innerHTML;
  const entry = (c: Change) =>
    `<div class="bcn-dq-entry"><div>${esc(c.title)}</div>${badge(c.kind)}${c.by.map((l) => `<div class="bcn-dq-entry__by">${esc(l)}</div>`).join('')}</div>`;

  function activity(): string {
    const s = dmrQc.state;
    const rows: { title: string; by: string; at: number }[] = s.changes.map((c) => ({
      title: c.title,
      by: c.by.find((l) => l.endsWith(stamp(c.at)))!.replace(/^\w+ · /, ''),
      at: c.at,
    }));
    rows.push({ title: 'Fulcrum Synced', by: stamp(TIMES.sync), at: TIMES.sync });
    if (s.aiRan) rows.push({ title: 'AI Review Run', by: `${REVIEWER} · ${stamp(TIMES.aiRun)}`, at: TIMES.aiRun });
    if (s.status === 'qc-complete' || s.status === 'final') rows.push({ title: 'QC Complete', by: `${REVIEWER} · ${stamp(dmrQc.qcAt)}`, at: dmrQc.qcAt });
    return rows
      .sort((a, b) => b.at - a.at)
      .map((r) => `<div class="bcn-dq-entry"><div>${esc(r.title)}</div><div class="bcn-dq-entry__by">${esc(r.by)}</div></div>`)
      .join('');
  }

  // ── Search ──
  const marks = () => $$(root, '.bcn-dq-hit').filter((m) => m.offsetParent !== null);
  function hits() {
    const all = marks();
    current = all.length ? ((current % all.length) + all.length) % all.length : 0;
    $$(root, '.bcn-dq-hit[data-current]').forEach((m) => m.removeAttribute('data-current'));
    all[current]?.setAttribute('data-current', '');
    $(root, '[data-dqr-search-nav]')!.hidden = query === '';
    $(root, '[data-dqr-hits]')!.textContent = all.length ? `${current + 1} of ${all.length}` : '0 of 0';
    for (const b of ['prev', 'next']) $<HTMLButtonElement>(root, `[data-dqr-${b}]`)!.disabled = all.length < 2;
  }
  const step = (by: number) => {
    current += by;
    hits();
    marks()[current]?.scrollIntoView({ block: 'nearest' });
  };
  const search = $<ValueEl>(root, '[data-dqr-search]')!;
  search.addEventListener('change', (e) => {
    query = String((e as CustomEvent).detail?.value ?? '').trim().toLowerCase();
    current = 0;
    closedNow = new Set();
    render();
  });
  search.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') step(e.shiftKey ? -1 : 1);
    if (e.key === 'Escape') clearSearch();
  });
  const clearSearch = () => {
    search.value = '';
    query = '';
    current = 0;
    closedNow = new Set();
    render();
    search.focus();
  };
  $(root, '[data-dqr-prev]')!.addEventListener('click', () => step(-1));
  $(root, '[data-dqr-next]')!.addEventListener('click', () => step(1));
  $(root, '[data-dqr-clear]')!.addEventListener('click', clearSearch);

  // ── Filters and highlights ──
  $(root, '[data-dqr-filter]')!.addEventListener('dq-pick', (e) => {
    filter = (e as CustomEvent<{ value: Filter }>).detail.value;
    current = 0;
    closedNow = new Set();
    render();
  });
  $(root, '[data-dqr-highlights]')!.addEventListener('change', (e) => {
    dmrQc.state.highlights = (e as CustomEvent<{ checked: boolean }>).detail.checked;
    dmrQc.commit();
  });

  // ── Cards ──
  const setOpen = (id: string, on: boolean) => {
    if (narrowed()) closedNow[on ? 'delete' : 'add'](id);
    else open[on ? 'add' : 'delete'](id);
  };
  const isOpen = (id: string) => (narrowed() ? !closedNow.has(id) : open.has(id));

  function goTo(section: string) {
    $$(root, '[data-goto]').forEach((i) => (i.dataset.goto === section ? i.setAttribute('aria-current', 'true') : i.removeAttribute('aria-current')));
  }

  function fillEditor(id: string): ValueEl {
    const area = $<ValueEl>(root, `[data-field="${id}"] [data-edit-value]`)!;
    area.value = dmrQc.state.drafts[id] ?? dmrQc.value(id);
    return area;
  }
  function startEdit(id: string) {
    editing.add(id);
    render();
    const el = $(root, `[data-field="${id}"]`)!;
    const area = fillEditor(id);
    $<ValueEl>(el, '[data-edit-reason]')!.value = '';
    void area.updateComplete.then(() => area.shadowRoot?.querySelector('textarea')?.focus({ preventScroll: true }));
  }
  function endEdit(id: string, save: boolean) {
    const el = $(root, `[data-field="${id}"]`)!;
    const value = $<ValueEl>(el, '[data-edit-value]')!.value.trim();
    editing.delete(id);
    dmrQc.draft(id, null);
    if (save && value !== dmrQc.value(id)) dmrQc.setValue(id, value);
    else render();
    $(el, '[data-value-wrap]')?.focus({ preventScroll: true });
  }

  root.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    const card = t.closest<HTMLElement>('[data-card]');
    if (t.closest('.bcn-dq-card__toggle') && card) {
      setOpen(card.dataset.card!, !isOpen(card.dataset.card!));
      return render();
    }
    const all = t.closest<HTMLElement>('[data-all]');
    if (all) {
      const cards = CARDS.filter((c) => c.section === all.dataset.all && !$(root, `[data-card="${c.id}"]`)!.hidden);
      const on = !cards.every((c) => isOpen(c.id));
      cards.forEach((c) => setOpen(c.id, on));
      return render();
    }
    const item = t.closest<HTMLElement>('[data-goto]');
    if (item) {
      goTo(item.dataset.goto!);
      $(root, `[data-section="${item.dataset.goto}"] .bcn-dq-section__head`)!.scrollIntoView({ block: 'start', behavior: 'smooth' });
      return;
    }
    const pin = t.closest<HTMLElement>('[data-pin]');
    if (pin) {
      const c = CARDS.find((x) => x.id === pin.dataset.pin)!;
      ($(root, '[data-dqr-map-dialog]') as HTMLElement & { open: boolean }).open = false;
      setOpen(c.id, true);
      goTo(c.section);
      render();
      $(root, `[data-card="${c.id}"]`)!.scrollIntoView({ block: 'center', behavior: 'smooth' });
      return;
    }
    const checkLabel = t.closest('[data-check-label]');
    if (checkLabel) {
      const id = checkLabel.closest<HTMLElement>('[data-photo]')!.dataset.photo!;
      return dmrQc.setPhoto(id, !dmrQc.state.photos[id]);
    }
    const field = t.closest<HTMLElement>('[data-field]')?.dataset.field;
    if (field) {
      const pick = t.closest<HTMLElement>('[data-pick]')?.dataset.pick as 'beacon' | 'fulcrum' | undefined;
      if (pick) {
        comparing = false;
        editing.delete(field);
        return dmrQc.pick(field, pick);
      }
      if (t.closest('[data-compare]')) {
        comparing = !comparing;
        editing.delete(field);
        return render();
      }
      if (t.closest('[data-edit-save]')) return endEdit(field, true);
      if (t.closest('[data-edit-cancel]')) return endEdit(field, false);
      if (t.closest('[data-value-wrap][role="button"]') && !getSelection()?.toString()) return startEdit(field);
    }
    if (t.closest('[data-dqr-expand]')) ($(root, '[data-dqr-map-dialog]') as HTMLElement & { open: boolean }).open = true;
    if (t.closest('[data-dqr-review]')) document.dispatchEvent(new CustomEvent('dq-ai-open'));
    const complete = t.closest<HTMLElement>('[data-dqr-complete]');
    if (complete) {
      dmrQc.setStatus('qc-complete');
      window.location.href = complete.dataset.href!;
    }
  });

  root.addEventListener('keydown', (e) => {
    const wrap = (e.target as HTMLElement).closest<HTMLElement>('[data-value-wrap][role="button"]');
    if (wrap && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      startEdit(wrap.closest<HTMLElement>('[data-field]')!.dataset.field!);
    }
    const editor = e.key === 'Escape' ? (e.target as HTMLElement).closest('[data-edit]') : null;
    if (editor) endEdit(editor.closest<HTMLElement>('[data-field]')!.dataset.field!, false);
  });
  root.addEventListener('input', (e) => {
    const area = (e.target as HTMLElement).closest<ValueEl>('[data-edit-value]');
    // The lego updates its own value on the same event; read it after.
    if (area) queueMicrotask(() => dmrQc.draft(area.closest<HTMLElement>('[data-field]')!.dataset.field!, area.value));
  });

  root.addEventListener('change', (e) => {
    const photo = (e.target as HTMLElement).closest?.<HTMLElement>('[data-photo]');
    if (photo) dmrQc.setPhoto(photo.dataset.photo!, (e as CustomEvent<{ checked: boolean }>).detail.checked);
  });

  dmrQc.addEventListener('change', render);
  render();
  editing.forEach(fillEditor);
}
