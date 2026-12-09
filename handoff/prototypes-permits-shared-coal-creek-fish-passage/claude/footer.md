# Footer

Shared status (client view) · source prototype: https://esassoc.github.io/beacon-design/prototypes/permits/shared/coal-creek-fish-passage/

![Footer, desktop](https://esassoc.github.io/beacon-design/handoff/prototypes-permits-shared-coal-creek-fish-passage/claude/footer.desktop.png)

Phone width: https://esassoc.github.io/beacon-design/handoff/prototypes-permits-shared-coal-creek-fish-passage/claude/footer.phone.png

## Markup

```html
<footer class="sh__foot typography-body-sm">
  <p>Questions about these permits? Contact <strong>Maya Okafor</strong>, ESA project manager.</p>
</footer>
```

## Styles

```css
.typography-body-sm {
  font-family: var(--typography-body-sm-font-family);
  font-size: var(--typography-body-sm-font-size);
  font-weight: var(--typography-body-sm-font-weight);
  line-height: var(--typography-body-sm-line-height);
  letter-spacing: var(--typography-body-sm-letter-spacing);
}
.typography-body-sm {
  font-family: var(--typography-body-sm-font-family);
  font-size: var(--typography-body-sm-font-size);
  font-weight: var(--typography-body-sm-font-weight);
  line-height: var(--typography-body-sm-line-height);
  letter-spacing: var(--typography-body-sm-letter-spacing);
}
.sh__foot {
  justify-content: space-between;
  gap: var(--spacing-200, 0.5rem);
  border-block-start: 1px solid var(--color-border-default);
  color: var(--color-content-default);
  flex-wrap: wrap;
  padding-block-start: var(--spacing-400, 1rem);
  display: flex;
}
.sh__foot p {
  margin: 0;
}
```

## Tokens

| Token | Value | Tier |
|---|---|---|
| `--color-border-default` | `#dcdcdc` | semantic |
| `--color-content-default` | `#3d3d3d` | semantic |
| `--spacing-200` | `.5rem` | primitive |
| `--spacing-400` | `1rem` | primitive |
| `--typography-body-sm-font-family` | `"Public Sans", system-ui, sans-serif` | semantic |
| `--typography-body-sm-font-size` | `clamp(.6875rem, .61rem + .38vw, .875rem)` | semantic |
| `--typography-body-sm-font-weight` | `400` | semantic |
| `--typography-body-sm-letter-spacing` | `.01em` | semantic |
| `--typography-body-sm-line-height` | `1.6` | semantic |
