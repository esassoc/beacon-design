# Coal Creek Fish Passage

Shared status (client view) · source prototype: https://esassoc.github.io/beacon-design/prototypes/permits/shared/coal-creek-fish-passage/

![Coal Creek Fish Passage, desktop](https://esassoc.github.io/beacon-design/handoff/prototypes-permits-shared-coal-creek-fish-passage/claude/coal-creek-fish-passage.desktop.png)

Phone width: https://esassoc.github.io/beacon-design/handoff/prototypes-permits-shared-coal-creek-fish-passage/claude/coal-creek-fish-passage.phone.png

## Markup

```html
<div class="sh__intro stack" data-gap="xs">
  <p class="sh__eyebrow typography-eyebrow">Prepared for Eastside Surface Water Utility</p>
  <h1 class="sh__title typography-heading-lg">Coal Creek Fish Passage</h1>
  <p class="sh__meta typography-body-md">Project 2025-0417 · Status as of Oct 23, 2026</p>
</div>
```

## Styles

```css
.typography-heading-lg {
  font-family: var(--typography-heading-lg-font-family);
  font-size: var(--typography-heading-lg-font-size);
  font-weight: var(--typography-heading-lg-font-weight);
  line-height: var(--typography-heading-lg-line-height);
  letter-spacing: var(--typography-heading-lg-letter-spacing);
}
.typography-body-md {
  font-family: var(--typography-body-md-font-family);
  font-size: var(--typography-body-md-font-size);
  font-weight: var(--typography-body-md-font-weight);
  line-height: var(--typography-body-md-line-height);
  letter-spacing: var(--typography-body-md-letter-spacing);
}
.typography-heading-lg {
  font-family: var(--typography-heading-lg-font-family);
  font-size: var(--typography-heading-lg-font-size);
  font-weight: var(--typography-heading-lg-font-weight);
  line-height: var(--typography-heading-lg-line-height);
  letter-spacing: var(--typography-heading-lg-letter-spacing);
}
.typography-body-md {
  font-family: var(--typography-body-md-font-family);
  font-size: var(--typography-body-md-font-size);
  font-weight: var(--typography-body-md-font-weight);
  line-height: var(--typography-body-md-line-height);
  letter-spacing: var(--typography-body-md-letter-spacing);
}
.typography-eyebrow {
  font-family: var(--typography-eyebrow-sm-font-family);
  font-size: var(--typography-eyebrow-sm-font-size);
  font-weight: var(--typography-eyebrow-sm-font-weight);
  line-height: var(--typography-eyebrow-sm-line-height);
  letter-spacing: var(--typography-eyebrow-sm-letter-spacing);
  text-transform: var(--typography-eyebrow-sm-text-transform);
}
.sh__intro > {
  margin: 0;
}
.sh__eyebrow {
  color: var(--color-content-brand);
}
.sh__meta {
  color: var(--color-content-default-secondary);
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
```

## Tokens

| Token | Value | Tier |
|---|---|---|
| `--color-content-brand` | `#265956` | semantic |
| `--color-content-default-secondary` | `#525252` | semantic |
| `--gap` | `.5rem` | component |
| `--spacing-400` | `1rem` | primitive |
| `--typography-body-md-font-family` | `"Public Sans", system-ui, sans-serif` | semantic |
| `--typography-body-md-font-size` | `clamp(.75rem, .66rem + .44vw, .9375rem)` | semantic |
| `--typography-body-md-font-weight` | `400` | semantic |
| `--typography-body-md-letter-spacing` | `.01em` | semantic |
| `--typography-body-md-line-height` | `1.6` | semantic |
| `--typography-eyebrow-sm-font-family` | `"Public Sans", system-ui, sans-serif` | semantic |
| `--typography-eyebrow-sm-font-size` | `clamp(.5rem, .44rem + .3vw, .625rem)` | semantic |
| `--typography-eyebrow-sm-font-weight` | `550` | semantic |
| `--typography-eyebrow-sm-letter-spacing` | `.06em` | semantic |
| `--typography-eyebrow-sm-line-height` | `1.6` | semantic |
| `--typography-eyebrow-sm-text-transform` | `uppercase` | semantic |
| `--typography-heading-lg-font-family` | `"Public Sans", system-ui, sans-serif` | semantic |
| `--typography-heading-lg-font-size` | `2rem` | semantic |
| `--typography-heading-lg-font-weight` | `700` | semantic |
| `--typography-heading-lg-letter-spacing` | `-.015em` | semantic |
| `--typography-heading-lg-line-height` | `1.15` | semantic |
