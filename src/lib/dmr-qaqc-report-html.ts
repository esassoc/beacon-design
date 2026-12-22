// The report as HTML strings, so the server render and the browser's re-render are the same
// markup. A report is a list of blocks; a block is one or more atoms, the pieces that may not
// break across a page.
import { CARDS, GENERAL, LETTERHEAD, PHOTOS, PROJECT, type Photo } from '../data/dmr-qaqc';
import { withBase } from './base';
import { esc, type DmrQcState } from './dmr-qaqc-store';

export interface ReportSource {
  state: DmrQcState;
  value(id: string): string;
  /** Comments are open: the suggested edit and the commented photo show on the page. */
  commenting: boolean;
}

export interface Atom {
  block: string;
  html: string;
  /** Space above, when it isn't first on its page. */
  gap: number;
  /** Never leave this at the foot of a page without the next one. */
  keep?: boolean;
}

/** Height a page has for blocks, under the letterhead. */
export const PAGE_BODY = 731;
/** Space between the letterhead and the first block, on page 1 and after. */
export const FIRST_GAP = [16, 20];

export const BASE_BLOCKS: Record<string, string> = {
  details: 'Report Details',
  activities: 'Construction Activities',
  photos: 'Photos',
};

export type BlockType =
  | 'paragraph' | 'heading' | 'bullets' | 'numbers' | 'table' | 'fields' | 'columns' | 'image' | 'gallery'
  | 'rec-general' | 'rec-locations' | 'rec-concerns' | 'rec-activities' | 'rec-photos';

/** What each region would say from the record alone, as last rendered. */
export const fromRecord = new Map<string, string>();

/** The report's own edit, with any item the record has changed since brought up to date. */
function merge(saved: string, base: string, now: string): string {
  if (base === now) return saved;
  const items = (html: string) => [...html.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => m[1]);
  const [was, is, mine] = [items(base), items(now), items(saved)];
  if (!is.length || was.length !== is.length) return now;
  is.forEach((text, i) => {
    if (text === was[i]) return;
    const at = mine.length === is.length ? i : mine.indexOf(was[i]);
    if (at >= 0) mine[at] = text;
  });
  return mine.map((t) => `<li>${t}</li>`).join('');
}

