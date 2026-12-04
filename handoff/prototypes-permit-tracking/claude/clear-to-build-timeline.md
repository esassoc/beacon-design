# Clear-to-build timeline

Permit Tracking · source prototype: https://esassoc.github.io/beacon-design/prototypes/permit-tracking/

![Clear-to-build timeline, desktop](https://esassoc.github.io/beacon-design/handoff/prototypes-permit-tracking/claude/clear-to-build-timeline.desktop.png)

Phone width: https://esassoc.github.io/beacon-design/handoff/prototypes-permit-tracking/claude/clear-to-build-timeline.phone.png

A horizontal timeline of segments ordered by projected clear-to-build date against a Today tick — the planning companion to the mileage strip (the two headline figures read together). Each row is a segment; its bar runs from Today to the projected clear date, colored by derived status. Clicking a row opens the segment dossier.

## Key decisions

- Projected clear date = the latest actual/estimated approval among the segment's gating permits (the segment is buildable only once its slowest permit lands).
- Rows are sorted by that date so leadership reads "what frees up next" top-to-bottom; a Today tick anchors the axis.
- JS-rendered from the same store as the map (renderTimeline at boot), so it re-derives after every permit edit.

## Gotchas

- Segments with no dated gating permit have no bar (clear date "—"); render the row without a bar rather than dropping it, so the backlog stays visible.
- The whole row is the click target → segment dossier (.ctb-row click → openSegment); preserve that affordance.

## Done when

- Segments listed by projected clear date with bars from Today to that date, colored by status; clicking a row opens the segment dossier.

## Markup

_22 repeated elements are collapsed in the markup below; the comments say where._

```html
<section class="ctb" aria-label="Clear-to-build timeline">
  <div class="ctb__head">
    <h3 class="ctb__title">Clear-to-build timeline</h3>
    <p class="ctb__sub">Segments by projected clear-to-build date</p>
  </div>
  <div class="ctb__axisrow" aria-hidden="true">
    <span></span>
    <div class="ctb__axis" id="ctb-axis">
      <span class="ctb-tick" style="left: 0%">Jun ’26</span
      ><span class="ctb-tick" style="left: 14.0187%">Jul</span
      ><span class="ctb-tick ctb-tick--today" style="left: 86.9159%">Today</span
      ><!-- …and 5 more like this (<span class="ctb-tick">) -->
    </div>
    <span></span>
  </div>
  <ul class="ctb__rows" id="ctb-rows">
    <li class="ctb-row">
      <span class="ctb-row__name">Segment 1E<span class="ctb-row__sub">Path 1</span></span>
      <span class="ctb-row__track"
        ><span
          class="ctb-row__bar"
          style="
            left: 0.46728971962616817%;
            width: 86.44859813084112%;
            background: var(--st-cleared);
          "
        ></span>
        <span
          class="ctb-row__dot"
          style="left: 0.46728971962616817%; background: var(--st-cleared)"
        ></span
      ></span>
      <span class="ctb-row__meta">Jun 2, 2026</span>
    </li>
    <li class="ctb-row">
      <span class="ctb-row__name">Segment 1F<span class="ctb-row__sub">Path 1</span></span>
      <span class="ctb-row__track"
        ><span
          class="ctb-row__bar"
          style="
            left: 0.46728971962616817%;
            width: 86.44859813084112%;
            background: var(--st-cleared);
          "
        ></span>
        <span
          class="ctb-row__dot"
          style="left: 0.46728971962616817%; background: var(--st-cleared)"
        ></span
      ></span>
      <span class="ctb-row__meta">Jun 2, 2026</span>
    </li>
    <!-- …and 17 more like this (<li class="ctb-row">) -->
  </ul>
</section>
```

## Styles

```css
.ctb {
  gap: var(--spacing-200);
  margin-top: var(--spacing-400);
  padding: var(--spacing-400);
  background: var(--color-background-elevation-raised);
  border: 1px solid var(--color-border-default);
  border-radius: var(--radius-300);
  flex-direction: column;
  display: flex;
}
.ctb__head {
  justify-content: space-between;
  align-items: baseline;
  gap: var(--spacing-300);
  flex-wrap: wrap;
  display: flex;
}
.ctb__title {
  font-size: 0.9375rem;
  font-weight: var(--typography-font-weight-semibold);
  color: var(--color-content-default);
  margin: 0;
}
.ctb__sub {
  color: var(--color-content-default-tertiary);
  margin: 0;
  font-size: 0.8125rem;
}
.ctb__axisrow {
  gap: var(--spacing-400);
  grid-template-columns: 190px 1fr 260px;
  display: grid;
}
.ctb__axis {
  height: 18px;
  position: relative;
}
.ctb-tick {
  color: var(--color-content-default-tertiary);
  white-space: nowrap;
  font-size: 0.75rem;
  position: absolute;
  top: 0;
  transform: translate(-50%);
}
.ctb-tick--today {
  color: var(--color-background-brand);
  font-weight: var(--typography-font-weight-semibold);
}
.ctb__rows {
  margin: 0;
  padding: 0;
  list-style: none;
}
.ctb-row {
  gap: var(--spacing-400);
  padding: var(--spacing-200) 0;
  border-top: 1px solid var(--color-border-default-subtle);
  cursor: pointer;
  grid-template-columns: 190px 1fr 260px;
  align-items: center;
  display: grid;
}
.ctb-row:hover {
  background: var(--grid-row-bg-hover);
}
.ctb-row__name {
  font-size: 0.875rem;
  font-weight: var(--typography-font-weight-semibold);
  color: var(--color-content-default);
  flex-direction: column;
  gap: 1px;
  display: flex;
}
.ctb-row__sub {
  font-size: 0.75rem;
  font-weight: var(--typography-font-weight-regular);
  color: var(--color-content-default-tertiary);
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
.ctb-row__track {
  border-radius: var(--radius-full);
  background: var(--bcn-gray-100);
  height: 12px;
  position: relative;
}
.ctb-row__bar {
  border-radius: var(--radius-full);
  opacity: 0.55;
  height: 4px;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
}
.ctb-row__dot {
  border: 2px solid var(--color-background-elevation-raised);
  border-radius: 50%;
  width: 12px;
  height: 12px;
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  box-shadow: 0 0 0 1px #0000001f;
}
.ctb-row__meta {
  text-align: right;
  min-width: 0;
  font-size: 0.875rem;
  font-weight: var(--typography-font-weight-semibold);
  color: var(--color-content-default);
  font-variant-numeric: tabular-nums;
  flex-direction: column;
  align-items: flex-end;
  gap: 1px;
  display: flex;
}
```

## Tokens

| Token | Value | Tier |
|---|---|---|
| `--bcn-gray-100` | `#efefef` | component |
| `--color-background-brand` | `#005862` | semantic |
| `--color-background-elevation-raised` | `#fcfcfc` | semantic |
| `--color-border-default` | `#dcdcdc` | semantic |
| `--color-border-default-subtle` | `#efefef` | semantic |
| `--color-content-default` | `#3d3d3d` | semantic |
| `--color-content-default-tertiary` | `#656565` | semantic |
| `--grid-row-bg-hover` | `#efefef` | component |
| `--radius-300` | `.5rem` | primitive |
| `--radius-full` | `9999px` | primitive |
| `--spacing-200` | `.5rem` | primitive |
| `--spacing-300` | `.75rem` | primitive |
| `--spacing-400` | `1rem` | primitive |
| `--typography-font-weight-regular` | `400` | semantic |
| `--typography-font-weight-semibold` | `550` | semantic |
