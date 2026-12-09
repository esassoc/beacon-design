# Pe

Permit · source prototype: https://esassoc.github.io/beacon-design/prototypes/permits/permits/cc1-cao/

## Components

- `bcn-pe` (spoke) · `src/components/bcn/BcnPermitEditor.astro`
- `esa-button` (hub) · `packages/ecology/src/components/esa-button.astro` → use `ui-button` in the Beacon app
- `esa-checkbox` (hub) · `packages/ecology/src/components/esa-checkbox.ts`
- `esa-date-picker` (hub) · `packages/ecology/src/components/esa-date-picker.ts`
- `esa-file-list` (hub) · `packages/ecology/src/components/esa-file-list.ts`
- `esa-file-upload` (hub) · `packages/ecology/src/components/esa-file-upload.ts`
- `esa-icon` (hub) · `packages/ecology/src/components/esa-icon.astro`
- `esa-radio-group` (hub) · `packages/ecology/src/components/esa-radio-group.ts`
- `esa-select` (hub) · `packages/ecology/src/components/esa-select.ts`
- `esa-side-dialog` (hub) · `packages/ecology/src/components/esa-side-dialog.ts`
- `esa-text-field` (hub) · `packages/ecology/src/components/esa-text-field.ts`
- `esa-textarea` (hub) · `packages/ecology/src/components/esa-textarea.ts`

## Markup

_3 repeated elements are collapsed in the markup below; the comments say where._

```html
<div
  class="bcn-pe"
  id="bcn-pe-cc1-cao"
  data-config='{"projectId":"coal-creek-fish-passage","permitId":"cc1-cao","name":"Critical Areas Land Use Permit","typeId":"critical-a… [476 characters]'
>
  <esa-side-dialog
    class="bcn-pe__dialog"
    data-pe-drawer="status"
    heading="Change status"
    size="lg"
    position="right"
    ><div class="stack" data-gap="lg">
      <div data-pe="status"></div>
      <esa-date-picker
        data-pe="status-date"
        label="Date of change"
        size="md"
        required="true"
      ></esa-date-picker>
      <div data-pe="expires-field" hidden="">
        <esa-date-picker data-pe="expires" label="Expires" size="md"></esa-date-picker>
      </div>
      <esa-textarea
        data-pe="status-note"
        label="Note"
        rows="3"
        auto-resize=""
        max-rows="6"
        size="md"
      ></esa-textarea>
    </div>
    <div slot="footer" class="cluster" data-gap="sm" data-justify="end">
      <span
        class="esa-button esa-button--variant-primary esa-button--appearance-fill esa-button--md"
        ><button
          class="esa-button__native typography-microcopy-md"
          type="button"
          data-pe-save="status"
        >
          <span class="esa-button__label">Save</span>
        </button></span
      ><span
        class="esa-button esa-button--variant-ghost esa-button--appearance-outline esa-button--md"
        ><button
          class="esa-button__native typography-microcopy-md"
          type="button"
          data-pe-cancel="status"
        >
          <span class="esa-button__label">Cancel</span>
        </button></span
      >
    </div></esa-side-dialog
  ><esa-side-dialog
    class="bcn-pe__dialog"
    data-pe-drawer="details"
    heading="Edit details"
    size="lg"
    position="right"
    ><div class="stack" data-gap="lg">
      <esa-text-field
        data-pe="name"
        label="Permit name"
        size="md"
        required=""
        autocomplete="off"
      ></esa-text-field
      ><esa-select
        data-pe="agency"
        label="Agency"
        size="md"
        options='[{"value":"usace-nws","label":"USACE Seattle District"},{"value":"wdfw","label":"WDFW"},{"value":"ecology","label":"Dept… [801 characters]'
      ></esa-select
      ><esa-text-field
        data-pe="agency-ref"
        label="Agency reference no."
        size="md"
        autocomplete="off"
      ></esa-text-field
      ><esa-select
        data-pe="applies-to"
        label="Applies to"
        size="md"
        options='[{"value":"","label":"Project-wide"},{"value":"cc-se60","label":"SE 60th St culvert"},{"value":"cc-newport","label":"Newport Way crossing"}]'
      ></esa-select
      ><esa-select
        data-pe="assignee"
        label="Assigned to"
        size="md"
        options='[{"value":"Maya Okafor","label":"Maya Okafor"},{"value":"Daniel Reyes","label":"Daniel Reyes"},{"value":"Priya Natarajan","label":"Priya Natarajan"},{"value":"Tom Lindqvist","label":"Tom Lindqvist"},{"value":"Grace Huang","label":"Grace Huang"},{"value":"Sam Whitford","label":"Sam Whitford"}]'
      ></esa-select
      ><esa-textarea
        data-pe="trigger"
        label="Trigger"
        rows="3"
        auto-resize=""
        max-rows="6"
        size="md"
      ></esa-textarea
      ><esa-radio-group
        data-pe="conditions"
        label="Has conditions"
        size="md"
        orientation="horizontal"
        options='[{"value":"yes","label":"Yes"},{"value":"no","label":"No"},{"value":"unknown","label":"Not yet known"}]'
      ></esa-radio-group>
    </div>
    <div slot="footer" class="cluster" data-gap="sm" data-justify="end">
      <span
        class="esa-button esa-button--variant-primary esa-button--appearance-fill esa-button--md"
        ><button
          class="esa-button__native typography-microcopy-md"
          type="button"
          data-pe-save="details"
        >
          <span class="esa-button__label">Save</span>
        </button></span
      ><span
        class="esa-button esa-button--variant-ghost esa-button--appearance-outline esa-button--md"
        ><button
          class="esa-button__native typography-microcopy-md"
          type="button"
          data-pe-cancel="details"
        >
          <span class="esa-button__label">Cancel</span>
        </button></span
      >
    </div></esa-side-dialog
  ><!-- …and 3 more like this (<esa-side-dialog class="bcn-pe__dialog">) --><!-- Runtime parts, cloned by the controller (clones keep this component's scoped CSS). --><template
    data-pe-tpl="status"
    ><div class="bcn-status-select" data-value="–" data-astro-cid-wqef4jws="">
      <span class="bcn-status-select__label" data-astro-cid-wqef4jws="">Status</span>
      <div class="bcn-status-select__dd" data-astro-cid-wqef4jws="">
        <button
          type="button"
          class="bcn-status-select__trigger"
          aria-haspopup="listbox"
          aria-expanded="false"
          data-astro-cid-wqef4jws=""
        >
          <span
            class="bcn-status-select__dot bcn-status-select__dot--trigger"
            style="background: transparent"
            data-astro-cid-wqef4jws=""
          ></span
          ><span class="bcn-status-select__value" data-astro-cid-wqef4jws="">–</span
          ><svg
            class="bcn-status-select__chev"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            data-astro-cid-wqef4jws=""
          >
            <path d="m6 9 6 6 6-6" data-astro-cid-wqef4jws=""></path>
          </svg>
        </button>
        <ul class="bcn-status-select__menu" role="listbox" hidden="" data-astro-cid-wqef4jws="">
          <li
            class="bcn-status-select__opt"
            role="option"
            data-value="–"
            data-label="–"
            data-color="transparent"
            aria-selected="true"
            data-astro-cid-wqef4jws=""
          >
            <span
              class="bcn-status-select__dot"
              style="background: transparent"
              data-astro-cid-wqef4jws=""
            ></span
            >–
          </li>
        </ul>
      </div>
    </div></template
  ><template data-pe-tpl="status-group"
    ><li class="bcn-pe__opt-group" role="group" data-astro-cid-sw77g7ow="">
      <span
        class="bcn-pe__opt-group-label typography-label-sm"
        data-pe-group-label=""
        data-astro-cid-sw77g7ow=""
      ></span>
      <ul
        class="bcn-pe__opt-group-list"
        role="none"
        data-pe-group-list=""
        data-astro-cid-sw77g7ow=""
      ></ul></li
  ></template>
</div>
```