export function renderBlock(id: string, type: string, src: ReportSource): Atom[] {
  const { state, value } = src;
  const saved = state.report.html;
  /** A region that becomes editable while its block is selected. */
  const edit = (key: string, fallback: string, tag = 'div', cls = '', hint = '') => {
    const full = `${id}.${key}`;
    fromRecord.set(full, fallback);
    const html = saved[full] == null ? fallback : merge(saved[full], state.report.base[full] ?? fallback, fallback);
    return `<${tag} class="bcn-dq-doc__edit ${cls}" data-edit="${id}.${key}"${hint ? ` data-hint="${esc(hint)}"` : ''}>${html}</${tag}>`;
  };
  const one = (html: string): Atom[] => [{ block: id, html, gap: 20 }];

  const photoCard = (p: Photo) =>
    `<figure class="bcn-dq-doc__photo"${src.commenting && p.id === '0623' && id === 'photos' && state.comments.photo === 'open' ? ' data-commented' : ''}>` +
    `<img src="${withBase(p.src)}" alt="${esc(p.caption)}" width="304" height="${p.reportHeight}" style="height:${p.reportHeight}px"/>` +
    `<figcaption>${edit(`caption-${p.id}`, esc(p.caption))}<div>Photo Taken: 2026-08-04 ${p.time}</div></figcaption></figure>`;
  const gallery = (photos: Photo[], heading: string): Atom[] => {
    const rows: Atom[] = heading ? [{ block: id, html: `<h3 class="bcn-dq-doc__band">${heading}</h3>`, gap: 20, keep: photos.length > 0 }] : [];
    for (let i = 0; i < photos.length; i += 2) {
      rows.push({ block: id, html: `<div class="bcn-dq-doc__row">${photos.slice(i, i + 2).map(photoCard).join('')}</div>`, gap: rows.length ? 12 : 20 });
    }
    return rows;
  };
  const table = (head: string[], rows: string[][], cols: string) =>
    `<table class="bcn-dq-doc__table"><colgroup>${cols.split(' ').map((w) => `<col style="width:${w}"/>`).join('')}</colgroup>` +
    `<thead><tr>${head.map((h, i) => edit(`h${i}`, esc(h), 'th')).join('')}</tr></thead>` +
    `<tbody>${rows.map((r, y) => `<tr>${r.map((c, x) => edit(`c${y}-${x}`, esc(c), 'td')).join('')}</tr>`).join('')}</tbody></table>`;
  const list = (key: string, items: string[], ordered: boolean) => {
    const tag = (saved[`${id}.${key}-tag`] ?? (ordered ? 'ol' : 'ul')) as 'ol' | 'ul';
    return edit(key, items.map((t) => `<li>${t}</li>`).join(''), tag, 'bcn-dq-doc__list');
  };
  const activities = () => {
    const items = CARDS.filter((c) => c.section === 'activities').map((c) => `${esc(c.title)}: ${esc(value(c.fields[0].id))}`);
    let html = list('items', items, true);
    if (id === 'activities' && src.commenting && state.comments.suggested === 'open') {
      html = html.replace(/\bDT\b/, '<s data-suggest>DT </s><u data-suggest>desert tortoise</u>');
    }
    return `<section class="bcn-dq-doc__section"><h3 class="bcn-dq-doc__band">Construction Activities Occurring/Observed</h3>${html}</section>`;
  };
  const label = (text: string) => `<th scope="row">${esc(text)}</th>`;
  const cell = (key: string, html: string, span = 1) => `<td${span > 1 ? ` colspan="${span}"` : ''}>${edit(key, html)}</td>`;
  const fieldCols = '<colgroup><col style="width:208px"/><col style="width:208px"/><col style="width:104px"/><col/></colgroup>';
  const checked = PHOTOS.filter((p) => state.photos[p.id]);

  switch (type) {
    case 'details': {
      const [place, status] = value('gi.work').split(' – ');
      const [timeIn, timeOut] = value('gi.time').split(' / ');
      const work = `${esc(place)}${status ? ` – <mark>${esc(status)}</mark>` : ''}`;
      return one(
        `<table class="bcn-dq-doc__fields">${fieldCols}<tbody>` +
          `<tr>${label('CIC Compliance Inspector')}${cell('inspector', esc(value('gi.inspector')))}${label('Date')}${cell('date', '08/04/2026')}</tr>` +
          `<tr>${label('Lead CIC Compliance Inspector')}${cell('lead', esc(value('gi.lead')))}${label('Time In')}${cell('in', esc(timeIn))}</tr>` +
          `<tr>${label('Work Location(s)')}${cell('work', work)}${label('Time Out')}${cell('out', esc(timeOut))}</tr>` +
          `<tr>${label('Weather')}${cell('weather', esc(value('gi.weather')), 3)}</tr>` +
          `<tr>${label('Tailboard Attended and Location')}${cell('tailboard', esc(value('gi.tailboard')), 3)}</tr>` +
          `<tr>${label('Contractor(s)')}${cell('contractors', esc(value('gi.contractors')), 3)}</tr>` +
          `<tr data-tall>${label('Deviation Request(s) Reviewed By CIC')}${cell('deviation', esc(value('gi.deviation')), 3)}</tr>` +
          '</tbody></table>',
      );
    }
    case 'activities':
    case 'rec-activities':
      return one(activities());
    case 'photos':
    case 'rec-photos':
      return gallery(checked, 'Photos');
    case 'gallery':
      return gallery(PHOTOS.slice(0, 2), '');
    case 'heading':
      return one(edit('text', '', 'h3', 'bcn-dq-doc__heading', 'Heading'));
    case 'bullets':
      return one(list('items', [''], false));
    case 'numbers':
      return one(list('items', [''], true));
    case 'table':
      return one(table(['ID', 'Concern', 'Level'], [[value('dust.id'), CARDS.find((c) => c.id === 'con-dust')!.title, value('dust.level')]], '17% 69% 14%'));
    case 'fields':
      return one(
        `<table class="bcn-dq-doc__fields">${fieldCols}<tbody>${[0, 1]
          .map((r) => `<tr><th>${edit(`l${r}a`, '')}</th>${cell(`v${r}a`, '')}<th>${edit(`l${r}b`, '')}</th>${cell(`v${r}b`, '')}</tr>`)
          .join('')}</tbody></table>`,
      );
    case 'columns':
      return one(`<div class="bcn-dq-doc__columns">${edit('a', '', 'div', '', 'Any blocks')}${edit('b', '', 'div', '', 'Any blocks')}</div>`);
    case 'image': {
      const p = PHOTOS.find((x) => x.id === '1051')!;
      return one(`<img class="bcn-dq-doc__image" src="${withBase(p.src)}" alt="${esc(p.caption)}" width="304" height="173" style="height:173px"/>`);
    }
    case 'rec-general':
      return one(
        `<table class="bcn-dq-doc__fields"><colgroup><col style="width:208px"/><col/></colgroup><tbody>${GENERAL.map(
          (f) => `<tr>${label(f.label)}${cell(f.id, esc(value(f.id)))}</tr>`,
        ).join('')}</tbody></table>`,
      );
    case 'rec-locations':
      return one(
        table(
          ['Monitoring Location', 'Work Location', 'Time'],
          CARDS.filter((c) => c.section === 'locations').map((c) => [
            c.title,
            value(c.fields.find((f) => f.label === 'Work Location')!.id),
            value(c.fields.find((f) => f.label === 'Time')!.id),
          ]),
          '50% 26% 24%',
        ),
      );
    case 'rec-concerns':
      return one(
        table(
          ['Compliance Concern', 'Status', 'First Observed'],
          CARDS.filter((c) => c.section === 'concerns').map((c) => [
            c.title,
            value(c.fields.find((f) => f.label === 'Status')!.id),
            value(c.fields.find((f) => f.label === 'First Observed')!.id),
          ]),
          '56% 14% 30%',
        ),
      );
    default:
      return one(edit('text', '', 'p', 'bcn-dq-doc__p', 'Paragraph'));
  }
}

