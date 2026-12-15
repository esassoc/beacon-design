# Cost lines

Invoice review · source prototype: https://esassoc.github.io/beacon-design/prototypes/program-budget/invoices/HDR-3137/

![Cost lines, desktop](https://esassoc.github.io/beacon-design/handoff/prototypes-program-budget-invoices-HDR-3137/claude/cost-lines.desktop.png)

Phone width: https://esassoc.github.io/beacon-design/handoff/prototypes-program-budget-invoices-HDR-3137/claude/cost-lines.phone.png

Every cost line with its suggested discipline, agency, program and cost category, and the confidence behind each.

## Key decisions

- A line the AI could not decide shows its candidates; the reviewer picks one or splits the amount between them.
- Splits must add up to the line amount before they can be saved.

## Gotchas

- Edits save in the browser only.
- The copy says a changed suggestion teaches the AI for that contractor; the prototype does not model that learning.

## Components

- `bcn-cl` (spoke) · `src/components/bcn/BcnCostLines.astro`
- `bcn-clr` (spoke) · `src/components/bcn/BcnCostLineRow.astro`
- `esa-badge` (hub) · `packages/ecology/src/components/esa-badge.astro` → use `ui-badge` in the Beacon app
- `esa-button` (hub) · `packages/ecology/src/components/esa-button.astro` → use `ui-button` in the Beacon app
- `esa-card` (hub) · `packages/ecology/src/components/esa-card.astro`
- `esa-collapsible` (hub) · `packages/ecology/src/components/esa-collapsible.astro` → use `ui-collapsible` in the Beacon app
- `esa-dialog` (hub) · `packages/ecology/src/components/esa-dialog.ts`
- `esa-icon` (hub) · `packages/ecology/src/components/esa-icon.astro`
- `esa-select` (hub) · `packages/ecology/src/components/esa-select.ts`
- `esa-switch-toggle` (hub) · `packages/ecology/src/components/esa-switch-toggle.ts`
- `esa-text-field` (hub) · `packages/ecology/src/components/esa-text-field.ts`

## Markup

_20 repeated elements are collapsed in the markup below; the comments say where._

```html
<section class="bcn-cl" data-bcn-cl="HDR-3137" aria-labelledby="bcn-cl-title-HDR-3137">
  <div class="esa-card esa-card--padding-none">
    <div class="esa-card__header typography-title-sm-strong">
      <div class="repel bcn-cl__head" data-gap="md">
        <div>
          <h2 class="bcn-cl__title typography-title-sm-strong" id="bcn-cl-title-HDR-3137">
            Cost lines
          </h2>
          <p class="bcn-cl__sub typography-body-sm">
            Check each suggestion. Change any field and the AI learns your choice for this
            contractor.
          </p>
        </div>
        <span
          class="esa-button esa-button--variant-ai esa-button--appearance-outline esa-button--sm"
          ><button
            class="esa-button__native typography-microcopy-xs"
            type="button"
            data-cl-rerun="true"
          >
            <span class="esa-button__label">Re-run AI</span>
          </button></span
        >
      </div>
    </div>
    <div class="esa-card__body typography-body-md">
      <div class="bcn-cl__rows">
        <div
          class="bcn-clr stack"
          data-gap="sm"
          role="group"
          aria-labelledby="bcn-clr-HDR-3137-1"
          data-cl-row="1"
          data-state="ai"
        >
          <div class="repel bcn-clr__head" data-gap="sm">
            <p class="cluster bcn-clr__title" data-gap="sm">
              <span class="bcn-clr__no typography-label-md">1</span
              ><span class="typography-label-md-strong" id="bcn-clr-HDR-3137-1"
                >Geotechnical engineer – labor, 142.5 hrs</span
              >
            </p>
            <div class="cluster" data-gap="md">
              <span data-cl-badge=""
                ><span
                  class="esa-badge esa-badge--neutral esa-badge--sm typography-microcopy-xs-strong"
                  ><span class="esa-badge__text">AI suggested · 98%</span></span
                ></span
              ><span class="bcn-clr__amount typography-label-md-strong">$28,640.00</span>
            </div>
          </div>
          <div class="grid bcn-clr__fields" data-gap="sm">
            <esa-select
              data-cl-field="disciplineId"
              label="Discipline"
              size="md"
              placeholder="Choose discipline"
              data-opts='[{"value":"plm","label":"Planning &amp; management"},{"value":"env","label":"Environmental &amp; permitting"},{"value":"hyd","label":"Hydraulic modeling"},{"value":"geo","label":"Geotechnical"},{"value":"lvw","label":"Levee &amp; weir design"},{"value":"pmp","label":"Pump station design"}]'
            ></esa-select
            ><esa-select
              data-cl-field="agencyId"
              label="Agency"
              size="md"
              data-opts='[{"value":"dwr","label":"DWR"},{"value":"safca","label":"SAFCA"},{"value":"cvfpb","label":"CVFPB"},{"value":"usace","label":"USACE"}]'
            ></esa-select
            ><!-- …and 3 more like this (<esa-select>) -->
          </div>
          <esa-switch-toggle
            data-cl-credit="true"
            size="sm"
            label="Creditable toward work in kind"
            checked=""
            label-position="after"
          ></esa-switch-toggle>
        </div>
        <div
          class="bcn-clr stack"
          data-gap="sm"
          role="group"
          aria-labelledby="bcn-clr-HDR-3137-2"
          data-cl-row="2"
          data-state="ai"
        >
          <div class="repel bcn-clr__head" data-gap="sm">
            <p class="cluster bcn-clr__title" data-gap="sm">
              <span class="bcn-clr__no typography-label-md">2</span
              ><span class="typography-label-md-strong" id="bcn-clr-HDR-3137-2"
                >Pump station design – senior engineer, 96 hrs</span
              >
            </p>
            <div class="cluster" data-gap="md">
              <span data-cl-badge=""
                ><span
                  class="esa-badge esa-badge--neutral esa-badge--sm typography-microcopy-xs-strong"
                  ><span class="esa-badge__text">AI suggested · 97%</span></span
                ></span
              ><span class="bcn-clr__amount typography-label-md-strong">$21,312.00</span>
            </div>
          </div>
          <div class="grid bcn-clr__fields" data-gap="sm">
            <esa-select
              data-cl-field="disciplineId"
              label="Discipline"
              size="md"
              placeholder="Choose discipline"
              data-opts='[{"value":"plm","label":"Planning &amp; management"},{"value":"env","label":"Environmental &amp; permitting"},{"value":"hyd","label":"Hydraulic modeling"},{"value":"geo","label":"Geotechnical"},{"value":"lvw","label":"Levee &amp; weir design"},{"value":"pmp","label":"Pump station design"}]'
            ></esa-select
            ><esa-select
              data-cl-field="agencyId"
              label="Agency"
              size="md"
              data-opts='[{"value":"dwr","label":"DWR"},{"value":"safca","label":"SAFCA"},{"value":"cvfpb","label":"CVFPB"},{"value":"usace","label":"USACE"}]'
            ></esa-select
            ><!-- …and 3 more like this (<esa-select>) -->
          </div>
          <esa-switch-toggle
            data-cl-credit="true"
            size="sm"
            label="Creditable toward work in kind"
            checked=""
            label-position="after"
          ></esa-switch-toggle>
        </div>
        <!-- …and 3 more like this (<div class="bcn-clr stack">) -->
        <div
          class="bcn-cl__more"
          data-cl-more=""
          data-show="Show 7 more lines (all AI suggested, 90% confidence or higher)"
          data-hide="Hide 7 more lines (all AI suggested, 90% confidence or higher)"
        >
          <details class="esa-collapsible esa-collapsible--flush">
            <summary class="esa-collapsible__summary typography-label-sm-strong">
              <span class="esa-collapsible__title"
                >Show 7 more lines (all AI suggested, 90% confidence or higher)</span
              >
            </summary>
            <div class="esa-collapsible__body typography-body-md">
              <div
                class="bcn-clr stack"
                data-gap="sm"
                role="group"
                aria-labelledby="bcn-clr-HDR-3137-6"
                data-cl-row="6"
                data-state="ai"
              >
                <div class="repel bcn-clr__head" data-gap="sm">
                  <p class="cluster bcn-clr__title" data-gap="sm">
                    <span class="bcn-clr__no typography-label-md">6</span
                    ><span class="typography-label-md-strong" id="bcn-clr-HDR-3137-6"
                      >Levee &amp; weir design – project engineer, 38 hrs</span
                    >
                  </p>
                  <div class="cluster" data-gap="md">
                    <span data-cl-badge=""
                      ><span
                        class="esa-badge esa-badge--neutral esa-badge--sm typography-microcopy-xs-strong"
                        ><span class="esa-badge__text">AI suggested · 96%</span></span
                      ></span
                    ><span class="bcn-clr__amount typography-label-md-strong">$6,346.00</span>
                  </div>
                </div>
                <div class="grid bcn-clr__fields" data-gap="sm">
                  <esa-select
                    data-cl-field="disciplineId"
                    label="Discipline"
                    size="md"
                    placeholder="Choose discipline"
                    data-opts='[{"value":"plm","label":"Planning &amp; management"},{"value":"env","label":"Environmental &amp; permitting"},{"value":"hyd","label":"Hydraulic modeling"},{"value":"geo","label":"Geotechnical"},{"value":"lvw","label":"Levee &amp; weir design"},{"value":"pmp","label":"Pump station design"}]'
                  ></esa-select
                  ><esa-select
                    data-cl-field="agencyId"
                    label="Agency"
                    size="md"
                    data-opts='[{"value":"dwr","label":"DWR"},{"value":"safca","label":"SAFCA"},{"value":"cvfpb","label":"CVFPB"},{"value":"usace","label":"USACE"}]'
                  ></esa-select
                  ><!-- …and 3 more like this (<esa-select>) -->
                </div>
                <esa-switch-toggle
                  data-cl-credit="true"
                  size="sm"
                  label="Creditable toward work in kind"
                  checked=""
                  label-position="after"
                ></esa-switch-toggle>
              </div>
              <div
                class="bcn-clr stack"
                data-gap="sm"
                role="group"
                aria-labelledby="bcn-clr-HDR-3137-7"
                data-cl-row="7"
                data-state="ai"
              >
                <div class="repel bcn-clr__head" data-gap="sm">
                  <p class="cluster bcn-clr__title" data-gap="sm">
                    <span class="bcn-clr__no typography-label-md">7</span
                    ><span class="typography-label-md-strong" id="bcn-clr-HDR-3137-7"
                      >Project management – 22 hrs</span
                    >
                  </p>
                  <div class="cluster" data-gap="md">
                    <span data-cl-badge=""
                      ><span
                        class="esa-badge esa-badge--neutral esa-badge--sm typography-microcopy-xs-strong"
                        ><span class="esa-badge__text">AI suggested · 98%</span></span
                      ></span
                    ><span class="bcn-clr__amount typography-label-md-strong">$4,180.00</span>
                  </div>
                </div>
                <div class="grid bcn-clr__fields" data-gap="sm">
                  <esa-select
                    data-cl-field="disciplineId"
                    label="Discipline"
                    size="md"
                    placeholder="Choose discipline"
                    data-opts='[{"value":"plm","label":"Planning &amp; management"},{"value":"env","label":"Environmental &amp; permitting"},{"value":"hyd","label":"Hydraulic modeling"},{"value":"geo","label":"Geotechnical"},{"value":"lvw","label":"Levee &amp; weir design"},{"value":"pmp","label":"Pump station design"}]'
                  ></esa-select
                  ><esa-select
                    data-cl-field="agencyId"
                    label="Agency"
                    size="md"
                    data-opts='[{"value":"dwr","label":"DWR"},{"value":"safca","label":"SAFCA"},{"value":"cvfpb","label":"CVFPB"},{"value":"usace","label":"USACE"}]'
                  ></esa-select
                  ><!-- …and 3 more like this (<esa-select>) -->
                </div>
                <esa-switch-toggle
                  data-cl-credit="true"
                  size="sm"
                  label="Creditable toward work in kind"
                  checked=""
                  label-position="after"
                ></esa-switch-toggle>
              </div>
              <!-- …and 5 more like this (<div class="bcn-clr stack">) -->
            </div>
          </details>
        </div>
      </div>
      <div class="repel bcn-cl__strip typography-body-sm" data-gap="sm" data-tone="success">
        <span class="cluster bcn-cl__strip-total" data-gap="xs"
          ><span class="esa-icon esa-icon--sm" aria-hidden="true"
            ><svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              focusable="false"
            >
              <path d="M20 6 9 17l-5-5"></path></svg></span
          ><span data-cl-total="">Line total $98,412.50 matches the invoice total.</span></span
        ><span class="bcn-cl__count" data-cl-count=""
          >12 lines · 1 to decide · $96,981.00 creditable</span
        >
      </div>
    </div>
  </div>
  <esa-dialog data-cl-split-dialog="true" heading="Split line" size="md"
    ><div class="stack" data-gap="md">
      <p class="bcn-cl__split-line typography-body-md" data-split-line=""></p>
      <div class="grid bcn-cl__part" data-gap="sm" role="group" aria-label="Part 1">
        <esa-select
          data-split-d="0"
          label="Discipline"
          size="md"
          placeholder="Choose discipline"
        ></esa-select
        ><esa-text-field
          data-split-a="0"
          label="Amount"
          size="md"
          prefix="$"
          inputmode="decimal"
          autocomplete="off"
        ></esa-text-field>
      </div>
      <div class="grid bcn-cl__part" data-gap="sm" role="group" aria-label="Part 2">
        <esa-select
          data-split-d="1"
          label="Discipline"
          size="md"
          placeholder="Choose discipline"
        ></esa-select
        ><esa-text-field
          data-split-a="1"
          label="Amount"
          size="md"
          prefix="$"
          inputmode="decimal"
          autocomplete="off"
        ></esa-text-field>
      </div>
    </div>
    <div slot="footer" class="cluster bcn-cl__footer" data-gap="sm">
      <span
        class="esa-button esa-button--variant-primary esa-button--appearance-fill esa-button--md"
        ><button
          class="esa-button__native typography-microcopy-md"
          type="button"
          data-split-save="true"
        >
          <span class="esa-button__label">Split</span>
        </button></span
      ><span
        class="esa-button esa-button--variant-ghost esa-button--appearance-outline esa-button--md"
        ><button
          class="esa-button__native typography-microcopy-md"
          type="button"
          data-split-cancel="true"
        >
          <span class="esa-button__label">Cancel</span>
        </button></span
      >
    </div></esa-dialog
  >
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
.bcn-ifp__file .esa-icon {
  color: var(--color-content-default-secondary);
  flex: none;
  margin-block-start: var(--spacing-050);
}
.bcn-clr {
  padding: var(--spacing-400);
  border-block-start: var(--border-width-default, 1px) solid var(--color-border-default-subtle);
}
.bcn-clr[data-state="undecided"] {
  background: var(--color-background-utility-danger-subtle);
}
.bcn-clr [hidden] {
  display: none;
}
.bcn-clr__head {
  align-items: baseline;
}
.bcn-clr__title {
  flex-wrap: nowrap;
  align-items: baseline;
  margin: 0;
}
.bcn-clr__no {
  color: var(--color-content-default-secondary);
  font-variant-numeric: tabular-nums;
}
.bcn-clr__amount {
  font-variant-numeric: tabular-nums;
}
.bcn-clr__fields {
  --grid-min: 9.5rem;
}
.bcn-clr__note {
  gap: var(--spacing-200);
  padding: var(--spacing-200) var(--spacing-300);
  background: var(--color-background-elevation-raised);
  border: var(--border-width-default, 1px) solid var(--color-border-default-subtle);
  border-radius: var(--radius-sm);
  align-items: start;
  display: flex;
}
.bcn-clr__note .esa-icon {
  color: var(--color-content-ai);
  flex: none;
  margin-block-start: var(--spacing-050);
}
.bcn-clr__note p,
.bcn-clr__split p {
  color: var(--color-content-default);
  margin: 0;
}
.bcn-cl__head {
  inline-size: 100%;
  padding-inline: var(--spacing-400);
  align-items: start;
}
.bcn-cl__title,
.bcn-cl__sub,
.bcn-cl__split-line {
  margin: 0;
}
.bcn-cl__sub {
  color: var(--color-content-default-secondary);
}
.bcn-cl__rows > .bcn-clr:first-child {
  border-block-start: none;
}
.bcn-cl__more {
  padding-inline: var(--spacing-400);
  border-block-start: var(--border-width-default, 1px) solid var(--color-border-default-subtle);
}
.bcn-cl__more .bcn-clr {
  padding-inline: 0;
}
.bcn-cl__strip {
  padding: var(--spacing-300) var(--spacing-400);
  border-block-start: var(--border-width-default, 1px) solid var(--color-border-default-subtle);
}
.bcn-cl__strip[data-tone="success"] {
  background: var(--color-background-utility-success-subtle);
}
.bcn-cl__strip[data-tone="success"] .bcn-cl__strip-total {
  color: var(--color-content-success);
}
.bcn-cl__strip[data-tone="warning"] {
  background: var(--color-background-utility-warning-subtle);
}
.bcn-cl__strip-total {
  flex-wrap: nowrap;
}
.bcn-cl__strip-total .esa-icon {
  flex: none;
}
.bcn-cl__count {
  color: var(--color-content-default-secondary);
  font-variant-numeric: tabular-nums;
}
.bcn-cl__part {
  --grid-min: 12rem;
}
.bcn-cl__footer {
  justify-content: end;
  inline-size: 100%;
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
.esa-button--variant-secondary {
  --_accent: var(--color-background-brand-muted);
  --_accent-hover: var(--color-background-brand-muted-hover);
  --_on: var(--color-content-on-brand-muted, var(--color-content-default));
  --_accent-text: var(--color-content-brand);
  --_accent-border: var(--color-border-default-strong, #bbb);
}
.esa-button--variant-ai {
  --_accent: var(--color-background-ai);
  --_accent-hover: var(--color-background-ai-hover);
  --_accent-text: var(--color-content-ai);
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
.esa-card--padding-none {
  --_card-padding: 0;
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
.esa-card__body {
  padding: var(--_card-padding);
}
.bcn-key-value__key .esa-icon {
  color: var(--color-content-default-tertiary);
}
.bcn-file-preview__page .esa-icon {
  color: var(--color-content-default-secondary);
}
.esa-collapsible {
  border: var(--border-width-default, 1px) solid var(--color-border-default, #cecece);
  border-radius: var(--radius-md, 0.5rem);
  background: var(--color-background-elevation-raised, #fcfcfc);
}
.esa-collapsible--flush {
  background: 0 0;
  border: none;
  border-radius: 0;
}
.esa-collapsible--flush > .esa-collapsible__summary,
.esa-collapsible--flush > .esa-collapsible__body {
  padding-inline: 0;
}
.esa-collapsible__summary {
  align-items: center;
  gap: var(--spacing-200, 0.5rem);
  padding: var(--spacing-300, 0.75rem) var(--spacing-400, 1rem);
  color: var(--color-content-default, #202020);
  cursor: pointer;
  list-style: none;
  display: flex;
}
.esa-collapsible__summary::-webkit-details-marker {
  display: none;
}
.esa-collapsible__summary:after {
  content: "";
  border-right: 2px solid var(--color-content-default-secondary, #646464);
  border-bottom: 2px solid var(--color-content-default-secondary, #646464);
  width: 8px;
  height: 8px;
  margin-left: auto;
  transition: transform 0.15s;
  transform: rotate(-45deg);
}
.esa-collapsible[open] > .esa-collapsible__summary:after {
  transform: rotate(45deg);
}
.esa-collapsible__summary .esa-icon {
  color: var(--color-content-default-secondary, #646464);
  flex-shrink: 0;
}
.esa-collapsible__body {
  gap: var(--spacing-400, 1rem);
  padding: 0 var(--spacing-400, 1rem) var(--spacing-400, 1rem);
  flex-direction: column;
  display: flex;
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
.esa-icon svg {
  width: var(--_icon-size);
  height: var(--_icon-size);
  display: block;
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
.esa-badge--sm {
  --_badge-padding-y: var(--spacing-100, 0.25rem);
  --_badge-padding-x: var(--spacing-150, 0.375rem);
}
.esa-badge--danger {
  --_badge-bg: var(--color-background-utility-danger-muted, #feebec);
  --_badge-text: var(--color-content-utility-danger, #ce2c31);
  --_badge-border: var(--color-border-utility-danger, #fdbdbe);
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
.esa-badge--dot.esa-badge--danger {
  --_badge-bg: var(--color-background-utility-danger-hover, #dc3e42);
}
@media (forced-colors: active) {
  .esa-badge {
    border: 1px solid canvastext;
  }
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
.grid {
  --gap: var(--spacing-400, 1rem);
  --grid-min: 16rem;
  gap: var(--gap);
  grid-template-columns: repeat(auto-fit, minmax(min(var(--grid-min), 100%), 1fr));
  display: grid;
}
```

## Tokens

| Token | Value | Tier |
|---|---|---|
| `--badge-bg` | `#fcfcfc` | component |
| `--badge-border-color` | `#dcdcdc` | component |
| `--badge-text-color` | `#525252` | component |
| `--border-width-default` | `1px` | semantic |
| `--button-chrome-bg-hover` | `color-mix(in srgb, currentColor 14%, transparent)` | component |
| `--button-radius-md` | `.25rem` | component |
| `--button-radius-sm` | `.25rem` | component |
| `--card-bg` | `#fcfcfc` | component |
| `--card-border-color` | `#dcdcdc` | component |
| `--card-header-bg` | `transparent` | component |
| `--color-background-ai` | `#699cc6` | semantic |
| `--color-background-ai-hover` | `#4c75a9` | semantic |
| `--color-background-brand` | `#005862` | semantic |
| `--color-background-brand-hover` | `#00474f` | semantic |
| `--color-background-brand-muted` | `#eef5f4` | semantic |
| `--color-background-brand-muted-hover` | `#b9d6d2` | semantic |
| `--color-background-elevation-raised` | `#fcfcfc` | semantic |
| `--color-background-elevation-sunken` | `#efefef` | semantic |
| `--color-background-utility-danger-hover` | `#641723` | semantic |
| `--color-background-utility-danger-muted` | `#feebec` | semantic |
| `--color-background-utility-danger-subtle` | `#fffcfc` | semantic |
| `--color-background-utility-success-subtle` | `#fbfefc` | semantic |
| `--color-background-utility-warning-subtle` | `#fefdfb` | semantic |
| `--color-border-default` | `#dcdcdc` | semantic |
| `--color-border-default-strong` | `#bdbdbd` | semantic |
| `--color-border-default-subtle` | `#efefef` | semantic |
| `--color-border-utility-danger` | `#fdbdbe` | semantic |
| `--color-content-ai` | `#7d5e54` | semantic |
| `--color-content-brand` | `#005862` | semantic |
| `--color-content-default` | `#3d3d3d` | semantic |
| `--color-content-default-knockout` | `#fcfcfc` | semantic |
| `--color-content-default-secondary` | `#525252` | semantic |
| `--color-content-default-tertiary` | `#656565` | semantic |
| `--color-content-on-brand-muted` | `#203c25` | semantic |
| `--color-content-success` | `#218358` | component |
| `--color-content-utility-danger` | `#ce2c31` | semantic |
| `--focus-ring-color` | `#3e9b4f` | component |
| `--focus-ring-offset` | `2px` | component |
| `--focus-ring-width` | `2px` | component |
| `--gap` | `1.5rem` | component |
| `--icon-size-md` | `20px` | primitive |
| `--icon-size-sm` | `16px` | primitive |
| `--radius-chip` | `.25rem` | semantic |
| `--radius-md` | `.25rem` | semantic |
| `--radius-sm` | `.25rem` | semantic |
| `--spacing-050` | `.125rem` | primitive |
| `--spacing-100` | `.25rem` | primitive |
| `--spacing-150` | `.375rem` | primitive |
| `--spacing-200` | `.5rem` | primitive |
| `--spacing-250` | `.625rem` | primitive |
| `--spacing-300` | `.75rem` | primitive |
| `--spacing-400` | `1rem` | primitive |
| `--spacing-500` | `1.5rem` | primitive |
| `--transition-fast` | `.15s ease` | semantic |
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
| `--typography-label-md-font-family` | `"DM Sans", sans-serif` | semantic |
| `--typography-label-md-font-size` | `clamp(.75rem, .66rem + .44vw, .9375rem)` | semantic |
| `--typography-label-md-font-weight` | `500` | semantic |
| `--typography-label-md-letter-spacing` | `.01em` | semantic |
| `--typography-label-md-line-height` | `1.6` | semantic |
| `--typography-label-md-strong-font-family` | `"DM Sans", sans-serif` | semantic |
| `--typography-label-md-strong-font-size` | `clamp(.75rem, .66rem + .44vw, .9375rem)` | semantic |
| `--typography-label-md-strong-font-weight` | `550` | semantic |
| `--typography-label-md-strong-letter-spacing` | `.01em` | semantic |
| `--typography-label-md-strong-line-height` | `1.6` | semantic |
| `--typography-label-sm-font-size` | `clamp(.6875rem, .61rem + .38vw, .875rem)` | semantic |
| `--typography-label-sm-strong-font-family` | `"DM Sans", sans-serif` | semantic |
| `--typography-label-sm-strong-font-size` | `clamp(.6875rem, .61rem + .38vw, .875rem)` | semantic |
| `--typography-label-sm-strong-font-weight` | `550` | semantic |
| `--typography-label-sm-strong-letter-spacing` | `.01em` | semantic |
| `--typography-label-sm-strong-line-height` | `1.6` | semantic |
| `--typography-microcopy-md-font-family` | `"DM Sans", sans-serif` | semantic |
| `--typography-microcopy-md-font-size` | `clamp(.75rem, .66rem + .44vw, .9375rem)` | semantic |
| `--typography-microcopy-md-font-weight` | `500` | semantic |
| `--typography-microcopy-md-letter-spacing` | `.01em` | semantic |
| `--typography-microcopy-md-line-height` | `1` | semantic |
| `--typography-microcopy-xs-font-family` | `"DM Sans", sans-serif` | semantic |
| `--typography-microcopy-xs-font-size` | `clamp(.625rem, .56rem + .32vw, .75rem)` | semantic |
| `--typography-microcopy-xs-font-weight` | `500` | semantic |
| `--typography-microcopy-xs-letter-spacing` | `.01em` | semantic |
| `--typography-microcopy-xs-line-height` | `1` | semantic |
| `--typography-microcopy-xs-strong-font-family` | `"DM Sans", sans-serif` | semantic |
| `--typography-microcopy-xs-strong-font-size` | `clamp(.625rem, .56rem + .32vw, .75rem)` | semantic |
| `--typography-microcopy-xs-strong-font-weight` | `550` | semantic |
| `--typography-microcopy-xs-strong-letter-spacing` | `.01em` | semantic |
| `--typography-microcopy-xs-strong-line-height` | `1` | semantic |
| `--typography-title-sm-strong-font-family` | `"DM Sans", sans-serif` | semantic |
| `--typography-title-sm-strong-font-size` | `clamp(.8125rem, .71rem + .5vw, 1.0625rem)` | semantic |
| `--typography-title-sm-strong-font-weight` | `550` | semantic |
| `--typography-title-sm-strong-letter-spacing` | `.01em` | semantic |
| `--typography-title-sm-strong-line-height` | `1.6` | semantic |
