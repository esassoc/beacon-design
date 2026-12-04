# Method

Forecast · source prototype: https://esassoc.github.io/beacon-design/prototypes/program-budget/forecast/

![Method, desktop](https://esassoc.github.io/beacon-design/handoff/prototypes-program-budget-forecast/claude/method.desktop.png)

Phone width: https://esassoc.github.io/beacon-design/handoff/prototypes-program-budget-forecast/claude/method.phone.png

Choose how the forecast is projected: from discipline averages, from contract remaining, or edited by hand.

## Key decisions

- The averaging window and forecast horizon are set here and feed every forecast in the app.
- Typing a quarter in the table switches the method to Edited.

## Components

- `bcn-forecast-method` (spoke) · `src/components/bcn/BcnForecastMethod.astro`
- `esa-card` (hub) · `packages/ecology/src/components/esa-card.astro`
- `esa-select` (hub) · `packages/ecology/src/components/esa-select.ts`

## Markup

```html
<section class="bcn-forecast-method" data-bcn-fm="">
  <div class="esa-card">
    <div class="esa-card__header">
      <div class="esa-card__header-content">
        <div class="esa-card__titles">
          <h3 class="esa-card__title typography-title-sm-strong">Method</h3>
        </div>
      </div>
    </div>
    <div class="esa-card__body typography-body-md">
      <div class="stack" data-gap="lg">
        <fieldset class="bcn-forecast-method__set">
          <legend class="visually-hidden">Forecast method</legend>
          <div class="switcher bcn-forecast-method__tiles" data-gap="md">
            <div class="bcn-forecast-method__tile">
              <label class="bcn-forecast-method__label typography-label-md-strong"
                ><input
                  class="bcn-forecast-method__radio"
                  type="radio"
                  name="bcn-fm-method"
                  value="flat-past"
                  aria-describedby="bcn-fm-flat-past"
                  data-bcn-fm-method=""
                />Flat: past spend</label
              >
              <p class="bcn-forecast-method__body typography-body-sm" id="bcn-fm-flat-past">
                Each discipline keeps spending at its recent monthly average until the end of the
                forecast.
              </p>
            </div>
            <div class="bcn-forecast-method__tile">
              <label class="bcn-forecast-method__label typography-label-md-strong"
                ><input
                  class="bcn-forecast-method__radio"
                  type="radio"
                  name="bcn-fm-method"
                  value="flat-remaining"
                  aria-describedby="bcn-fm-flat-remaining"
                  data-bcn-fm-method=""
                />Flat: budget remaining</label
              >
              <p class="bcn-forecast-method__body typography-body-sm" id="bcn-fm-flat-remaining">
                Each contract’s remaining value is spread evenly over the months left until the
                contract ends. Contract values are on the
                <a
                  class="bcn-forecast-method__link"
                  href="/beacon-design/prototypes/program-budget/contracts"
                  >Contracts page</a
                >.
              </p>
            </div>
            <div class="bcn-forecast-method__tile">
              <label class="bcn-forecast-method__label typography-label-md-strong"
                ><input
                  class="bcn-forecast-method__radio"
                  type="radio"
                  name="bcn-fm-method"
                  value="edited"
                  checked=""
                  aria-describedby="bcn-fm-edited"
                  data-bcn-fm-method=""
                />Edited</label
              >
              <p class="bcn-forecast-method__body typography-body-sm" id="bcn-fm-edited">
                Start from either flat projection, then type each discipline’s expected spend by
                quarter, for example from discipline leads’ estimates to complete.
              </p>
            </div>
          </div>
        </fieldset>
        <div class="cluster bcn-forecast-method__settings" data-gap="md">
          <esa-select
            class="bcn-forecast-method__select"
            label="Edits start from"
            size="md"
            options='[{"label":"Past spend","value":"flat-past"},{"label":"Budget remaining","value":"flat-remaining"}]'
            data-bcn-fm-select="editsFrom"
          ></esa-select
          ><esa-select
            class="bcn-forecast-method__select"
            label="Average of the last"
            size="md"
            options='[{"label":"3 months","value":"3"},{"label":"6 months","value":"6"},{"label":"12 months","value":"12"}]'
            data-bcn-fm-select="avgMonths"
          ></esa-select
          ><esa-select
            class="bcn-forecast-method__select"
            label="Forecast through"
            size="md"
            options='[{"label":"Sep 2027 (end FY27)","value":"2027-09"},{"label":"Sep 2028 (end FY28)","value":"2028-09"}]'
            data-bcn-fm-select="through"
          ></esa-select>
          <p class="bcn-forecast-method__total typography-body-md">
            Forecast total
            <strong class="bcn-forecast-method__amount" data-bcn-fm-total="">$5,178,099</strong
            ><span class="bcn-forecast-method__range"
              >· <span data-bcn-fm-range="">Nov 2026 – Sep 2028</span></span
            >
          </p>
        </div>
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
.bcn-forecast-method__set {
  border: 0;
  min-inline-size: 0;
  margin: 0;
  padding: 0;
}
.bcn-forecast-method__tiles {
  --switcher-threshold: 44rem;
}
.bcn-forecast-method__tile {
  gap: var(--spacing-100);
  padding: var(--spacing-300) var(--spacing-400);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-md);
  background: var(--color-background-elevation-raised);
  flex-direction: column;
  display: flex;
  position: relative;
}
.bcn-forecast-method__tile:hover {
  border-color: var(--color-border-default-strong);
}
.bcn-forecast-method__tile:has(:checked) {
  border-color: var(--color-border-utility-success);
  background: var(--color-background-utility-success-muted);
}
.bcn-forecast-method__tile:has(:focus-visible) {
  outline: 2px solid var(--color-border-default-focus);
  outline-offset: 2px;
}
.bcn-forecast-method__label {
  align-items: center;
  gap: var(--spacing-200);
  color: var(--color-content-default);
  cursor: pointer;
  display: flex;
}
.bcn-forecast-method__label:after {
  content: "";
  border-radius: inherit;
  position: absolute;
  inset: 0;
}
.bcn-forecast-method__radio {
  block-size: 1rem;
  inline-size: 1rem;
  accent-color: var(--color-background-utility-success);
  flex: none;
  margin: 0;
}
.bcn-forecast-method__body {
  color: var(--color-content-default-secondary);
  margin: 0;
  padding-inline-start: calc(1rem + var(--spacing-200));
}
.bcn-forecast-method__link {
  z-index: 1;
  position: relative;
}
.bcn-forecast-method__settings {
  align-items: flex-end;
}
.bcn-forecast-method__select {
  inline-size: 13rem;
}
.bcn-forecast-method__total {
  color: var(--color-content-default-secondary);
  margin: 0;
  padding-block-end: var(--spacing-200);
}
.bcn-forecast-method__amount {
  color: var(--color-content-default);
  font-weight: var(--typography-font-weight-semibold);
  font-variant-numeric: tabular-nums;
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
.esa-card__body {
  padding: var(--_card-padding);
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
.switcher {
  --gap: var(--spacing-400, 1rem);
  --switcher-threshold: 32rem;
  flex-wrap: wrap;
  display: flex;
}
.switcher > * {
  flex-grow: 1;
  flex-basis: calc((var(--switcher-threshold) - 100%) * 999);
}
.switcher {
  gap: var(--gap);
}
```

## Tokens

| Token | Value | Tier |
|---|---|---|
| `--border-width-default` | `1px` | semantic |
| `--card-bg` | `#fcfcfc` | component |
| `--card-border-color` | `#dcdcdc` | component |
| `--card-header-bg` | `transparent` | component |
| `--color-background-brand` | `#005862` | semantic |
| `--color-background-elevation-raised` | `#fcfcfc` | semantic |
| `--color-background-elevation-sunken` | `#efefef` | semantic |
| `--color-background-utility-success` | `#2e7571` | semantic |
| `--color-background-utility-success-muted` | `#e6f6eb` | semantic |
| `--color-border-default` | `#dcdcdc` | semantic |
| `--color-border-default-focus` | `#3e9b4f` | semantic |
| `--color-border-default-strong` | `#bdbdbd` | semantic |
| `--color-border-default-subtle` | `#efefef` | semantic |
| `--color-border-utility-success` | `#adddc0` | semantic |
| `--color-content-default` | `#3d3d3d` | semantic |
| `--color-content-default-knockout` | `#fcfcfc` | semantic |
| `--color-content-default-secondary` | `#525252` | semantic |
| `--gap` | `3rem` | component |
| `--radius-md` | `.25rem` | semantic |
| `--spacing-050` | `.125rem` | primitive |
| `--spacing-100` | `.25rem` | primitive |
| `--spacing-200` | `.5rem` | primitive |
| `--spacing-300` | `.75rem` | primitive |
| `--spacing-400` | `1rem` | primitive |
| `--spacing-500` | `1.5rem` | primitive |
| `--typography-body-md-font-family` | `"DM Sans", sans-serif` | semantic |
| `--typography-body-md-font-size` | `clamp(.75rem, .66rem + .44vw, .9375rem)` | semantic |
| `--typography-body-md-font-weight` | `400` | semantic |
| `--typography-body-md-letter-spacing` | `.01em` | semantic |
| `--typography-body-md-line-height` | `1.6` | semantic |
| `--typography-body-sm-font-family` | `"DM Sans", sans-serif` | semantic |
| `--typography-body-sm-font-size` | `clamp(.6875rem, .61rem + .38vw, .875rem)` | semantic |
| `--typography-body-sm-font-weight` | `400` | semantic |
| `--typography-body-sm-letter-spacing` | `.01em` | semantic |
| `--typography-body-sm-line-height` | `1.6` | semantic |
| `--typography-font-weight-semibold` | `550` | semantic |
| `--typography-label-md-font-size` | `clamp(.75rem, .66rem + .44vw, .9375rem)` | semantic |
| `--typography-label-md-strong-font-family` | `"DM Sans", sans-serif` | semantic |
| `--typography-label-md-strong-font-size` | `clamp(.75rem, .66rem + .44vw, .9375rem)` | semantic |
| `--typography-label-md-strong-font-weight` | `550` | semantic |
| `--typography-label-md-strong-letter-spacing` | `.01em` | semantic |
| `--typography-label-md-strong-line-height` | `1.6` | semantic |
| `--typography-label-sm-font-size` | `clamp(.6875rem, .61rem + .38vw, .875rem)` | semantic |
| `--typography-title-sm-strong-font-family` | `"DM Sans", sans-serif` | semantic |
| `--typography-title-sm-strong-font-size` | `clamp(.8125rem, .71rem + .5vw, 1.0625rem)` | semantic |
| `--typography-title-sm-strong-font-weight` | `550` | semantic |
| `--typography-title-sm-strong-letter-spacing` | `.01em` | semantic |
| `--typography-title-sm-strong-line-height` | `1.6` | semantic |
