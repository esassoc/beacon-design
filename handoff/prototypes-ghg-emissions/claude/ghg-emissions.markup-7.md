# GHG Emissions: markup, part 7 of 7

```html
                  ><span class="bcn-eq__label">hours</span></span
                ></span
              >
            </div>
          </div>
          <esa-radio-group
            label="Apply Changes To"
            size="sm"
            name="ghg-apply-mobilized"
            value="forward"
            options='[{"value":"forward","label":"This day and the days that follow"},{"value":"report","label":"DR-0115 only"}]'
            orientation="vertical"
          ></esa-radio-group>
          <section class="stack" data-gap="xs">
            <h3 class="bcn-ghg-as__heading typography-label-md-strong">Recent Use</h3>
            <ul class="bcn-ghg-as__list">
              <li class="bcn-ghg-as__row">
                <span class="bcn-ghg-as__date">Jan 15, 2027</span
                ><span class="bcn-cbadge bcn-cbadge--sm bcn-cbadge--record">EX-04</span
                ><a
                  class="bcn-ghg-as__link"
                  href="/beacon-design/prototypes/ghg-emissions/reports/dr-0115"
                  >DR-0115</a
                ><span class="bcn-ghg-as__value">9.0 h</span>
              </li>
              <li class="bcn-ghg-as__row">
                <span class="bcn-ghg-as__date">Jan 14, 2027</span
                ><span class="bcn-cbadge bcn-cbadge--sm bcn-cbadge--record">EX-11</span
                ><a
                  class="bcn-ghg-as__link"
                  href="/beacon-design/prototypes/ghg-emissions/reports/dr-2214"
                  >DR-2214</a
                ><span class="bcn-ghg-as__value">9.0 h</span>
              </li>
              <!-- …and 3 more like this (<li class="bcn-ghg-as__row">) -->
            </ul>
            <span class="bcn-ghg-as__all"
              ><span
                class="esa-button esa-button--variant-ghost esa-button--appearance-fill esa-button--xs"
                ><a
                  class="esa-button__native typography-microcopy-2xs"
                  href="/beacon-design/prototypes/ghg-emissions?assumption=Mobilized%2C%20no%20hours#reports"
                  role="button"
                  ><span class="esa-button__label">View All in Daily Reports</span
                  ><span class="esa-icon esa-icon--xs" aria-hidden="true"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      focusable="false"
                    >
                      <path d="M5 12h14"></path>
                      <path d="m12 5 7 7-7 7"></path></svg></span></a></span
            ></span>
          </section>
          <p class="bcn-ghg-as__note">Replaced “Fixed 8 hours” on Jan 14, 2027 · R. Lin (Rincon)</p>
        </form>
        <form
          class="stack"
          data-gap="lg"
          data-as-variant="unreported"
          data-as-form=""
          novalidate=""
          hidden=""
        >
          <esa-select
            label="Rule"
            size="sm"
            options='[{"value":"Planned hours × utilization, EIR Appendix E","label":"Planned hours × utilization, EIR Appendix E"},{"value":"Idle, zero engine hours","label":"Idle, zero engine hours"},{"value":"Split by horsepower × days on site","label":"Split by horsepower × days on site"},{"value":"Not counted until horsepower is added","label":"Not counted until horsepower is added"}]'
            data-value="Idle, zero engine hours"
          ></esa-select
          ><esa-text-field
            label="Applies When"
            size="sm"
            value="Unit on site, missing from the report"
          ></esa-text-field
          ><esa-text-field
            label="Why"
            size="sm"
            value="A unit the report leaves out did not run that day"
          ></esa-text-field>
          <div class="stack" data-gap="2xs">
            <span class="bcn-ghg-as__label">Method</span>
            <div>
              <span class="bcn-eq" role="group" aria-label="Idle status = 0 hours"
                ><span class="bcn-eq__piece bcn-eq__piece--known" data-eq-term="0"
                  ><span class="bcn-eq__value">Idle</span
                  ><span class="bcn-eq__label">status</span></span
                ><span class="bcn-eq__op" aria-hidden="true">=</span
                ><span class="bcn-eq__piece bcn-eq__piece--assumed" data-eq-term="2"
                  ><span class="bcn-eq__value">0</span
                  ><span class="bcn-eq__label">hours</span></span
                ></span
              >
            </div>
          </div>
          <esa-radio-group
            label="Apply Changes To"
            size="sm"
            name="ghg-apply-unreported"
            value="forward"
            options='[{"value":"forward","label":"This day and the days that follow"},{"value":"report","label":"DR-0115 only"}]'
            orientation="vertical"
          ></esa-radio-group>
          <section class="stack" data-gap="xs">
            <h3 class="bcn-ghg-as__heading typography-label-md-strong">Recent Use</h3>
            <ul class="bcn-ghg-as__list">
              <li class="bcn-ghg-as__row">
                <span class="bcn-ghg-as__date">Jan 15, 2027</span
                ><span class="bcn-cbadge bcn-cbadge--sm bcn-cbadge--record">WT-01</span
                ><a
                  class="bcn-ghg-as__link"
                  href="/beacon-design/prototypes/ghg-emissions/reports/dr-0115"
                  >DR-0115</a
                ><span class="bcn-ghg-as__value">0 h</span>
              </li>
              <li class="bcn-ghg-as__row">
                <span class="bcn-ghg-as__date">Jan 13, 2027</span
                ><span class="bcn-cbadge bcn-cbadge--sm bcn-cbadge--record">WT-01</span
                ><a
                  class="bcn-ghg-as__link"
                  href="/beacon-design/prototypes/ghg-emissions/reports/dr-0113"
                  >DR-0113</a
                ><span class="bcn-ghg-as__value">0 h</span>
              </li>
            </ul>
            <span class="bcn-ghg-as__all"
              ><span
                class="esa-button esa-button--variant-ghost esa-button--appearance-fill esa-button--xs"
                ><a
                  class="esa-button__native typography-microcopy-2xs"
                  href="/beacon-design/prototypes/ghg-emissions?assumption=On%20site%2C%20not%20reported#reports"
                  role="button"
                  ><span class="esa-button__label">View All in Daily Reports</span
                  ><span class="esa-icon esa-icon--xs" aria-hidden="true"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      focusable="false"
                    >
                      <path d="M5 12h14"></path>
                      <path d="m12 5 7 7-7 7"></path></svg></span></a></span
            ></span>
          </section>
        </form>
        <!-- …and 3 more like this (<form class="stack">) -->
        <div slot="footer" class="cluster" data-gap="xs" data-justify="end">
          <span
            class="esa-button esa-button--variant-primary esa-button--appearance-fill esa-button--md"
            ><button
              class="esa-button__native typography-microcopy-md"
              type="button"
              data-asp="save"
            >
              <span class="esa-button__label">Save</span>
            </button></span
          ><span
            class="esa-button esa-button--variant-secondary esa-button--appearance-outline esa-button--md"
            ><button
              class="esa-button__native typography-microcopy-md"
              type="button"
              data-asp="cancel"
            >
              <span class="esa-button__label">Cancel</span>
            </button></span
          >
        </div></esa-side-dialog
      >
    </div>
    <!-- script type="module" removed (0 bytes) -->
  </div>
</div>
```
