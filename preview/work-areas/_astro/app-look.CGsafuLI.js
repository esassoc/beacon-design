var e=e=>{let t=new CSSStyleSheet;return t.replaceSync(e),t},t={toggle:e(`
    .group { padding: 3px; border-color: transparent; border-radius: 6px; }
    .option { font-size: 0.8125rem; font-weight: 400; color: var(--color-content-default); border-radius: 4px; }
    .option--selected { font-weight: 500; color: var(--color-content-brand); box-shadow: inset 0 0 0 1px var(--color-border-default), 0 1px 2px rgba(0, 0, 0, 0.06); }
  `),search:e(`
    .control { position: relative; }
    .control::before { content: ''; position: absolute; inset-inline-start: 12px; inset-block: 0; inline-size: 14px; background: var(--color-content-default-secondary); mask: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Ccircle%20cx%3D%2211%22%20cy%3D%2211%22%20r%3D%228%22%2F%3E%3Cpath%20d%3D%22m21%2021-4.3-4.3%22%2F%3E%3C%2Fsvg%3E") center / 14px no-repeat; pointer-events: none; }
    .input { padding-inline-start: 34px; }
  `),amount:e(`
    .control { border-radius: 6px; background: var(--bcn-surface, var(--color-background-field)); }
    .control { font-size: 0.8125rem; }
    .input { padding-inline-end: 6px; text-align: end; font-variant-numeric: tabular-nums; }
    .affix--suffix { padding-inline: 0 10px; border: 0; background: none; color: var(--color-content-default-tertiary); }
  `),inset:e(`.input { padding-inline-start: var(--_inset); font-size: 0.8125rem; }`),up:e(`.dropdown { inset-block: auto 100%; margin-block: 0 4px; max-height: 208px; }`),facet:e(`
    .esa-filter-dropdown__trigger { font-size: 0.8125rem; gap: 8px; }
    .esa-filter-dropdown__trigger:not(.esa-filter-dropdown__trigger--active) { font-weight: 400; }
    .esa-filter-dropdown__arrow, .esa-filter-dropdown__arrow svg { width: 14px; height: 14px; }
  `),tabs:e(`.panel { padding-top: 24px; }`),workspace:e(`
    .esa-dialog__header { padding: 18px 20px 16px 24px; border-color: var(--color-border-default); align-items: flex-start; }
    .esa-dialog__close { width: 28px; height: 28px; }
    .esa-dialog__body { padding: 0; overflow: hidden; }
    .esa-dialog__footer { padding: 14px 24px; border-color: var(--color-border-default); }
  `)};function n(e,n){e&&customElements.whenDefined(e.localName).then(()=>{let r=e.shadowRoot;r&&!r.adoptedStyleSheets.includes(t[n])&&(r.adoptedStyleSheets=[...r.adoptedStyleSheets,t[n]])})}export{n as t};