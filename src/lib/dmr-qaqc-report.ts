// The report page: pages rebuilt from the shared store, a block selected by a click and edited
// in place, the line that takes "/", and the Comments and Versions rail.
import { PHOTOS, QC_STATUS, stamp } from '../data/dmr-qaqc';
import { dmrQc, esc } from './dmr-qaqc-store';
import { BASE_BLOCKS, blockList, fromRecord, pagesHtml, paginate, renderBlock, type Atom } from './dmr-qaqc-report-html';

const $ = <T extends HTMLElement = HTMLElement>(root: ParentNode, sel: string) => root.querySelector<T>(sel);
const $$ = <T extends HTMLElement = HTMLElement>(root: ParentNode, sel: string) => [...root.querySelectorAll<T>(sel)];

const LISTS = ['activities', 'rec-activities', 'bullets', 'numbers'];
const TYPED: [RegExp, string][] = [[/^##\s$/, 'heading'], [/^-\s$/, 'bullets'], [/^1\.\s$/, 'numbers']];

/** Keeps the marks the editor makes and nothing else, whatever was pasted. */
function clean(el: HTMLElement): string {
  const walk = (n: Node): string => {
    if (n.nodeType === Node.TEXT_NODE) return esc(n.textContent ?? '');
    if (!(n instanceof HTMLElement)) return '';
    if (n.matches('s[data-suggest]')) return esc(n.textContent!.trim());
    if (n.matches('u[data-suggest]')) return '';
    const inner = [...n.childNodes].map(walk).join('');
    const tag = n.tagName.toLowerCase();
    if (tag === 'br') return '<br/>';
    return ['li', 'b', 'strong', 'i', 'em', 'mark'].includes(tag) ? `<${tag}>${inner}</${tag}>` : inner;
  };
  const html = [...el.childNodes].map(walk).join('');
  return html === '<br/>' ? '' : html;
}

export function mountReport(root: HTMLElement) {
  const canvas = $(root, '[data-dqd-pages]')!;
  const layer = $(root, '[data-dqd-canvas]')!;
  const toolbar = $(root, '[data-dqd-toolbar]')!;
  const menu = $(root, '[data-dqd-menu]')!;
  const remover = $(root, '[data-dqd-remove]')!;
  const options = $$(menu, '[role="option"]');
  const scroller = root.closest<HTMLElement>('.modern-layout__content');
  let selected: string | null = null;
  let commenting = false;
  let slash = false;
  let option = 0;
  /** Which part of a block that runs over pages was clicked. */
  let part = 0;
  /** What the pages were last drawn from, so an unrelated store change leaves the caret alone. */
  let drawn = '';
  /** Replacing the pages blurs the line; that is not the person leaving it. */
  let drawing = false;

  const typeOf = (id: string) => blockList(dmrQc.state).find((b) => b.id === id)?.type ?? id;

  // ── Pages ──
  const LINE = '<div class="bcn-dq-doc__line" contenteditable="plaintext-only" role="textbox" aria-label="Insert a block" data-dqd-line data-hint="Type / to insert a block"></div>';
  function atoms(): Atom[] {
    const src = { state: dmrQc.state, value: (id: string) => dmrQc.value(id), commenting };
    return blockList(dmrQc.state).flatMap((b) => {
      const own = renderBlock(b.id, b.type, src);
      return b.id === selected ? [...own, { block: `${b.id}-line`, html: LINE, gap: 20 }] : own;
    });
  }
  function draw(force = false) {
    const list = atoms();
    const key = JSON.stringify(list);
    if (key === drawn && !force) return;
    drawn = key;
    const measure = document.createElement('div');
    measure.className = 'bcn-dq-doc__measure';
    measure.innerHTML = list.map((a) => `<div>${a.html}</div>`).join('');
    layer.append(measure);
    const heights = [...measure.children].map((c) => c.getBoundingClientRect().height);
    measure.remove();
    const top = scroller?.scrollTop;
    drawing = true;
    canvas.innerHTML = pagesHtml(list, paginate(list, (_, i) => heights[i]));
    drawing = false;
    if (scroller && top != null) scroller.scrollTop = top;
    mark();
  }

  function mark() {
    for (const b of $$(canvas, '[data-block]')) {
      const on = b.dataset.block === selected;
      b.toggleAttribute('data-selected', on);
      for (const e of $$(b, '[data-edit]')) {
        if (on) {
          e.contentEditable = 'true';
          e.setAttribute('role', 'textbox');
          e.setAttribute('aria-label', 'Text');
        } else e.removeAttribute('contenteditable');
      }
    }
    for (const o of $$(root, '[data-outline]')) {
      if (o.dataset.outline === selected) o.setAttribute('aria-current', 'true');
      else o.removeAttribute('aria-current');
    }
    place();
  }

  /** Puts the toolbar over the selected block and the menu under the line. */
  function place() {
    const parts = selected ? $$(canvas, `[data-block="${selected}"]`) : [];
    const block = parts[Math.min(part, parts.length - 1)] ?? null;
    toolbar.hidden = !block || slash;
    const box = layer.getBoundingClientRect();
    if (block && selected) {
      const r = block.getBoundingClientRect();
      // Over the block, or held under the top bar while the block's top is scrolled away.
      const bar = document.querySelector('.topbar')?.getBoundingClientRect().bottom ?? 0;
      const top = Math.max(r.top - 40, Math.min(bar + 8, r.bottom - 44));
      toolbar.style.top = `${top - box.top}px`;
      toolbar.style.left = `${r.right - box.left - 197}px`;
      const order = dmrQc.state.report.order;
      const isList = LISTS.includes(typeOf(selected));
      const set = (act: string, off: boolean) => ($<HTMLButtonElement>(toolbar, `[data-tool="${act}"]`)!.disabled = off);
      set('list', !isList);
      const more = $(toolbar, '[data-tool="more"]')!;
      if (selected in BASE_BLOCKS) more.setAttribute('aria-disabled', 'true');
      else more.removeAttribute('aria-disabled');
      set('up', order.indexOf(selected) === 0);
      set('down', order.indexOf(selected) === order.length - 1);
    }
    remover.hidden ||= !block || slash;
    menu.hidden = !slash;
    const line = $(canvas, '[data-dqd-line]');
    if (slash && line) {
      const r = line.getBoundingClientRect();
      menu.style.top = `${r.bottom - box.top + 4}px`;
      menu.style.left = `${r.left - box.left + 10}px`;
    }
    line?.closest('[data-block]')?.removeAttribute('data-selected');
    if (slash) $(canvas, `[data-block="${selected}"]`)?.removeAttribute('data-selected');
  }

  const caretEnd = (el: HTMLElement) => {
    el.focus({ preventScroll: true });
    const range = document.createRange();
    const last = el.matches('ol, ul') ? (el.lastElementChild ?? el) : el;
    range.selectNodeContents(last);
    range.collapse(false);
    getSelection()?.removeAllRanges();
    getSelection()?.addRange(range);
  };

  function select(id: string | null, caret?: { x: number; y: number }) {
    if (id === selected) return;
    part = 0;
    remover.hidden = true;
    if (caret) {
      const hit = document.elementFromPoint(caret.x, caret.y)?.closest('[data-block]');
      part = Math.max(0, $$(canvas, `[data-block="${id}"]`).findIndex((b) => b === hit));
    }
    selected = id;
    slash = false;
    draw(true);
    if (!id) return;
    const block = $$(canvas, `[data-block="${id}"]`)[part] ?? $(canvas, `[data-block="${id}"]`);
    if (!block) return;
    if (caret) {
      const pos = document.caretRangeFromPoint?.(caret.x, caret.y);
      const region = (pos?.startContainer.parentElement ?? null)?.closest<HTMLElement>('[data-edit]');
      if (pos && region && block.contains(region)) {
        region.focus({ preventScroll: true });
        getSelection()?.removeAllRanges();
        getSelection()?.addRange(pos);
        return;
      }
    }
    const first = $(block, '[data-edit]');
    if (first) caretEnd(first);
  }

  function saveText(key: string, html: string) {
    dmrQc.state.report.html[key] = html;
    dmrQc.state.report.base[key] = fromRecord.get(key) ?? '';
  }
  function saveRegion(region: HTMLElement) {
    const key = region.dataset.edit!;
    saveText(key, clean(region));
    dmrQc.commit(true);
  }

  function insert(type: string, text = '') {
    if (!selected) return;
    const report = dmrQc.state.report;
    const id = `b${report.inserted.length + 1}`;
    report.inserted.push({ id, type });
    report.order.splice(report.order.indexOf(selected) + 1, 0, id);
    if (text) report.html[`${id}.text`] = esc(text);
    dmrQc.commit(true);
    selected = null;
    select(id);
  }
  function remove(id: string) {
    const report = dmrQc.state.report;
    const at = report.order.indexOf(id);
    if (!report.inserted.some((b) => b.id === id)) return;
    report.order.splice(at, 1);
    dmrQc.commit(true);
    selected = null;
    select(report.order[Math.max(0, at - 1)] ?? null);
  }

  // ── Slash menu ──
  function filterMenu(word: string) {
    let shown = 0;
    for (const o of options) {
      o.hidden = !o.dataset.label!.toLowerCase().includes(word.toLowerCase());
      if (!o.hidden) shown++;
    }
    for (const g of $$(menu, '[data-group]')) g.hidden = !options.some((o) => !o.hidden && o.dataset.in === g.dataset.group);
    option = 0;
    point();
    return shown;
  }
  const live = () => options.filter((o) => !o.hidden);
  function point() {
    const list = live();
    options.forEach((o) => o.setAttribute('aria-selected', String(o === list[option])));
  }
  function typed(line: HTMLElement) {
    const text = line.textContent ?? '';
    const auto = TYPED.find(([re]) => re.test(text.replace(/\u00a0/g, ' ')));
    if (auto) return insert(auto[1]);
    slash = text.startsWith('/') && filterMenu(text.slice(1)) > 0;
    if (!slash) $(canvas, `[data-block="${selected}"]`)?.setAttribute('data-selected', '');
    place();
  }

  // ── Events ──
  canvas.addEventListener('mousedown', (e) => {
    const t = e.target as HTMLElement;
    const block = t.closest<HTMLElement>('[data-block]')?.dataset.block;
    if (!block || block.endsWith('-line') || block === selected) return;
    e.preventDefault();
    select(block, { x: e.clientX, y: e.clientY });
  });
  document.addEventListener('mousedown', (e) => {
    const t = e.target as HTMLElement;
    if (!selected || t.closest('[data-block], [data-dqd-toolbar], [data-dqd-menu], [data-dqd-remove], [data-outline]')) return;
    select(null);
  });
  canvas.addEventListener('input', (e) => {
    const t = e.target as HTMLElement;
    if (t.closest('[data-dqd-line]')) return typed(t.closest<HTMLElement>('[data-dqd-line]')!);
    const region = t.closest<HTMLElement>('[data-edit]');
    if (region) {
      saveRegion(region);
      place();
    }
  });
  canvas.addEventListener('paste', (e) => {
    e.preventDefault();
    document.execCommand('insertText', false, e.clipboardData?.getData('text/plain') ?? '');
  });
  canvas.addEventListener('focusout', (e) => {
    const line = (e.target as HTMLElement).closest<HTMLElement>('[data-dqd-line]');
    const text = line?.textContent?.trim() ?? '';
    if (drawing || !line?.isConnected || !text) return;
    if (!text.startsWith('/')) return insert('paragraph', text);
    line.textContent = '';
    slash = false;
    place();
  });
  canvas.addEventListener('keydown', (e) => {
    const t = e.target as HTMLElement;
    const line = t.closest<HTMLElement>('[data-dqd-line]');
    if (line && slash && ['ArrowDown', 'ArrowUp', 'Enter', 'Escape'].includes(e.key)) {
      e.preventDefault();
      const list = live();
      if (e.key === 'Enter') return insert(list[option].dataset.type!);
      if (e.key === 'Escape') {
        line.textContent = '';
        return typed(line);
      }
      option = (option + (e.key === 'ArrowDown' ? 1 : -1) + list.length) % list.length;
      return point();
    }
    if (line && e.key === 'Enter') {
      e.preventDefault();
      const text = line.textContent?.trim();
      if (text) insert('paragraph', text);
      return;
    }
    if (e.key === 'Escape') return select(null);
    const region = t.closest<HTMLElement>('[data-edit]');
    if (region && e.key === 'Enter' && !region.matches('ol, ul, p')) e.preventDefault();
    if (region && e.key === 'Backspace' && selected && !region.textContent?.trim() && region.matches('p, h3, ol, ul')) {
      e.preventDefault();
      remove(selected);
    }
  });
  // An inserted block with no text of its own (an image) goes with Backspace or Delete.
  document.addEventListener('keydown', (e) => {
    if (selected && typeOf(selected) === 'image' && ['Backspace', 'Delete'].includes(e.key) && !(e.target as HTMLElement).closest('[contenteditable], input')) remove(selected);
  });

  menu.addEventListener('mousedown', (e) => {
    e.preventDefault();
    const type = (e.target as HTMLElement).closest<HTMLElement>('[data-type]')?.dataset.type;
    if (type) insert(type);
  });
  menu.addEventListener('mousemove', (e) => {
    const at = live().indexOf((e.target as HTMLElement).closest<HTMLElement>('[role="option"]')!);
    if (at >= 0 && at !== option) {
      option = at;
      point();
    }
  });
  remover.addEventListener('mousedown', (e) => e.preventDefault());
  remover.addEventListener('click', () => selected && remove(selected));
  // Keep the caret in the text while a tool is pressed.
  toolbar.addEventListener('mousedown', (e) => e.preventDefault());
  toolbar.addEventListener('click', (e) => {
    const tool = (e.target as HTMLElement).closest<HTMLElement>('[data-tool]')?.dataset.tool;
    if (!tool || !selected) return;
    const id = selected;
    if (tool === 'bold' || tool === 'italic') {
      document.execCommand('styleWithCSS', false, 'false');
      document.execCommand(tool);
      return;
    }
    if (tool === 'more') {
      if (id in BASE_BLOCKS) return;
      remover.style.top = `${parseFloat(toolbar.style.top) + 40}px`;
      remover.style.left = `${parseFloat(toolbar.style.left) + 197 - 160}px`;
      remover.hidden = !remover.hidden;
      return;
    }
    const report = dmrQc.state.report;
    if (tool === 'list') {
      const region = $(canvas, `[data-block="${id}"] [data-edit$=".items"]`);
      if (region) report.html[`${id}.items-tag`] = region.tagName === 'OL' ? 'ul' : 'ol';
    }
    if (tool === 'up' || tool === 'down') {
      const at = report.order.indexOf(id);
      const to = at + (tool === 'up' ? -1 : 1);
      if (to < 0 || to >= report.order.length) return;
      report.order.splice(at, 1);
      report.order.splice(to, 0, id);
    }
    dmrQc.commit(true);
    selected = null;
    select(id);
  });

  root.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    const outline = t.closest<HTMLElement>('[data-outline]')?.dataset.outline;
    if (outline) {
      select(outline);
      $(canvas, `[data-block="${outline}"]`)?.scrollIntoView({ block: 'nearest' });
      return;
    }
    const act = t.closest<HTMLElement>('[data-comment]')?.dataset.comment;
    const comments = dmrQc.state.comments;
    if (act === 'accept') {
      const region = $(canvas, '[data-block="activities"] [data-edit$=".items"]');
      if (region) {
        $$(region, 's[data-suggest]').forEach((s) => s.remove());
        $$(region, 'u[data-suggest]').forEach((u) => u.replaceWith(u.textContent!));
        saveText('activities.items', clean(region));
      }
      comments.suggested = 'accepted';
    }
    if (act === 'reject') comments.suggested = 'rejected';
    if (act === 'resolve') comments.photo = 'resolved';
    if (act) {
      const box = $(root, '[data-reply]')!;
      const field = $<HTMLElement & { value: string }>(box, 'esa-textarea')!;
      if (act === 'send' && field.value.trim()) comments.replies.push(field.value.trim());
      if (act === 'reply' || act === 'send' || act === 'cancel') {
        field.value = '';
        box.hidden = act !== 'reply';
      }
      dmrQc.commit();
    }
    if (t.closest('[data-dqd-final]')) dmrQc.setStatus('final');
    if (t.closest('[data-dqd-pdf]')) {
      select(null);
      window.print();
    }
  });
  $(root, '[data-dqd-tabs]')!.addEventListener('dq-tab', (e) => {
    commenting = (e as CustomEvent<{ index: number }>).detail.index === 0;
    draw();
  });

  // ── Rails ──
  function rail() {
    const s = dmrQc.state;
    const done = s.status === 'qc-complete' || s.status === 'final';
    const photos = PHOTOS.filter((p) => s.photos[p.id]).length;
    $(root, '[data-outline="photos"] [data-count]')!.textContent = String(photos);
    $(root, '[data-dqd-qc]')!.hidden = !done;
    for (const el of $$(root, '[data-dqd-qc-at]')) el.textContent = stamp(dmrQc.qcAt);
    const final = $<HTMLButtonElement>(root, '[data-dqd-final]')!;
    final.disabled = s.status !== 'qc-complete';
    ($(final, '.esa-button__label') ?? final).textContent = s.status === 'final' ? QC_STATUS.final.label : 'Mark Final';
    $(root, '[data-comment-card="suggested"]')!.hidden = s.comments.suggested !== 'open';
    $(root, '[data-comment-card="photo"]')!.hidden = s.comments.photo !== 'open';
    const open = Number(s.comments.suggested === 'open') + Number(s.comments.photo === 'open');
    const [comments, versions] = $$(root, '[data-dqd-tabs] [role="tab"] [data-count]');
    comments.textContent = String(open);
    versions.textContent = done ? '3' : '2';
    $(root, '[data-no-comments]')!.hidden = open > 0;
    $(root, '[data-version-qc]')!.hidden = !done;
    $(root, '[data-replies]')!.innerHTML = s.comments.replies.map((r) => `<div>${esc(r)}</div>`).join('');
  }
  dmrQc.addEventListener('change', () => {
    draw();
    rail();
  });
  rail();
  void document.fonts.ready.then(() => draw(true));
  window.addEventListener('resize', place);
  document.addEventListener('scroll', () => selected && !slash && place(), { capture: true, passive: true });
}
