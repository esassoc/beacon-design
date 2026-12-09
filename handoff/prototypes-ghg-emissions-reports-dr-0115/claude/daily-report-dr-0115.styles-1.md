# Daily Report DR-0115: styles, part 1 of 2

```css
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
.typography-label-sm {
  font-family: var(--typography-label-sm-font-family);
  font-size: var(--typography-label-sm-font-size);
  font-weight: var(--typography-label-sm-font-weight);
  line-height: var(--typography-label-sm-line-height);
  letter-spacing: var(--typography-label-sm-letter-spacing);
}
.typography-label-sm-strong {
  font-family: var(--typography-label-sm-strong-font-family);
  font-size: var(--typography-label-sm-strong-font-size);
  font-weight: var(--typography-label-sm-strong-font-weight);
  line-height: var(--typography-label-sm-strong-line-height);
  letter-spacing: var(--typography-label-sm-strong-letter-spacing);
}
.typography-label-md-strong {
  font-family: var(--typography-label-md-strong-font-family);
  font-size: var(--typography-label-md-strong-font-size);
  font-weight: var(--typography-label-md-strong-font-weight);
  line-height: var(--typography-label-md-strong-line-height);
  letter-spacing: var(--typography-label-md-strong-letter-spacing);
}
.typography-microcopy-2xs {
  font-family: var(--typography-microcopy-2xs-font-family);
  font-size: var(--typography-microcopy-2xs-font-size);
  font-weight: var(--typography-microcopy-2xs-font-weight);
  line-height: var(--typography-microcopy-2xs-line-height);
  letter-spacing: var(--typography-microcopy-2xs-letter-spacing);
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
.typography-microcopy-xs-strong {
  font-family: var(--typography-microcopy-xs-strong-font-family);
  font-size: var(--typography-microcopy-xs-strong-font-size);
  font-weight: var(--typography-microcopy-xs-strong-font-weight);
  line-height: var(--typography-microcopy-xs-strong-line-height);
  letter-spacing: var(--typography-microcopy-xs-strong-letter-spacing);
}
.typography-title-sm-strong {
  font-family: var(--typography-title-sm-strong-font-family);
  font-size: var(--typography-title-sm-strong-font-size);
  font-weight: var(--typography-title-sm-strong-font-weight);
  line-height: var(--typography-title-sm-strong-line-height);
  letter-spacing: var(--typography-title-sm-strong-letter-spacing);
}
.typography-meta {
  font-family: var(--typography-meta-font-family);
  font-size: var(--typography-meta-font-size);
  font-weight: var(--typography-meta-font-weight);
  line-height: var(--typography-meta-line-height);
  letter-spacing: var(--typography-meta-letter-spacing);
}
.bcn-ghgest {
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-200);
  background: var(--color-background-elevation-raised);
  color: var(--color-content-default);
  flex-direction: column;
  display: flex;
}
.bcn-ghgest__band {
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--spacing-400);
  padding: var(--spacing-400) var(--spacing-500);
  display: flex;
}
.bcn-ghgest__figure {
  gap: var(--spacing-100);
  flex-direction: column;
  min-inline-size: 0;
  display: flex;
}
.bcn-ghgest__eyeline {
  font-size: 0.8125rem;
  font-weight: var(--typography-font-weight-medium);
  color: var(--color-content-default-secondary);
}
.bcn-ghgest__totalrow {
  align-items: baseline;
  gap: var(--spacing-200);
  flex-wrap: wrap;
  display: flex;
}
.bcn-ghgest__total {
  font-family: var(--font-decorative, var(--typography-font-family-sans));
  font-size: 1.25rem;
  font-weight: var(--typography-font-weight-semibold);
  font-variant-numeric: tabular-nums;
  line-height: 1.2;
}
.bcn-ghgest__unit {
  color: var(--color-content-default-secondary);
  white-space: pre;
  font-size: 0.8125rem;
}
.bcn-ghgest__table {
  border-collapse: collapse;
  table-layout: fixed;
  inline-size: 100%;
}
.bcn-ghgest__col-unit {
  inline-size: 216px;
}
.bcn-ghgest__col-basis {
  inline-size: 140px;
}
.bcn-ghgest__table th {
  padding: var(--spacing-150) var(--spacing-300);
  border-block: 1px solid var(--color-border-default);
  background: var(--color-background-elevation-sunken);
  font-size: 0.75rem;
  font-weight: var(--typography-font-weight-semibold);
  color: var(--color-content-default);
  text-align: start;
}
.bcn-ghgest__table th:first-child,
.bcn-ghgest__table td:first-child {
  padding-inline-start: var(--spacing-500);
}
.bcn-ghgest__table td {
  block-size: 44px;
  padding: var(--spacing-150) var(--spacing-300);
  border-block-end: 1px solid var(--color-border-default-subtle);
  vertical-align: middle;
}
.bcn-ghgest__table tbody tr:nth-of-type(2n) td {
  background: var(--color-background-default);
}
.bcn-ghgest__table tbody tr:last-of-type td {
  border-block-end: 0;
}
.bcn-ghgest__col-menu {
  inline-size: 44px;
}
.bcn-ghgest__table td.bcn-ghgest__menu {
  padding-inline: 0 var(--spacing-200);
  text-align: end;
}
.bcn-ghgest__menu .bcn-ghgest__kebab .esa-button__native {
  padding: var(--spacing-100);
}
.bcn-ghgest__table tr[data-ghg-removed] td:not(.bcn-ghgest__menu) > :not([data-ghg-basis-removed]) {
  opacity: 0.45;
}
.bcn-ghgest__table tr[data-ghg-removed] .bcn-ghgest__unitname {
  text-decoration: line-through;
}
.bcn-ghgest__table [data-ghg-basis-orig][hidden],
.bcn-ghgest__table [data-ghg-basis-adjusted][hidden],
.bcn-ghgest__table [data-ghg-basis-removed][hidden] {
  display: none;
}
.bcn-ghgest__totalline td {
  border-block: 1px solid var(--color-border-default);
  background: var(--color-background-elevation-sunken);
  font-size: 0.8125rem;
  font-weight: var(--typography-font-weight-semibold);
  color: var(--color-content-default);
  border-block-end: 0;
}
.bcn-ghgest__totalline .bcn-eq {
  margin-inline-start: calc(4 * var(--_ghg-term) + 4 * 19px);
}
.bcn-ghgest__reductionline td {
  border-block-start: 0;
}
.bcn-ghgest__reductionline[hidden] {
  display: none;
}
.bcn-ghgest__table .bcn-ghgest__baseline {
  --_strip-h: 24px;
  margin-block-start: var(--spacing-150);
}
.bcn-ghgest__table .bcn-ghgest__baseline .bcn-eq {
  --_strip-h: 24px;
  --_term-min: 3rem;
}
.bcn-ghgest__table .bcn-ghgest__baseline .bcn-eq__value {
  font-size: 0.6875rem;
  line-height: 11px;
}
.bcn-ghgest__table {
  --_ghg-term: 3.5rem;
}
.bcn-ghgest__table .bcn-eq {
  --_term-min: var(--_ghg-term);
}
.bcn-ghgest__table td:nth-child(3),
.bcn-ghgest__table th:nth-child(3) {
  padding-inline-start: var(--spacing-500);
}
.bcn-ghgest__unitcell {
  align-items: center;
  gap: var(--spacing-150);
  min-inline-size: 0;
  max-inline-size: 100%;
  font: inherit;
  color: inherit;
  text-align: start;
  cursor: pointer;
  background: 0 0;
  border: 0;
  padding: 0;
  display: flex;
}
.bcn-ghgest__unitcell:hover .bcn-ghgest__unitname {
  text-underline-offset: 2px;
  text-decoration: underline;
}
.bcn-ghgest__unitcell:focus-visible {
  outline: 2px solid var(--color-border-default-focus);
  outline-offset: 2px;
  border-radius: var(--radius-100);
}
.bcn-ghgest__unitname {
  text-overflow: ellipsis;
  white-space: nowrap;
  min-inline-size: 0;
  font-size: 0.8125rem;
  font-weight: var(--typography-font-weight-medium);
  overflow: hidden;
}
.bcn-ghgest__rules {
  gap: var(--spacing-200);
  padding: var(--spacing-400) var(--spacing-500);
  border-block-start: 1px solid var(--color-border-default);
  flex-direction: column;
  display: flex;
}
.bcn-ghgest__rules-title {
  font-size: 0.8125rem;
  font-weight: var(--typography-font-weight-semibold);
  margin: 0;
}
.bcn-ghgest__rulelist {
  align-items: center;
  column-gap: var(--spacing-300);
  row-gap: var(--spacing-200);
  grid-template-columns: auto 134px auto minmax(0, 1fr) auto;
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
}
.bcn-ghgest__rule {
  display: contents;
}
.bcn-ghgest__rule[hidden] {
  display: none;
}
.bcn-ghgest__rulename {
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.78125rem;
  font-weight: var(--typography-font-weight-medium);
  overflow: hidden;
}
.bcn-ghgest__rulemethod {
  display: flex;
}
.bcn-ghgest__rulesource {
  text-overflow: ellipsis;
  white-space: nowrap;
  min-inline-size: 0;
  color: var(--color-content-default-tertiary);
  font-size: 0.75rem;
  overflow: hidden;
}
.bcn-ghgsrc {
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-200);
  background: var(--color-background-elevation-raised);
  flex-direction: column;
  block-size: 100%;
  min-block-size: 0;
  display: flex;
  overflow: hidden;
}
.bcn-ghgsrc__head {
  justify-content: space-between;
  align-items: center;
  gap: var(--spacing-200);
  min-block-size: 40px;
  padding: 0 var(--spacing-300);
  border-block-end: 1px solid var(--color-border-default-subtle);
  display: flex;
}
.bcn-ghgsrc__file {
  align-items: center;
  gap: var(--spacing-150);
  min-inline-size: 0;
  color: var(--color-content-default-secondary);
  display: inline-flex;
}
.bcn-ghgsrc__name {
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.78125rem;
  font-weight: var(--typography-font-weight-medium);
  color: var(--color-content-default);
  overflow: hidden;
}
.bcn-ghgsrc__pages {
  color: var(--color-content-default-secondary);
  flex-shrink: 0;
  font-size: 0.75rem;
}
.bcn-ghgsrc__ground {
  min-block-size: 0;
  padding: var(--spacing-300);
  background: var(--color-background-elevation-sunken);
  flex: 1;
  overflow: auto;
}
.bcn-ghgsrc__page {
  gap: var(--spacing-200);
  border: 1px solid var(--color-border-default-subtle);
  background: var(--color-background-elevation-raised);
  font-family: var(--font-decorative, var(--typography-font-family-sans));
  color: var(--color-content-default);
  flex-direction: column;
  padding: 28px 26px;
  font-size: 0.65625rem;
  line-height: 1.5;
  display: flex;
}
.bcn-ghgsrc__page p {
  margin: 0;
}
.bcn-ghgsrc__letterhead,
.bcn-ghgsrc__h {
  font-weight: var(--typography-font-weight-semibold);
}
.bcn-ghgsrc__page .bcn-ghgsrc__h {
  margin-block-start: var(--spacing-100);
}
.bcn-ghgsrc__doctitle,
.bcn-ghgsrc__signoff {
  color: var(--color-content-default-secondary);
}
.bcn-ghgsrc__page .bcn-ghgsrc__signoff {
  margin-block-start: var(--spacing-200);
}
.bcn-ghgsrc__line {
  align-items: flex-start;
  gap: var(--spacing-100);
  flex-direction: column;
  display: flex;
}
.bcn-ghgsrc__ids {
  gap: var(--spacing-100);
  font-family: var(--typography-font-family-sans);
  display: inline-flex;
}
.bcn-ghgsrc__mark {
  padding: 2px var(--spacing-100);
  border-radius: var(--radius-100);
  background: color-mix(in srgb, var(--color-content-brand) 7%, white);
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
}
.bcn-ghg-split {
  align-items: flex-start;
}
.bcn-ghg-split__aside {
  position: sticky;
  inset-block-start: var(--spacing-400);
}
.bcn-ghg-split__doc {
  block-size: min(48rem, 100vh - 6rem);
}
.bcn-ghg-details__rows {
  gap: var(--spacing-200);
  flex-direction: column;
  display: flex;
}
.bcn-ghg-details__action .esa-button,
.bcn-ghg-details__action .esa-button__native {
  inline-size: 100%;
}
.bcn-ghg-status {
  display: inline-flex;
}
.bcn-ghg-line__head h2 {
  margin: 0;
}
.bcn-ghg-line__sub {
  margin: var(--spacing-050) 0 0;
  color: var(--color-content-default-secondary);
}
.bcn-ghg-calc [hidden] {
  display: none;
}
.bcn-ghg-calc__dialog {
  --dialog-width-lg: 920px;
}
.bcn-ghg-calc__head h2 {
  margin: 0;
}
.bcn-ghg-calc__stage {
  padding: var(--spacing-600) var(--spacing-300);
  border-radius: var(--radius-300);
  background: var(--color-background-elevation-sunken);
  justify-content: safe center;
  display: flex;
  overflow-x: auto;
}
.bcn-ghg-calc__stage .bcn-eq {
  --_strip-h: 64px;
  --_term-min: 5.75rem;
  border-radius: var(--radius-300);
}
.bcn-ghg-calc__stage .bcn-eq__piece {
  padding: 0 var(--spacing-250);
  cursor: pointer;
}
.bcn-ghg-calc__stage .bcn-eq__value {
  font-size: 1.25rem;
  line-height: 1.6rem;
}
.bcn-ghg-calc__stage .bcn-eq__label {
  font-size: 0.6875rem;
  line-height: 1rem;
}
.bcn-ghg-calc__stage .bcn-eq__op {
  inline-size: 30px;
  color: var(--color-content-default-secondary);
  font-size: 1.125rem;
}
.bcn-ghg-calc__stage [data-slot="result"] {
  cursor: default;
}
.bcn-ghg-calc__stage .is-selected {
  box-shadow: inset 0 0 0 2px var(--color-background-brand);
}
.bcn-ghg-calc__chooser {
  gap: var(--spacing-250);
  block-size: 20.5rem;
  padding: var(--spacing-300);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-300);
  background: var(--color-background-elevation-raised);
  flex-direction: column;
  display: flex;
  overflow-y: auto;
}
.bcn-ghg-calc__chooser-name {
  font-size: 0.875rem;
  font-weight: var(--typography-font-weight-semibold);
  color: var(--color-content-default);
  margin: 0;
}
.bcn-ghg-calc__chooser-body {
  gap: var(--spacing-250);
  flex-direction: column;
  display: flex;
}
.bcn-ghg-calc__chooser-body .bcn-ghg-calc__cands {
  gap: var(--spacing-200);
  grid-template-columns: repeat(auto-fill, minmax(11rem, 1fr));
  display: grid;
}
.bcn-ghg-calc__chooser-body .bcn-ghg-calc__cand {
  align-items: flex-start;
  gap: var(--spacing-150);
  padding: var(--spacing-200) var(--spacing-250);
  border: 1px solid var(--color-border-default-subtle);
  border-radius: var(--radius-200);
  background: var(--color-background-elevation-raised);
  cursor: pointer;
  flex-direction: column;
  display: flex;
}
.bcn-ghg-calc__chooser-body .bcn-ghg-calc__cand:hover {
  border-color: var(--color-border-default);
}
.bcn-ghg-calc__chooser-body .bcn-ghg-calc__cand[aria-selected="true"] {
  border-color: var(--color-background-brand);
  box-shadow: 0 0 0 1px var(--color-background-brand);
}
.bcn-ghg-calc__chooser-body .bcn-ghg-calc__cand:focus-visible {
  outline: 2px solid var(--color-border-default-focus);
  outline-offset: 2px;
}
.bcn-ghg-calc__chooser-body .bcn-ghg-calc__cand esa-text-field {
  align-self: stretch;
}
.bcn-ghg-calc__chooser-body .bcn-ghg-calc__cand-from {
  color: var(--color-content-default-secondary);
  font-size: 0.75rem;
}
.bcn-ghg-calc__chooser-body .bcn-ghg-calc__quote {
  padding: var(--spacing-200) var(--spacing-250);
  border-radius: var(--radius-200);
  background: var(--color-background-elevation-sunken);
  font-family: var(--font-decorative, var(--typography-font-family-sans));
  color: var(--color-content-default);
  margin: 0;
  font-size: 0.75rem;
  line-height: 1.5;
}
.bcn-ghg-calc__chooser-body .bcn-ghg-calc__muted {
  color: var(--color-content-default-secondary);
  margin: 0;
  font-size: 0.8125rem;
}
.bcn-search-trigger .esa-icon {
  color: var(--color-content-default-tertiary);
  flex: none;
}
.bcn-help-bar__tooltip .esa-button__label {
  line-height: 0;
  display: inline-flex;
}
.bcn-cbadge {
  font-family: var(--typography-font-family-mono);
  font-weight: var(--typography-font-weight-semibold);
  color: var(--color-commitment);
  background: color-mix(in srgb, var(--color-commitment) 12%, white);
  border-radius: var(--radius-100);
  white-space: nowrap;
  flex-shrink: 0;
  display: inline-block;
}
.bcn-cbadge--sm {
  padding: 1px var(--spacing-150);
  font-size: 0.75rem;
}
.bcn-cbadge--record {
  color: var(--color-content-brand);
  background: color-mix(in srgb, var(--color-content-brand) 10%, white);
}
.bcn-cbadge--neutral {
  font-family: var(--typography-font-family-sans);
  color: var(--bcn-gray-700);
  background: var(--bcn-gray-100);
}
.bcn-aldo-msg__tools .esa-button__native:hover:not(:disabled) {
  color: var(--bcn-aldo-600);
}
.bcn-aldo-needs__head .esa-badge {
  font-variant-numeric: tabular-nums;
}
.bcn-aldo-composer__send[data-empty] .esa-button__native {
  cursor: not-allowed;
}
.bcn-admin-btn,
.bcn-admin-btn .esa-button {
  display: inline-flex;
}
.bcn-admin-btn .esa-button__native {
  --focus-ring-color: #fff;
  border-radius: var(--radius-full);
  color: #ffffffb8;
  block-size: 22px;
  min-block-size: 0;
  inline-size: 22px;
  min-inline-size: 0;
  padding: 0;
}
.bcn-admin-btn .esa-button__native:hover,
.bcn-admin-btn .esa-button__native:focus-visible {
  color: #fff;
  background: #ffffff24;
}
.bcn-admin-btn .esa-icon {
  block-size: 14px;
  inline-size: 14px;
}
.bcn-gd__label .esa-icon {
  color: var(--color-content-default-tertiary);
  flex: none;
}
.bcn-gd-row .esa-icon {
  color: var(--color-content-default-tertiary);
  flex: none;
}
.bcn-disclosure .esa-icon {
  transition: transform 0.15s;
}
.bcn-disclosure[aria-expanded="false"] .esa-icon {
  transform: rotate(-90deg);
}
@media (prefers-reduced-motion: reduce) {
  .bcn-disclosure .esa-icon {
    transition: none;
  }
}
.bcn-countchip__num .esa-badge {
  --badge-radius: var(--radius-full);
  --badge-bg: var(--color-border-default);
  --badge-text-color: var(--color-content-default-secondary);
  box-sizing: border-box;
  font-variant-numeric: tabular-nums;
  min-width: 19px;
  height: 19px;
  box-shadow: 0 0 0 1.5px var(--color-background-elevation-raised);
  justify-content: center;
  align-items: center;
  padding: 0 4px;
  font-size: 0.8125rem;
  line-height: 1;
  display: inline-flex;
}
.bcn-ev-staging__title .esa-icon {
  color: var(--color-content-default-tertiary);
  flex: none;
}
.bcn-ev-staging__item .esa-card {
  overflow: visible;
}
.bcn-ev-targets__title .esa-icon {
  color: var(--color-content-default-tertiary);
  flex: none;
}
.bcn-ev-targets__item[data-receiving] .esa-card {
  border-color: var(--color-background-brand-muted);
  background: color-mix(in srgb, var(--color-background-brand-muted) 5%, transparent);
}
.bcn-ev-targets__item[data-blocked] .esa-card {
  opacity: 0.45;
}
.bcn-ev-attached__mark .esa-badge {
  --badge-bg: var(--color-background-utility-info-subtle);
  --badge-text-color: var(--color-content-default);
  border: 1px solid color-mix(in srgb, var(--color-background-utility-info) 35%, transparent);
  font-weight: var(--typography-font-weight-medium);
}
.bcn-ev-targets__item .esa-card {
  overflow: visible;
}
.bcn-ev-row__mark .esa-badge {
  --badge-bg: var(--color-background-utility-info-subtle);
  --badge-text-color: var(--color-content-default);
  border: 1px solid color-mix(in srgb, var(--color-background-utility-info) 35%, transparent);
  font-weight: var(--typography-font-weight-medium);
}
.bcn-ev-row__tags .esa-badge {
  --badge-bg: var(--bcn-gray-100);
  --badge-text-color: var(--bcn-gray-700);
  font-weight: var(--typography-font-weight-medium);
}
.modern-layout__body {
  flex: 1;
  padding-top: 52px;
  display: flex;
  overflow: hidden;
}
.modern-layout__content {
  flex: 1;
  min-width: 0;
  overflow-y: auto;
}
.user-panel__item .esa-icon {
  color: var(--bcn-gray-500);
}
.user-panel__item--danger .esa-icon {
  color: var(--color-background-utility-danger);
}
.side-nav {
  background-color: var(--bcn-gray-50);
  border-right: 1px solid var(--bcn-gray-200);
  flex-direction: column;
  flex-shrink: 0;
  width: 280px;
  height: 100%;
  font-size: 0.875rem;
  transition: width 0.2s ease-in-out;
  display: flex;
  overflow: visible;
}
.side-nav.collapsed {
  width: 72px;
  max-width: 72px;
}
.sidebar-header {
  padding: var(--spacing-300) var(--spacing-400);
  flex-shrink: 0;
  transition: padding 0.2s ease-in-out;
}
.side-nav.collapsed .sidebar-header {
  padding: var(--spacing-300) var(--spacing-200);
}
.site-logo {
  padding: var(--spacing-200);
  border-radius: var(--spacing-050);
  align-items: center;
  text-decoration: none;
  transition: background 0.15s;
  display: inline-flex;
}
.site-logo:hover {
  background: #0000000a;
}
.site-logo__img {
  width: var(--spacing-700);
  object-fit: contain;
  object-position: left center;
  height: 3.75rem;
  transition: all 0.2s ease-in-out;
}
.side-nav.collapsed .site-logo__img {
  object-fit: contain;
  object-position: left center;
  width: 40px;
  height: 40px;
}
.project-switcher-container {
  padding: 0 var(--spacing-400) var(--spacing-300);
  flex-shrink: 0;
  min-width: 0;
  transition: padding 0.2s ease-in-out;
}
.side-nav.collapsed .project-switcher-container {
  padding: 0 var(--spacing-200);
}
.project-switcher__trigger {
  align-items: center;
  gap: var(--spacing-200);
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  padding: var(--spacing-200) var(--spacing-300);
  background: var(--color-background-elevation-raised);
  border: 1px solid var(--bcn-gray-200);
  border-radius: var(--spacing-200);
  cursor: pointer;
  color: var(--bcn-gray-950);
  font-size: 0.875rem;
  font-weight: 500;
  transition: all 0.15s;
  display: flex;
}
.project-switcher__trigger:hover {
  border-color: var(--bcn-gray-300);
  background: var(--bcn-gray-0);
}
.project-switcher__trigger > .esa-icon:first-child {
  color: var(--bcn-gray-500);
  flex-shrink: 0;
}
.project-switcher__name {
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  min-width: 0;
  overflow: hidden;
}
.side-nav.collapsed .project-switcher__trigger {
  padding: var(--spacing-200);
  justify-content: center;
}
.side-nav.collapsed .project-switcher__name,
.side-nav.collapsed .project-switcher__chevron {
  display: none;
}
.main-nav {
  padding: 0 var(--spacing-400);
  gap: var(--spacing-050);
  scrollbar-width: none;
  -ms-overflow-style: none;
  flex-direction: column;
  flex: 1;
  transition: padding 0.2s ease-in-out;
  display: flex;
  overflow: visible auto;
}
.main-nav::-webkit-scrollbar {
  display: none;
}
.side-nav.collapsed .main-nav {
  padding: 0 var(--spacing-200);
}
.nav-section {
  flex-direction: column;
  display: flex;
  position: relative;
}
.nav-divider {
  height: 1px;
  margin: var(--spacing-200) 0;
  background: var(--bcn-gray-200);
  border: 0;
  flex-shrink: 0;
}
.nav-section__header {
  align-items: center;
  gap: var(--spacing-300);
  padding: var(--spacing-250) var(--spacing-200);
  color: var(--bcn-gray-950);
  border-radius: var(--spacing-050);
  white-space: nowrap;
  text-align: left;
  cursor: pointer;
  background: 0 0;
  border: none;
  width: 100%;
  font-size: 0.9375rem;
  font-weight: 550;
  text-decoration: none;
  transition: all 0.15s;
  display: flex;
}
.nav-section__header--link {
  color: var(--bcn-gray-950);
  text-decoration: none;
}
.nav-section__header:hover {
  color: var(--color-background-brand);
  background: #0000000a;
}
.nav-section__header:hover .esa-icon,
.nav-section--active .nav-section__header,
.nav-section--active .nav-section__header .esa-icon {
  color: var(--color-background-brand);
}
.nav-section__header > .esa-icon:first-child {
  color: var(--bcn-gray-950);
  flex-shrink: 0;
  transition: color 0.15s;
}
.nav-section__header > .esa-icon:last-child {
  color: var(--bcn-gray-400);
  flex-shrink: 0;
  transition:
    transform 0.15s,
    opacity 0.2s ease-in-out;
}
.nav-section--collapsed .nav-section__header > .esa-icon:last-child {
  transform: rotate(-90deg);
}
.nav-section__title {
  flex: 1;
  transition: opacity 0.2s ease-in-out;
  overflow: hidden;
}
.side-nav.collapsed .nav-section__title,
.side-nav.collapsed .nav-section__header > .esa-icon:last-child {
  display: none;
}
.side-nav.collapsed .nav-section__header {
  padding: var(--spacing-250) var(--spacing-200);
  justify-content: center;
}
.nav-section__items {
  opacity: 1;
  flex-direction: column;
  max-height: 500px;
  margin: 0;
  padding: 0;
  list-style: none;
  transition:
    max-height 0.2s ease-in-out,
    opacity 0.2s ease-in-out;
  display: flex;
  overflow: hidden;
}
.nav-section--collapsed .nav-section__items {
  opacity: 0;
  max-height: 0;
}
.side-nav.collapsed .nav-section__items {
  display: none;
}
.nav-item {
  padding: 0 0 0 2.5rem;
}
.nav-item + .nav-item {
  margin-top: var(--spacing-050);
}
.nav-sublink {
  padding: var(--spacing-200);
  color: var(--bcn-gray-950);
  border-radius: var(--spacing-050);
  font-size: 0.8125rem;
  line-height: 1.2;
  text-decoration: none;
  transition: all 0.15s;
  display: block;
}
.nav-sublink:hover {
  background: #0000000a;
}
.nav-sublink.active {
  color: var(--color-background-brand);
  background: #0000000a;
}
.bcn-eq {
  --_term-min: 4rem;
  --_strip-h: 32px;
  block-size: var(--_strip-h);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-200);
  background: var(--color-background-elevation-raised);
  vertical-align: middle;
  flex-shrink: 0;
  align-items: stretch;
  display: inline-flex;
}
.bcn-eq > :first-child,
.bcn-eq > :first-child .bcn-eq__piece {
  border-start-start-radius: calc(var(--radius-200) - 1px);
  border-end-start-radius: calc(var(--radius-200) - 1px);
}
.bcn-eq > :last-child,
.bcn-eq > :last-child .bcn-eq__piece {
  border-start-end-radius: calc(var(--radius-200) - 1px);
  border-end-end-radius: calc(var(--radius-200) - 1px);
}
.bcn-eq--selected {
  border-color: var(--color-background-brand);
  box-shadow: 0 0 0 1px var(--color-background-brand);
}
.bcn-eq__pop {
  min-inline-size: var(--_term-min);
  background: var(--color-background-elevation-raised);
  justify-content: center;
  align-items: center;
  display: flex;
}
.bcn-eq__pop > .bcn-eq__piece {
  block-size: calc(var(--_strip-h) - 2px);
  min-inline-size: var(--_term-min);
  background: 0 0;
  display: flex;
}
.bcn-eq__pop--assumed {
  background: var(--color-background-utility-info-subtle);
}
.bcn-eq__pop--result {
  background: var(--color-background-elevation-sunken);
}
.bcn-eq>+ {
  border-inline-start: 1px solid var(--color-border-default-subtle);
}
.bcn-eq__piece {
  min-inline-size: var(--_term-min);
  padding: 0 var(--spacing-150);
  background: var(--color-background-elevation-raised);
  color: var(--color-content-default);
  font: inherit;
  white-space: nowrap;
  border: 0;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin: 0;
  line-height: 1;
  display: inline-flex;
}
.bcn-eq__value {
  font-size: 0.75rem;
  font-weight: var(--typography-font-weight-medium);
  line-height: 13px;
}
.bcn-eq__label {
  color: var(--color-content-default-secondary);
  font-size: 0.5rem;
  line-height: 9px;
}
.bcn-eq__piece--assumed {
  background: var(--color-background-utility-info-subtle);
  color: var(--color-content-utility-info);
}
.bcn-eq__piece--assumed .bcn-eq__label {
  color: var(--color-content-utility-info);
}
.bcn-eq__piece--missing {
  background: var(--color-background-utility-warning-subtle);
  color: var(--color-content-utility-warning);
}
.bcn-eq__piece--missing .bcn-eq__label {
  color: var(--color-content-utility-warning);
}
.bcn-eq__piece--result {
  background: var(--color-background-elevation-sunken);
}
.bcn-eq__piece--adjusted .bcn-eq__label {
  color: var(--color-content-brand);
}
.bcn-eq__piece--reduced {
  background: var(
    --color-background-utility-success-subtle,
    color-mix(in srgb, var(--color-content-brand) 10%, white)
  );
  color: var(--color-content-utility-success, var(--color-content-brand));
}
.bcn-eq__piece--reduced .bcn-eq__value {
  font-weight: var(--typography-font-weight-semibold);
}
.bcn-eq__piece--reduced .bcn-eq__label {
  color: var(--color-content-utility-success, var(--color-content-brand));
}
.bcn-eq__piece--result .bcn-eq__value {
  font-weight: var(--typography-font-weight-semibold);
}
.bcn-eq__piece--gap {
  cursor: pointer;
  align-self: stretch;
}
.bcn-eq__pop:has(.bcn-eq__piece--gap),
.bcn-eq__piece--action {
  box-shadow: inset 0 0 0 1.5px var(--color-border-warning);
}
.bcn-eq__piece--action:hover {
  background: color-mix(
    in srgb,
    var(--color-background-utility-warning-subtle) 70%,
    var(--color-border-warning)
  );
}
.bcn-eq__piece:focus-visible {
  outline: 2px solid var(--color-border-default-focus);
  outline-offset: -2px;
}
.bcn-eq__op {
  background: var(--color-background-default);
  inline-size: 18px;
  color: var(--color-content-default-tertiary);
  justify-content: center;
  align-items: center;
  font-size: 0.6875rem;
  display: inline-flex;
}
.bcn-eq__def {
  gap: var(--spacing-150);
  flex-direction: column;
  inline-size: 17rem;
  display: flex;
}
.bcn-eq__def-title {
  font-size: 0.875rem;
  font-weight: var(--typography-font-weight-semibold);
}
.bcn-eq__def-text {
  color: var(--color-content-default-secondary);
  margin: 0;
  font-size: 0.8125rem;
}
.bcn-eq__def-facts {
  gap: var(--spacing-100);
  border-block-start: 1px solid var(--color-border-default-subtle);
  margin: 0;
  padding-block-start: var(--spacing-150);
  font-size: 0.8125rem;
  display: grid;
}
.bcn-eq__def-facts > div {
  justify-content: space-between;
  gap: var(--spacing-300);
  display: flex;
}
.bcn-eq__def-facts dt {
  color: var(--color-content-default-secondary);
}
.bcn-eq__def-facts dd {
  font-weight: var(--typography-font-weight-medium);
  text-align: end;
  margin: 0;
}
.bcn-ghg-eq [hidden] {
  display: none !important;
}
.bcn-ghg-eq__dialog {
  --side-dialog-width: 760px;
}
.bcn-ghg-eq__dialog.is-under {
  --side-dialog-inset: 44px;
}
.bcn-ghg-eq__head {
  flex-direction: column;
  flex: 1;
  min-width: 0;
  display: flex;
}
.bcn-ghg-eq__title,
.bcn-ghg-eq__heading {
  color: var(--color-content-default);
  margin: 0;
}
.bcn-ghg-eq__facts {
  gap: var(--spacing-300) var(--spacing-400);
  grid-template-columns: repeat(3, minmax(0, 1fr));
  display: grid;
}
.bcn-ghg-eq__val {
  font-size: 0.8125rem;
  font-weight: var(--typography-font-weight-semibold);
  color: var(--color-content-default);
}
.bcn-ghg-eq__band,
.bcn-ghg-eq__stage {
  padding: var(--spacing-400) var(--spacing-200);
  border: 1px solid var(--color-border-default-subtle);
  border-radius: var(--radius-300);
  background: var(--color-background-elevation-sunken);
  justify-content: safe center;
  display: flex;
  overflow-x: auto;
}
.bcn-ghg-eq__band .bcn-eq {
  --_term-min: 3.5rem;
}
.bcn-ghg-eq__stage .bcn-eq {
  --_strip-h: 52px;
  --_term-min: 4.25rem;
}
.bcn-ghg-eq__stage .bcn-eq__piece {
  padding: 0 var(--spacing-150);
}
.bcn-ghg-eq__stage .bcn-eq__value {
  font-size: 1rem;
  line-height: 1.3rem;
}
.bcn-ghg-eq__stage .bcn-eq__label {
  font-size: 0.625rem;
  line-height: 0.9rem;
}
.bcn-ghg-eq__stage .bcn-eq__op {
  inline-size: 24px;
  color: var(--color-content-default-secondary);
  font-size: 1rem;
}
.bcn-ghg-eq__stage [data-slot] {
  cursor: pointer;
}
.bcn-ghg-eq__stage [data-slot="result"] {
  cursor: default;
}
.bcn-ghg-eq__stage .bcn-eq__piece--add {
  color: var(--color-content-brand);
  outline: 1px dashed var(--color-content-brand);
  outline-offset: -4px;
}
.bcn-ghg-eq__stage .bcn-eq__piece--add .bcn-eq__value {
  font-weight: var(--typography-font-weight-semibold);
}
.bcn-ghg-eq__stage .bcn-eq__piece--add .bcn-eq__label {
  color: var(--color-content-brand);
}
.bcn-ghg-eq__stage .bcn-eq__piece--add:hover {
  background: color-mix(in srgb, var(--color-content-brand) 8%, white);
}
.bcn-ghg-eq__stage .is-selected {
  box-shadow: inset 0 0 0 2px var(--color-background-brand);
}
.bcn-ghg-eq__rows {
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-300);
  background: var(--color-background-elevation-raised);
  margin: 0;
}
.bcn-ghg-eq__rows .bcn-ghg-eq__row {
  gap: var(--spacing-300);
  padding: var(--spacing-200) var(--spacing-300);
  grid-template-columns: 9rem minmax(0, 1fr);
  font-size: 0.8125rem;
  display: grid;
}
.bcn-ghg-eq__rows .bcn-ghg-eq__row + .bcn-ghg-eq__row {
  border-block-start: 1px solid var(--color-border-default-subtle);
}
.bcn-ghg-eq__rows dt {
  font-weight: var(--typography-font-weight-medium);
  color: var(--color-content-default);
}
.bcn-ghg-eq__rows dd {
  color: var(--color-content-default-secondary);
  margin: 0;
}
.bcn-ghg-eq__none,
.bcn-ghg-eq__muted {
  color: var(--color-content-default-secondary);
  margin: 0;
  font-size: 0.8125rem;
}
.bcn-ghg-eq__chooser {
  gap: var(--spacing-250);
  block-size: 17rem;
  padding: var(--spacing-300);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-300);
  background: var(--color-background-elevation-raised);
  flex-direction: column;
  display: flex;
  overflow-y: auto;
}
.bcn-ghg-eq__chooser-name {
  font-size: 0.875rem;
  font-weight: var(--typography-font-weight-semibold);
  color: var(--color-content-default);
  margin: 0;
}
.bcn-ghg-eq__chooser-body {
  gap: var(--spacing-250);
  flex-direction: column;
  display: flex;
}
.bcn-ghg-eq__chooser-body .bcn-ghg-eq__cands {
  gap: var(--spacing-200);
  grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr));
  display: grid;
}
.bcn-ghg-eq__chooser-body .bcn-ghg-eq__cand {
  align-items: flex-start;
  gap: var(--spacing-150);
  padding: var(--spacing-200) var(--spacing-250);
  border: 1px solid var(--color-border-default-subtle);
  border-radius: var(--radius-200);
  cursor: pointer;
  flex-direction: column;
  display: flex;
}
.bcn-ghg-eq__chooser-body .bcn-ghg-eq__cand[aria-selected="true"] {
  border-color: var(--color-background-brand);
  box-shadow: 0 0 0 1px var(--color-background-brand);
}
.bcn-ghg-eq__chooser-body .bcn-ghg-eq__cand esa-text-field {
  align-self: stretch;
}
.bcn-ghg-eq__chooser-body .bcn-ghg-eq__cand-from {
  color: var(--color-content-default-secondary);
  font-size: 0.75rem;
}
.bcn-ghg-eq__details summary {
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: var(--typography-font-weight-semibold);
  color: var(--color-content-default);
}
.bcn-ghg-eq__details[open] summary {
  margin-block-end: var(--spacing-300);
}
.bcn-ghg-eq__grid {
  gap: var(--spacing-300);
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: start;
  display: grid;
}
.bcn-ghg-eq__foot {
  width: 100%;
}
.bcn-ghg-fs [hidden] {
  display: none !important;
}
.bcn-ghg-fs__dialog {
  --side-dialog-width: 540px;
}
.bcn-ghg-fs__dialog.is-stacked {
  --color-background-overlay-backdrop: transparent;
  --side-dialog-backdrop-filter: none;
}
.bcn-ghg-fs__headwrap {
  align-items: flex-start;
  gap: var(--spacing-200);
  flex: 1;
  min-width: 0;
  display: flex;
}
.bcn-ghg-fs__head {
  gap: var(--spacing-050);
  flex-direction: column;
  flex: 1;
  min-width: 0;
  display: flex;
}
.bcn-ghg-fs__title {
  color: var(--color-content-default);
  margin: 0;
}
.bcn-ghg-fs__sub {
  color: var(--color-content-default-secondary);
  margin: 0;
}
.bcn-ghg-fs__facts {
  gap: var(--spacing-400);
  grid-template-columns: repeat(3, minmax(0, 1fr));
  display: grid;
}
.bcn-ghg-fs__heading {
  color: var(--color-content-default);
  margin: 0;
}
.bcn-ghg-fs__list {
  margin: 0;
  padding: 0;
  list-style: none;
}
.bcn-ghg-fs__row {
  align-items: center;
  gap: var(--spacing-200);
  padding-block: var(--spacing-200);
  border-block-end: 1px solid var(--color-border-default-subtle);
  display: flex;
}
.bcn-ghg-fs__row:last-child {
  border-block-end: 0;
}
.bcn-ghg-fs__row-main {
  color: var(--color-content-default);
  font-size: 0.875rem;
}
.bcn-ghg-fs__row-meta {
  color: var(--color-content-default-secondary);
  margin: 0;
  font-size: 0.8125rem;
}
.bcn-ghg-as [hidden] {
  display: none !important;
}
.bcn-ghg-as__dialog {
  --side-dialog-width: 600px;
}
.bcn-ghg-as__headwrap {
  flex: 1;
  min-width: 0;
}
.bcn-ghg-as__head {
  gap: var(--spacing-050);
  flex-direction: column;
  min-width: 0;
  display: flex;
}
.bcn-ghg-as__title {
  color: var(--color-content-default);
  margin: 0;
}
.bcn-ghg-as__sub {
  color: var(--color-content-default-secondary);
  margin: 0;
}
.bcn-ghg-as__heading {
  color: var(--color-content-default);
  margin: 0;
}
.bcn-ghg-as__label {
  font-size: var(--typography-label-md-font-size);
  font-weight: var(--typography-font-weight-medium);
  color: var(--form-label-color);
}
.bcn-ghg-as__inputs-label {
  font-size: 0.75rem;
  font-weight: var(--typography-font-weight-medium);
  color: var(--color-content-default-secondary);
}
.bcn-ghg-as__pair {
  gap: var(--spacing-400);
  grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
  align-items: start;
  display: grid;
}
.bcn-ghg-as__builder {
  padding: var(--spacing-300);
  border: 1px solid var(--color-border-default-subtle);
  border-radius: var(--radius-md);
  background: var(--color-background-elevation-sunken);
}
.bcn-ghg-as__piece {
  font: inherit;
  cursor: pointer;
  border-radius: var(--radius-200);
  background: 0 0;
  border: 0;
  padding: 0;
  display: inline-flex;
}
.bcn-ghg-as__piece:focus-visible {
  outline: 2px solid var(--color-border-default-focus);
  outline-offset: 2px;
}
.bcn-ghg-as__list {
  margin: 0;
  padding: 0;
  list-style: none;
}
.bcn-ghg-as__row {
  align-items: center;
  gap: var(--spacing-200);
  padding-block: var(--spacing-200);
  border-block-end: 1px solid var(--color-border-default-subtle);
  font-size: 0.875rem;
  display: flex;
}
.bcn-ghg-as__row:last-child {
  border-block-end: 0;
}
.bcn-ghg-as__date {
  color: var(--color-content-default-secondary);
  flex: 0 0 100px;
  font-size: 0.8125rem;
}
.bcn-ghg-as__link {
  color: var(--color-content-brand);
  text-underline-offset: 2px;
  text-decoration: underline;
}
.bcn-ghg-as__value {
  color: var(--color-content-default);
  white-space: nowrap;
  margin-inline-start: auto;
}
.bcn-ghg-as__note {
  color: var(--color-content-default-tertiary);
  margin: 0;
  font-size: 0.75rem;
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
.esa-button--xs {
  --_btn-pad-y: var(--spacing-200, 0.5rem);
  --_btn-padding-x: var(--spacing-200, 0.5rem);
  --_btn-radius: var(--button-radius-xs, 4px);
}
.esa-button--sm {
  --_btn-pad-y: var(--spacing-250, 0.625rem);
  --_btn-padding-x: var(--spacing-250, 0.625rem);
  --_btn-radius: var(--button-radius-sm, 4px);
}
.esa-button--variant-primary {
  --_accent-text: var(--color-content-brand);
}
.esa-button--variant-secondary {
  --_accent: var(--color-background-brand-muted);
  --_accent-hover: var(--color-background-brand-muted-hover);
  --_on: var(--color-content-on-brand-muted, var(--color-content-default));
  --_accent-text: var(--color-content-brand);
  --_accent-border: var(--color-border-default-strong, #bbb);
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
.esa-button--disabled {
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none;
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
summary.esa-button--variant-chrome:focus-visible {
  outline-color: currentColor;
}
.esa-button__label {
  white-space: nowrap;
}
html,
.modern-layout__content {
  scroll-behavior: smooth;
}
@media (prefers-reduced-motion: reduce) {
  html,
  .modern-layout__content {
    scroll-behavior: auto;
  }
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
.typography-label-sm {
  font-family: var(--typography-label-sm-font-family);
  font-size: var(--typography-label-sm-font-size);
  font-weight: var(--typography-label-sm-font-weight);
  line-height: var(--typography-label-sm-line-height);
  letter-spacing: var(--typography-label-sm-letter-spacing);
}
.typography-label-sm-strong {
  font-family: var(--typography-label-sm-strong-font-family);
  font-size: var(--typography-label-sm-strong-font-size);
  font-weight: var(--typography-label-sm-strong-font-weight);
  line-height: var(--typography-label-sm-strong-line-height);
  letter-spacing: var(--typography-label-sm-strong-letter-spacing);
}
.typography-label-md-strong {
  font-family: var(--typography-label-md-strong-font-family);
  font-size: var(--typography-label-md-strong-font-size);
  font-weight: var(--typography-label-md-strong-font-weight);
  line-height: var(--typography-label-md-strong-line-height);
  letter-spacing: var(--typography-label-md-strong-letter-spacing);
}
.typography-microcopy-2xs {
  font-family: var(--typography-microcopy-2xs-font-family);
  font-size: var(--typography-microcopy-2xs-font-size);
  font-weight: var(--typography-microcopy-2xs-font-weight);
  line-height: var(--typography-microcopy-2xs-line-height);
  letter-spacing: var(--typography-microcopy-2xs-letter-spacing);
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
.typography-microcopy-xs-strong {
  font-family: var(--typography-microcopy-xs-strong-font-family);
  font-size: var(--typography-microcopy-xs-strong-font-size);
  font-weight: var(--typography-microcopy-xs-strong-font-weight);
  line-height: var(--typography-microcopy-xs-strong-line-height);
  letter-spacing: var(--typography-microcopy-xs-strong-letter-spacing);
}
.typography-title-sm-strong {
  font-family: var(--typography-title-sm-strong-font-family);
  font-size: var(--typography-title-sm-strong-font-size);
  font-weight: var(--typography-title-sm-strong-font-weight);
  line-height: var(--typography-title-sm-strong-line-height);
  letter-spacing: var(--typography-title-sm-strong-letter-spacing);
}
.typography-meta {
  font-family: var(--typography-meta-font-family);
  font-size: var(--typography-meta-font-size);
  font-weight: var(--typography-meta-font-weight);
  line-height: var(--typography-meta-line-height);
  letter-spacing: var(--typography-meta-letter-spacing);
}
.esa-card {
  --_card-bg: var(--card-bg, var(--color-background-elevation-raised, #fcfcfc));
  --_card-border: var(--card-border-color, var(--color-border-default, #cecece));
```
