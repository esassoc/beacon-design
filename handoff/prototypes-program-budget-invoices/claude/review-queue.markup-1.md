# Review queue: markup, part 1 of 3

```html
<section class="bcn-pbq" data-pbq="" data-period="2026-10" aria-label="Invoice review queue">
  <esa-tab-layout
    data-pbq-tabs="true"
    tabs='[{"label":"Needs review","badge":7},{"label":"Approved","badge":412},{"label":"All invoices","badge":419}]'
    size="md"
    variant="underline"
    appearance="underline"
    ><div class="stack bcn-pbq__panel" data-gap="md">
      <div class="repel bcn-pbq__filters" data-gap="md">
        <div class="cluster bcn-pbq__fields" data-gap="sm">
          <esa-text-field
            class="bcn-pbq__search"
            data-pbq-search="true"
            label="Search"
            size="md"
            placeholder="e.g. HDR-3137 or ICF"
            autocomplete="off"
          ></esa-text-field
          ><esa-select
            class="bcn-pbq__select"
            data-pbq-org="true"
            label="Contractor"
            size="md"
            options='[{"label":"All","value":""},{"label":"HDR","value":"hdr"},{"label":"ICF","value":"icf"},{"label":"ESA","value":"esa"},{"label":"Larry Walker Associates","value":"lwa"},{"label":"DWR in-house","value":"dwr-inhouse"},{"label":"USACE in-house","value":"usace-inhouse"}]'
          ></esa-select
          ><esa-select
            class="bcn-pbq__select"
            data-pbq-agency="true"
            label="Agency"
            size="md"
            options='[{"label":"All","value":""},{"label":"DWR","value":"dwr"},{"label":"SAFCA","value":"safca"},{"label":"CVFPB","value":"cvfpb"},{"label":"USACE","value":"usace"}]'
          ></esa-select
          ><esa-select
            class="bcn-pbq__select"
            data-pbq-period="true"
            label="Billing period"
            size="md"
            options='[{"label":"All periods","value":""},{"label":"Oct 2026","value":"2026-10"}]'
          ></esa-select>
        </div>
        <p class="bcn-pbq__showing typography-body-md" data-pbq-showing="">
          Showing <strong data-pbq-shown="">7</strong> of
          <strong data-pbq-total="">7</strong> invoices
        </p>
      </div>
      <div data-pbq-gridwrap="">
        <div class="esa-card esa-card--padding-none">
          <div class="esa-card__body typography-body-md">
            <div class="bcn-pbq__host" data-pbq-host="">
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
                >
                  No Matching Rows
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
                    <div
                      class="ag-tab-guard ag-tab-guard-top"
                      role="presentation"
                      tabindex="0"
                    ></div>
                    <!--AG-GRID-BODY-->
                    <div
                      class="ag-root ag-unselectable ag-layout-auto-height ag-body-vertical-content-no-gap ag-body-horizontal-content-no-gap"
                      data-ref="eGridRoot"
                      role="grid"
                      aria-colcount="10"
                      aria-multiselectable="true"
                      aria-rowcount="8"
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
                            style="width: 1096px"
                          >
                            <div
                              class="ag-header-row ag-header-row-column"
                              role="row"
                              tabindex="0"
                              aria-rowindex="1"
                              style="top: 0px; height: 48px; width: 1096px"
                            >
                              <div
                                class="ag-header-cell ag-column-first ag-header-parent-hidden ag-focus-managed"
                                role="columnheader"
                                col-id="ag-Grid-SelectionColumn"
                                aria-colindex="1"
                                tabindex="-1"
                                style="top: 0px; height: 48px; width: 50px; left: 0px"
                              >
                                <div
                                  class="ag-header-cell-resize ag-hidden"
                                  data-ref="eResize"
                                  role="presentation"
                                  aria-hidden="true"
                                ></div>
                                <div
                                  role="presentation"
                                  class="ag-labeled ag-label-align-right ag-checkbox ag-input-field ag-header-select-all"
                                >
                                  <div
                                    class="ag-input-field-label ag-label ag-hidden ag-checkbox-label"
                                    data-ref="eLabel"
                                    aria-hidden="true"
                                    role="presentation"
                                    id="ag-41-label"
                                  ></div>
                                  <div
                                    class="ag-wrapper ag-input-wrapper ag-checkbox-input-wrapper"
                                    data-ref="eWrapper"
                                    role="presentation"
                                  >
                                    <input
                                      class="ag-input-field-input ag-checkbox-input"
                                      data-ref="eInput"
                                      type="checkbox"
                                      id="ag-41-input"
                                      tabindex="-1"
                                      aria-label="Column with Header Selection"
                                      style=""
                                    />
                                  </div>
                                </div>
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
                                class="ag-header-cell ag-header-parent-hidden ag-header-cell-sortable ag-focus-managed"
                                role="columnheader"
                                col-id="id"
                                aria-colindex="2"
                                tabindex="-1"
                                aria-sort="none"
                                style="
                                  top: 0px;
                                  height: 48px;
                                  width: 110px;
                                  left: 50px;
                                  touch-action: none;
                                "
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
                                      <span class="ag-header-cell-text" data-ref="eText"
                                        >Invoice</span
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
                                          ><span
                                            class="ag-icon ag-icon-asc"
                                            role="presentation"
                                            unselectable="on"
                                          ></span
                                        ></span>
                                        <span
                                          class="ag-sort-indicator-icon ag-sort-descending-icon ag-hidden"
                                          data-ref="eSortDesc"
                                          aria-hidden="true"
                                          ><span
                                            class="ag-icon ag-icon-desc"
                                            role="presentation"
                                            unselectable="on"
                                          ></span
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
                                          ><span
                                            class="ag-icon ag-icon-aasc"
                                            role="presentation"
                                            unselectable="on"
                                          ></span></span
                                        ><!-- …and 2 more like this (<span class="ag-sort-indicator-icon ag-sort-order ag-hidden">) -->
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div
                                class="ag-header-cell ag-header-parent-hidden ag-header-cell-sortable ag-right-aligned-header ag-focus-managed"
                                role="columnheader"
                                col-id="amount"
                                aria-colindex="6"
                                tabindex="-1"
                                aria-sort="none"
                                style="
                                  top: 0px;
                                  height: 48px;
                                  width: 120px;
                                  touch-action: none;
                                  left: 540px;
                                "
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
                                      <span class="ag-header-cell-text" data-ref="eText"
                                        >Amount</span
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
                                          ><span
                                            class="ag-icon ag-icon-asc"
                                            role="presentation"
                                            unselectable="on"
                                          ></span
                                        ></span>
                                        <span
                                          class="ag-sort-indicator-icon ag-sort-descending-icon ag-hidden"
                                          data-ref="eSortDesc"
                                          aria-hidden="true"
                                          ><span
                                            class="ag-icon ag-icon-desc"
                                            role="presentation"
                                            unselectable="on"
                                          ></span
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
                                          ><span
                                            class="ag-icon ag-icon-aasc"
                                            role="presentation"
                                            unselectable="on"
                                          ></span></span
                                        ><!-- …and 2 more like this (<span class="ag-sort-indicator-icon ag-sort-order ag-hidden">) -->
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div
                                class="ag-header-cell ag-column-last ag-header-parent-hidden ag-focus-managed"
                                role="columnheader"
                                col-id="review"
                                aria-colindex="10"
                                tabindex="-1"
                                style="
                                  top: 0px;
                                  height: 48px;
                                  width: 96px;
                                  touch-action: none;
                                  left: 1000px;
                                "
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
                              <!-- …and 6 more like this (<div class="ag-header-cell ag-column-first ag-header-parent-hidden ag-focus-managed">) -->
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
                            style="width: 1096px"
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
                      <div
                        class="ag-body ag-layout-auto-height"
                        data-ref="eBody"
                        role="presentation"
                      >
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
                            style="height: 364px; width: 0px; max-width: 0px; min-width: 0px"
                          ></div>
                          <!--AG-ROW-CONTAINER-->
                          <div
                            class="ag-viewport ag-center-cols-viewport"
                            data-ref="eViewport"
                            role="rowgroup"
                            style="height: 364px"
                          >
                            <div
                              class="ag-center-cols-container"
                              data-ref="eContainer"
                              role="presentation"
                              style="width: 1096px; height: 364px"
                            >
                              <div
                                role="row"
                                comp-id="55"
                                tabindex="0"
                                row-index="0"
                                class="ag-row-even ag-row-no-focus ag-row ag-row-level-0 ag-row-position-absolute ag-row-first"
                                aria-rowindex="2"
                                aria-selected="false"
                                row-id="HDR-3137"
                                style="transform: translateY(0px); height: 52px"
                              >
                                <div
                                  role="gridcell"
                                  comp-id="56"
                                  col-id="ag-Grid-SelectionColumn"
                                  class="ag-cell ag-cell-not-inline-editing ag-cell-normal-height ag-column-first"
                                  tabindex="-1"
                                  aria-colindex="1"
                                  style="left: 0px; width: 50px"
                                >
                                  <div class="ag-cell-wrapper" role="presentation">
                                    <div class="ag-selection-checkbox" role="presentation">
                                      <!--AG-CHECKBOX-->
                                      <div
                                        role="presentation"
                                        data-ref="eCheckbox"
                                        class="ag-labeled ag-label-align-right ag-checkbox ag-input-field"
                                      >
                                        <div
                                          class="ag-input-field-label ag-label ag-hidden ag-checkbox-label"
                                          data-ref="eLabel"
                                          aria-hidden="true"
                                          role="presentation"
                                          id="ag-58-label"
                                        ></div>
                                        <div
                                          class="ag-wrapper ag-input-wrapper ag-checkbox-input-wrapper"
                                          data-ref="eWrapper"
                                          role="presentation"
                                        >
                                          <input
                                            class="ag-input-field-input ag-checkbox-input"
                                            data-ref="eInput"
                                            type="checkbox"
                                            id="ag-58-input"
                                            tabindex="-1"
                                            aria-label="Press Space to toggle row selection (unchecked)"
                                            style=""
                                          />
                                        </div>
                                      </div>
                                    </div>
                                    <span class="ag-cell-value" role="presentation"></span>
                                  </div>
                                </div>
                                <div
                                  role="gridcell"
                                  comp-id="59"
                                  col-id="id"
                                  class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height"
                                  tabindex="-1"
                                  aria-colindex="2"
                                  style="left: 50px; width: 110px"
                                >
                                  HDR-3137
                                </div>
                                <div
                                  role="gridcell"
                                  comp-id="60"
                                  col-id="contractor"
                                  class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height"
                                  tabindex="-1"
                                  aria-colindex="3"
                                  style="left: 160px; width: 110px"
                                >
                                  HDR
                                </div>
                                <div
                                  role="gridcell"
                                  comp-id="120"
                                  col-id="amount"
                                  class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height bcn-pbq__num"
                                  tabindex="-1"
                                  aria-colindex="6"
                                  style="left: 540px; width: 120px"
                                >
                                  $98,412.50
                                </div>
                                <div
                                  role="gridcell"
                                  comp-id="124"
                                  col-id="review"
                                  class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height ag-column-last bcn-pbq__action"
                                  tabindex="-1"
                                  aria-colindex="10"
                                  style="left: 1000px; width: 96px"
                                >
                                  <span
                                    class="esa-button esa-button--variant-ghost esa-button--appearance-outline esa-button--sm"
                                    ><a
                                      class="esa-button__native typography-microcopy-xs"
                                      href="/beacon-design/prototypes/program-budget/invoices/HDR-3137"
                                      role="button"
                                      aria-label="Review HDR-3137"
                                      ><span class="esa-button__label">Review</span></a
                                    ></span
                                  >
                                </div>
                                <!-- …and 5 more like this (<div class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height">) -->
                              </div>
                              <div
                                role="row"
                                comp-id="61"
                                tabindex="0"
                                row-index="1"
                                class="ag-row-odd ag-row-no-focus ag-row ag-row-level-0 ag-row-position-absolute"
                                aria-rowindex="3"
                                aria-selected="false"
                                row-id="ICF-2047"
                                style="transform: translateY(52px); height: 52px"
                              >
                                <div
                                  role="gridcell"
                                  comp-id="62"
                                  col-id="ag-Grid-SelectionColumn"
                                  class="ag-cell ag-cell-not-inline-editing ag-cell-normal-height ag-column-first"
                                  tabindex="-1"
                                  aria-colindex="1"
                                  style="left: 0px; width: 50px"
                                >
                                  <div class="ag-cell-wrapper" role="presentation">
                                    <div class="ag-selection-checkbox" role="presentation">
                                      <!--AG-CHECKBOX-->
                                      <div
                                        role="presentation"
                                        data-ref="eCheckbox"
                                        class="ag-labeled ag-label-align-right ag-checkbox ag-input-field"
                                      >
                                        <div
                                          class="ag-input-field-label ag-label ag-hidden ag-checkbox-label"
                                          data-ref="eLabel"
                                          aria-hidden="true"
                                          role="presentation"
                                          id="ag-64-label"
                                        ></div>
                                        <div
                                          class="ag-wrapper ag-input-wrapper ag-checkbox-input-wrapper"
                                          data-ref="eWrapper"
                                          role="presentation"
                                        >
                                          <input
                                            class="ag-input-field-input ag-checkbox-input"
                                            data-ref="eInput"
                                            type="checkbox"
                                            id="ag-64-input"
                                            tabindex="-1"
                                            aria-label="Press Space to toggle row selection (unchecked)"
                                            style=""
                                          />
                                        </div>
                                      </div>
                                    </div>
                                    <span class="ag-cell-value" role="presentation"></span>
                                  </div>
                                </div>
                                <div
                                  role="gridcell"
                                  comp-id="65"
                                  col-id="id"
                                  class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height"
                                  tabindex="-1"
                                  aria-colindex="2"
                                  style="left: 50px; width: 110px"
                                >
                                  ICF-2047
                                </div>
                                <div
                                  role="gridcell"
                                  comp-id="66"
                                  col-id="contractor"
                                  class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height"
                                  tabindex="-1"
                                  aria-colindex="3"
                                  style="left: 160px; width: 110px"
                                >
                                  ICF
                                </div>
                                <div
                                  role="gridcell"
                                  comp-id="127"
                                  col-id="amount"
                                  class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height bcn-pbq__num"
                                  tabindex="-1"
                                  aria-colindex="6"
                                  style="left: 540px; width: 120px"
                                >
                                  $54,880.00
                                </div>
                                <div
                                  role="gridcell"
                                  comp-id="131"
                                  col-id="review"
                                  class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height ag-column-last bcn-pbq__action"
                                  tabindex="-1"
                                  aria-colindex="10"
                                  style="left: 1000px; width: 96px"
                                >
                                  <span
                                    class="esa-button esa-button--variant-ghost esa-button--appearance-outline esa-button--sm"
                                    ><a
                                      class="esa-button__native typography-microcopy-xs"
                                      href="/beacon-design/prototypes/program-budget/invoices/ICF-2047"
                                      role="button"
                                      aria-label="Review ICF-2047"
                                      ><span class="esa-button__label">Review</span></a
                                    ></span
                                  >
                                </div>
                                <!-- …and 5 more like this (<div class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height">) -->
                              </div>
                              <div
                                role="row"
                                comp-id="67"
                                tabindex="0"
                                row-index="2"
                                class="ag-row-even ag-row-no-focus ag-row ag-row-level-0 ag-row-position-absolute"
                                aria-rowindex="4"
                                aria-selected="false"
                                row-id="ESA-1838"
                                style="transform: translateY(104px); height: 52px"
                              >
                                <div
                                  role="gridcell"
                                  comp-id="68"
                                  col-id="ag-Grid-SelectionColumn"
                                  class="ag-cell ag-cell-not-inline-editing ag-cell-normal-height ag-column-first"
                                  tabindex="-1"
                                  aria-colindex="1"
                                  style="left: 0px; width: 50px"
                                >
                                  <div class="ag-cell-wrapper" role="presentation">
                                    <div class="ag-selection-checkbox" role="presentation">
                                      <!--AG-CHECKBOX-->
                                      <div
                                        role="presentation"
```
