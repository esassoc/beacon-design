# Settings lists: markup, part 1 of 7

```html
<esa-tab-layout
  tabs='[{"label":"Disciplines","badge":6},{"label":"Agencies","badge":4},{"label":"Organizations","badge":6},{"label":"Programs","badge":4,"disabled":true},{"label":"Cost categories","badge":6,"disabled":true},{"label":"Fiscal years &amp; budget","disabled":true}]'
  active-index="0"
  size="md"
  variant="underline"
  appearance="underline"
  ><div slot="panel-0" class="stack" data-gap="xl">
    <section
      class="bcn-bsl stack"
      data-gap="md"
      data-bsl=""
      data-kind="disciplines"
      aria-labelledby="bcn-bsl-disciplines-title"
    >
      <header class="repel" data-gap="md">
        <div class="stack bcn-bsl__intro" data-gap="2xs">
          <h2 id="bcn-bsl-disciplines-title" class="typography-title-strong">Disciplines</h2>
          <p class="typography-body-sm bcn-bsl__description">
            Types of work costs are grouped by. Drag to reorder: the order sets each discipline's
            chart color, and colors never cycle.
          </p>
        </div>
        <div class="cluster" data-gap="sm">
          <esa-switch-toggle
            data-bsl-inactive="true"
            size="sm"
            label="Show inactive"
            label-position="after"
          ></esa-switch-toggle
          ><esa-text-field
            class="bcn-bsl__search"
            data-bsl-search="true"
            type="search"
            size="md"
            aria-label="Search disciplines"
            placeholder="Search disciplines"
          ></esa-text-field
          ><span
            class="esa-button esa-button--variant-primary esa-button--appearance-fill esa-button--md"
            ><button
              class="esa-button__native typography-microcopy-md"
              type="button"
              data-bsl-add="true"
            >
              <span class="esa-icon esa-icon--md" aria-hidden="true"
                ><svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  focusable="false"
                >
                  <path d="M5 12h14"></path>
                  <path d="M12 5v14"></path></svg></span
              ><span class="esa-button__label">Add discipline</span>
            </button></span
          >
        </div>
      </header>
      <div class="esa-card esa-card--padding-none">
        <div class="esa-card__body typography-body-md">
          <div class="bcn-bsl__host" data-bsl-host="">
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
                  style="
                    --ag-internal-measurement-border: var(--ag-pinned-row-border, solid 15538px);
                  "
                ></div>
                <div
                  class="ag-measurement-element-border"
                  style="
                    --ag-internal-measurement-border: var(--ag-header-row-border, solid 15538px);
                  "
                ></div>
              </div>
              <div
                class="ag-aria-description-container"
                aria-live="polite"
                aria-relevant="additions text"
                aria-atomic="true"
              ></div>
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
                    aria-colcount="9"
                    aria-rowcount="7"
                  >
                    <!--AG-HEADER-ROOT-->
                    <div
                      class="ag-header ag-focus-managed ag-pivot-off ag-header-allow-overflow"
                      role="presentation"
                      style="height: 49px; min-height: 49px"
                    >
                      <div
                        class="ag-pinned-left-header ag-hidden"
                        role="rowgroup"
                        aria-hidden="true"
                        style="width: 0px; max-width: 0px; min-width: 0px"
                      ></div>
                      <div class="ag-header-viewport" role="rowgroup" tabindex="-1">
                        <div
                          class="ag-header-container"
                          data-ref="eCenterContainer"
                          role="presentation"
                          style="width: 1052px"
                        >
                          <div
                            class="ag-header-row ag-header-row-column"
                            role="row"
                            tabindex="0"
                            aria-rowindex="1"
                            style="top: 0px; height: 48px; width: 1052px"
                          >
                            <div
                              class="ag-header-cell ag-column-first ag-header-parent-hidden ag-header-cell-wrap-text ag-header-cell-auto-height ag-focus-managed"
                              role="columnheader"
                              col-id="drag"
                              aria-colindex="1"
                              tabindex="-1"
                              style="top: 0px; height: 48px; width: 44px; left: 0px"
                            >
                              <div
                                class="ag-header-cell-resize ag-hidden"
                                data-ref="eResize"
                                role="presentation"
                                aria-hidden="true"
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
                                    <span class="ag-header-cell-text" data-ref="eText"></span>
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
                            <div
                              class="ag-header-cell ag-header-parent-hidden ag-header-cell-wrap-text ag-header-cell-auto-height ag-focus-managed"
                              role="columnheader"
                              col-id="color"
                              aria-colindex="2"
                              tabindex="-1"
                              style="top: 0px; height: 48px; width: 76px; left: 44px"
                            >
                              <div
                                class="ag-header-cell-resize ag-hidden"
                                data-ref="eResize"
                                role="presentation"
                                aria-hidden="true"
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
                                    <span class="ag-header-cell-text" data-ref="eText">Color</span>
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
                            <div
                              class="ag-header-cell ag-header-parent-hidden ag-header-cell-wrap-text ag-header-cell-auto-height ag-right-aligned-header ag-focus-managed"
                              role="columnheader"
                              col-id="contracts"
                              aria-colindex="6"
                              tabindex="-1"
                              style="top: 0px; height: 48px; width: 112px; left: 608px"
                            >
                              <div
                                class="ag-header-cell-resize ag-hidden"
                                data-ref="eResize"
                                role="presentation"
                                aria-hidden="true"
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
                                    <span class="ag-header-cell-text" data-ref="eText"
                                      >Contracts</span
                                    >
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
                            <div
                              class="ag-header-cell ag-column-last ag-header-parent-hidden ag-header-cell-wrap-text ag-header-cell-auto-height ag-focus-managed"
                              role="columnheader"
                              col-id="actions"
                              aria-colindex="9"
                              tabindex="-1"
                              style="top: 0px; height: 48px; width: 96px; left: 956px"
                            >
                              <div
                                class="ag-header-cell-resize ag-hidden"
                                data-ref="eResize"
                                role="presentation"
                                aria-hidden="true"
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
                                    <span class="ag-header-cell-text" data-ref="eText"></span>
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
                            <!-- …and 5 more like this (<div class="ag-header-cell ag-column-first ag-header-parent-hidden ag-header-cell-wrap-text ag-header-cell-auto-height ag-focus-managed">) -->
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
                        class="ag-pinned-left-floating-top ag-hidden"
                        data-ref="eContainer"
                        role="rowgroup"
                        aria-hidden="true"
                        style="width: 0px; max-width: 0px; min-width: 0px"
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
                          style="width: 1052px"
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
                          class="ag-pinned-left-cols-container ag-hidden"
                          data-ref="eContainer"
                          role="rowgroup"
                          aria-hidden="true"
                          style="height: 444px; width: 0px; max-width: 0px; min-width: 0px"
                        ></div>
                        <!--AG-ROW-CONTAINER-->
                        <div
                          class="ag-viewport ag-center-cols-viewport"
                          data-ref="eViewport"
                          role="rowgroup"
                          style="height: 444px"
                        >
                          <div
                            class="ag-center-cols-container"
                            data-ref="eContainer"
                            role="presentation"
                            style="width: 1052px; height: 444px"
                          >
                            <div
                              role="row"
                              comp-id="66"
                              tabindex="0"
                              row-index="0"
                              class="ag-row-even ag-row-no-focus ag-row ag-row-level-0 ag-row-position-absolute ag-row-first"
                              aria-rowindex="2"
                              row-id="plm"
                              style="transform: translateY(0px); height: 81px"
                            >
                              <div
                                role="gridcell"
                                comp-id="67"
                                col-id="drag"
                                class="ag-cell ag-cell-not-inline-editing ag-cell-normal-height ag-column-first"
                                tabindex="-1"
                                aria-colindex="1"
                                style="left: 0px; width: 44px"
                              >
                                <div class="ag-cell-wrapper" role="presentation">
                                  <div
                                    class="ag-drag-handle ag-row-drag"
                                    aria-hidden="true"
                                    style="touch-action: none"
                                  >
                                    <span
                                      class="ag-icon ag-icon-grip"
                                      role="presentation"
                                      unselectable="on"
                                    ></span>
                                  </div>
                                  <span class="ag-cell-value" role="presentation"></span>
                                </div>
                              </div>
                              <div
                                role="gridcell"
                                comp-id="69"
                                col-id="color"
                                class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height"
                                tabindex="-1"
                                aria-colindex="2"
                                style="left: 44px; width: 76px"
                              >
                                <span
                                  class="bcn-bsl__swatch"
                                  role="img"
                                  aria-label="Chart color"
                                  style="--_swatch: var(--bcn-mark-magenta)"
                                ></span>
                              </div>
                              <div
                                role="gridcell"
                                comp-id="70"
                                col-id="name"
                                tabindex="-1"
                                class="ag-cell ag-cell-not-inline-editing ag-cell-auto-height ag-cell-wrap-text bcn-bsl__lead"
                                aria-colindex="3"
                                style="left: 120px; width: 180px"
                              >
                                <div class="ag-cell-wrapper" role="presentation">
                                  <span class="ag-cell-value" role="presentation"
                                    >Planning &amp; management</span
                                  >
                                </div>
                              </div>
                              <div
                                role="gridcell"
                                comp-id="71"
                                col-id="code"
                                class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height"
                                tabindex="-1"
                                aria-colindex="4"
                                style="left: 300px; width: 88px"
                              >
                                PLM
                              </div>
                              <div
                                role="gridcell"
                                comp-id="72"
                                col-id="keywords"
                                tabindex="-1"
                                class="ag-cell ag-cell-not-inline-editing ag-cell-auto-height ag-cell-wrap-text"
                                aria-colindex="5"
                                style="left: 388px; width: 220px"
                              >
                                <div class="ag-cell-wrapper" role="presentation">
                                  <span class="ag-cell-value" role="presentation"
                                    >Project management, meetings, schedule, QA/QC, reporting</span
                                  >
                                </div>
                              </div>
                              <div
                                role="gridcell"
                                comp-id="73"
                                col-id="contracts"
                                class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height ag-right-aligned-cell"
                                tabindex="-1"
                                aria-colindex="6"
                                style="left: 608px; width: 112px"
                              >
                                5
                              </div>
                              <div
                                role="gridcell"
                                comp-id="74"
                                col-id="cost"
                                class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height ag-right-aligned-cell"
                                tabindex="-1"
                                aria-colindex="7"
                                style="left: 720px; width: 140px"
                              >
                                $1,620,000
                              </div>
                              <div
                                role="gridcell"
                                comp-id="75"
                                col-id="active"
                                class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height"
                                tabindex="-1"
                                aria-colindex="8"
                                style="left: 860px; width: 96px"
                              >
                                <esa-switch-toggle
                                  class="bcn-bsl__switch"
                                  size="sm"
                                  label-position="after"
                                  checked=""
                                ></esa-switch-toggle>
                              </div>
                              <div
                                role="gridcell"
                                comp-id="76"
                                col-id="actions"
                                class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height ag-column-last"
                                tabindex="-1"
                                aria-colindex="9"
                                style="left: 956px; width: 96px"
                              >
                                <span class="bcn-bsl__actions"
                                  ><span
                                    class="esa-button esa-button--variant-chrome esa-button--appearance-fill esa-button--sm esa-button--icon-only"
                                    ><button
                                      class="esa-button__native typography-microcopy-xs"
                                      type="button"
                                      aria-label="Edit Planning &amp; management"
                                      title="Edit Planning &amp; management"
                                      data-bsl-edit="true"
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
                                          <path
                                            d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"
                                          ></path>
                                          <path d="m15 5 4 4"></path></svg
                                      ></span></button></span
                                  ><esa-dropdown-menu position="below-end" width="auto"
                                    ><span
                                      class="esa-button esa-button--variant-chrome esa-button--appearance-fill esa-button--sm esa-button--icon-only"
                                      ><button
                                        class="esa-button__native typography-microcopy-xs"
                                        type="button"
                                        aria-label="More actions for Planning &amp; management"
                                        title="More actions"
                                        data-bsl-more="true"
                                        aria-haspopup="menu"
                                        aria-expanded="false"
                                        aria-controls="menu"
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
                                            <circle cx="12" cy="12" r="1"></circle>
                                            <circle cx="19" cy="12" r="1"></circle>
                                            <circle cx="5" cy="12" r="1"></circle></svg
                                        ></span></button></span></esa-dropdown-menu
                                ></span>
                              </div>
                            </div>
                            <div
                              role="row"
                              comp-id="77"
                              tabindex="0"
                              row-index="1"
                              class="ag-row-odd ag-row-no-focus ag-row ag-row-level-0 ag-row-position-absolute"
                              aria-rowindex="3"
                              row-id="env"
                              style="transform: translateY(81px); height: 81px"
                            >
                              <div
                                role="gridcell"
                                comp-id="78"
                                col-id="drag"
                                class="ag-cell ag-cell-not-inline-editing ag-cell-normal-height ag-column-first"
                                tabindex="-1"
                                aria-colindex="1"
                                style="left: 0px; width: 44px"
                              >
                                <div class="ag-cell-wrapper" role="presentation">
                                  <div
                                    class="ag-drag-handle ag-row-drag"
                                    aria-hidden="true"
                                    style="touch-action: none"
                                  >
                                    <span
                                      class="ag-icon ag-icon-grip"
                                      role="presentation"
                                      unselectable="on"
                                    ></span>
                                  </div>
                                  <span class="ag-cell-value" role="presentation"></span>
                                </div>
                              </div>
                              <div
                                role="gridcell"
                                comp-id="80"
                                col-id="color"
                                class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height"
                                tabindex="-1"
                                aria-colindex="2"
                                style="left: 44px; width: 76px"
                              >
                                <span
                                  class="bcn-bsl__swatch"
                                  role="img"
                                  aria-label="Chart color"
                                  style="--_swatch: var(--bcn-mark-cyan)"
                                ></span>
                              </div>
                              <div
                                role="gridcell"
                                comp-id="81"
                                col-id="name"
                                tabindex="-1"
                                class="ag-cell ag-cell-not-inline-editing ag-cell-auto-height ag-cell-wrap-text bcn-bsl__lead"
                                aria-colindex="3"
                                style="left: 120px; width: 180px"
                              >
                                <div class="ag-cell-wrapper" role="presentation">
                                  <span class="ag-cell-value" role="presentation"
                                    >Environmental &amp; permitting</span
                                  >
                                </div>
                              </div>
                              <div
                                role="gridcell"
                                comp-id="82"
                                col-id="code"
                                class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height"
                                tabindex="-1"
                                aria-colindex="4"
                                style="left: 300px; width: 88px"
                              >
                                ENV
                              </div>
                              <div
                                role="gridcell"
                                comp-id="83"
                                col-id="keywords"
                                tabindex="-1"
                                class="ag-cell ag-cell-not-inline-editing ag-cell-auto-height ag-cell-wrap-text"
                                aria-colindex="5"
                                style="left: 388px; width: 220px"
                              >
                                <div class="ag-cell-wrapper" role="presentation">
                                  <span class="ag-cell-value" role="presentation"
                                    >CEQA, NEPA, Section 404, biological and cultural surveys</span
                                  >
                                </div>
                              </div>
                              <div
                                role="gridcell"
                                comp-id="84"
                                col-id="contracts"
                                class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height ag-right-aligned-cell"
                                tabindex="-1"
                                aria-colindex="6"
                                style="left: 608px; width: 112px"
                              >
                                2
                              </div>
                              <div
                                role="gridcell"
                                comp-id="85"
                                col-id="cost"
                                class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height ag-right-aligned-cell"
                                tabindex="-1"
                                aria-colindex="7"
                                style="left: 720px; width: 140px"
                              >
                                $1,380,000
                              </div>
                              <div
                                role="gridcell"
                                comp-id="86"
                                col-id="active"
                                class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height"
                                tabindex="-1"
                                aria-colindex="8"
                                style="left: 860px; width: 96px"
                              >
                                <esa-switch-toggle
                                  class="bcn-bsl__switch"
                                  size="sm"
                                  label-position="after"
                                  checked=""
                                ></esa-switch-toggle>
                              </div>
                              <div
                                role="gridcell"
                                comp-id="87"
                                col-id="actions"
                                class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height ag-column-last"
                                tabindex="-1"
                                aria-colindex="9"
                                style="left: 956px; width: 96px"
                              >
                                <span class="bcn-bsl__actions"
                                  ><span
                                    class="esa-button esa-button--variant-chrome esa-button--appearance-fill esa-button--sm esa-button--icon-only"
                                    ><button
                                      class="esa-button__native typography-microcopy-xs"
                                      type="button"
                                      aria-label="Edit Environmental &amp; permitting"
                                      title="Edit Environmental &amp; permitting"
                                      data-bsl-edit="true"
```
