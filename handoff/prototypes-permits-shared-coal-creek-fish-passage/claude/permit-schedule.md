# Permit schedule

Shared status (client view) · source prototype: https://esassoc.github.io/beacon-design/prototypes/permits/shared/coal-creek-fish-passage/

![Permit schedule, desktop](https://esassoc.github.io/beacon-design/handoff/prototypes-permits-shared-coal-creek-fish-passage/claude/permit-schedule.desktop.png)

Phone width: https://esassoc.github.io/beacon-design/handoff/prototypes-permits-shared-coal-creek-fish-passage/claude/permit-schedule.phone.png

## Components

- `bcn-psched` (spoke) · `src/components/bcn/BcnPermitSchedule.astro`
- `esa-button-toggle` (hub) · `packages/ecology/src/components/esa-button-toggle.ts`
- `esa-card` (hub) · `packages/ecology/src/components/esa-card.astro`

## Markup

_79 repeated elements are collapsed in the markup below; the comments say where._

```html
<section
  class="bcn-psched"
  data-psched=""
  data-read-only=""
  data-project-id="coal-creek-fish-passage"
  data-axis-from="2025-11-01"
  data-axis-span="638"
  aria-label="Permit schedule"
>
  <div class="esa-card esa-card--padding-compact">
    <div class="esa-card__header">
      <div class="esa-card__header-content">
        <div class="esa-card__titles">
          <h3 class="esa-card__title typography-title-sm-strong">Permit schedule</h3>
        </div>
      </div>
      <div class="esa-card__actions typography-label-md">
        <esa-button-toggle
          slot="actions"
          size="sm"
          aria-label="Show schedule for"
          data-psched-filter="true"
          data-options='[{"value":"all","label":"Entire project"},{"value":"cc-se60","label":"SE 60th St culvert"},{"value":"cc-newport","label":"Newport Way crossing"}]'
        ></esa-button-toggle>
      </div>
    </div>
    <div class="esa-card__body typography-body-md">
      <div class="stack" data-gap="sm">
        <div class="bcn-psched__scroll" data-psched-view="all">
          <div class="bcn-psched__chart" style="--_today: 55.8%; --_start: 95.14%">
            <div class="bcn-psched__row bcn-psched__row--axis" aria-hidden="true">
              <span></span
              ><span class="bcn-psched__track"
                ><span class="bcn-psched__tick typography-body-sm" style="--_at: 0%"></span
                ><span class="bcn-psched__tick typography-body-sm" style="--_at: 4.7%"></span
                ><!-- …and 19 more like this (<span class="bcn-psched__tick typography-body-sm">) --><span
                  class="bcn-psched__flag bcn-psched__flag--start typography-body-sm"
                  >Construction start</span
                ></span
              >
            </div>
            <ul class="bcn-psched__rows" role="list" data-psched-rows="">
              <li class="bcn-psched__row">
                <span class="bcn-psched__label" style="--_depth: 0"
                  ><span class="typography-label-md-strong bcn-psched__name"
                    >SEPA Threshold Determination</span
                  ><span class="typography-body-sm bcn-psched__scope">Project-wide</span
                  ><span class="visually-hidden"
                    >Submitted Nov 3, 2025, issued Jan 20, 2026.</span
                  ></span
                ><span class="bcn-psched__track" aria-hidden="true"
                  ><span
                    class="bcn-psched__bar bcn-psched__bar--done"
                    style="--_from: 0.31%; --_len: max(0.375rem, calc(12.54% - 0.31%))"
                  ></span
                ></span>
              </li>
              <li class="bcn-psched__row">
                <span class="bcn-psched__label" style="--_depth: 1"
                  ><span class="typography-label-md-strong bcn-psched__name"
                    >Critical Areas Land Use Permit</span
                  ><span class="typography-body-sm bcn-psched__scope">SE 60th St culvert</span
                  ><span class="visually-hidden"
                    >Submitted Feb 9, 2026, expected Nov 22, 2026, waits on SEPA Threshold
                    Determination.</span
                  ></span
                ><span class="bcn-psched__track" aria-hidden="true"
                  ><span
                    class="bcn-psched__bar bcn-psched__bar--review"
                    style="--_from: 15.67%; --_len: max(0.375rem, calc(55.8% - 15.67%))"
                  ></span
                  ><span
                    class="bcn-psched__bar bcn-psched__bar--forecast"
                    style="--_from: 55.8%; --_len: max(0.375rem, calc(60.5% - 55.8%))"
                  ></span
                ></span>
              </li>
              <!-- …and 8 more like this (<li class="bcn-psched__row">) -->
            </ul>
          </div>
        </div>
        <div class="bcn-psched__scroll" data-psched-view="cc-se60" hidden="">
          <div class="bcn-psched__chart" style="--_today: 55.8%; --_start: 95.14%">
            <div class="bcn-psched__row bcn-psched__row--axis" aria-hidden="true">
              <span></span
              ><span class="bcn-psched__track"
                ><span class="bcn-psched__tick typography-body-sm" style="--_at: 0%"></span
                ><span class="bcn-psched__tick typography-body-sm" style="--_at: 4.7%"></span
                ><!-- …and 19 more like this (<span class="bcn-psched__tick typography-body-sm">) --><span
                  class="bcn-psched__flag bcn-psched__flag--start typography-body-sm"
                  >Construction start</span
                ></span
              >
            </div>
            <ul class="bcn-psched__rows" role="list" data-psched-rows="">
              <li class="bcn-psched__row">
                <span class="bcn-psched__label" style="--_depth: 0"
                  ><span class="typography-label-md-strong bcn-psched__name"
                    >SEPA Threshold Determination</span
                  ><span class="typography-body-sm bcn-psched__scope">Project-wide</span
                  ><span class="visually-hidden"
                    >Submitted Nov 3, 2025, issued Jan 20, 2026.</span
                  ></span
                ><span class="bcn-psched__track" aria-hidden="true"
                  ><span
                    class="bcn-psched__bar bcn-psched__bar--done"
                    style="--_from: 0.31%; --_len: max(0.375rem, calc(12.54% - 0.31%))"
                  ></span
                ></span>
              </li>
              <li class="bcn-psched__row">
                <span class="bcn-psched__label" style="--_depth: 1"
                  ><span class="typography-label-md-strong bcn-psched__name"
                    >Critical Areas Land Use Permit</span
                  ><span class="typography-body-sm bcn-psched__scope">SE 60th St culvert</span
                  ><span class="visually-hidden"
                    >Submitted Feb 9, 2026, expected Nov 22, 2026, waits on SEPA Threshold
                    Determination.</span
                  ></span
                ><span class="bcn-psched__track" aria-hidden="true"
                  ><span
                    class="bcn-psched__bar bcn-psched__bar--review"
                    style="--_from: 15.67%; --_len: max(0.375rem, calc(55.8% - 15.67%))"
                  ></span
                  ><span
                    class="bcn-psched__bar bcn-psched__bar--forecast"
                    style="--_from: 55.8%; --_len: max(0.375rem, calc(60.5% - 55.8%))"
                  ></span
                ></span>
              </li>
              <!-- …and 5 more like this (<li class="bcn-psched__row">) -->
            </ul>
          </div>
        </div>
        <div class="bcn-psched__scroll" data-psched-view="cc-newport" hidden="">
          <div class="bcn-psched__chart" style="--_today: 55.8%; --_start: 95.14%">
            <div class="bcn-psched__row bcn-psched__row--axis" aria-hidden="true">
              <span></span
              ><span class="bcn-psched__track"
                ><span class="bcn-psched__tick typography-body-sm" style="--_at: 0%"></span
                ><span class="bcn-psched__tick typography-body-sm" style="--_at: 4.7%"></span
                ><!-- …and 19 more like this (<span class="bcn-psched__tick typography-body-sm">) --><span
                  class="bcn-psched__flag bcn-psched__flag--start typography-body-sm"
                  >Construction start</span
                ></span
              >
            </div>
            <ul class="bcn-psched__rows" role="list" data-psched-rows="">
              <li class="bcn-psched__row">
                <span class="bcn-psched__label" style="--_depth: 0"
                  ><span class="typography-label-md-strong bcn-psched__name"
                    >SEPA Threshold Determination</span
                  ><span class="typography-body-sm bcn-psched__scope">Project-wide</span
                  ><span class="visually-hidden"
                    >Submitted Nov 3, 2025, issued Jan 20, 2026.</span
                  ></span
                ><span class="bcn-psched__track" aria-hidden="true"
                  ><span
                    class="bcn-psched__bar bcn-psched__bar--done"
                    style="--_from: 0.31%; --_len: max(0.375rem, calc(12.54% - 0.31%))"
                  ></span
                ></span>
              </li>
              <li class="bcn-psched__row">
                <span class="bcn-psched__label" style="--_depth: 1"
                  ><span class="typography-label-md-strong bcn-psched__name"
                    >Critical Areas Review</span
                  ><span class="typography-body-sm bcn-psched__scope">Newport Way crossing</span
                  ><span class="visually-hidden"
                    >Submitted Mar 19, 2026, expected Nov 22, 2026, waits on SEPA Threshold
                    Determination.</span
                  ></span
                ><span class="bcn-psched__track" aria-hidden="true"
                  ><span
                    class="bcn-psched__bar bcn-psched__bar--review"
                    style="--_from: 21.63%; --_len: max(0.375rem, calc(55.8% - 21.63%))"
                  ></span
                  ><span
                    class="bcn-psched__bar bcn-psched__bar--forecast"
                    style="--_from: 55.8%; --_len: max(0.375rem, calc(60.5% - 55.8%))"
                  ></span
                ></span>
              </li>
              <!-- …and 5 more like this (<li class="bcn-psched__row">) -->
            </ul>
          </div>
        </div>
        <template data-psched-row-tpl=""
          ><li class="bcn-psched__row" data-psched-added="" data-astro-cid-xhtizsnv="">
            <span class="bcn-psched__label" data-astro-cid-xhtizsnv=""
              ><a
                class="typography-label-md-strong bcn-psched__name"
                data-psched-name=""
                data-astro-cid-xhtizsnv=""
              ></a
              ><span
                class="typography-body-sm bcn-psched__scope"
                data-psched-scope=""
                data-astro-cid-xhtizsnv=""
              ></span
              ><span
                class="visually-hidden"
                data-psched-sr=""
                data-astro-cid-xhtizsnv=""
              ></span></span
            ><span
              class="bcn-psched__track"
              aria-hidden="true"
              data-psched-track=""
              data-astro-cid-xhtizsnv=""
              ><span
                class="bcn-psched__bar bcn-psched__bar--forecast"
                data-psched-bar=""
                data-astro-cid-xhtizsnv=""
              ></span
              ><span
                class="bcn-psched__none typography-body-sm"
                data-psched-none=""
                data-astro-cid-xhtizsnv=""
                >No past timeline to forecast from</span
              ></span
            >
          </li></template
        >
        <ul
          class="bcn-psched__legend cluster typography-body-sm"
          data-gap="md"
          role="list"
          aria-hidden="true"
        >
          <li><span class="bcn-psched__key bcn-psched__bar--done"></span>Issued</li>
          <li><span class="bcn-psched__key bcn-psched__bar--review"></span>In review</li>
          <!-- …and 4 more like this (<li>) -->
        </ul>
      </div>
    </div>
  </div>
</section>
```

## Styles

```css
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
.typography-label-md-strong {
  font-family: var(--typography-label-md-strong-font-family);
  font-size: var(--typography-label-md-strong-font-size);
  font-weight: var(--typography-label-md-strong-font-weight);
  line-height: var(--typography-label-md-strong-line-height);
  letter-spacing: var(--typography-label-md-strong-letter-spacing);
}
.typography-title-sm-strong {
  font-family: var(--typography-title-sm-strong-font-family);
  font-size: var(--typography-title-sm-strong-font-size);
  font-weight: var(--typography-title-sm-strong-font-weight);
  line-height: var(--typography-title-sm-strong-line-height);
  letter-spacing: var(--typography-title-sm-strong-letter-spacing);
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
.bcn-psched__scroll {
  overflow-x: auto;
}
.bcn-psched__scroll[hidden] {
  display: none;
}
.bcn-psched__chart {
  --_label-w: 17rem;
  --_row-h: 3rem;
  min-inline-size: 44rem;
}
.bcn-psched__rows {
  margin: 0;
  padding: 0;
  list-style: none;
}
.bcn-psched__row {
  grid-template-columns: var(--_label-w) 1fr;
  min-block-size: var(--_row-h);
  border-block-end: 1px solid var(--color-border-default-subtle);
  align-items: center;
  display: grid;
}
.bcn-psched__row--axis {
  align-items: end;
  min-block-size: 2.5rem;
}
.bcn-psched__label {
  min-inline-size: 0;
  padding-block: var(--spacing-150);
  padding-inline: calc(var(--_depth) * var(--spacing-500)) var(--spacing-300);
  flex-direction: column;
  display: flex;
}
.bcn-psched__name {
  color: var(--color-content-default);
  text-decoration: none;
}
.bcn-psched__name:hover {
  text-decoration: underline;
}
.bcn-psched__name:focus-visible {
  outline: var(--focus-ring-width, 2px) solid var(--focus-ring-color);
  outline-offset: var(--focus-ring-offset, 2px);
}
.bcn-psched__scope {
  color: var(--color-content-default-secondary);
}
.bcn-psched__track {
  min-block-size: inherit;
  align-self: stretch;
  position: relative;
}
.bcn-psched__track:before,
.bcn-psched__track:after {
  content: "";
  pointer-events: none;
  inline-size: 0;
  position: absolute;
  inset-block: 0;
}
.bcn-psched__track:before {
  border-inline-start: 1px solid var(--color-border-default-strong);
  inset-inline-start: var(--_today);
}
.bcn-psched__track:after {
  border-inline-start: 2px dashed var(--color-content-default);
  inset-inline-start: var(--_start);
}
.bcn-psched__tick {
  border-inline-start: 1px solid var(--color-border-default);
  color: var(--color-content-default-secondary);
  white-space: nowrap;
  padding-inline-start: var(--spacing-100);
  line-height: 1;
  position: absolute;
  inset-block-end: var(--spacing-100);
  inset-inline-start: var(--_at);
}
.bcn-psched__flag {
  color: var(--color-content-default);
  font-weight: var(--typography-font-weight-semibold, 600);
  white-space: nowrap;
  padding-inline-end: var(--spacing-150);
  line-height: 1;
  position: absolute;
  inset-block-start: 0;
  inset-inline-end: calc(100% - var(--_start));
}
.bcn-psched__bar,
.bcn-psched__wait {
  inline-size: var(--_len);
  position: absolute;
  inset-inline-start: var(--_from);
}
.bcn-psched__bar {
  border-radius: var(--radius-sm);
  inset-block: calc(50% - 0.5rem);
}
.bcn-psched__bar--done {
  background: var(--color-background-brand);
}
.bcn-psched__bar--review {
  background: color-mix(
    in srgb,
    var(--color-background-brand) 45%,
    var(--color-background-default)
  );
}
.bcn-psched__bar--forecast {
  background: color-mix(in srgb, var(--color-background-brand) 8%, var(--color-background-default));
  border: 1.5px dashed var(--color-background-brand);
}
.bcn-psched__wait {
  block-size: calc(var(--_row-h) / 2 - 0.25rem);
  border-inline-start: 1.5px solid var(--color-border-default-strong);
  border-block-end: 1.5px dotted var(--color-border-default-strong);
  border-end-start-radius: var(--radius-sm);
  inset-block-start: calc(-1 * var(--_row-h) / 2 + 0.75rem);
}
.bcn-psched__legend {
  color: var(--color-content-default-secondary);
  margin: 0;
  padding: 0;
  list-style: none;
}
.bcn-psched__legend li {
  align-items: center;
  gap: var(--spacing-150);
  display: inline-flex;
}
.bcn-psched__key {
  border-radius: var(--radius-sm);
  block-size: 0.75rem;
  inline-size: 1.5rem;
  display: inline-block;
}
.bcn-psched__key--wait {
  border-block-end: 1.5px dotted var(--color-border-default-strong);
  border-radius: 0;
  block-size: 0;
}
.bcn-psched__key--start {
  border-inline-start: 2px dashed var(--color-content-default);
  border-radius: 0;
  block-size: 1rem;
  inline-size: 0;
}
.bcn-psched__key--today {
  border-inline-start: 1px solid var(--color-border-default-strong);
  border-radius: 0;
  block-size: 1rem;
  inline-size: 0;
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
.typography-label-md-strong {
  font-family: var(--typography-label-md-strong-font-family);
  font-size: var(--typography-label-md-strong-font-size);
  font-weight: var(--typography-label-md-strong-font-weight);
  line-height: var(--typography-label-md-strong-line-height);
  letter-spacing: var(--typography-label-md-strong-letter-spacing);
}
.typography-title-sm-strong {
  font-family: var(--typography-title-sm-strong-font-family);
  font-size: var(--typography-title-sm-strong-font-size);
  font-weight: var(--typography-title-sm-strong-font-weight);
  line-height: var(--typography-title-sm-strong-line-height);
  letter-spacing: var(--typography-title-sm-strong-letter-spacing);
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
.esa-card--header-primary .esa-card__header {
  --_card-header-bg: var(--color-background-brand, #46a758);
  --_card-header-color: var(--color-content-default-knockout, #fcfcfc);
}
.esa-card--header-muted .esa-card__header {
  --_card-header-bg: var(--color-background-elevation-sunken, #f0f0f0);
}
.esa-card--padding-compact {
  --_card-padding: var(--spacing-300, 0.75rem);
}
.esa-card__header {
  padding: var(--spacing-400, 1rem) var(--_card-padding);
  background: var(--_card-header-bg);
  color: var(--_card-header-color);
  border-bottom: var(--border-width-default, 1px) solid var(--_card-header-border);
  justify-content: space-between;
  align-items: center;
  min-height: 56px;
  display: flex;
}
.esa-card__header-content {
  align-items: center;
  gap: var(--spacing-300, 0.75rem);
  display: flex;
}
.esa-card__titles {
  gap: var(--spacing-050, 0.125rem);
  flex-direction: column;
  display: flex;
}
.esa-card__title {
  color: inherit;
  margin: 0;
}
.esa-card__actions {
  align-items: center;
  gap: var(--spacing-200, 0.5rem);
  display: flex;
}
.esa-card__body {
  padding: var(--_card-padding);
}
```

## Tokens

| Token | Value | Tier |
|---|---|---|
| `--border-width-default` | `1px` | semantic |
| `--card-bg` | `#fcfcfc` | component |
| `--card-border-color` | `#dcdcdc` | component |
| `--card-header-bg` | `transparent` | component |
| `--color-background-brand` | `#265956` | semantic |
| `--color-background-default` | `#fafafa` | semantic |
| `--color-background-elevation-raised` | `#fcfcfc` | semantic |
| `--color-background-elevation-sunken` | `#efefef` | semantic |
| `--color-border-default` | `#dcdcdc` | semantic |
| `--color-border-default-strong` | `#bdbdbd` | semantic |
| `--color-border-default-subtle` | `#efefef` | semantic |
| `--color-content-default` | `#3d3d3d` | semantic |
| `--color-content-default-knockout` | `#fcfcfc` | semantic |
| `--color-content-default-secondary` | `#525252` | semantic |
| `--focus-ring-color` | `#3e9b4f` | component |
| `--focus-ring-offset` | `2px` | component |
| `--focus-ring-width` | `2px` | component |
| `--gap` | `2rem` | component |
| `--radius-md` | `.25rem` | semantic |
| `--radius-sm` | `.25rem` | semantic |
| `--spacing-050` | `.125rem` | primitive |
| `--spacing-100` | `.25rem` | primitive |
| `--spacing-150` | `.375rem` | primitive |
| `--spacing-200` | `.5rem` | primitive |
| `--spacing-300` | `.75rem` | primitive |
| `--spacing-400` | `1rem` | primitive |
| `--spacing-500` | `1.5rem` | primitive |
| `--typography-body-md-font-family` | `"Public Sans", system-ui, sans-serif` | semantic |
| `--typography-body-md-font-size` | `clamp(.75rem, .66rem + .44vw, .9375rem)` | semantic |
| `--typography-body-md-font-weight` | `400` | semantic |
| `--typography-body-md-letter-spacing` | `.01em` | semantic |
| `--typography-body-md-line-height` | `1.6` | semantic |
| `--typography-body-sm-font-family` | `"Public Sans", system-ui, sans-serif` | semantic |
| `--typography-body-sm-font-size` | `clamp(.6875rem, .61rem + .38vw, .875rem)` | semantic |
| `--typography-body-sm-font-weight` | `400` | semantic |
| `--typography-body-sm-letter-spacing` | `.01em` | semantic |
| `--typography-body-sm-line-height` | `1.6` | semantic |
| `--typography-font-weight-semibold` | `550` | semantic |
| `--typography-label-md-font-family` | `"Public Sans", system-ui, sans-serif` | semantic |
| `--typography-label-md-font-size` | `clamp(.75rem, .66rem + .44vw, .9375rem)` | semantic |
| `--typography-label-md-font-weight` | `500` | semantic |
| `--typography-label-md-letter-spacing` | `.01em` | semantic |
| `--typography-label-md-line-height` | `1.6` | semantic |
| `--typography-label-md-strong-font-family` | `"Public Sans", system-ui, sans-serif` | semantic |
| `--typography-label-md-strong-font-size` | `clamp(.75rem, .66rem + .44vw, .9375rem)` | semantic |
| `--typography-label-md-strong-font-weight` | `550` | semantic |
| `--typography-label-md-strong-letter-spacing` | `.01em` | semantic |
| `--typography-label-md-strong-line-height` | `1.6` | semantic |
| `--typography-label-sm-font-size` | `clamp(.6875rem, .61rem + .38vw, .875rem)` | semantic |
| `--typography-title-sm-strong-font-family` | `"Public Sans", system-ui, sans-serif` | semantic |
| `--typography-title-sm-strong-font-size` | `clamp(.8125rem, .71rem + .5vw, 1.0625rem)` | semantic |
| `--typography-title-sm-strong-font-weight` | `550` | semantic |
| `--typography-title-sm-strong-letter-spacing` | `.01em` | semantic |
| `--typography-title-sm-strong-line-height` | `1.6` | semantic |
