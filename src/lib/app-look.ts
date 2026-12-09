// The Figma app look inside the hub's web components, where page CSS cannot reach: a
// segment's outline, a search glyph, a unit set inside its field, a dialog's own paddings.
// Pairs with styles/theme-beacon-app.css, which carries everything a token or class can.
// Each is a missing hub hook: docs/system-improvement-ledger.md.
const sheet = (css: string): CSSStyleSheet => {
  const s = new CSSStyleSheet();
  s.replaceSync(css);
  return s;
};
const SEARCH = encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>');

export const LOOKS = {
  /** esa-button-toggle: the chosen segment is an outlined white key in a borderless track. */
  toggle: sheet(`
    .group { padding: 3px; border-color: transparent; border-radius: 6px; }
    .option { font-size: 0.8125rem; font-weight: 400; color: var(--color-content-default); border-radius: 4px; }
    .option--selected { font-weight: 500; color: var(--color-content-brand); box-shadow: inset 0 0 0 1px var(--color-border-default), 0 1px 2px rgba(0, 0, 0, 0.06); }
  `),
  /** esa-text-field: a search glyph ahead of the text. */
  search: sheet(`
    .control { position: relative; }
    .control::before { content: ''; position: absolute; inset-inline-start: 12px; inset-block: 0; inline-size: 14px; background: var(--color-content-default-secondary); mask: url("data:image/svg+xml,${SEARCH}") center / 14px no-repeat; pointer-events: none; }
    .input { padding-inline-start: 34px; }
  `),
  /** esa-text-field with a suffix: a right-aligned figure, its unit inside the same box. */
  amount: sheet(`
    .control { border-radius: 6px; background: var(--bcn-surface, var(--color-background-field)); }
    .control { font-size: 0.8125rem; }
    .input { padding-inline-end: 6px; text-align: end; font-variant-numeric: tabular-nums; }
    .affix--suffix { padding-inline: 0 10px; border: 0; background: none; color: var(--color-content-default-tertiary); }
  `),
  /** esa-select whose label sits inside it; the host sets --_inset to clear the words. */
  inset: sheet(`.input { padding-inline-start: var(--_inset); font-size: 0.8125rem; }`),
  /** esa-select low in a dialog: the list opens upward, clear of the body's clipped edge. */
  up: sheet(`.dropdown { inset-block: auto 100%; margin-block: 0 4px; max-height: 208px; }`),
  /** esa-filter-dropdown: regular weight, a chevron the size of its text. */
  facet: sheet(`
    .esa-filter-dropdown__trigger { font-size: 0.8125rem; gap: 8px; }
    .esa-filter-dropdown__trigger:not(.esa-filter-dropdown__trigger--active) { font-weight: 400; }
    .esa-filter-dropdown__arrow, .esa-filter-dropdown__arrow svg { width: 14px; height: 14px; }
  `),
  /** esa-tab-layout: room between the tabs and what they open. */
  tabs: sheet(`.panel { padding-top: 24px; }`),
  /** esa-dialog holding a full-bleed work surface: slim header and footer, no body padding. */
  workspace: sheet(`
    .esa-dialog__header { padding: 18px 20px 16px 24px; border-color: var(--color-border-default); align-items: flex-start; }
    .esa-dialog__close { width: 28px; height: 28px; }
    .esa-dialog__body { padding: 0; overflow: hidden; }
    .esa-dialog__footer { padding: 14px 24px; border-color: var(--color-border-default); }
  `),
};

/** Give one component a look. Safe to call again on the same element. */
export function look(el: Element | null, name: keyof typeof LOOKS): void {
  if (!el) return;
  void customElements.whenDefined(el.localName).then(() => {
    const shadow = el.shadowRoot;
    if (shadow && !shadow.adoptedStyleSheets.includes(LOOKS[name])) shadow.adoptedStyleSheets = [...shadow.adoptedStyleSheets, LOOKS[name]];
  });
}
