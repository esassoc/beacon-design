# Coal Creek Fish Passage: styles

```css
.typography-display-sm {
  font-family: var(--typography-display-sm-font-family);
  font-size: var(--typography-display-sm-font-size);
  font-weight: var(--typography-display-sm-font-weight);
  line-height: var(--typography-display-sm-line-height);
  letter-spacing: var(--typography-display-sm-letter-spacing);
}
.typography-heading-lg {
  font-family: var(--typography-heading-lg-font-family);
  font-size: var(--typography-heading-lg-font-size);
  font-weight: var(--typography-heading-lg-font-weight);
  line-height: var(--typography-heading-lg-line-height);
  letter-spacing: var(--typography-heading-lg-letter-spacing);
}
.typography-title {
  font-family: var(--typography-title-font-family);
  font-size: var(--typography-title-font-size);
  font-weight: var(--typography-title-font-weight);
  line-height: var(--typography-title-line-height);
  letter-spacing: var(--typography-title-letter-spacing);
}
.typography-body-md {
  font-family: var(--typography-body-md-font-family);
  font-size: var(--typography-body-md-font-size);
  font-weight: var(--typography-body-md-font-weight);
  line-height: var(--typography-body-md-line-height);
  letter-spacing: var(--typography-body-md-letter-spacing);
}
.typography-body-sm {
  font-family: var(--typography-body-sm-font-family);
  font-size: var(--typography-body-sm-font-size);
  font-weight: var(--typography-body-sm-font-weight);
  line-height: var(--typography-body-sm-line-height);
  letter-spacing: var(--typography-body-sm-letter-spacing);
}
.typography-label-md {
  font-family: var(--typography-label-md-font-family);
  font-size: var(--typography-label-md-font-size);
  font-weight: var(--typography-label-md-font-weight);
  line-height: var(--typography-label-md-line-height);
  letter-spacing: var(--typography-label-md-letter-spacing);
}
.typography-label-2xs-strong {
  font-family: var(--typography-label-2xs-strong-font-family);
  font-size: var(--typography-label-2xs-strong-font-size);
  font-weight: var(--typography-label-2xs-strong-font-weight);
  line-height: var(--typography-label-2xs-strong-line-height);
  letter-spacing: var(--typography-label-2xs-strong-letter-spacing);
}
.typography-label-xs-strong {
  font-family: var(--typography-label-xs-strong-font-family);
  font-size: var(--typography-label-xs-strong-font-size);
  font-weight: var(--typography-label-xs-strong-font-weight);
  line-height: var(--typography-label-xs-strong-line-height);
  letter-spacing: var(--typography-label-xs-strong-letter-spacing);
}
.typography-label-md-strong {
  font-family: var(--typography-label-md-strong-font-family);
  font-size: var(--typography-label-md-strong-font-size);
  font-weight: var(--typography-label-md-strong-font-weight);
  line-height: var(--typography-label-md-strong-line-height);
  letter-spacing: var(--typography-label-md-strong-letter-spacing);
}
.typography-label-lg-strong {
  font-family: var(--typography-label-lg-strong-font-family);
  font-size: var(--typography-label-lg-strong-font-size);
  font-weight: var(--typography-label-lg-strong-font-weight);
  line-height: var(--typography-label-lg-strong-line-height);
  letter-spacing: var(--typography-label-lg-strong-letter-spacing);
}
.typography-microcopy-xs {
  font-family: var(--typography-microcopy-xs-font-family);
  font-size: var(--typography-microcopy-xs-font-size);
  font-weight: var(--typography-microcopy-xs-font-weight);
  line-height: var(--typography-microcopy-xs-line-height);
  letter-spacing: var(--typography-microcopy-xs-letter-spacing);
}
.typography-microcopy-md {
  font-family: var(--typography-microcopy-md-font-family);
  font-size: var(--typography-microcopy-md-font-size);
  font-weight: var(--typography-microcopy-md-font-weight);
  line-height: var(--typography-microcopy-md-line-height);
  letter-spacing: var(--typography-microcopy-md-letter-spacing);
}
.typography-microcopy-sm-strong {
  font-family: var(--typography-microcopy-sm-strong-font-family);
  font-size: var(--typography-microcopy-sm-strong-font-size);
  font-weight: var(--typography-microcopy-sm-strong-font-weight);
  line-height: var(--typography-microcopy-sm-strong-line-height);
  letter-spacing: var(--typography-microcopy-sm-strong-letter-spacing);
}
.typography-code-sm {
  font-family: var(--typography-code-sm-font-family);
  font-size: var(--typography-code-sm-font-size);
  font-weight: var(--typography-code-sm-font-weight);
  line-height: var(--typography-code-sm-line-height);
  letter-spacing: var(--typography-code-sm-letter-spacing);
}
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  border: 0;
  overflow: hidden;
  white-space: nowrap;
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
}
.bcn-sed__dialog {
  --side-dialog-width-lg: 32rem;
}
.bcn-sed__footer {
  inline-size: 100%;
}
.bcn-sed__note {
  color: var(--color-content-default-secondary);
  margin: 0;
}
.bcn-sed [hidden] {
  display: none;
}
.bcn-pr__verdict {
  gap: var(--spacing-150, 0.375rem);
  padding: var(--spacing-400, 1rem) var(--spacing-500, 1.25rem);
  border-radius: var(--radius-sm, 0.25rem);
  background: var(--color-background-default);
  flex-direction: column;
  display: flex;
}
.bcn-pr__title {
  color: var(--color-content-default-secondary);
  margin: 0;
}
.bcn-pr__sentence {
  max-inline-size: 68ch;
  color: var(--color-content-default);
  text-wrap: balance;
  margin: 0;
}
.bcn-pr__figures {
  gap: var(--spacing-600, 1.5rem);
  grid-template-columns: minmax(18rem, 1.6fr) repeat(2, minmax(11rem, 1fr));
  align-items: start;
  display: grid;
}
@media (width<=64rem) {
  .bcn-pr__figures {
    grid-template-columns: 1fr 1fr;
  }
}
@media (width<=64rem) {
  .bcn-pr__figure[data-pr-issued] {
    grid-column: 1/-1;
  }
}
.bcn-pr__figure[data-pr-issued] {
  gap: var(--spacing-200, 0.5rem);
  flex-direction: column;
  display: flex;
}
.bcn-pr__sites {
  border-collapse: collapse;
  inline-size: 100%;
  color: var(--color-content-default);
}
.bcn-pr__sites-block {
  padding-top: var(--spacing-400, 1rem);
  border-top: 1px solid var(--color-border-default-subtle, #e8e8e8);
}
.bcn-pr__state-cell {
  flex-wrap: nowrap;
  justify-content: end;
}
.bcn-pr__edit[data-empty] {
  visibility: hidden;
}
.bcn-pr__sites th,
.bcn-pr__sites td {
  text-align: start;
  padding: var(--spacing-200, 0.5rem) var(--spacing-300, 0.75rem) var(--spacing-200, 0.5rem) 0;
  border-bottom: 1px solid var(--color-border-default-subtle, #e8e8e8);
  vertical-align: middle;
}
.bcn-pr__sites tbody tr:last-child > {
  border-bottom: 0;
}
.bcn-pr__sites thead th {
  font-weight: var(--typography-font-weight-regular, 400);
  color: var(--color-content-default-secondary, #646464);
}
.bcn-pr__sites tbody th {
  font-weight: var(--typography-font-weight-semibold, 600);
}
.bcn-pr__num {
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.bcn-pr__state {
  text-align: end;
  padding-inline-end: 0;
}
.bcn-pr__vs {
  align-items: center;
  gap: var(--spacing-100);
  color: var(--color-content-default-secondary);
  display: inline-flex;
}
.bcn-pr__vs[data-tone="late"] {
  color: var(--color-content-default);
}
.bcn-pr__vs[data-tone="late"] .bcn-pr__vs-icon {
  color: var(--color-content-utility-danger);
}
.bcn-pr__vs[data-tone="early"] .bcn-pr__vs-icon {
  color: var(--color-content-utility-success);
}
.bcn-pr__vs-icon {
  display: none;
}
.bcn-pr__vs[data-tone="late"] [data-icon="late"],
.bcn-pr__vs[data-tone="early"] [data-icon="early"] {
  display: inline-flex;
}
.bcn-pr [hidden] {
  display: none;
}
.bcn-pr__watch {
  padding-top: var(--spacing-400, 1rem);
  border-top: 1px solid var(--color-border-default-subtle, #e8e8e8);
}
.bcn-pr__subhead {
  color: var(--color-content-default, #202020);
  margin: 0;
}
.bcn-pr__watch-list {
  gap: var(--spacing-150, 0.375rem) var(--spacing-600, 1.5rem);
  color: var(--color-content-default, #202020);
  grid-template-columns: repeat(auto-fill, minmax(22rem, 1fr));
  margin: 0;
  padding: 0;
  list-style: outside;
  display: grid;
}
.bcn-pr__watch-list li {
  margin-inline-start: 1.1em;
  display: list-item;
}
.bcn-pr__watch-list li::marker {
  color: var(--color-content-default-secondary);
}
.bcn-pr__watch-list a {
  color: var(--color-content-link);
  text-underline-offset: 2px;
  text-decoration: underline;
}
.bcn-pr__meta {
  color: var(--color-content-default-secondary, #646464);
}
.esa-button {
  --_btn-pad-y: var(--spacing-300, 0.75rem);
  --_btn-padding-x: var(--spacing-300, 0.75rem);
  --_btn-radius: var(--button-radius-md, 0.5rem);
  --_accent: var(--color-background-brand, #46a758);
  --_accent-hover: var(--color-background-brand-hover, #3e9b4f);
  --_on: var(--color-content-default-knockout, #fcfcfc);
  --_accent-text: var(--_accent);
  --_btn-tint-hover: color-mix(in srgb, var(--_accent) 8%, transparent);
  --_btn-tint-active: color-mix(in srgb, var(--_accent) 14%, transparent);
  display: inline-block;
}
.esa-button--sm {
  --_btn-pad-y: var(--spacing-250, 0.625rem);
  --_btn-padding-x: var(--spacing-250, 0.625rem);
  --_btn-radius: var(--button-radius-sm, 4px);
}
.esa-button--variant-primary {
  --_accent-text: var(--color-content-brand);
}
.esa-button--appearance-fill .esa-button__native {
  background: var(--_accent);
  color: var(--_on);
  border-color: var(--_accent-border, transparent);
}
.esa-button--appearance-fill .esa-button__native:hover:not(:disabled),
.esa-button--appearance-fill.esa-button--active .esa-button__native {
  background: var(--_accent-hover);
}
.esa-button--appearance-outline .esa-button__native,
.esa-button--appearance-dashed .esa-button__native {
  color: var(--_accent-text);
  border-color: var(--_accent);
  background: 0 0;
}
.esa-button--appearance-dashed .esa-button__native {
  border-style: dashed;
}
.esa-button--appearance-outline .esa-button__native:hover:not(:disabled),
.esa-button--appearance-dashed .esa-button__native:hover:not(:disabled) {
  background: var(--_btn-tint-hover);
}
.esa-button--appearance-outline.esa-button--active .esa-button__native,
.esa-button--appearance-dashed.esa-button--active .esa-button__native {
  background: var(--_btn-tint-active);
}
.esa-button--appearance-soft .esa-button__native {
  background: color-mix(
    in srgb,
    var(--color-background-elevation-sunken, #f0f0f0) 45%,
    var(--color-background-elevation-raised, #fcfcfc)
  );
  color: var(--_accent-text);
  border-color: var(--color-border-default-strong, #bbb);
}
.esa-button--appearance-soft .esa-button__native:hover:not(:disabled),
.esa-button--appearance-soft.esa-button--active .esa-button__native {
  background: var(--_accent);
  color: var(--_on);
  border-color: var(--_accent);
}
.esa-button--variant-ghost .esa-button__native {
  color: var(--color-content-default, #202020);
  background: 0 0;
  border-color: #0000;
}
.esa-button--variant-ghost.esa-button--appearance-outline .esa-button__native,
.esa-button--variant-ghost.esa-button--appearance-dashed .esa-button__native {
  border-color: var(--color-border-default, #cecece);
}
.esa-button--variant-ghost .esa-button__native:hover:not(:disabled),
.esa-button--variant-ghost.esa-button--active .esa-button__native {
  background: var(--color-background-elevation-sunken, #f0f0f0);
}
.esa-button--variant-chrome .esa-button__native {
  color: inherit;
  background: 0 0;
  border-color: #0000;
}
.esa-button--variant-chrome .esa-button__native:hover:not(:disabled),
.esa-button--variant-chrome.esa-button--active .esa-button__native,
.esa-button--variant-chrome.esa-button--current .esa-button__native {
  background: var(--button-chrome-bg-hover, color-mix(in srgb, currentColor 14%, transparent));
}
.esa-button--variant-chrome .esa-button__native:focus-visible {
  outline-color: currentColor;
}
.esa-button__native {
  justify-content: center;
  align-items: center;
  gap: var(--spacing-200, 8px);
  width: 100%;
  padding-block: var(--_btn-pad-y);
  padding-inline: var(--_btn-padding-x);
  border: var(--border-width-default, 1px) solid transparent;
  border-radius: var(--_btn-radius);
  cursor: pointer;
  transition:
    background var(--transition-fast, 0.15s ease),
    border-color var(--transition-fast, 0.15s ease);
  -webkit-appearance: none;
  appearance: none;
  text-decoration: none;
  display: inline-flex;
}
.esa-button__native:focus-visible {
  outline: var(--focus-ring-width, 2px) solid var(--focus-ring-color, #3e9b4f);
  outline-offset: var(--focus-ring-offset, 2px);
}
.esa-button--icon-only .esa-button__native {
  padding-inline: var(--_btn-pad-y);
  aspect-ratio: 1;
}
summary.esa-button {
  cursor: pointer;
  list-style: none;
}
summary.esa-button::-webkit-details-marker {
  display: none;
}
summary.esa-button:focus-visible {
  outline: var(--focus-ring-width, 2px) solid var(--focus-ring-color, #3e9b4f);
  outline-offset: var(--focus-ring-offset, 2px);
  border-radius: var(--_btn-radius);
}
.esa-button__label {
  white-space: nowrap;
}
.pm-page {
  max-inline-size: 88rem;
  padding-block: var(--spacing-200, 0.5rem) var(--spacing-1000, 4rem);
  margin-inline: auto;
}
.typography-display-sm {
  font-family: var(--typography-display-sm-font-family);
  font-size: var(--typography-display-sm-font-size);
  font-weight: var(--typography-display-sm-font-weight);
  line-height: var(--typography-display-sm-line-height);
  letter-spacing: var(--typography-display-sm-letter-spacing);
}
.typography-heading-lg {
  font-family: var(--typography-heading-lg-font-family);
  font-size: var(--typography-heading-lg-font-size);
  font-weight: var(--typography-heading-lg-font-weight);
  line-height: var(--typography-heading-lg-line-height);
  letter-spacing: var(--typography-heading-lg-letter-spacing);
}
.typography-title {
  font-family: var(--typography-title-font-family);
  font-size: var(--typography-title-font-size);
  font-weight: var(--typography-title-font-weight);
  line-height: var(--typography-title-line-height);
  letter-spacing: var(--typography-title-letter-spacing);
}
.typography-body-md {
  font-family: var(--typography-body-md-font-family);
  font-size: var(--typography-body-md-font-size);
  font-weight: var(--typography-body-md-font-weight);
  line-height: var(--typography-body-md-line-height);
  letter-spacing: var(--typography-body-md-letter-spacing);
}
.typography-body-sm {
  font-family: var(--typography-body-sm-font-family);
  font-size: var(--typography-body-sm-font-size);
  font-weight: var(--typography-body-sm-font-weight);
  line-height: var(--typography-body-sm-line-height);
  letter-spacing: var(--typography-body-sm-letter-spacing);
}
.typography-label-md {
  font-family: var(--typography-label-md-font-family);
  font-size: var(--typography-label-md-font-size);
  font-weight: var(--typography-label-md-font-weight);
  line-height: var(--typography-label-md-line-height);
  letter-spacing: var(--typography-label-md-letter-spacing);
}
.typography-label-2xs-strong {
  font-family: var(--typography-label-2xs-strong-font-family);
  font-size: var(--typography-label-2xs-strong-font-size);
  font-weight: var(--typography-label-2xs-strong-font-weight);
  line-height: var(--typography-label-2xs-strong-line-height);
  letter-spacing: var(--typography-label-2xs-strong-letter-spacing);
}
.typography-label-xs-strong {
  font-family: var(--typography-label-xs-strong-font-family);
  font-size: var(--typography-label-xs-strong-font-size);
  font-weight: var(--typography-label-xs-strong-font-weight);
  line-height: var(--typography-label-xs-strong-line-height);
  letter-spacing: var(--typography-label-xs-strong-letter-spacing);
}
.typography-label-md-strong {
  font-family: var(--typography-label-md-strong-font-family);
  font-size: var(--typography-label-md-strong-font-size);
  font-weight: var(--typography-label-md-strong-font-weight);
  line-height: var(--typography-label-md-strong-line-height);
  letter-spacing: var(--typography-label-md-strong-letter-spacing);
}
.typography-label-lg-strong {
  font-family: var(--typography-label-lg-strong-font-family);
  font-size: var(--typography-label-lg-strong-font-size);
  font-weight: var(--typography-label-lg-strong-font-weight);
  line-height: var(--typography-label-lg-strong-line-height);
  letter-spacing: var(--typography-label-lg-strong-letter-spacing);
}
.typography-microcopy-xs {
  font-family: var(--typography-microcopy-xs-font-family);
  font-size: var(--typography-microcopy-xs-font-size);
  font-weight: var(--typography-microcopy-xs-font-weight);
  line-height: var(--typography-microcopy-xs-line-height);
  letter-spacing: var(--typography-microcopy-xs-letter-spacing);
}
.typography-microcopy-md {
  font-family: var(--typography-microcopy-md-font-family);
  font-size: var(--typography-microcopy-md-font-size);
  font-weight: var(--typography-microcopy-md-font-weight);
  line-height: var(--typography-microcopy-md-line-height);
  letter-spacing: var(--typography-microcopy-md-letter-spacing);
}
.typography-microcopy-sm-strong {
  font-family: var(--typography-microcopy-sm-strong-font-family);
  font-size: var(--typography-microcopy-sm-strong-font-size);
  font-weight: var(--typography-microcopy-sm-strong-font-weight);
  line-height: var(--typography-microcopy-sm-strong-line-height);
  letter-spacing: var(--typography-microcopy-sm-strong-letter-spacing);
}
.typography-code-sm {
  font-family: var(--typography-code-sm-font-family);
  font-size: var(--typography-code-sm-font-size);
  font-weight: var(--typography-code-sm-font-weight);
  line-height: var(--typography-code-sm-line-height);
  letter-spacing: var(--typography-code-sm-letter-spacing);
}
.esa-stat {
  --_stat-value-color: var(--stat-value-color, var(--color-content-default, #202020));
  --_stat-value-font: var(
    --typography-font-family-display,
    var(
      --typography-display-sm-font-family,
      var(--typography-font-family-display, "DM Sans", sans-serif)
    )
  );
  --_stat-value-size: var(
    --stat-value-size,
    var(--typography-display-sm-font-size, var(--font-size-700, 2.25rem))
  );
  --_stat-value-weight: var(
    --typography-font-weight-bold,
    var(--typography-display-sm-font-weight, var(--typography-font-weight-bold, 650))
  );
  --_stat-label-color: var(--color-content-default-secondary, #646464);
  --_stat-label-size: var(
    --font-size-200,
    var(--typography-label-md-font-size, var(--font-size-200, 0.9375rem))
  );
  --_stat-label-weight: var(
    --typography-font-weight-medium,
    var(--typography-label-md-font-weight, var(--typography-font-weight-medium, 500))
  );
  --_stat-sub-color: var(--color-content-default-secondary, #646464);
  --_stat-sub-size: var(
    --font-size-150,
    var(--typography-body-sm-font-size, var(--font-size-150, 0.875rem))
  );
  --_stat-accent-color: var(--stat-accent-color, var(--color-content-brand, #2a7e3b));
  --_stat-gap: var(--spacing-050, 0.125rem);
  gap: var(--_stat-gap);
  background: 0 0;
  flex-direction: column;
  display: flex;
}
.esa-stat__value {
  font-family: var(--_stat-value-font);
  font-size: var(--_stat-value-size);
  font-weight: var(--_stat-value-weight);
  color: var(--_stat-value-color);
}
.esa-stat--accent .esa-stat__value {
  color: var(--_stat-accent-color);
}
.esa-stat__label {
  font-size: var(--_stat-label-size);
  font-weight: var(--_stat-label-weight);
  color: var(--_stat-label-color);
}
.esa-stat__sub {
  font-size: var(--_stat-sub-size);
  color: var(--_stat-sub-color);
}
.esa-avatar {
  --_avatar-size: var(--avatar-size-md, 40px);
  --_avatar-font-size: var(
    --avatar-font-size-md,
    var(--typography-label-md-strong-font-size, var(--font-size-200, 0.9375rem))
  );
  --_avatar-radius: var(--radius-pill, 9999px);
  --_avatar-bg: var(--avatar-bg, hsl(var(--_avatar-hue, 200) 45% 65%));
  --_avatar-text: var(--color-content-default-knockout, #fcfcfc);
  width: var(--_avatar-size);
  height: var(--_avatar-size);
  border-radius: var(--_avatar-radius);
  background: var(--_avatar-bg);
  color: var(--_avatar-text);
  font-size: var(--_avatar-font-size);
  user-select: none;
  box-sizing: border-box;
  flex-shrink: 0;
  justify-content: center;
  align-items: center;
  display: inline-flex;
  overflow: hidden;
}
.esa-avatar--xs {
  --_avatar-size: var(--avatar-size-xs, 20px);
  --_avatar-font-size: var(
    --avatar-font-size-xs,
    var(--typography-label-2xs-strong-font-size, var(--font-size-050, 0.625rem))
  );
}
.bcn-team-btn {
  align-items: center;
  gap: var(--spacing-200, 0.5rem);
  block-size: calc(2 * var(--spacing-250, 0.625rem) + 1rem + 2px);
  padding: 0 var(--spacing-300, 0.75rem) 0 var(--spacing-150, 0.375rem);
  border: 1px solid var(--color-border-default, #dcdcdc);
  border-radius: var(--radius-full, 9999px);
  background: var(--color-background-elevation-raised, #fff);
  color: var(--color-content-default);
  transition:
    border-color 0.15s,
    background 0.15s;
  display: inline-flex;
}
.bcn-team-btn:hover {
  border-color: var(--color-border-default-strong);
  background: var(--color-background-brand-subtle);
}
.bcn-team-btn:focus-visible {
  outline: var(--focus-ring-width, 2px) solid var(--focus-ring-color, #00756e);
  outline-offset: var(--focus-ring-offset, 2px);
}
.bcn-team-btn__faces {
  align-items: center;
  padding-inline-start: 4px;
  display: inline-flex;
}
.bcn-team-btn__face,
.bcn-team-btn__more {
  border-radius: var(--radius-full, 9999px);
  box-shadow: 0 0 0 2px var(--color-background-elevation-raised, #fff);
  margin-inline-start: -4px;
  display: inline-flex;
}
.bcn-team-btn__more {
  background: var(--color-background-elevation-sunken);
  block-size: 24px;
  min-inline-size: 24px;
  color: var(--color-content-default-secondary);
  order: 100;
  justify-content: center;
  align-items: center;
  padding-inline: 4px;
}
.bcn-team-btn [hidden] {
  display: none;
}
.bcn-team__dialog {
  --side-dialog-width-lg: 32rem;
}
.bcn-team__list {
  margin: 0;
  padding: 0;
  list-style: none;
}
.bcn-team__row {
  padding-block: var(--spacing-200);
  border-block-end: 1px solid var(--color-border-default-subtle);
  align-items: center;
}
.bcn-team__add {
  align-items: end;
}
.bcn-team__add > esa-select {
  flex: 1;
}
.bcn-team [hidden] {
  display: none;
}
.bcn-pje__dialog {
  --side-dialog-width-lg: 32rem;
}
.bcn-share__lead {
  color: var(--color-content-default-secondary);
  margin: 0;
}
.bcn-share__link {
  align-items: center;
  gap: var(--spacing-200, 0.5rem);
  padding: var(--spacing-150, 0.375rem) var(--spacing-150, 0.375rem) var(--spacing-150, 0.375rem)
    var(--spacing-300, 0.75rem);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-sm, 0.25rem);
  background: var(--color-background-default);
  display: flex;
}
.bcn-share__url {
  text-overflow: ellipsis;
  white-space: nowrap;
  min-inline-size: 0;
  color: var(--color-content-default);
  flex: 1;
  overflow: hidden;
}
.bcn-share__never {
  gap: var(--spacing-200, 0.5rem);
  padding: var(--spacing-300, 0.75rem);
  border-radius: var(--radius-sm, 0.25rem);
  background: var(--color-background-elevation-sunken);
  color: var(--color-content-default-secondary);
  align-items: start;
  display: flex;
}
.bcn-share__preview {
  align-items: center;
  gap: var(--spacing-100, 0.25rem);
  color: var(--color-content-link);
  display: inline-flex;
}
.bcn-ap__dialog {
  --side-dialog-width-lg: 32rem;
}
.bcn-ap__footer {
  justify-content: end;
  inline-size: 100%;
}
.esa-badge {
  --_badge-bg: var(--badge-bg, var(--color-background-elevation-raised, #fcfcfc));
  --_badge-text: var(--badge-text-color, var(--color-content-default-secondary, #646464));
  --_badge-border: var(--badge-border-color, var(--color-border-default, #cecece));
  --_badge-padding-y: var(--spacing-150, 0.375rem);
  --_badge-padding-x: var(--spacing-200, 0.5rem);
  min-width: calc(1lh + 2 * var(--_badge-padding-y));
  padding-block: var(--_badge-padding-y);
  padding-inline: var(--_badge-padding-x);
  border-radius: var(--radius-chip, var(--radius-sm, 0.25rem));
  background: var(--_badge-bg);
  color: var(--_badge-text);
  white-space: nowrap;
  box-sizing: border-box;
  justify-content: center;
  align-items: center;
  display: inline-flex;
}
.esa-badge--success {
  --_badge-bg: var(--color-background-utility-success-muted, #e6f6eb);
  --_badge-text: var(--color-content-utility-success, #218358);
  --_badge-border: var(--color-border-utility-success, #adddc0);
}
.esa-badge--neutral:not(.esa-badge--dot),
.esa-badge--success:not(.esa-badge--dot),
.esa-badge--warning:not(.esa-badge--dot),
.esa-badge--danger:not(.esa-badge--dot),
.esa-badge--info:not(.esa-badge--dot) {
  border: 1px solid var(--_badge-border, transparent);
}
.esa-badge--dot.esa-badge--neutral {
  --_badge-bg: var(--color-content-default-secondary, #646464);
}
.esa-badge--dot.esa-badge--success {
  --_badge-bg: var(--color-background-utility-success-hover, #2b9a66);
}
@media (forced-colors: active) {
  .esa-badge {
    border: 1px solid canvastext;
  }
}
.esa-icon {
  --_icon-size: var(--icon-size-md, 20px);
  width: var(--_icon-size);
  height: var(--_icon-size);
  color: inherit;
  justify-content: center;
  align-items: center;
  display: inline-flex;
}
.esa-icon--sm {
  --_icon-size: var(--icon-size-sm, 16px);
}
.esa-icon--md {
  --_icon-size: var(--icon-size-md, 20px);
}
.esa-icon svg {
  width: var(--_icon-size);
  height: var(--_icon-size);
  display: block;
}
.bcn-mix {
  gap: var(--spacing-150, 0.375rem);
  flex-direction: column;
  display: flex;
}
.bcn-mix__bar {
  border-radius: var(--radius-full, 9999px);
  background: var(--color-background-elevation-sunken);
  gap: 2px;
  block-size: 8px;
  display: flex;
  overflow: hidden;
}
.bcn-mix__seg {
  flex-basis: 0;
  min-inline-size: 4px;
}
.bcn-mix [hidden] {
  display: none;
}
.bcn-mix__seg {
  background: var(--_c);
}
.bcn-mix__legend {
  gap: var(--spacing-100, 0.25rem) var(--spacing-400, 1rem);
  color: var(--color-content-default-secondary);
  flex-wrap: wrap;
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
}
.bcn-mix__legend li {
  align-items: center;
  gap: var(--spacing-150, 0.375rem);
  display: inline-flex;
}
.bcn-mix__dot {
  border-radius: var(--radius-full, 9999px);
  background: var(--_c);
  flex: none;
  block-size: 8px;
  inline-size: 8px;
}
.bcn-mix__n {
  font-weight: var(--typography-font-weight-semibold, 600);
  color: var(--color-content-default);
  font-variant-numeric: tabular-nums;
}
.visually-hidden {
  white-space: nowrap;
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  border: 0;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  position: absolute;
  overflow: hidden;
}
.stack {
  --gap: var(--spacing-400, 1rem);
  gap: var(--gap);
  flex-direction: column;
  display: flex;
}
.stack[data-split] > [data-split] {
  margin-block-end: auto;
}
.cluster {
  --gap: var(--spacing-300, 0.75rem);
  --align: center;
  --justify: flex-start;
  gap: var(--gap);
  align-items: var(--align);
  justify-content: var(--justify);
  flex-wrap: wrap;
  display: flex;
}
.repel {
  --gap: var(--spacing-400, 1rem);
  --align: center;
  gap: var(--gap);
  align-items: var(--align);
  flex-wrap: wrap;
  justify-content: space-between;
  display: flex;
}
.esa-breadcrumbs {
  --_crumb-link-color: var(--breadcrumbs-link-color, #646464);
  --_crumb-link-hover: var(--breadcrumbs-link-hover, #202020);
  --_crumb-current-color: var(--color-content-default, #202020);
  --_crumb-separator-color: var(--color-border-default-strong, #bbb);
  --_crumb-gap: var(--spacing-200, 8px);
  background: var(--breadcrumbs-bg, transparent);
  display: block;
}
.esa-breadcrumbs__list {
  align-items: center;
  gap: var(--_crumb-gap);
  flex-wrap: wrap;
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
}
.esa-breadcrumbs__item {
  align-items: center;
  gap: var(--_crumb-gap);
  display: flex;
}
.esa-breadcrumbs__link {
  align-items: center;
  gap: var(--spacing-100, 4px);
  color: var(--_crumb-link-color);
  text-decoration-color: #0000;
  display: inline-flex;
}
.esa-breadcrumbs__link:hover {
  color: var(--_crumb-link-hover);
  text-decoration: underline;
}
.esa-breadcrumbs__current {
  align-items: center;
  gap: var(--spacing-100, 4px);
  color: var(--_crumb-current-color);
  display: inline-flex;
}
.esa-breadcrumbs__separator {
  color: var(--_crumb-separator-color);
  flex-shrink: 0;
}
.esa-card {
  --_card-bg: var(--card-bg, var(--color-background-elevation-raised, #fcfcfc));
  --_card-border: var(--card-border-color, var(--color-border-default, #cecece));
  --_card-radius: var(--radius-md, 0.5rem);
  --_card-padding: var(--spacing-500, 1.5rem);
  --_card-header-bg: var(--card-header-bg, transparent);
  --_card-header-color: var(--color-content-default, #202020);
  --_card-header-border: var(--color-border-default-subtle, #d9d9d9);
  --_card-meta-label-color: var(--color-content-default-secondary, #646464);
  --_card-meta-label-size: var(--typography-label-sm-font-size, 0.875rem);
  --_card-meta-value-size: var(--typography-label-md-font-size, 0.9375rem);
  background: var(--_card-bg);
  border: var(--border-width-default, 1px) solid var(--_card-border);
  border-radius: var(--_card-radius);
  display: block;
  overflow: hidden;
}
.esa-card__body {
  padding: var(--_card-padding);
}
.esa-page-header {
  --_ph-title-color: var(--color-content-default, #202020);
  --_ph-title-font: var(
    --typography-heading-lg-font-family,
    var(--typography-font-family-display, "DM Sans", sans-serif)
  );
  --_ph-title-size: var(--typography-heading-lg-font-size, var(--font-size-600, 1.875rem));
  --_ph-title-weight: var(
    --typography-heading-lg-font-weight,
    var(--typography-font-weight-semibold, 550)
  );
  --_ph-eyebrow-color: var(--color-content-default-secondary, #646464);
  --_ph-eyebrow-size: var(--typography-label-md-font-size, var(--font-size-200, 0.9375rem));
  --_ph-gap: var(--spacing-200, 0.5rem);
  --_ph-bar-gap: var(--spacing-500, 1.5rem);
  --_ph-crumb-gap: var(--spacing-300, 0.75rem);
  --_ph-meta-label-color: var(--color-content-default-secondary, #646464);
  --_ph-meta-label-size: var(--typography-label-sm-font-size, 0.875rem);
  --_ph-meta-value-color: var(--color-content-default, #202020);
  --_ph-meta-value-size: var(--typography-label-md-font-size, 0.9375rem);
  --_ph-meta-gap: var(--spacing-500, 1.5rem);
  --_ph-meta-top-gap: var(--spacing-300, 0.75rem);
  background: 0 0;
  display: block;
}
.esa-page-header__breadcrumbs {
  margin-bottom: var(--_ph-crumb-gap);
}
.esa-page-header__bar {
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--_ph-bar-gap);
  flex-wrap: wrap;
  display: flex;
}
.esa-page-header__titles {
  gap: var(--_ph-gap);
  flex-direction: column;
  min-width: 0;
  display: flex;
}
.esa-page-header__title {
  font-family: var(--_ph-title-font);
  font-size: var(--_ph-title-size);
  font-weight: var(--_ph-title-weight);
  color: var(--_ph-title-color);
  margin: 0;
}
.esa-page-header__actions {
  align-items: center;
  gap: var(--spacing-200, 0.5rem);
  flex-shrink: 0;
  display: flex;
}
.esa-page-header__meta {
  gap: var(--spacing-300, 0.75rem) var(--_ph-meta-gap);
  margin: var(--_ph-meta-top-gap) 0 0;
  flex-wrap: wrap;
  display: flex;
}
.esa-page-header__meta-pair {
  gap: var(--spacing-050, 0.125rem);
  flex-direction: column;
  min-width: 0;
  display: flex;
}
.esa-page-header__meta dt {
  font-size: var(--_ph-meta-label-size);
  font-weight: var(--font-weight-medium, 500);
  line-height: var(--line-height-normal, 1.5);
  color: var(--_ph-meta-label-color);
}
.esa-page-header__meta dd {
  font-size: var(--_ph-meta-value-size);
  line-height: var(--line-height-normal, 1.5);
  color: var(--_ph-meta-value-color);
  margin: 0;
}
@media (width<=40rem) {
  .esa-page-header__meta {
    gap: var(--spacing-200, 0.5rem);
    flex-direction: column;
  }
}
```
