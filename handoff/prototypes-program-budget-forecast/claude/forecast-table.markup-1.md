# Forecast table: markup, part 1 of 2

```html
<section class="bcn-forecast-table" data-bcn-ft="">
  <div class="esa-card">
    <div class="esa-card__header">
      <div class="esa-card__header-content">
        <div class="esa-card__titles">
          <h3 class="esa-card__title typography-title-sm-strong">
            Forecast by discipline and quarter
          </h3>
        </div>
      </div>
      <div class="esa-card__actions typography-label-md">
        <div class="cluster" data-gap="xs">
          <span
            class="esa-button esa-button--variant-secondary esa-button--appearance-outline esa-button--sm"
            ><button
              class="esa-button__native typography-microcopy-xs"
              type="button"
              data-bcn-ft-clear="true"
            >
              <span class="esa-button__label">Clear edits</span>
            </button></span
          ><span
            class="esa-button esa-button--variant-secondary esa-button--appearance-outline esa-button--sm"
            ><button
              class="esa-button__native typography-microcopy-xs"
              type="button"
              data-bcn-ft-export="true"
            >
              <span class="esa-icon esa-icon--sm" aria-hidden="true"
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
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" x2="12" y1="15" y2="3"></line></svg></span
              ><span class="esa-button__label">Export CSV</span>
            </button></span
          >
        </div>
      </div>
    </div>
    <div class="esa-card__body typography-body-md">
      <div class="stack" data-gap="md">
        <p class="bcn-forecast-table__note typography-body-sm" data-bcn-ft-note="">
          Type over any cell, in dollars. 3 cells edited (highlighted); the rest follow the
          past-spend projection.
        </p>
        <div class="bcn-forecast-table__host" data-bcn-ft-host="">
          <div
            class="ag-theme-buttonStyle-1 ag-theme-columnDropStyle-2 ag-theme-batchEditStyle-3 ag-theme-checkboxStyle-4 ag-theme-iconSet-5 ag-theme-tabStyle-6 ag-theme-inputStyle-7 ag-theme-columnDropStyle-2 ag-theme-part-8 ag-theme-params-1"
            style="height: 100%; --ag-internal-row-border-width: 1px"
          >
            <div class="ag-measurement-container">
              <div style="width: var(--ag-list-item-height, 15538px)"></div>
              <div style="width: var(--ag-row-height, 15538px)"></div>
              <div style="width: var(--ag-header-height, 15538px)"></div>
              <div
                class="ag-measurement-element-border"
                style="--ag-internal-measurement-border: var(--ag-row-border, solid 15538px)"
              ></div>
              <div
                class="ag-measurement-element-border"
                style="--ag-internal-measurement-border: var(--ag-pinned-row-border, solid 15538px)"
              ></div>
              <div
                class="ag-measurement-element-border"
                style="--ag-internal-measurement-border: var(--ag-header-row-border, solid 15538px)"
              ></div>
            </div>
            <div
              class="ag-aria-description-container"
              aria-live="polite"
              aria-relevant="additions text"
              aria-atomic="true"
            >
              No Rows To Show
            </div>
            <div
              class="ag-root-wrapper ag-layout-auto-height ag-ltr"
              role="presentation"
              grid-id="1"
            >
              <div
                class="ag-root-wrapper-body ag-layout-auto-height ag-focus-managed"
                data-ref="rootWrapperBody"
                role="presentation"
              >
                <div class="ag-tab-guard ag-tab-guard-top" role="presentation" tabindex="0"></div>
                <!--AG-GRID-BODY-->
                <div
                  class="ag-root ag-unselectable ag-layout-auto-height ag-body-horizontal-content-no-gap ag-body-vertical-content-no-gap"
                  data-ref="eGridRoot"
                  role="grid"
                  aria-colcount="11"
                  aria-rowcount="7"
                >
                  <!--AG-HEADER-ROOT-->
                  <div
                    class="ag-header ag-focus-managed ag-pivot-off ag-header-allow-overflow"
                    role="presentation"
                    style="height: 57px; min-height: 57px"
                  >
                    <div
                      class="ag-pinned-left-header"
                      role="rowgroup"
                      aria-hidden="false"
                      style="width: 200px; max-width: 200px; min-width: 200px"
                    >
                      <div
                        class="ag-header-row ag-header-row-column"
                        role="row"
                        tabindex="0"
                        aria-rowindex="1"
                        style="top: 0px; height: 56px; width: 200px"
                      >
                        <div
                          class="ag-header-cell ag-column-first ag-header-parent-hidden ag-focus-managed"
                          role="columnheader"
                          col-id="discipline"
                          aria-colindex="1"
                          tabindex="-1"
                          style="top: 0px; height: 56px; width: 200px; left: 0px"
                        >
                          <div
                            class="ag-header-cell-resize"
                            data-ref="eResize"
                            role="presentation"
                            aria-hidden="false"
                            style="touch-action: none"
                          ></div>
                          <div
                            class="ag-header-cell-comp-wrapper"
                            data-ref="eHeaderCompWrapper"
                            role="presentation"
                          >
                            <div class="ag-cell-label-container" role="presentation">
                              <div
                                class="ag-header-cell-label"
                                data-ref="eLabel"
                                role="presentation"
                              >
                                <span class="ag-header-cell-text" data-ref="eText">Discipline</span>
                                <span
                                  class="ag-header-icon ag-header-label-icon ag-filter-icon ag-hidden"
                                  data-ref="eFilter"
                                  aria-hidden="true"
                                  ><span
                                    class="ag-icon ag-icon-filter"
                                    role="presentation"
                                    unselectable="on"
                                  ></span
                                ></span>
                                <!--AG-SORT-INDICATOR--><span
                                  class="ag-sort-indicator-container"
                                  data-ref="eSortIndicator"
                                >
                                  <span
                                    class="ag-sort-indicator-icon ag-sort-order ag-hidden"
                                    data-ref="eSortOrder"
                                    aria-hidden="true"
                                  ></span>
                                  <span
                                    class="ag-sort-indicator-icon ag-sort-ascending-icon ag-hidden"
                                    data-ref="eSortAsc"
                                    aria-hidden="true"
                                  ></span>
                                  <span
                                    class="ag-sort-indicator-icon ag-sort-descending-icon ag-hidden"
                                    data-ref="eSortDesc"
                                    aria-hidden="true"
                                  ></span>
                                  <span
                                    class="ag-sort-indicator-icon ag-sort-mixed-icon ag-hidden"
                                    data-ref="eSortMixed"
                                    aria-hidden="true"
                                    ><span
                                      class="ag-icon ag-icon-none"
                                      role="presentation"
                                      unselectable="on"
                                    ></span
                                  ></span>
                                  <span
                                    class="ag-sort-indicator-icon ag-sort-absolute-ascending-icon ag-hidden"
                                    data-ref="eSortAbsoluteAsc"
                                    aria-hidden="true"
                                  ></span
                                  ><!-- …and 2 more like this (<span class="ag-sort-indicator-icon ag-sort-order ag-hidden">) -->
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="ag-header-viewport" role="rowgroup" tabindex="-1">
                      <div
                        class="ag-header-container"
                        data-ref="eCenterContainer"
                        role="presentation"
                        style="width: 852px"
                      >
                        <div
                          class="ag-header-row ag-header-row-column"
                          role="row"
                          tabindex="0"
                          aria-rowindex="1"
                          style="top: 0px; height: 56px; width: 852px"
                        >
                          <div
                            class="ag-header-cell ag-header-parent-hidden ag-right-aligned-header ag-focus-managed"
                            role="columnheader"
                            col-id="monthlyAvg"
                            aria-colindex="2"
                            tabindex="-1"
                            style="top: 0px; height: 56px; width: 92px; left: 0px"
                          >
                            <div
                              class="ag-header-cell-resize"
                              data-ref="eResize"
                              role="presentation"
                              aria-hidden="false"
                              style="touch-action: none"
                            ></div>
                            <div
                              class="ag-header-cell-comp-wrapper"
                              data-ref="eHeaderCompWrapper"
                              role="presentation"
                            >
                              <span class="bcn-forecast-table__head" data-align="end"
                                ><span class="bcn-forecast-table__head-main">Monthly avg</span
                                ><span class="bcn-forecast-table__head-sub">last 6 mo</span></span
                              >
                            </div>
                          </div>
                          <div
                            class="ag-header-cell ag-header-parent-hidden ag-right-aligned-header ag-focus-managed"
                            role="columnheader"
                            col-id="FY27-Q1"
                            aria-colindex="3"
                            tabindex="-1"
                            style="top: 0px; height: 56px; width: 82px; left: 92px"
                          >
                            <div
                              class="ag-header-cell-resize"
                              data-ref="eResize"
                              role="presentation"
                              aria-hidden="false"
                              style="touch-action: none"
                            ></div>
                            <div
                              class="ag-header-cell-comp-wrapper"
                              data-ref="eHeaderCompWrapper"
                              role="presentation"
                            >
                              <span class="bcn-forecast-table__head" data-align="end"
                                ><span class="bcn-forecast-table__head-main">Q1 FY27</span
                                ><span class="bcn-forecast-table__head-sub">Nov–Dec</span></span
                              >
                            </div>
                          </div>
                          <div
                            class="ag-header-cell ag-column-last ag-header-parent-hidden ag-right-aligned-header ag-focus-managed"
                            role="columnheader"
                            col-id="total"
                            aria-colindex="11"
                            tabindex="-1"
                            style="top: 0px; height: 56px; width: 104px; left: 748px"
                          >
                            <div
                              class="ag-header-cell-resize"
                              data-ref="eResize"
                              role="presentation"
                              aria-hidden="false"
                              style="touch-action: none"
                            ></div>
                            <div
                              class="ag-header-cell-comp-wrapper"
                              data-ref="eHeaderCompWrapper"
                              role="presentation"
                            >
                              <div class="ag-cell-label-container" role="presentation">
                                <div
                                  class="ag-header-cell-label"
                                  data-ref="eLabel"
                                  role="presentation"
                                >
                                  <span class="ag-header-cell-text" data-ref="eText">Total</span>
                                  <span
                                    class="ag-header-icon ag-header-label-icon ag-filter-icon ag-hidden"
                                    data-ref="eFilter"
                                    aria-hidden="true"
                                    ><span
                                      class="ag-icon ag-icon-filter"
                                      role="presentation"
                                      unselectable="on"
                                    ></span
                                  ></span>
                                  <!--AG-SORT-INDICATOR--><span
                                    class="ag-sort-indicator-container"
                                    data-ref="eSortIndicator"
                                  >
                                    <span
                                      class="ag-sort-indicator-icon ag-sort-order ag-hidden"
                                      data-ref="eSortOrder"
                                      aria-hidden="true"
                                    ></span>
                                    <span
                                      class="ag-sort-indicator-icon ag-sort-ascending-icon ag-hidden"
                                      data-ref="eSortAsc"
                                      aria-hidden="true"
                                    ></span>
                                    <span
                                      class="ag-sort-indicator-icon ag-sort-descending-icon ag-hidden"
                                      data-ref="eSortDesc"
                                      aria-hidden="true"
                                    ></span>
                                    <span
                                      class="ag-sort-indicator-icon ag-sort-mixed-icon ag-hidden"
                                      data-ref="eSortMixed"
                                      aria-hidden="true"
                                      ><span
                                        class="ag-icon ag-icon-none"
                                        role="presentation"
                                        unselectable="on"
                                      ></span
                                    ></span>
                                    <span
                                      class="ag-sort-indicator-icon ag-sort-absolute-ascending-icon ag-hidden"
                                      data-ref="eSortAbsoluteAsc"
                                      aria-hidden="true"
                                    ></span
                                    ><!-- …and 2 more like this (<span class="ag-sort-indicator-icon ag-sort-order ag-hidden">) -->
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                          <!-- …and 7 more like this (<div class="ag-header-cell ag-header-parent-hidden ag-right-aligned-header ag-focus-managed">) -->
                        </div>
                      </div>
                    </div>
                    <div
                      class="ag-pinned-right-header ag-hidden"
                      role="rowgroup"
                      aria-hidden="true"
                      style="width: 0px; max-width: 0px; min-width: 0px"
                    ></div>
                  </div>
                  <div
                    class="ag-floating-top ag-invisible"
                    data-ref="eTop"
                    role="presentation"
                    style="min-height: 0px; height: 0px; overflow-y: hidden"
                  >
                    <!--AG-ROW-CONTAINER-->
                    <div
                      class="ag-pinned-left-floating-top"
                      data-ref="eContainer"
                      role="rowgroup"
                      aria-hidden="false"
                      style="width: 200px; max-width: 200px; min-width: 200px"
                    ></div>
                    <!--AG-ROW-CONTAINER-->
                    <div
                      class="ag-viewport ag-floating-top-viewport"
                      data-ref="eViewport"
                      role="rowgroup"
                    >
                      <div
                        class="ag-floating-top-container"
                        data-ref="eContainer"
                        role="presentation"
                        style="width: 852px"
                      ></div>
                    </div>
                    <!--AG-ROW-CONTAINER-->
                    <div
                      class="ag-pinned-right-floating-top ag-hidden"
                      data-ref="eContainer"
                      role="rowgroup"
                      aria-hidden="true"
                      style="width: 0px; max-width: 0px; min-width: 0px"
                    ></div>
                    <!--AG-ROW-CONTAINER-->
                    <div
                      class="ag-floating-top-full-width-container"
                      data-ref="eContainer"
                      role="rowgroup"
                    ></div>
                  </div>
                  <div class="ag-body ag-layout-auto-height" data-ref="eBody" role="presentation">
                    <div
                      class="ag-body-viewport ag-layout-auto-height ag-row-animation"
                      data-ref="eBodyViewport"
                      role="presentation"
                      style="width: calc(100% + 16px)"
                    >
                      <!--AG-ROW-CONTAINER-->
                      <div
                        class="ag-pinned-left-cols-container"
                        data-ref="eContainer"
                        role="rowgroup"
                        aria-hidden="false"
                        style="height: 264px; width: 200px; max-width: 200px; min-width: 200px"
                      >
                        <div
                          role="row"
                          comp-id="52"
                          tabindex="0"
                          row-index="0"
                          class="ag-row-even ag-row-no-focus ag-row ag-row-level-0 ag-row-position-absolute ag-row-first ag-row-not-inline-editing"
                          aria-rowindex="2"
                          row-id="plm"
                          style="transform: translateY(0px); height: 44px"
                        >
                          <div
                            role="gridcell"
                            comp-id="53"
                            col-id="discipline"
                            class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height ag-cell-last-left-pinned ag-column-first"
                            tabindex="-1"
                            aria-colindex="1"
                            style="left: 0px; width: 200px"
                          >
                            <span
                              class="bcn-forecast-table__discipline"
                              title="Planning &amp; management"
                              ><span
                                class="bcn-forecast-table__swatch"
                                aria-hidden="true"
                                style="--_swatch: var(--bcn-mark-magenta)"
                              ></span
                              ><span class="bcn-forecast-table__name"
                                >Planning &amp; management</span
                              ></span
                            >
                          </div>
                        </div>
                        <div
                          role="row"
                          comp-id="54"
                          tabindex="0"
                          row-index="1"
                          class="ag-row-odd ag-row-no-focus ag-row ag-row-level-0 ag-row-position-absolute ag-row-not-inline-editing"
                          aria-rowindex="3"
                          row-id="env"
                          style="transform: translateY(44px); height: 44px"
                        >
                          <div
                            role="gridcell"
                            comp-id="55"
                            col-id="discipline"
                            class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height ag-cell-last-left-pinned ag-column-first"
                            tabindex="-1"
                            aria-colindex="1"
                            style="left: 0px; width: 200px"
                          >
                            <span
                              class="bcn-forecast-table__discipline"
                              title="Environmental &amp; permitting"
                              ><span
                                class="bcn-forecast-table__swatch"
                                aria-hidden="true"
                                style="--_swatch: var(--bcn-mark-cyan)"
                              ></span
                              ><span class="bcn-forecast-table__name"
                                >Environmental &amp; permitting</span
                              ></span
                            >
                          </div>
                        </div>
                        <div
                          role="row"
                          comp-id="56"
                          tabindex="0"
                          row-index="2"
                          class="ag-row-even ag-row-no-focus ag-row ag-row-level-0 ag-row-position-absolute ag-row-not-inline-editing"
                          aria-rowindex="4"
                          row-id="hyd"
                          style="transform: translateY(88px); height: 44px"
                        >
                          <div
                            role="gridcell"
                            comp-id="57"
                            col-id="discipline"
                            class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height ag-cell-last-left-pinned ag-column-first"
                            tabindex="-1"
                            aria-colindex="1"
                            style="left: 0px; width: 200px"
                          >
                            <span class="bcn-forecast-table__discipline" title="Hydraulic modeling"
                              ><span
                                class="bcn-forecast-table__swatch"
                                aria-hidden="true"
                                style="--_swatch: var(--bcn-mark-blue)"
                              ></span
                              ><span class="bcn-forecast-table__name"
                                >Hydraulic modeling</span
                              ></span
                            >
                          </div>
                        </div>
                        <div
                          role="row"
                          comp-id="58"
                          tabindex="0"
                          row-index="3"
                          class="ag-row-odd ag-row-no-focus ag-row ag-row-level-0 ag-row-position-absolute ag-row-not-inline-editing"
                          aria-rowindex="5"
                          row-id="geo"
                          style="transform: translateY(132px); height: 44px"
                        >
                          <div
                            role="gridcell"
                            comp-id="59"
                            col-id="discipline"
                            class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height ag-cell-last-left-pinned ag-column-first"
                            tabindex="-1"
                            aria-colindex="1"
                            style="left: 0px; width: 200px"
                          >
                            <span class="bcn-forecast-table__discipline" title="Geotechnical"
                              ><span
                                class="bcn-forecast-table__swatch"
                                aria-hidden="true"
                                style="--_swatch: var(--bcn-mark-teal)"
                              ></span
                              ><span class="bcn-forecast-table__name">Geotechnical</span></span
                            >
                          </div>
                        </div>
                        <div
                          role="row"
                          comp-id="60"
                          tabindex="0"
                          row-index="4"
                          class="ag-row-even ag-row-no-focus ag-row ag-row-level-0 ag-row-position-absolute ag-row-not-inline-editing"
                          aria-rowindex="6"
                          row-id="lvw"
                          style="transform: translateY(176px); height: 44px"
                        >
                          <div
                            role="gridcell"
                            comp-id="61"
                            col-id="discipline"
                            class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height ag-cell-last-left-pinned ag-column-first"
                            tabindex="-1"
                            aria-colindex="1"
                            style="left: 0px; width: 200px"
                          >
                            <span
                              class="bcn-forecast-table__discipline"
                              title="Levee &amp; weir design"
                              ><span
                                class="bcn-forecast-table__swatch"
                                aria-hidden="true"
                                style="--_swatch: var(--bcn-mark-violet)"
                              ></span
                              ><span class="bcn-forecast-table__name"
                                >Levee &amp; weir design</span
                              ></span
                            >
                          </div>
                        </div>
                        <div
                          role="row"
                          comp-id="62"
                          tabindex="0"
                          row-index="5"
                          class="ag-row-odd ag-row-no-focus ag-row ag-row-level-0 ag-row-position-absolute ag-row-last ag-row-not-inline-editing"
                          aria-rowindex="7"
                          row-id="pmp"
                          style="transform: translateY(220px); height: 44px"
                        >
                          <div
                            role="gridcell"
                            comp-id="63"
                            col-id="discipline"
                            class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height ag-cell-last-left-pinned ag-column-first"
                            tabindex="-1"
                            aria-colindex="1"
                            style="left: 0px; width: 200px"
                          >
                            <span class="bcn-forecast-table__discipline" title="Pump station design"
                              ><span
                                class="bcn-forecast-table__swatch"
                                aria-hidden="true"
                                style="--_swatch: var(--bcn-mark-fuchsia)"
                              ></span
                              ><span class="bcn-forecast-table__name"
                                >Pump station design</span
                              ></span
                            >
                          </div>
                        </div>
                      </div>
                      <!--AG-ROW-CONTAINER-->
                      <div
                        class="ag-viewport ag-center-cols-viewport"
                        data-ref="eViewport"
                        role="rowgroup"
                        style="height: 264px"
                      >
                        <div
                          class="ag-center-cols-container"
                          data-ref="eContainer"
                          role="presentation"
                          style="width: 852px; height: 264px"
                        >
                          <div
                            role="row"
                            comp-id="64"
                            tabindex="0"
                            row-index="0"
                            class="ag-row-even ag-row-no-focus ag-row ag-row-level-0 ag-row-position-absolute ag-row-first ag-row-not-inline-editing"
                            aria-rowindex="2"
                            row-id="plm"
                            style="transform: translateY(0px); height: 44px"
                          >
                            <div
                              role="gridcell"
                              comp-id="65"
                              col-id="monthlyAvg"
                              class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height bcn-forecast-table__muted"
                              tabindex="-1"
                              aria-colindex="2"
                              style="left: 0px; width: 92px"
                            >
                              $50,947
                            </div>
                            <div
                              role="gridcell"
                              comp-id="66"
                              col-id="FY27-Q1"
                              class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height bcn-forecast-table__editable ag-right-aligned-cell"
                              tabindex="-1"
                              aria-colindex="3"
                              style="left: 92px; width: 82px"
                            >
                              $101,895
                            </div>
                            <div
                              role="gridcell"
                              comp-id="125"
                              col-id="total"
                              class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height ag-column-last bcn-forecast-table__strong"
                              tabindex="-1"
                              aria-colindex="11"
                              style="left: 748px; width: 104px"
                            >
                              $1,171,789
                            </div>
                            <!-- …and 7 more like this (<div class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height bcn-forecast-table__muted">) -->
                          </div>
                          <div
                            role="row"
                            comp-id="71"
                            tabindex="0"
                            row-index="1"
                            class="ag-row-odd ag-row-no-focus ag-row ag-row-level-0 ag-row-position-absolute ag-row-not-inline-editing"
                            aria-rowindex="3"
                            row-id="env"
                            style="transform: translateY(44px); height: 44px"
                          >
                            <div
                              role="gridcell"
                              comp-id="72"
                              col-id="monthlyAvg"
                              class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height bcn-forecast-table__muted"
                              tabindex="-1"
                              aria-colindex="2"
                              style="left: 0px; width: 92px"
                            >
                              $44,357
                            </div>
                            <div
                              role="gridcell"
                              comp-id="73"
                              col-id="FY27-Q1"
                              class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height bcn-forecast-table__editable ag-right-aligned-cell"
                              tabindex="-1"
                              aria-colindex="3"
                              style="left: 92px; width: 82px"
                            >
                              $88,715
                            </div>
                            <div
                              role="gridcell"
                              comp-id="133"
                              col-id="total"
                              class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height ag-column-last bcn-forecast-table__strong"
                              tabindex="-1"
                              aria-colindex="11"
                              style="left: 748px; width: 104px"
                            >
                              $1,020,219
                            </div>
                            <!-- …and 7 more like this (<div class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height bcn-forecast-table__muted">) -->
                          </div>
                          <div
                            role="row"
                            comp-id="78"
                            tabindex="0"
                            row-index="2"
                            class="ag-row-even ag-row-no-focus ag-row ag-row-level-0 ag-row-position-absolute ag-row-not-inline-editing"
                            aria-rowindex="4"
                            row-id="hyd"
                            style="transform: translateY(88px); height: 44px"
                          >
                            <div
                              role="gridcell"
                              comp-id="79"
                              col-id="monthlyAvg"
                              class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height bcn-forecast-table__muted"
                              tabindex="-1"
                              aria-colindex="2"
                              style="left: 0px; width: 92px"
                            >
                              $39,826
                            </div>
                            <div
                              role="gridcell"
                              comp-id="80"
                              col-id="FY27-Q1"
                              class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height bcn-forecast-table__editable ag-right-aligned-cell"
                              tabindex="-1"
                              aria-colindex="3"
                              style="left: 92px; width: 82px"
                            >
                              $79,652
                            </div>
                            <div
                              role="gridcell"
                              comp-id="137"
                              col-id="total"
                              class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height ag-column-last bcn-forecast-table__strong"
                              tabindex="-1"
                              aria-colindex="11"
                              style="left: 748px; width: 104px"
                            >
                              $915,998
                            </div>
                            <!-- …and 7 more like this (<div class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height bcn-forecast-table__muted">) -->
                          </div>
                          <div
                            role="row"
                            comp-id="85"
                            tabindex="0"
                            row-index="3"
                            class="ag-row-odd ag-row-no-focus ag-row ag-row-level-0 ag-row-position-absolute ag-row-not-inline-editing"
                            aria-rowindex="5"
                            row-id="geo"
                            style="transform: translateY(132px); height: 44px"
                          >
                            <div
                              role="gridcell"
                              comp-id="86"
                              col-id="monthlyAvg"
                              class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height bcn-forecast-table__muted"
                              tabindex="-1"
                              aria-colindex="2"
                              style="left: 0px; width: 92px"
                            >
                              $34,271
                            </div>
                            <div
                              role="gridcell"
                              comp-id="87"
                              col-id="FY27-Q1"
                              class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height bcn-forecast-table__editable ag-right-aligned-cell"
                              tabindex="-1"
                              aria-colindex="3"
                              style="left: 92px; width: 82px"
                            >
                              $68,541
                            </div>
                            <div
                              role="gridcell"
                              comp-id="89"
                              col-id="FY27-Q3"
                              class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height bcn-forecast-table__editable bcn-forecast-table__editable--typed ag-right-aligned-cell"
                              tabindex="-1"
                              aria-colindex="5"
                              style="left: 256px; width: 82px"
                            >
                              $140,000
                            </div>
                            <div
                              role="gridcell"
                              comp-id="141"
                              col-id="total"
                              class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height ag-column-last bcn-forecast-table__strong"
                              tabindex="-1"
                              aria-colindex="11"
                              style="left: 748px; width: 104px"
                            >
                              $882,601
                            </div>
                            <!-- …and 6 more like this (<div class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height bcn-forecast-table__muted">) -->
                          </div>
                          <div
                            role="row"
                            comp-id="92"
                            tabindex="0"
                            row-index="4"
                            class="ag-row-even ag-row-no-focus ag-row ag-row-level-0 ag-row-position-absolute ag-row-not-inline-editing"
                            aria-rowindex="6"
                            row-id="lvw"
                            style="transform: translateY(176px); height: 44px"
                          >
                            <div
                              role="gridcell"
                              comp-id="93"
                              col-id="monthlyAvg"
                              class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height bcn-forecast-table__muted"
                              tabindex="-1"
                              aria-colindex="2"
                              style="left: 0px; width: 92px"
                            >
                              $29,173
                            </div>
                            <div
                              role="gridcell"
                              comp-id="94"
                              col-id="FY27-Q1"
                              class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height bcn-forecast-table__editable ag-right-aligned-cell"
                              tabindex="-1"
                              aria-colindex="3"
                              style="left: 92px; width: 82px"
                            >
                              $58,346
                            </div>
                            <div
                              role="gridcell"
                              comp-id="145"
                              col-id="total"
                              class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height ag-column-last bcn-forecast-table__strong"
                              tabindex="-1"
                              aria-colindex="11"
                              style="left: 748px; width: 104px"
                            >
                              $670,979
                            </div>
                            <!-- …and 7 more like this (<div class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height bcn-forecast-table__muted">) -->
                          </div>
                          <div
                            role="row"
                            comp-id="99"
                            tabindex="0"
                            row-index="5"
                            class="ag-row-odd ag-row-no-focus ag-row ag-row-level-0 ag-row-position-absolute ag-row-last ag-row-not-inline-editing"
                            aria-rowindex="7"
                            row-id="pmp"
                            style="transform: translateY(220px); height: 44px"
                          >
                            <div
                              role="gridcell"
                              comp-id="100"
                              col-id="monthlyAvg"
                              class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height bcn-forecast-table__muted"
                              tabindex="-1"
                              aria-colindex="2"
                              style="left: 0px; width: 92px"
                            >
                              $21,326
                            </div>
                            <div
                              role="gridcell"
                              comp-id="101"
                              col-id="FY27-Q1"
                              class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height bcn-forecast-table__editable ag-right-aligned-cell"
                              tabindex="-1"
                              aria-colindex="3"
                              style="left: 92px; width: 82px"
                            >
                              $42,651
                            </div>
                            <div
                              role="gridcell"
                              comp-id="105"
                              col-id="FY28-Q1"
                              class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height bcn-forecast-table__editable bcn-forecast-table__editable--typed ag-right-aligned-cell"
                              tabindex="-1"
                              aria-colindex="7"
                              style="left: 420px; width: 82px"
                            >
                              $90,000
                            </div>
                            <div
                              role="gridcell"
                              comp-id="149"
                              col-id="total"
                              class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height ag-column-last bcn-forecast-table__strong"
                              tabindex="-1"
                              aria-colindex="11"
                              style="left: 748px; width: 104px"
                            >
                              $516,513
                            </div>
                            <!-- …and 6 more like this (<div class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height bcn-forecast-table__muted">) -->
                          </div>
                        </div>
                      </div>
                      <!--AG-ROW-CONTAINER-->
                      <div
                        class="ag-pinned-right-cols-container ag-hidden"
                        data-ref="eContainer"
                        role="rowgroup"
                        aria-hidden="true"
                        style="height: 264px; width: 0px; max-width: 0px; min-width: 0px"
                      ></div>
                      <!--AG-ROW-CONTAINER-->
                      <div
```
