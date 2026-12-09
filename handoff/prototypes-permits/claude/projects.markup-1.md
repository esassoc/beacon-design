# Projects: markup, part 1 of 2

```html
<div class="pm-page">
  <div class="stack" data-gap="2xl">
    <header class="esa-page-header">
      <div class="esa-page-header__bar">
        <div class="esa-page-header__titles">
          <h1 class="esa-page-header__title typography-heading-lg">Projects</h1>
        </div>
        <div class="esa-page-header__actions typography-label-md">
          <span
            class="esa-button esa-button--variant-primary esa-button--appearance-fill esa-button--sm"
            ><button class="esa-button__native typography-microcopy-xs" type="button">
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
                  <path d="M5 12h14"></path>
                  <path d="M12 5v14"></path></svg></span
              ><span class="esa-button__label">New Project</span>
            </button></span
          >
        </div>
      </div>
    </header>
    <section
      class="bcn-ppl stack"
      data-gap="sm"
      aria-labelledby="bcn-ppl-my-projects"
      data-bcn-ppl=""
      data-member="Maya Okafor"
    >
      <template data-ppl-badge="all-issued"
        ><span
          class="esa-badge esa-badge--success esa-badge--md typography-microcopy-sm-strong"
          data-astro-cid-yahmuvtj=""
          ><span class="esa-badge__text" data-astro-cid-yahmuvtj="">All issued</span></span
        ></template
      ><template data-ppl-badge="on-track"
        ><span
          class="esa-badge esa-badge--success esa-badge--md typography-microcopy-sm-strong"
          data-astro-cid-yahmuvtj=""
          ><span class="esa-badge__text" data-astro-cid-yahmuvtj="">On track</span></span
        ></template
      ><!-- …and 2 more like this (<template>) -->
      <h2 id="bcn-ppl-my-projects" class="bcn-ppl__heading typography-heading-md">My Projects</h2>
      <ul class="bcn-ppl__grid grid" data-gap="md">
        <li class="bcn-ppl__item" data-project-id="coal-creek-fish-passage">
          <div class="esa-card esa-card--padding-compact">
            <div class="esa-card__header typography-title-sm-strong">
              <div class="bcn-ppl__head repel" data-gap="sm">
                <div class="bcn-ppl__titles">
                  <h3 class="bcn-ppl__name typography-title-sm-strong">
                    <a
                      class="bcn-ppl__link"
                      href="/beacon-design/prototypes/permits/projects/coal-creek-fish-passage"
                      >Coal Creek Fish Passage</a
                    >
                  </h3>
                  <p class="bcn-ppl__client typography-body-sm" data-fact="client">
                    Eastside Surface Water Utility
                  </p>
                </div>
                <span class="bcn-ppl__state" data-ppl-state=""
                  ><span
                    class="esa-badge esa-badge--success esa-badge--md typography-microcopy-sm-strong"
                    ><span class="esa-badge__text">On track</span></span
                  ></span
                >
              </div>
            </div>
            <div class="esa-card__body typography-body-md">
              <div class="stack" data-gap="md">
                <dl class="bcn-ppl__dates">
                  <div class="bcn-ppl__date">
                    <dt class="typography-label-sm">Expected All Issued</dt>
                    <dd class="typography-title-sm-strong" data-fact="expected">Mar 14, 2027</dd>
                    <dd class="bcn-ppl__vs typography-body-sm" data-fact="vs" data-tone="early">
                      <span class="bcn-ppl__vs-icon" data-icon="late"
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
                      ><span class="bcn-ppl__vs-icon" data-icon="early"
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
                      ><span data-fact="vs-text">109 days before construction start</span>
                    </dd>
                  </div>
                  <div class="bcn-ppl__date">
                    <dt class="typography-label-sm">Construction Start</dt>
                    <dd class="typography-title-sm-strong" data-fact="start">Jul 1, 2027</dd>
                    <dd class="bcn-ppl__muted typography-body-sm" data-fact="start-sub">
                      In 251 days
                    </dd>
                  </div>
                </dl>
                <div class="bcn-mix" data-bcn-mix="">
                  <div class="bcn-mix__lead typography-label-md">
                    <span data-mix-label="">4 of 10 issued</span>
                  </div>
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
                <div class="bcn-ppl__foot typography-body-sm">
                  <span class="bcn-ppl__who"
                    ><span data-fact="number">2025-0417</span><span aria-hidden="true">·</span
                    ><!-- …and 3 more like this (<span>) --></span
                  >
                  <ul class="bcn-ppl__attention cluster" data-gap="sm">
                    <li><span class="bcn-ppl__n">2</span> waiting on another permit</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </li>
        <li class="bcn-ppl__item" data-project-id="northshore-trail-extension" hidden="">
          <div class="esa-card esa-card--padding-compact">
            <div class="esa-card__header typography-title-sm-strong">
              <div class="bcn-ppl__head repel" data-gap="sm">
                <div class="bcn-ppl__titles">
                  <h3 class="bcn-ppl__name typography-title-sm-strong">
                    <a
                      class="bcn-ppl__link"
                      href="/beacon-design/prototypes/permits/projects/northshore-trail-extension"
                      >Northshore Trail Extension</a
                    >
                  </h3>
                  <p class="bcn-ppl__client typography-body-sm" data-fact="client">
                    Northshore Parks District
                  </p>
                </div>
                <span class="bcn-ppl__state" data-ppl-state=""
                  ><span
                    class="esa-badge esa-badge--danger esa-badge--md typography-microcopy-sm-strong"
                    ><span class="esa-badge__text">At risk</span></span
                  ></span
                >
              </div>
            </div>
            <div class="esa-card__body typography-body-md">
              <div class="stack" data-gap="md">
                <dl class="bcn-ppl__dates">
                  <div class="bcn-ppl__date">
                    <dt class="typography-label-sm">Expected All Issued</dt>
                    <dd class="typography-title-sm-strong" data-fact="expected">Sep 25, 2027</dd>
                    <dd class="bcn-ppl__vs typography-body-sm" data-fact="vs" data-tone="late">
                      <span class="bcn-ppl__vs-icon" data-icon="late"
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
                      ><span class="bcn-ppl__vs-icon" data-icon="early"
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
                      ><span data-fact="vs-text">163 days after construction start</span>
                    </dd>
                  </div>
                  <div class="bcn-ppl__date">
                    <dt class="typography-label-sm">Construction Start</dt>
                    <dd class="typography-title-sm-strong" data-fact="start">Apr 15, 2027</dd>
                    <dd class="bcn-ppl__muted typography-body-sm" data-fact="start-sub">
                      In 174 days
                    </dd>
                  </div>
                </dl>
                <div class="bcn-mix" data-bcn-mix="">
                  <div class="bcn-mix__lead typography-label-md">
                    <span data-mix-label="">8 of 11 issued</span>
                  </div>
                  <div
                    class="bcn-mix__bar"
                    role="img"
                    aria-label="8 issued, 1 in agency review, 1 preparing, 1 not started"
                    data-mix-bar=""
                  >
                    <span class="bcn-mix__seg" data-stage="issued" style="flex-grow: 8"></span
                    ><span class="bcn-mix__seg" data-stage="review" style="flex-grow: 1"></span
                    ><!-- …and 2 more like this (<span class="bcn-mix__seg">) -->
                  </div>
                  <ul class="bcn-mix__legend typography-body-sm" aria-hidden="true">
                    <li data-stage="issued">
                      <span class="bcn-mix__dot"></span
                      ><span class="bcn-mix__n" data-mix-count="">8</span>Issued
                    </li>
                    <li data-stage="review">
                      <span class="bcn-mix__dot"></span
                      ><span class="bcn-mix__n" data-mix-count="">1</span>In Agency Review
                    </li>
                    <!-- …and 2 more like this (<li>) -->
                  </ul>
                </div>
                <div class="bcn-ppl__foot typography-body-sm">
                  <span class="bcn-ppl__who"
                    ><span data-fact="number">2025-0288</span><span aria-hidden="true">·</span
                    ><!-- …and 3 more like this (<span>) --></span
                  >
                  <ul class="bcn-ppl__attention cluster" data-gap="sm">
                    <li><span class="bcn-ppl__n">1</span> waiting on another permit</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </li>
        <!-- …and 2 more like this (<li class="bcn-ppl__item">) -->
      </ul>
      <div data-ppl-empty="" hidden="">
        <div class="esa-empty-state esa-empty-state--md">
          <h3 class="esa-empty-state__title typography-label-md-strong">
            You're not on any active projects
          </h3>
          <p class="esa-empty-state__description typography-body-sm">
            Find your project in All projects, then add yourself to its team.
          </p>
          <div class="esa-empty-state__actions typography-label-md"></div>
        </div>
      </div>
    </section>
    <!-- script type="module" removed (0 bytes) -->
    <section class="bcn-pprg stack" data-gap="sm" data-pprg="" aria-labelledby="bcn-pprg-heading">
      <h2 id="bcn-pprg-heading" class="bcn-pprg__heading typography-heading-md">All Projects</h2>
      <div class="esa-card esa-card--padding-compact">
        <div class="esa-card__body typography-body-md">
          <div class="bcn-pprg__toolbar">
            <div class="cluster" data-gap="xs">
              <span class="bcn-gchrome__search"
                ><esa-text-field
                  placeholder="Search projects…"
                  size="sm"
                  data-pprg-search="true"
                ></esa-text-field
                ><span data-pprg-search-clear="true" class="astro-kspn7qo2" hidden=""
                  ><span
                    class="esa-button esa-button--variant-chrome esa-button--appearance-fill esa-button--sm esa-button--icon-only"
                    ><button
                      class="esa-button__native typography-microcopy-xs"
                      type="button"
                      aria-label="Clear search"
                      title="Clear search"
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
                          <path d="M18 6 6 18"></path>
                          <path d="m6 6 12 12"></path></svg
                      ></span></button></span></span></span
              ><esa-button-toggle
                size="sm"
                aria-label="Show projects"
                data-pprg-status="true"
                data-options='[{"label":"Active","value":"Active"},{"label":"Closed","value":"Closed"},{"label":"All","value":"all"}]'
              ></esa-button-toggle>
            </div>
            <span data-pprg-clear-filters="true" class="astro-kspn7qo2"
              ><span
                class="esa-button esa-button--variant-ghost esa-button--appearance-outline esa-button--sm"
                ><button class="esa-button__native typography-microcopy-xs" type="button">
                  <span class="esa-button__label">Clear Filters</span>
                </button></span
              ></span
            >
          </div>
          <div class="bcn-pprg__host" data-pprg-host="">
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
                  <div class="ag-tab-guard ag-tab-guard-top" role="presentation" tabindex="0"></div>
                  <!--AG-GRID-BODY-->
                  <div
                    class="ag-root ag-unselectable ag-layout-auto-height ag-body-horizontal-content-no-gap ag-body-vertical-content-no-gap"
                    data-ref="eGridRoot"
                    role="grid"
                    aria-colcount="8"
                    aria-rowcount="5"
                  >
                    <!--AG-HEADER-ROOT-->
                    <div
                      class="ag-header ag-focus-managed ag-pivot-off ag-header-allow-overflow"
                      role="presentation"
                      style="height: 45px; min-height: 45px"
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
                          style="width: 1040px"
                        >
                          <div
                            class="ag-header-row ag-header-row-column"
                            role="row"
                            tabindex="0"
                            aria-rowindex="1"
                            style="top: 0px; height: 44px; width: 1040px"
                          >
                            <div
                              class="ag-header-cell ag-column-first ag-header-parent-hidden ag-header-cell-sortable ag-focus-managed"
                              role="columnheader"
                              col-id="name"
                              aria-colindex="1"
                              tabindex="-1"
                              aria-sort="none"
                              style="
                                top: 0px;
                                height: 44px;
                                width: 200px;
                                touch-action: none;
                                left: 0px;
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
                                  <span
                                    class="ag-header-icon ag-header-cell-filter-button"
                                    data-ref="eFilterButton"
                                    aria-hidden="true"
                                    ><span
                                      class="ag-icon ag-icon-filter"
                                      role="presentation"
                                      unselectable="on"
                                    ></span
                                  ></span>
                                  <div
                                    class="ag-header-cell-label"
                                    data-ref="eLabel"
                                    role="presentation"
                                  >
                                    <span class="ag-header-cell-text" data-ref="eText"
                                      >Project</span
                                    >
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
                              class="ag-header-cell ag-header-parent-hidden ag-header-cell-sortable ag-focus-managed"
                              role="columnheader"
                              col-id="number"
                              aria-colindex="2"
                              tabindex="-1"
                              aria-sort="none"
                              style="
                                top: 0px;
                                height: 44px;
                                width: 115px;
                                touch-action: none;
                                left: 200px;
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
                                  <span
                                    class="ag-header-icon ag-header-cell-filter-button"
                                    data-ref="eFilterButton"
                                    aria-hidden="true"
                                    ><span
                                      class="ag-icon ag-icon-filter"
                                      role="presentation"
                                      unselectable="on"
                                    ></span
                                  ></span>
                                  <div
                                    class="ag-header-cell-label"
                                    data-ref="eLabel"
                                    role="presentation"
                                  >
                                    <span class="ag-header-cell-text" data-ref="eText"
                                      >Project no.</span
                                    >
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
                              class="ag-header-cell ag-column-last ag-header-parent-hidden ag-header-cell-sortable ag-focus-managed"
                              role="columnheader"
                              col-id="status"
                              aria-colindex="8"
                              tabindex="-1"
                              aria-sort="none"
                              style="
                                top: 0px;
                                height: 44px;
                                width: 95px;
                                touch-action: none;
                                left: 945px;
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
                                  <span
                                    class="ag-header-icon ag-header-cell-filter-button"
                                    data-ref="eFilterButton"
                                    aria-hidden="true"
                                    ><span
                                      class="ag-icon ag-icon-filter"
                                      role="presentation"
                                      unselectable="on"
                                    ></span
                                  ></span>
                                  <div
                                    class="ag-header-cell-label"
                                    data-ref="eLabel"
                                    role="presentation"
                                  >
                                    <span class="ag-header-cell-text" data-ref="eText">Status</span>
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
                            <!-- …and 5 more like this (<div class="ag-header-cell ag-column-first ag-header-parent-hidden ag-header-cell-sortable ag-focus-managed">) -->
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
                          style="width: 1040px"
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
                          style="height: 224px; width: 0px; max-width: 0px; min-width: 0px"
                          aria-hidden="true"
                        ></div>
                        <!--AG-ROW-CONTAINER-->
                        <div
                          class="ag-viewport ag-center-cols-viewport"
                          data-ref="eViewport"
                          role="rowgroup"
                          style="height: 224px"
                        >
                          <div
                            class="ag-center-cols-container"
                            data-ref="eContainer"
                            role="presentation"
                            style="width: 1040px; height: 224px"
                          >
                            <div
                              role="row"
                              comp-id="64"
                              tabindex="0"
                              row-index="0"
                              class="ag-row-even ag-row-no-focus ag-row ag-row-level-0 ag-row-position-absolute ag-row-first"
                              aria-rowindex="2"
                              row-id="coal-creek-fish-passage"
                              style="transform: translateY(0px); height: 56px"
                            >
                              <div
                                role="gridcell"
                                comp-id="65"
                                col-id="name"
                                tabindex="-1"
                                class="ag-cell ag-cell-not-inline-editing ag-cell-auto-height ag-cell-wrap-text ag-column-first"
                                aria-colindex="1"
                                style="left: 0px; width: 200px"
                              >
                                <div class="ag-cell-wrapper" role="presentation">
                                  <span class="ag-cell-value" role="presentation"
                                    ><a
                                      class="bcn-pprg__name"
                                      href="/beacon-design/prototypes/permits/projects/coal-creek-fish-passage"
                                      >Coal Creek Fish Passage</a
                                    ></span
                                  >
                                </div>
                              </div>
                              <div
                                role="gridcell"
                                comp-id="66"
                                col-id="number"
                                tabindex="-1"
                                class="ag-cell ag-cell-not-inline-editing ag-cell-auto-height ag-cell-wrap-text"
                                aria-colindex="2"
                                style="left: 200px; width: 115px"
                              >
                                <div class="ag-cell-wrapper" role="presentation">
                                  <span class="ag-cell-value" role="presentation">2025-0417</span>
                                </div>
                              </div>
                              <div
                                role="gridcell"
                                comp-id="72"
                                col-id="status"
                                tabindex="-1"
                                class="ag-cell ag-cell-not-inline-editing ag-cell-auto-height ag-cell-wrap-text ag-column-last"
                                aria-colindex="8"
                                style="left: 945px; width: 95px"
                              >
                                <div class="ag-cell-wrapper" role="presentation">
                                  <span class="ag-cell-value" role="presentation">Active</span>
                                </div>
                              </div>
                              <!-- …and 5 more like this (<div class="ag-cell ag-cell-not-inline-editing ag-cell-auto-height ag-cell-wrap-text ag-column-first">) -->
                            </div>
                            <div
                              role="row"
                              comp-id="73"
                              tabindex="0"
                              row-index="1"
                              class="ag-row-odd ag-row-no-focus ag-row ag-row-level-0 ag-row-position-absolute"
                              aria-rowindex="3"
                              row-id="northshore-trail-extension"
                              style="transform: translateY(56px); height: 56px"
                            >
                              <div
                                role="gridcell"
                                comp-id="74"
                                col-id="name"
                                tabindex="-1"
                                class="ag-cell ag-cell-not-inline-editing ag-cell-auto-height ag-cell-wrap-text ag-column-first"
                                aria-colindex="1"
                                style="left: 0px; width: 200px"
                              >
                                <div class="ag-cell-wrapper" role="presentation">
                                  <span class="ag-cell-value" role="presentation"
                                    ><a
                                      class="bcn-pprg__name"
                                      href="/beacon-design/prototypes/permits/projects/northshore-trail-extension"
                                      >Northshore Trail Extension</a
                                    ></span
                                  >
                                </div>
                              </div>
                              <div
                                role="gridcell"
                                comp-id="75"
                                col-id="number"
                                tabindex="-1"
                                class="ag-cell ag-cell-not-inline-editing ag-cell-auto-height ag-cell-wrap-text"
                                aria-colindex="2"
                                style="left: 200px; width: 115px"
                              >
                                <div class="ag-cell-wrapper" role="presentation">
                                  <span class="ag-cell-value" role="presentation">2025-0288</span>
                                </div>
                              </div>
                              <div
                                role="gridcell"
                                comp-id="81"
                                col-id="status"
                                tabindex="-1"
```
