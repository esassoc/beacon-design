# Ready to Break Ground?

Shared status (client view) · source prototype: https://esassoc.github.io/beacon-design/prototypes/permits/shared/coal-creek-fish-passage/

![Ready to Break Ground?, desktop](https://esassoc.github.io/beacon-design/handoff/prototypes-permits-shared-coal-creek-fish-passage/claude/ready-to-break-ground.desktop.png)

Phone width: https://esassoc.github.io/beacon-design/handoff/prototypes-permits-shared-coal-creek-fish-passage/claude/ready-to-break-ground.phone.png

## Components

- `bcn-pr` (spoke) · `src/components/bcn/BcnPermitReadiness.astro`
- `esa-badge` (hub) · `packages/ecology/src/components/esa-badge.astro` → use `ui-badge` in the Beacon app
- `esa-card` (hub) · `packages/ecology/src/components/esa-card.astro`
- `esa-icon` (hub) · `packages/ecology/src/components/esa-icon.astro`
- `esa-stat` (hub) · `packages/ecology/src/components/esa-stat.astro`

## Markup

_17 repeated elements are collapsed in the markup below; the comments say where._

```html
<div class="esa-card">
  <div class="esa-card__body typography-body-md">
    <div
      class="bcn-pr stack"
      data-gap="lg"
      data-bcn-pr=""
      data-project-id="coal-creek-fish-passage"
    >
      <div class="bcn-pr__verdict" data-pr-tone="on-track">
        <div class="bcn-pr__ask cluster" data-gap="sm">
          <h2 class="bcn-pr__title typography-label-md-strong">Ready to Break Ground?</h2>
          <span data-pr-state=""
            ><span class="esa-badge esa-badge--success esa-badge--md typography-microcopy-sm-strong"
              ><span class="esa-badge__text">On track</span></span
            ></span
          >
        </div>
        <p class="bcn-pr__sentence typography-title" data-pr-verdict="">
          Every permit is expected by Mar 14, 2027, 109 days before construction starts on Jul 1,
          2027.
        </p>
      </div>
      <div class="bcn-pr__figures">
        <div class="bcn-pr__figure" data-pr-issued="">
          <div class="esa-stat">
            <div class="esa-stat__value typography-display-sm">4 of 10</div>
            <div class="esa-stat__label typography-label-md">Permits Issued</div>
          </div>
          <div class="bcn-mix" data-bcn-mix="">
            <div
              class="bcn-mix__bar"
              role="img"
              aria-label="4 issued, 3 in agency review, 3 preparing"
              data-mix-bar=""
            >
              <span class="bcn-mix__seg" data-stage="issued" style="flex-grow: 4"></span
              ><span class="bcn-mix__seg" data-stage="review" style="flex-grow: 3"></span
              ><!-- …and 2 more like this (<span class="bcn-mix__seg">) -->
            </div>
            <ul class="bcn-mix__legend typography-body-sm" aria-hidden="true">
              <li data-stage="issued">
                <span class="bcn-mix__dot"></span
                ><span class="bcn-mix__n" data-mix-count="">4</span>Issued
              </li>
              <li data-stage="review">
                <span class="bcn-mix__dot"></span
                ><span class="bcn-mix__n" data-mix-count="">3</span>In Agency Review
              </li>
              <!-- …and 2 more like this (<li>) -->
            </ul>
          </div>
        </div>
        <div class="bcn-pr__figure stack" data-gap="2xs" data-pr-expected="">
          <div class="esa-stat">
            <div class="esa-stat__value typography-display-sm">Mar 14, 2027</div>
            <div class="esa-stat__label typography-label-md">Expected All Issued</div>
          </div>
          <span class="bcn-pr__vs typography-body-sm" data-pr-vs="" data-tone="early"
            ><span class="bcn-pr__vs-icon" data-icon="late"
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
                  <path
                    d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"
                  ></path>
                  <path d="M12 9v4"></path>
                  <path d="M12 17h.01"></path></svg></span></span
            ><span class="bcn-pr__vs-icon" data-icon="early"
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
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="m9 12 2 2 4-4"></path></svg></span></span
            ><span data-pr-vs-text="">109 days before construction start</span></span
          >
        </div>
        <div class="bcn-pr__figure" data-pr-start="">
          <div class="esa-stat">
            <div class="esa-stat__value typography-display-sm">Jul 1, 2027</div>
            <div class="esa-stat__label typography-label-md">Construction Start</div>
            <div class="esa-stat__sub typography-body-sm">In 251 days</div>
          </div>
        </div>
      </div>
      <section
        class="bcn-pr__sites-block stack"
        data-gap="xs"
        aria-labelledby="bcn-pr-sites-coal-creek-fish-passage"
      >
        <div class="repel" data-gap="sm">
          <h3
            id="bcn-pr-sites-coal-creek-fish-passage"
            class="bcn-pr__subhead typography-label-lg-strong"
          >
            Sites
          </h3>
        </div>
        <table
          class="bcn-pr__sites typography-body-sm"
          aria-labelledby="bcn-pr-sites-coal-creek-fish-passage"
        >
          <thead>
            <tr>
              <th scope="col">Site</th>
              <th scope="col">Issued</th>
              <!-- …and 2 more like this (<th>) -->
            </tr>
          </thead>
          <tbody data-pr-site-rows="">
            <tr>
              <th scope="row">
                <span class="stack" data-gap="3xs"
                  ><span data-cell="name">Project-wide</span
                  ><span class="bcn-pr__meta typography-body-sm" data-cell="location"
                    >Covers every site</span
                  ></span
                >
              </th>
              <td class="bcn-pr__num" data-cell="issued">2 of 4</td>
              <td>
                <span class="stack" data-gap="3xs"
                  ><span data-cell="expected">Jan 2, 2027</span
                  ><span class="bcn-pr__vs typography-body-sm" data-cell="vs" data-tone="early"
                    ><span class="bcn-pr__vs-icon" data-icon="late"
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
                          <path
                            d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"
                          ></path>
                          <path d="M12 9v4"></path>
                          <path d="M12 17h.01"></path></svg></span></span
                    ><span class="bcn-pr__vs-icon" data-icon="early"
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
                          <circle cx="12" cy="12" r="10"></circle>
                          <path d="m9 12 2 2 4-4"></path></svg></span></span
                    ><span data-cell="vs-text">180 days before start</span></span
                  ></span
                >
              </td>
              <td class="bcn-pr__state">
                <span class="bcn-pr__state-cell cluster" data-gap="xs"
                  ><span data-cell="state"
                    ><span
                      class="esa-badge esa-badge--success esa-badge--md typography-microcopy-sm-strong"
                      ><span class="esa-badge__text">On track</span></span
                    ></span
                  ></span
                >
              </td>
            </tr>
            <tr>
              <th scope="row">
                <span class="stack" data-gap="3xs"
                  ><span data-cell="name">SE 60th St culvert</span
                  ><span class="bcn-pr__meta typography-body-sm" data-cell="location"
                    >Coal Creek, RM 1.4</span
                  ></span
                >
              </th>
              <td class="bcn-pr__num" data-cell="issued">3 of 7</td>
              <td>
                <span class="stack" data-gap="3xs"
                  ><span data-cell="expected">Feb 26, 2027</span
                  ><span class="bcn-pr__vs typography-body-sm" data-cell="vs" data-tone="early"
                    ><span class="bcn-pr__vs-icon" data-icon="late"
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
                          <path
                            d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"
                          ></path>
                          <path d="M12 9v4"></path>
                          <path d="M12 17h.01"></path></svg></span></span
                    ><span class="bcn-pr__vs-icon" data-icon="early"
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
                          <circle cx="12" cy="12" r="10"></circle>
                          <path d="m9 12 2 2 4-4"></path></svg></span></span
                    ><span data-cell="vs-text">125 days before start</span></span
                  ></span
                >
              </td>
              <td class="bcn-pr__state">
                <span class="bcn-pr__state-cell cluster" data-gap="xs"
                  ><span data-cell="state"
                    ><span
                      class="esa-badge esa-badge--success esa-badge--md typography-microcopy-sm-strong"
                      ><span class="esa-badge__text">On track</span></span
                    ></span
                  ></span
                >
              </td>
            </tr>
            <tr>
              <th scope="row">
                <span class="stack" data-gap="3xs"
                  ><span data-cell="name">Newport Way crossing</span
                  ><span class="bcn-pr__meta typography-body-sm" data-cell="location"
                    >Coal Creek, RM 2.9</span
                  ></span
                >
              </th>
              <td class="bcn-pr__num" data-cell="issued">3 of 7</td>
              <td>
                <span class="stack" data-gap="3xs"
                  ><span data-cell="expected">Mar 14, 2027</span
                  ><span class="bcn-pr__vs typography-body-sm" data-cell="vs" data-tone="early"
                    ><span class="bcn-pr__vs-icon" data-icon="late"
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
                          <path
                            d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"
                          ></path>
                          <path d="M12 9v4"></path>
                          <path d="M12 17h.01"></path></svg></span></span
                    ><span class="bcn-pr__vs-icon" data-icon="early"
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
                          <circle cx="12" cy="12" r="10"></circle>
                          <path d="m9 12 2 2 4-4"></path></svg></span></span
                    ><span data-cell="vs-text">109 days before start</span></span
                  ></span
                >
              </td>
              <td class="bcn-pr__state">
                <span class="bcn-pr__state-cell cluster" data-gap="xs"
                  ><span data-cell="state"
                    ><span
                      class="esa-badge esa-badge--success esa-badge--md typography-microcopy-sm-strong"
                      ><span class="esa-badge__text">On track</span></span
                    ></span
                  ></span
                >
              </td>
            </tr>
          </tbody>
        </table>
      </section>
      <section
        class="bcn-pr__watch stack"
        data-gap="xs"
        data-pr-risks=""
        aria-labelledby="bcn-pr-watch-coal-creek-fish-passage"
      >
        <h3
          id="bcn-pr-watch-coal-creek-fish-passage"
          class="bcn-pr__subhead typography-label-lg-strong"
        >
          Keep an Eye On
        </h3>
        <ul class="bcn-pr__watch-list typography-body-sm">
          <li data-tone="late">3 permits past their typical review time</li>
          <li data-tone="info">2 permits waiting on another permit before they can be submitted</li>
          <!-- …and 4 more like this (<li>) -->
        </ul>
      </section>
    </div>
    <template data-pr-badge="all-issued"
      ><span
        class="esa-badge esa-badge--success esa-badge--md typography-microcopy-sm-strong"
        data-astro-cid-yahmuvtj=""
        ><span class="esa-badge__text" data-astro-cid-yahmuvtj="">All issued</span></span
      ></template
    ><template data-pr-badge="on-track"
      ><span
        class="esa-badge esa-badge--success esa-badge--md typography-microcopy-sm-strong"
        data-astro-cid-yahmuvtj=""
        ><span class="esa-badge__text" data-astro-cid-yahmuvtj="">On track</span></span
      ></template
    ><!-- …and 7 more like this (<template>) -->
  </div>
</div>
```

## Styles

```css
.typography-display-sm {
  font-family: var(--typography-display-sm-font-family);
  font-size: var(--typography-display-sm-font-size);
  font-weight: var(--typography-display-sm-font-weight);
  line-height: var(--typography-display-sm-line-height);
  letter-spacing: var(--typography-display-sm-letter-spacing);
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
.typography-microcopy-sm-strong {
  font-family: var(--typography-microcopy-sm-strong-font-family);
  font-size: var(--typography-microcopy-sm-strong-font-size);
  font-weight: var(--typography-microcopy-sm-strong-font-weight);
  line-height: var(--typography-microcopy-sm-strong-line-height);
  letter-spacing: var(--typography-microcopy-sm-strong-letter-spacing);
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
.typography-display-sm {
  font-family: var(--typography-display-sm-font-family);
  font-size: var(--typography-display-sm-font-size);
  font-weight: var(--typography-display-sm-font-weight);
  line-height: var(--typography-display-sm-line-height);
  letter-spacing: var(--typography-display-sm-letter-spacing);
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
.typography-microcopy-sm-strong {
  font-family: var(--typography-microcopy-sm-strong-font-family);
  font-size: var(--typography-microcopy-sm-strong-font-size);
  font-weight: var(--typography-microcopy-sm-strong-font-weight);
  line-height: var(--typography-microcopy-sm-strong-line-height);
  letter-spacing: var(--typography-microcopy-sm-strong-letter-spacing);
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
.esa-badge--dot.esa-badge--success {
  --_badge-bg: var(--color-background-utility-success-hover, #2b9a66);
}
@media (forced-colors: active) {
  .esa-badge {
    border: 1px solid canvastext;
  }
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
```

## Tokens

| Token | Value | Tier |
|---|---|---|
| `--badge-bg` | `#fcfcfc` | component |
| `--badge-border-color` | `#dcdcdc` | component |
| `--badge-text-color` | `#525252` | component |
| `--border-width-default` | `1px` | semantic |
| `--card-bg` | `#fcfcfc` | component |
| `--card-border-color` | `#dcdcdc` | component |
| `--card-header-bg` | `transparent` | component |
| `--color-background-default` | `#fafafa` | semantic |
| `--color-background-elevation-raised` | `#fcfcfc` | semantic |
| `--color-background-elevation-sunken` | `#efefef` | semantic |
| `--color-background-utility-success-hover` | `#193b2d` | semantic |
| `--color-background-utility-success-muted` | `#e6f6eb` | semantic |
| `--color-border-default` | `#dcdcdc` | semantic |
| `--color-border-default-subtle` | `#efefef` | semantic |
| `--color-border-utility-success` | `#adddc0` | semantic |
| `--color-content-brand` | `#265956` | semantic |
| `--color-content-default` | `#3d3d3d` | semantic |
| `--color-content-default-secondary` | `#525252` | semantic |
| `--color-content-link` | `#265956` | semantic |
| `--color-content-utility-danger` | `#ce2c31` | semantic |
| `--color-content-utility-success` | `#218358` | semantic |
| `--font-size-150` | `clamp(.6875rem, .61rem + .38vw, .875rem)` | primitive |
| `--font-size-200` | `clamp(.75rem, .66rem + .44vw, .9375rem)` | primitive |
| `--font-size-700` | `clamp(1.625rem, 1.41rem + 1.08vw, 2.25rem)` | primitive |
| `--gap` | `2rem` | component |
| `--icon-size-md` | `20px` | primitive |
| `--icon-size-sm` | `16px` | primitive |
| `--radius-chip` | `.25rem` | semantic |
| `--radius-full` | `9999px` | primitive |
| `--radius-md` | `.25rem` | semantic |
| `--radius-sm` | `.25rem` | semantic |
| `--spacing-050` | `.125rem` | primitive |
| `--spacing-100` | `.25rem` | primitive |
| `--spacing-150` | `.375rem` | primitive |
| `--spacing-200` | `.5rem` | primitive |
| `--spacing-300` | `.75rem` | primitive |
| `--spacing-400` | `1rem` | primitive |
| `--spacing-500` | `1.5rem` | primitive |
| `--spacing-600` | `2rem` | primitive |
| `--stat-accent-color` | `#265956` | component |
| `--stat-value-color` | `#3d3d3d` | component |
| `--stat-value-size` | `clamp(1.625rem, 1.41rem + 1.08vw, 2.25rem)` | component |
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
| `--typography-display-sm-font-family` | `"Public Sans", system-ui, sans-serif` | semantic |
| `--typography-display-sm-font-size` | `clamp(1.625rem, 1.41rem + 1.08vw, 2.25rem)` | semantic |
| `--typography-display-sm-font-weight` | `650` | semantic |
| `--typography-display-sm-letter-spacing` | `-.01em` | semantic |
| `--typography-display-sm-line-height` | `1.3` | semantic |
| `--typography-font-family-display` | `"Public Sans", system-ui, sans-serif` | semantic |
| `--typography-font-weight-bold` | `650` | semantic |
| `--typography-font-weight-medium` | `500` | semantic |
| `--typography-font-weight-regular` | `400` | semantic |
| `--typography-font-weight-semibold` | `550` | semantic |
| `--typography-label-lg-strong-font-family` | `"Public Sans", system-ui, sans-serif` | semantic |
| `--typography-label-lg-strong-font-size` | `clamp(.875rem, .77rem + .52vw, 1.125rem)` | semantic |
| `--typography-label-lg-strong-font-weight` | `550` | semantic |
| `--typography-label-lg-strong-letter-spacing` | `.01em` | semantic |
| `--typography-label-lg-strong-line-height` | `1.6` | semantic |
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
| `--typography-microcopy-sm-strong-font-family` | `"Public Sans", system-ui, sans-serif` | semantic |
| `--typography-microcopy-sm-strong-font-size` | `clamp(.6875rem, .61rem + .38vw, .875rem)` | semantic |
| `--typography-microcopy-sm-strong-font-weight` | `550` | semantic |
| `--typography-microcopy-sm-strong-letter-spacing` | `.01em` | semantic |
| `--typography-microcopy-sm-strong-line-height` | `1` | semantic |
| `--typography-title-font-family` | `"Public Sans", system-ui, sans-serif` | semantic |
| `--typography-title-font-size` | `clamp(1rem, .88rem + .6vw, 1.25rem)` | semantic |
| `--typography-title-font-weight` | `500` | semantic |
| `--typography-title-letter-spacing` | `.01em` | semantic |
| `--typography-title-line-height` | `1.6` | semantic |