export function blockList(state: DmrQcState): { id: string; type: string }[] {
  return state.report.order.map((id) => ({ id, type: state.report.inserted.find((b) => b.id === id)?.type ?? id }));
}

const head = () =>
  `<header class="bcn-dq-doc__head"><img src="${withBase('/images/dmr-qaqc/logo-blm.png')}" alt="Bureau of Land Management" width="80" height="70"/>` +
  `<div>${LETTERHEAD.map((l) => `<div>${esc(l)}</div>`).join('')}</div>` +
  `<img src="${withBase('/images/dmr-qaqc/logo-esa.png')}" alt="ESA" width="97" height="60"/></header>`;
const foot = (n: number) => `<footer class="bcn-dq-doc__foot"><div>${esc(PROJECT)}</div><div>Page | ${n}</div></footer>`;

/** Fills pages in order. `height` gives an atom's height; the server uses the drawn ones. */
export function paginate(atoms: Atom[], height: (a: Atom, i: number) => number): number[][] {
  const pages: number[][] = [[]];
  let used = FIRST_GAP[0];
  atoms.forEach((a, i) => {
    let page = pages[pages.length - 1];
    const h = height(a, i);
    const next = atoms[i + 1];
    const need = h + (a.keep && next ? next.gap + height(next, i + 1) : 0);
    if (page.length && used + a.gap + need > PAGE_BODY) {
      pages.push((page = []));
      used = FIRST_GAP[1];
    }
    used += (page.length ? a.gap : 0) + h;
    page.push(i);
  });
  return pages;
}

export function pagesHtml(atoms: Atom[], pages: number[][]): string {
  return pages
    .map((page, n) => {
      let html = '';
      let block = '';
      for (const i of page) {
        const a = atoms[i];
        const margin = page[0] === i ? FIRST_GAP[n === 0 ? 0 : 1] : a.gap;
        if (a.block !== block) {
          html += `${block ? '</div>' : ''}<div class="bcn-dq-doc__block" data-block="${a.block}" style="margin-top:${margin}px">${a.html}`;
          block = a.block;
        } else html += `<div style="margin-top:${margin}px">${a.html}</div>`;
      }
      return `<article class="bcn-dq-doc__page" aria-label="Page ${n + 1}"><div class="bcn-dq-doc__body">${head()}${html}${block ? '</div>' : ''}</div>${foot(n + 1)}</article>`;
    })
    .join('');
}

/** Heights of the seeded report, for the server render. */
export const drawnHeight = (a: Atom): number =>
  a.block === 'details' ? 218 : a.block === 'activities' ? 118 : a.html.startsWith('<h3') ? 33 : 219;
