# Settings lists: markup, part 5 of 7

```html
                      tabindex="0"
                      aria-disabled="true"
                    >
                      <span
                        class="ag-icon ag-icon-last"
                        role="presentation"
                        unselectable="on"
                      ></span>
                    </div>
                  </span>
                  <div
                    class="ag-tab-guard ag-tab-guard-bottom"
                    role="presentation"
                    tabindex="0"
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="esa-card__footer typography-meta">
          <p class="typography-body-sm bcn-bsl__footer" data-bsl-footer="">
            4 active agencies. Work-in-kind: sponsor staff time and sponsor-funded contract work
            credited toward the cost share.
          </p>
        </div>
      </div>
      <template data-bsl-tpl="actions"
        ><span class="bcn-bsl__actions" data-astro-cid-vfcpwvxp=""
          ><span
            class="esa-button esa-button--variant-chrome esa-button--appearance-fill esa-button--sm esa-button--icon-only"
            data-astro-cid-5nhxdd72=""
            ><button
              class="esa-button__native typography-microcopy-xs"
              type="button"
              aria-label="Edit"
              title="Edit"
              data-bsl-edit="true"
              data-astro-cid-vfcpwvxp="true"
              data-astro-cid-5nhxdd72=""
            >
              <span class="esa-icon esa-icon--sm" aria-hidden="true" data-astro-cid-wcwfib5m=""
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
                  data-astro-cid-wcwfib5m=""
                >
                  <path
                    d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"
                  ></path>
                  <path d="m15 5 4 4"></path></svg
              ></span></button></span
          ><esa-dropdown-menu position="below-end" data-astro-cid-vfcpwvxp="true"
            ><span
              class="esa-button esa-button--variant-chrome esa-button--appearance-fill esa-button--sm esa-button--icon-only"
              data-astro-cid-5nhxdd72=""
              ><button
                class="esa-button__native typography-microcopy-xs"
                type="button"
                aria-label="More actions"
                title="More actions"
                data-bsl-more="true"
                data-astro-cid-vfcpwvxp="true"
                data-astro-cid-5nhxdd72=""
              ></button></span></esa-dropdown-menu></span></template
      ><template data-bsl-tpl="ellipsis"
        ><span class="esa-icon esa-icon--sm" aria-hidden="true" data-astro-cid-wcwfib5m=""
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
            data-astro-cid-wcwfib5m=""
          >
            <circle cx="12" cy="12" r="1"></circle>
            <circle cx="19" cy="12" r="1"></circle>
            <circle cx="5" cy="12" r="1"></circle></svg></span></template
      ><!-- …and 2 more like this (<template>) -->
    </section>
    <div class="esa-alert-box esa-alert-box--info typography-body-sm">
      <div class="esa-alert-box__icon">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M12 16v-4"></path>
          <path d="M12 8h.01"></path>
        </svg>
      </div>
      <div class="esa-alert-box__body">
        <strong class="esa-alert-box__title typography-label-sm-strong">Divisions</strong>
        <div class="esa-alert-box__message">
          DWR is split into the Division of Multibenefit Initiatives (DMI) and the Division of Flood
          Planning and Implementation (DFPI). Open an agency to add, rename or retire divisions.
        </div>
      </div>
    </div>
  </div>
  <div slot="panel-2">
    <section
      class="bcn-bsl stack"
      data-gap="md"
      data-bsl=""
      data-kind="organizations"
      aria-labelledby="bcn-bsl-organizations-title"
    >
      <header class="repel" data-gap="md">
        <div class="stack bcn-bsl__intro" data-gap="2xs">
          <h2 id="bcn-bsl-organizations-title" class="typography-title-strong">Organizations</h2>
          <p class="typography-body-sm bcn-bsl__description">
            Contractors and in-house teams that send invoices or charges. The invoice prefix helps
            the AI match an uploaded file to the right organization and contract.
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
            aria-label="Search organizations"
            placeholder="Search organizations"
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
              ><span class="esa-button__label">Add organization</span>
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
                grid-id="3"
              >
                <div
                  class="ag-root-wrapper-body ag-layout-auto-height ag-focus-managed"
                  data-ref="rootWrapperBody"
                  role="presentation"
                >
                  <div class="ag-tab-guard ag-tab-guard-top" role="presentation" tabindex="0"></div>
                  <!--AG-GRID-BODY-->
                  <div
                    class="ag-root ag-unselectable ag-layout-auto-height ag-body-horizontal-content-no-gap ag-delay-render ag-body-vertical-content-no-gap"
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
                          style="width: 1136px"
                        >
                          <div
                            class="ag-header-row ag-header-row-column"
                            role="row"
                            tabindex="0"
                            aria-rowindex="1"
                            style="top: 0px; height: 48px; width: 1136px"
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
                              col-id="name"
                              aria-colindex="2"
                              tabindex="-1"
                              style="top: 0px; height: 48px; width: 200px; left: 44px"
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
                                      >Organization</span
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
                              class="ag-header-cell ag-header-parent-hidden ag-header-cell-wrap-text ag-header-cell-auto-height ag-right-aligned-header ag-focus-managed"
                              role="columnheader"
                              col-id="contracts"
                              aria-colindex="5"
                              tabindex="-1"
                              style="top: 0px; height: 48px; width: 112px; left: 576px"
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
                              style="top: 0px; height: 48px; width: 96px; left: 1040px"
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
                          style="width: 1136px"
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
                          style="height: 312px; width: 0px; max-width: 0px; min-width: 0px"
                        ></div>
                        <!--AG-ROW-CONTAINER-->
                        <div
                          class="ag-viewport ag-center-cols-viewport"
                          data-ref="eViewport"
                          role="rowgroup"
                          style="height: 312px"
                        >
                          <div
                            class="ag-center-cols-container"
                            data-ref="eContainer"
                            role="presentation"
                            style="width: 1136px; height: 312px"
                          >
                            <div
                              role="row"
                              comp-id="315"
                              tabindex="0"
                              row-index="0"
                              class="ag-row-even ag-row-no-focus ag-row ag-row-level-0 ag-row-position-absolute ag-row-first"
                              aria-rowindex="2"
                              row-id="hdr"
                              style="transform: translateY(0px); height: 52px"
                            >
                              <div
                                role="gridcell"
                                comp-id="316"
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
                                comp-id="318"
                                col-id="name"
                                class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height bcn-bsl__lead"
                                tabindex="-1"
                                aria-colindex="2"
                                style="left: 44px; width: 200px"
                              >
                                HDR
                              </div>
                              <div
                                role="gridcell"
                                comp-id="319"
                                col-id="type"
                                class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height"
                                tabindex="-1"
                                aria-colindex="3"
                                style="left: 244px; width: 200px"
                              >
                                Consultant
                              </div>
                              <div
                                role="gridcell"
                                comp-id="321"
                                col-id="contracts"
                                class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height ag-right-aligned-cell"
                                tabindex="-1"
                                aria-colindex="5"
                                style="left: 576px; width: 112px"
                              >
                                2
                              </div>
                              <div
                                role="gridcell"
                                comp-id="325"
                                col-id="actions"
                                class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height ag-column-last"
                                tabindex="-1"
                                aria-colindex="9"
                                style="left: 1040px; width: 96px"
                              >
                                <span class="bcn-bsl__actions"
                                  ><span
                                    class="esa-button esa-button--variant-chrome esa-button--appearance-fill esa-button--sm esa-button--icon-only"
                                    ><button
                                      class="esa-button__native typography-microcopy-xs"
                                      type="button"
                                      aria-label="Edit HDR"
                                      title="Edit HDR"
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
                                        aria-label="More actions for HDR"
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
                              <!-- …and 4 more like this (<div class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height bcn-bsl__lead">) -->
                            </div>
                            <div
                              role="row"
                              comp-id="326"
                              tabindex="0"
                              row-index="1"
                              class="ag-row-odd ag-row-no-focus ag-row ag-row-level-0 ag-row-position-absolute"
                              aria-rowindex="3"
                              row-id="icf"
                              style="transform: translateY(52px); height: 52px"
                            >
                              <div
                                role="gridcell"
                                comp-id="327"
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
                                comp-id="329"
                                col-id="name"
                                class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height bcn-bsl__lead"
                                tabindex="-1"
                                aria-colindex="2"
                                style="left: 44px; width: 200px"
                              >
                                ICF
                              </div>
                              <div
                                role="gridcell"
                                comp-id="330"
                                col-id="type"
                                class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height"
                                tabindex="-1"
                                aria-colindex="3"
                                style="left: 244px; width: 200px"
                              >
                                Consultant
                              </div>
                              <div
                                role="gridcell"
                                comp-id="332"
                                col-id="contracts"
                                class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height ag-right-aligned-cell"
                                tabindex="-1"
                                aria-colindex="5"
                                style="left: 576px; width: 112px"
                              >
                                2
                              </div>
                              <div
                                role="gridcell"
                                comp-id="336"
                                col-id="actions"
                                class="ag-cell-value ag-cell ag-cell-not-inline-editing ag-cell-normal-height ag-column-last"
                                tabindex="-1"
                                aria-colindex="9"
                                style="left: 1040px; width: 96px"
                              >
                                <span class="bcn-bsl__actions"
                                  ><span
                                    class="esa-button esa-button--variant-chrome esa-button--appearance-fill esa-button--sm esa-button--icon-only"
                                    ><button
                                      class="esa-button__native typography-microcopy-xs"
                                      type="button"
                                      aria-label="Edit ICF"
                                      title="Edit ICF"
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
                                        aria-label="More actions for ICF"
                                        title="More actions"
                                        data-bsl-more="true"
                                        aria-haspopup="menu"
                                        aria-expanded="false"
                                        aria-controls="menu"
                                      >
                                        <span class="esa-icon esa-icon--sm" aria-hidden="true"
                                          ><svg
```