## Styles

```css
.typography-microcopy-md {
  font-family: var(--typography-microcopy-md-font-family);
  font-size: var(--typography-microcopy-md-font-size);
  font-weight: var(--typography-microcopy-md-font-weight);
  line-height: var(--typography-microcopy-md-line-height);
  letter-spacing: var(--typography-microcopy-md-letter-spacing);
}
.bcn-pe [hidden] {
  display: none;
}
.bcn-pe__dialog {
  --side-dialog-width-lg: 32rem;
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
.typography-microcopy-md {
  font-family: var(--typography-microcopy-md-font-family);
  font-size: var(--typography-microcopy-md-font-size);
  font-weight: var(--typography-microcopy-md-font-weight);
  line-height: var(--typography-microcopy-md-line-height);
  letter-spacing: var(--typography-microcopy-md-letter-spacing);
}
.bcn-key-value__key .esa-icon {
  color: var(--color-content-default-tertiary);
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
.esa-icon {
  --_icon-size: var(--icon-size-md, 20px);
  width: var(--_icon-size);
  height: var(--_icon-size);
  color: inherit;
  justify-content: center;
  align-items: center;
  display: inline-flex;
}
.esa-icon--md {
  --_icon-size: var(--icon-size-md, 20px);
}
.esa-icon svg {
  width: var(--_icon-size);
  height: var(--_icon-size);
  display: block;
}
.esa-collapsible__summary .esa-icon {
  color: var(--color-content-default-secondary, #646464);
  flex-shrink: 0;
}
```

## Tokens

| Token | Value | Tier |
|---|---|---|
| `--border-width-default` | `1px` | semantic |
| `--button-chrome-bg-hover` | `color-mix(in srgb, currentColor 14%, transparent)` | component |
| `--button-radius-md` | `.25rem` | component |
| `--color-background-brand` | `#265956` | semantic |
| `--color-background-brand-hover` | `#1d4441` | semantic |
| `--color-background-elevation-raised` | `#fcfcfc` | semantic |
| `--color-background-elevation-sunken` | `#efefef` | semantic |
| `--color-border-default` | `#dcdcdc` | semantic |
| `--color-border-default-strong` | `#bdbdbd` | semantic |
| `--color-content-brand` | `#265956` | semantic |
| `--color-content-default` | `#3d3d3d` | semantic |
| `--color-content-default-knockout` | `#fcfcfc` | semantic |
| `--color-content-default-secondary` | `#525252` | semantic |
| `--color-content-default-tertiary` | `#656565` | semantic |
| `--focus-ring-color` | `#3e9b4f` | component |
| `--focus-ring-offset` | `2px` | component |
| `--focus-ring-width` | `2px` | component |
| `--icon-size-md` | `20px` | primitive |
| `--spacing-200` | `.5rem` | primitive |
| `--spacing-300` | `.75rem` | primitive |
| `--spacing-400` | `1rem` | primitive |
| `--transition-fast` | `.15s ease` | semantic |
| `--typography-microcopy-md-font-family` | `"Public Sans", system-ui, sans-serif` | semantic |
| `--typography-microcopy-md-font-size` | `clamp(.75rem, .66rem + .44vw, .9375rem)` | semantic |
| `--typography-microcopy-md-font-weight` | `500` | semantic |
| `--typography-microcopy-md-letter-spacing` | `.01em` | semantic |
| `--typography-microcopy-md-line-height` | `1` | semantic |
