// GHG Emissions: composing an equation at runtime.
//
// One emission source's calculation is a COMPOSITION: a method (the equation's shape:
// engine hours, miles, fuel used), a value for each of its slots with where that value
// came from, and any standing modifiers (unitless multipliers: renewable diesel,
// deterioration, …). The source sets the method and modifiers; a daily line changes
// values only (Andy, 2026-12-03: "how do you remove or add things to the equation?").
//
// Strips built here are clones of a server-rendered one-piece BcnEquationStrip (pass its
// <template>), so they carry the strip's scoped styles. Used by BcnGhgCalcPanel (a line),
// BcnGhgEquipmentPanel (a source) and BcnGhgEstimate (the report table).
import { METHODS, MODIFIERS, FACTOR_SETS, type MethodId } from '../data/ghg-emissions';

export type How = 'inventory' | 'record-new' | 'factor-set' | 'source' | 'report' | 'assumption' | 'override';
export type SlotKey = 'hp' | 'lf' | 'activity' | 'distance' | 'rate';
export interface El {
  value: number | null;
  how: How;
  assumptionId?: string;
}
export interface Composition {
  unitId: string;
  /** The method (equation shape). Older payloads say `measure`; read both. */
  measure: MethodId;
  factorSetId: string | null;
  hp: El;
  lf: El;
  rate: El;
  activity: El;
  /** Trip length or round trip, for on-road methods. */
  distance?: El;
  modifiers?: { id: string; value: number; how?: 'source' | 'override' }[];
  /** The conventional diesel CO2 factor this source is compared against, when it burns
   *  renewable diesel or runs zero-emission (mitigation measure GHG-1). */
  baselineRate?: number | null;
}

export const methodOf = (id: MethodId) => METHODS.find((m) => m.id === id) ?? METHODS[0];
export const modifierOf = (id: string) => MODIFIERS.find((m) => m.id === id);
export const factorSetOf = (id: string | null) => FACTOR_SETS.find((f) => f.id === id);
export const slotsOf = (c: Composition) => methodOf(c.measure).slots;

export const kindOf = (el: El) =>
  el.value === null ? 'missing' : el.how === 'assumption' ? 'assumed' : el.how === 'override' || el.how === 'record-new' ? 'adjusted' : 'known';

export const DIGITS: Record<SlotKey, number> = { hp: 0, lf: 2, activity: 1, distance: 1, rate: 0 };
export const digitsFor = (c: Composition, key: SlotKey) =>
  key === 'activity' && c.measure !== 'hours' && c.measure !== 'fuel' ? 0 : key === 'rate' && c.measure === 'fuel' ? 2 : DIGITS[key];
export const fmt = (v: number | null, d: number) =>
  v === null ? '—' : v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

/** Metric tons for a composition, or null while any piece is missing. */
export function tonsOf(c: Composition): number | null {
  const m = methodOf(c.measure);
  let product = 1;
  for (const s of m.slots) {
    const v = c[s.key]?.value ?? null;
    if (v === null) return null;
    product *= v;
  }
  for (const mod of c.modifiers ?? []) product *= mod.value;
  return product / m.divisor;
}

/** What the same activity would have emitted on conventional diesel, or null when the
 *  source has no baseline (it already burns diesel) or a piece is missing. */
export function baselineTonsOf(c: Composition): number | null {
  if (c.baselineRate == null) return null;
  return tonsOf({ ...c, rate: { value: c.baselineRate, how: 'factor-set' } });
}
/** Tons avoided against the diesel baseline. */
export function reductionOf(c: Composition): number | null {
  const base = baselineTonsOf(c);
  const actual = tonsOf(c);
  return base === null || actual === null ? null : base - actual;
}

/** The comparison strip under a line: the diesel factor, what it would have emitted,
 *  and the reduction. */
export function baselineItems(c: Composition): Item[] {
  const base = baselineTonsOf(c);
  const red = reductionOf(c);
  const unit = methodOf(c.measure).rateUnit;
  return [
    { value: fmt(c.baselineRate ?? null, 0), label: `${unit}, diesel`, kind: 'known', title: 'Conventional diesel, the baseline' },
    { op: '→' },
    { value: base === null ? '—' : base.toFixed(2), label: 't if diesel', kind: 'result', title: 'Emissions on conventional diesel' },
    { op: '−' },
    { value: red === null ? '—' : red.toFixed(2), label: 't reduced', kind: 'reduced', title: 'Reduction from mitigation measure GHG-1' },
  ];
}

export interface Piece {
  value: string;
  label: string;
  kind: string;
  /** What the piece controls: a slot key, `mod:<id>`, or `add`. */
  slot?: string;
  title?: string;
}
export type Item = Piece | { op: string; slot?: string };
const isPiece = (i: Item): i is Piece => 'value' in i;

/**
 * A strip from items, built from a one-piece-plus-operator template:
 * <template><BcnEquationStrip parts={[term, '×']} definitions={false} /></template>.
 */
export function buildStrip(tpl: HTMLTemplateElement, items: Item[]): HTMLElement {
  const proto = document.importNode(tpl.content, true).firstElementChild as HTMLElement;
  const pieceProto = proto.querySelector<HTMLElement>('.bcn-eq__piece')!;
  const opProto = proto.querySelector<HTMLElement>('.bcn-eq__op')!;
  proto.replaceChildren();
  let term = 0;
  items.forEach((it, i) => {
    if (isPiece(it)) {
      const p = pieceProto.cloneNode(true) as HTMLElement;
      p.className = p.className.replace(/bcn-eq__piece--\w+/, `bcn-eq__piece--${it.kind}`);
      p.querySelector('.bcn-eq__value')!.textContent = it.value;
      p.querySelector('.bcn-eq__label')!.textContent = it.label;
      p.dataset.eqTerm = String(i);
      if (it.slot) p.dataset.slot = it.slot;
      if (it.title) p.title = it.title;
      proto.append(p);
      term++;
    } else {
      const o = opProto.cloneNode(true) as HTMLElement;
      o.textContent = it.op;
      o.dataset.eqTerm = String(i);
      if (it.slot) {
        o.dataset.slot = it.slot;
        o.removeAttribute('aria-hidden');
      }
      proto.append(o);
    }
  });
  proto.setAttribute(
    'aria-label',
    items.map((it) => (isPiece(it) ? `${it.value} ${it.label}` : it.op)).join(' '),
  );
  return proto;
}

/** Where each element's value comes from, in words (the piece's hover title). */
export interface SourceNames {
  setName?: string;
  assumptionName?: string;
  reason?: string;
}
export function sourceText(el: El, names: SourceNames): string {
  switch (el.how) {
    case 'inventory':
    case 'record-new':
      return 'Equipment record';
    case 'factor-set':
      return names.setName ?? 'Factor set';
    case 'source':
      return 'Emission source';
    case 'report':
      return 'Daily report';
    case 'assumption':
      return names.assumptionName ?? 'Assumption';
    default:
      return names.reason ? `This line only: ${names.reason}` : 'This line only';
  }
}

/**
 * The items for a composition's strip. `opts.input` draws the activity slot as the
 * dashed slot each daily report fills (a source's standing equation). `opts.add` puts
 * a "+ add modifier" piece before "=" for adding a modifier.
 */
export function itemsFor(
  c: Composition,
  opts: { input?: boolean; add?: boolean; names?: SourceNames; result?: string } = {},
): Item[] {
  const m = methodOf(c.measure);
  const items: Item[] = [];
  m.slots.forEach((s, i) => {
    if (i > 0) items.push({ op: '×' });
    const el = c[s.key] ?? { value: null, how: 'source' as const };
    const daily = opts.input && s.key === 'activity';
    items.push({
      value: daily ? 'daily' : fmt(el.value, digitsFor(c, s.key)),
      label: s.key === 'rate' ? factorSetOf(c.factorSetId)?.co2Unit ?? s.label : s.label,
      kind: daily ? 'input' : kindOf(el),
      slot: s.key,
      title: daily ? 'Each daily report' : sourceText(el, opts.names ?? {}),
    });
  });
  for (const mod of c.modifiers ?? []) {
    const def = modifierOf(mod.id);
    items.push({ op: '×' });
    items.push({
      value: fmt(mod.value, 2),
      label: def?.label ?? mod.id,
      kind: mod.how === 'override' ? 'adjusted' : 'known',
      slot: `mod:${mod.id}`,
      title: def?.name,
    });
  }
  if (opts.add) {
    items.push({ op: '×' });
    // A labelled piece, not a bare operator, so it reads as an action.
    items.push({ value: '+', label: 'add modifier', kind: 'add', slot: 'add', title: 'Add a modifier' });
  }
  items.push({ op: '=' });
  const tons = tonsOf(c);
  items.push({ value: opts.result ?? (tons === null ? '—' : tons.toFixed(2)), label: opts.input ? 't CO2e per day' : 't CO2e', kind: 'result', slot: 'result' });
  return items;
}

/** The modifiers a method allows that a composition does not carry yet. */
export const addableModifiers = (c: Composition) =>
  methodOf(c.measure).modifiers.filter((id) => !(c.modifiers ?? []).some((m) => m.id === id)).map((id) => modifierOf(id)!).filter(Boolean);
