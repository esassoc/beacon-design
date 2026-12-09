# Daily Report DR-0115: markup, part 1 of 3

```html
<div class="modern-layout__body">
  <!-- ─── side-nav-modern ─── -->
  <nav class="side-nav" id="side-nav">
    <div class="sidebar-header">
      <a href="#home" class="site-logo" aria-label="Beacon home"
        ><img src="/beacon-design/beacon-icon.svg" alt="Beacon" class="site-logo__img"
      /></a>
    </div>
    <!-- project-switcher (ported from project-switcher.component) -->
    <div class="project-switcher-container">
      <button type="button" class="project-switcher__trigger">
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
            <path d="m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9"></path>
            <path d="m18 15 4-4"></path>
            <path
              d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"
            ></path></svg></span
        ><span class="project-switcher__name">Anderson Dam Seismic Retrofit</span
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
            <path d="m6 9 6 6 6-6"></path></svg
        ></span>
      </button>
    </div>
    <div class="main-nav">
      <div class="nav-section">
        <a href="#setup-wizard" class="nav-section__header nav-section__header--link"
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
                d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"
              ></path>
              <circle cx="12" cy="12" r="10"></circle></svg></span
          ><span class="nav-section__title">Setup Wizard</span></a
        >
      </div>
      <div class="nav-section nav-section--collapsed">
        <button type="button" class="nav-section__header" aria-expanded="false">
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
              <rect width="7" height="9" x="3" y="3" rx="1"></rect>
              <rect width="7" height="5" x="14" y="3" rx="1"></rect>
              <!-- …and 2 more like this (<rect>) -->
            </svg></span
          ><span class="nav-section__title">Project</span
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
              <path d="m6 9 6 6 6-6"></path></svg
          ></span>
        </button>
        <ul class="nav-section__items">
          <li class="nav-item"><a href="#dashboard" class="nav-sublink">Dashboard</a></li>
          <li class="nav-item">
            <a href="/beacon-design/prototypes/lists" class="nav-sublink">Lists</a>
          </li>
          <!-- …and 2 more like this (<li class="nav-item">) -->
        </ul>
      </div>
      <hr class="nav-divider" aria-hidden="true" />
      <div class="nav-section nav-section--collapsed">
        <button type="button" class="nav-section__header" aria-expanded="false">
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
              <path d="M19.07 4.93A10 10 0 0 0 6.99 3.34"></path>
              <path d="M4 6h.01"></path>
              <!-- …and 4 more like this (<path>) -->
              <circle cx="12" cy="12" r="2"></circle>
              <path d="m13.41 10.59 5.66-5.66"></path></svg></span
          ><span class="nav-section__title">Tracking</span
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
              <path d="m6 9 6 6 6-6"></path></svg
          ></span>
        </button>
        <ul class="nav-section__items">
          <li class="nav-item">
            <a href="#tracking-summary" class="nav-sublink">Tracking Summary</a>
          </li>
          <li class="nav-item">
            <a href="#project-tracking" class="nav-sublink">Project Tracking</a>
          </li>
          <!-- …and 2 more like this (<li class="nav-item">) -->
        </ul>
      </div>
      <div class="nav-section nav-section--active">
        <button type="button" class="nav-section__header" aria-expanded="true">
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
                d="M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0"
              ></path>
              <circle cx="12" cy="8" r="2"></circle>
              <path
                d="M8.714 14h-3.71a1 1 0 0 0-.948.683l-2.004 6A1 1 0 0 0 3 22h18a1 1 0 0 0 .948-1.316l-2-6a1 1 0 0 0-.949-.684h-3.712"
              ></path></svg></span
          ><span class="nav-section__title">Monitoring</span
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
              <path d="m6 9 6 6 6-6"></path></svg
          ></span>
        </button>
        <ul class="nav-section__items">
          <li class="nav-item">
            <a href="/beacon-design/prototypes/monitoring/dashboard" class="nav-sublink"
              >Monitoring Portal</a
            >
          </li>
          <li class="nav-item">
            <a href="/beacon-design/prototypes/ghg-emissions" class="nav-sublink active"
              >GHG Emissions</a
            >
          </li>
          <li class="nav-item">
            <a href="/beacon-design/prototypes/monitoring/data" class="nav-sublink">Data</a>
          </li>
        </ul>
      </div>
      <div class="nav-section nav-section--collapsed">
        <button type="button" class="nav-section__header" aria-expanded="false">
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
              <rect width="8" height="4" x="8" y="2" rx="1" ry="1"></rect>
              <path
                d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"
              ></path>
              <path d="M12 11h4"></path>
              <!-- …and 3 more like this (<path>) -->
            </svg></span
          ><span class="nav-section__title">Reporting</span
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
              <path d="m6 9 6 6 6-6"></path></svg
          ></span>
        </button>
        <ul class="nav-section__items">
          <li class="nav-item">
            <a href="#progress-report" class="nav-sublink">Progress Report</a>
          </li>
          <li class="nav-item"><a href="#report-center" class="nav-sublink">Report Center</a></li>
        </ul>
      </div>
      <hr class="nav-divider" aria-hidden="true" />
      <div class="nav-section nav-section--collapsed">
        <button type="button" class="nav-section__header" aria-expanded="false">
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
              <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
              <path d="M3 5V19A9 3 0 0 0 21 19V5"></path>
              <path d="M3 12A9 3 0 0 0 21 12"></path></svg></span
          ><span class="nav-section__title">Data Catalog</span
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
              <path d="m6 9 6 6 6-6"></path></svg
          ></span>
        </button>
        <ul class="nav-section__items">
          <li class="nav-item">
            <a href="#dc-source-documents" class="nav-sublink">Source Documents</a>
          </li>
          <li class="nav-item"><a href="#dc-commitments" class="nav-sublink">Commitments</a></li>
          <!-- …and 3 more like this (<li class="nav-item">) -->
        </ul>
      </div>
    </div>
  </nav>
  <!-- content -->
  <div class="modern-layout__content">
    <!-- bcn-lego-checked: esa-breadcrumbs exists, but this whole layout is a deliberate
     VERBATIM port of prod's page-layout + breadcrumbs (see the file header) so that
     ported Angular views match the live app; the lego has a different anatomy (no
     home glyph, its own spacing) and swapping it would restyle the breadcrumb row on
     all 39 pages at once. That migration is its own decision, not a side effect of
     moving where the row sits. Only the POSITION and an end slot changed here. -->
    <div class="page-layout">
      <section class="page-layout__breadcrumbs">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <div class="breadcrumbs__items">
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
                <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"></path>
                <path
                  d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
                ></path></svg></span
            ><a class="breadcrumb-item" href="#project">Anderson Dam Seismic Retrofit</a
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
                <path d="m9 18 6-6-6-6"></path></svg></span
            ><a class="breadcrumb-item" href="/beacon-design/prototypes/ghg-emissions"
              >GHG Emissions</a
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
                <path d="m9 18 6-6-6-6"></path></svg></span
            ><span class="breadcrumb-item" aria-current="page">DR-0115</span>
          </div>
        </nav>
      </section>
      <div class="page-layout__container">
        <section
          class="page-layout__title"
          style="--page-title-icon-color: var(--color-content-brand)"
        >
          <div class="page-layout__title-main">
            <h1>
              <span class="esa-icon esa-icon--lg" aria-hidden="true"
                ><svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  focusable="false"
                >
                  <path d="M13 17V9"></path>
                  <path d="M18 17v-3"></path>
                  <!-- …and 2 more like this (<path>) -->
                </svg></span
              >Daily Report DR-0115
            </h1>
            <span class="bcn-ghg-status"
              ><span data-ghg-status-when="needs-look"
                ><span
                  class="esa-badge esa-badge--warning esa-badge--sm typography-microcopy-xs-strong"
                  ><span class="esa-badge__text">Needs Review</span></span
                ></span
              ><span data-ghg-status-when="ready" hidden=""
                ><span
                  class="esa-badge esa-badge--info esa-badge--sm typography-microcopy-xs-strong"
                  ><span class="esa-badge__text">Ready to Finalize</span></span
                ></span
              ></span
            >
          </div>
          <div class="page-layout__utilities">
            <span
              ><span
                class="esa-button esa-button--variant-ghost esa-button--appearance-fill esa-button--sm esa-button--icon-only"
                ><a
                  class="esa-button__native typography-microcopy-xs"
                  href="/beacon-design/prototypes/ghg-emissions/reports/hl-0115"
                  role="button"
                  aria-label="Previous report"
                  title="Previous report"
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
                      <path d="m15 18-6-6 6-6"></path></svg></span></a></span
              ><span
                class="esa-button esa-button--variant-ghost esa-button--appearance-fill esa-button--sm esa-button--disabled esa-button--icon-only"
                ><button
                  class="esa-button__native typography-microcopy-xs"
                  type="button"
                  disabled=""
                  aria-label="Next report"
                  title="Next report"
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
                      <path d="m9 18 6-6-6-6"></path></svg
                  ></span></button></span
            ></span>
          </div>
        </section>
        <section class="page-layout__content">
          <div
            class="sidebar bcn-ghg-split"
            data-side="end"
            style="--sidebar-width: 20rem; --sidebar-content-min: 50rem; --gap: var(--spacing-500)"
          >
            <div class="bcn-ghg-split__aside">
              <div class="esa-card esa-card--padding-compact">
                <div class="esa-card__header">
                  <div class="esa-card__header-content">
                    <div class="esa-card__titles">
                      <h3 class="esa-card__title typography-title-sm-strong">Details</h3>
                    </div>
                  </div>
                </div>
                <div class="esa-card__body typography-body-md">
                  <div class="bcn-ghg-details__rows">
                    <div class="bcn-key-value" data-size="sm" data-layout="row">
                      <span class="bcn-key-value__key typography-label-sm">Report</span
                      ><span class="bcn-key-value__val typography-label-sm-strong">DR-0115</span>
                    </div>
                    <div class="bcn-key-value" data-size="sm" data-layout="row">
                      <span class="bcn-key-value__key typography-label-sm">Contractor</span
                      ><span class="bcn-key-value__val typography-label-sm-strong"
                        >Northgate Constructors</span
                      >
                    </div>
                    <!-- …and 6 more like this (<div class="bcn-key-value">) -->
                  </div>
                </div>
                <div class="esa-card__footer typography-meta">
                  <div class="bcn-ghg-details__action" data-ghg-lock="">
                    <span
                      class="esa-button esa-button--variant-primary esa-button--appearance-fill esa-button--sm esa-button--disabled"
                      ><button
                        class="esa-button__native typography-microcopy-xs"
                        type="button"
                        disabled=""
                      >
                        <span class="esa-button__label">Finalize Report</span>
                      </button></span
                    >
                  </div>
                </div>
              </div>
              <!-- script type="module" removed (474 bytes) -->
            </div>
            <div class="bcn-ghg-split__main stack" data-gap="lg">
              <section
                class="bcn-ghgest"
                data-ghg-estimate="DR-0115"
                data-ghg-base-total="1.17"
                data-ghg-base-counted="4"
                data-ghg-lines="5"
                aria-label="Estimated emissions from DR-0115"
                data-ghg-ready="false"
              >
                <header class="bcn-ghgest__band">
                  <div class="bcn-ghgest__figure">
                    <span class="bcn-ghgest__eyeline">Estimated emissions from DR-0115</span
                    ><span class="bcn-ghgest__totalrow"
                      ><span class="bcn-ghgest__total" data-ghg-total="">1.17</span
                      ><span class="bcn-ghgest__unit">t CO2e</span></span
                    >
                  </div>
                  <span
                    class="esa-button esa-button--variant-secondary esa-button--appearance-outline esa-button--sm"
                    ><button
                      class="esa-button__native typography-microcopy-xs"
                      type="button"
                      data-ghg-add-source="true"
                      data-ghg-contractor="ng"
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
                          <path d="M5 12h14"></path>
                          <path d="M12 5v14"></path></svg></span
                      ><span class="esa-button__label">Add Emission Source</span>
                    </button></span
                  >
                </header>
                <template data-ghg-proto=""
                  ><span class="bcn-eq" role="group" aria-label="—  ×" data-astro-cid-4bmqlgpy=""
                    ><span
                      class="bcn-eq__piece bcn-eq__piece--known"
                      data-eq-term="0"
                      data-astro-cid-4bmqlgpy=""
                      ><span class="bcn-eq__value" data-astro-cid-4bmqlgpy="">—</span
                      ><span class="bcn-eq__label" data-astro-cid-4bmqlgpy=""></span></span
                    ><span class="bcn-eq__op" aria-hidden="true" data-astro-cid-4bmqlgpy=""
                      >×</span
                    ></span
                  >
                  <script
                    type="module"
                    src="/beacon-design/_astro/BcnEquationStrip.astro_astro_type_script_index_0_lang.C46LrlnD.js"
                  ></script
                ></template>
                <table class="bcn-ghgest__table">
                  <colgroup>
                    <col class="bcn-ghgest__col-unit" />
                    <col />
                    <col class="bcn-ghgest__col-basis" />
                    <col class="bcn-ghgest__col-menu" />
                  </colgroup>
                  <thead>
                    <tr>
                      <th scope="col">Emission Source</th>
                      <th scope="col">Calculation</th>
                      <!-- …and 2 more like this (<th>) -->
                    </tr>
                  </thead>
                  <tbody>
                    <tr
                      data-ghg-line="DZ-02"
                      data-ghg-hp-idx="0"
                      data-ghg-result-idx="8"
                      data-ghg-lf="0.43"
                      data-ghg-co2="530"
                      data-ghg-hours-value="10.5"
                      data-ghg-tons="0.6050745"
                      data-ghg-measure="hours"
                      data-ghg-measure-idx="4"
                      data-ghg-rate="530"
                      data-ghg-hp="354"
                      data-ghg-compose='{"unitId":"DZ-02","measure":"hours","factorSetId":"fs-dozer-300","hp":{"value":354,"how":"inventory"},"lf":{"value":0.43,"how":"factor-set"},"rate":{"value":530,"how":"factor-set"},"activity":{"value":7.5,"how":"report"},"modifiers":[],"baselineRate":null}'
                      data-ghg-set-name="Crawler Dozers, 300 to 600 hp, OFFROAD2017"
                      data-ghg-assumption-name=""
                      data-ghg-report-value="7.5"
                      data-ghg-quote="Cat D6 dozer, unit DZ-02: 7.5 hours, excavation and spreading."
                    >
                      <td>
                        <button
                          type="button"
                          class="bcn-ghgest__unitcell"
                          data-ghg-open-equipment="DZ-02"
                          aria-label="Open emission source DZ-02"
                        >
                          <span class="bcn-cbadge bcn-cbadge--sm bcn-cbadge--record">DZ-02</span
                          ><span class="bcn-ghgest__unitname" title="Medium Bulldozer"
                            >Medium Bulldozer</span
                          >
                        </button>
                      </td>
                      <td data-ghg-calc="">
                        <span
                          class="bcn-eq"
                          role="group"
                          aria-label="354 hp × 0.43 load factor × 7.5 hours × 530 g/bhp-hr = 0.61 t CO2e"
                          ><esa-popover
                            class="bcn-eq__pop bcn-eq__pop--known"
                            trigger="hover"
                            position="bottom"
                            appearance="default"
                            ><span
                              class="bcn-eq__piece bcn-eq__piece--known"
                              tabindex="0"
                              data-eq-term="0"
                              aria-expanded="false"
                              ><span class="bcn-eq__value">354</span
                              ><span class="bcn-eq__label">hp</span></span
                            >
                            <div slot="content" class="bcn-eq__def">
                              <strong class="bcn-eq__def-title">Horsepower</strong>
                              <p class="bcn-eq__def-text">Rated engine power of this unit.</p>
                              <dl class="bcn-eq__def-facts">
                                <div>
                                  <dt>Value</dt>
                                  <dd>354 hp</dd>
                                </div>
                                <div>
                                  <dt>From</dt>
                                  <dd>Equipment inventory</dd>
                                </div>
                              </dl>
                            </div></esa-popover
                          ><span class="bcn-eq__op" aria-hidden="true">×</span
                          ><esa-popover
                            class="bcn-eq__pop bcn-eq__pop--known"
                            trigger="hover"
                            position="bottom"
                            appearance="default"
                            ><span
                              class="bcn-eq__piece bcn-eq__piece--known"
                              tabindex="0"
                              data-eq-term="2"
                              aria-expanded="false"
                              ><span class="bcn-eq__value">0.43</span
                              ><span class="bcn-eq__label">load factor</span></span
                            >
                            <div slot="content" class="bcn-eq__def">
                              <strong class="bcn-eq__def-title">Load Factor</strong>
                              <p class="bcn-eq__def-text">
                                The share of rated horsepower an engine averages while it runs.
                              </p>
                              <dl class="bcn-eq__def-facts">
                                <div>
                                  <dt>Value</dt>
                                  <dd>0.43 load factor</dd>
                                </div>
                                <div>
                                  <dt>From</dt>
                                  <dd>CalEEMod default, crawler dozers</dd>
                                </div>
                              </dl>
                            </div></esa-popover
                          ><span class="bcn-eq__op" aria-hidden="true">×</span
                          ><esa-popover
                            class="bcn-eq__pop bcn-eq__pop--known"
                            trigger="hover"
                            position="bottom"
                            appearance="default"
                            ><span
                              class="bcn-eq__piece bcn-eq__piece--known"
                              tabindex="0"
                              data-eq-term="4"
                              aria-expanded="false"
                              ><span class="bcn-eq__value">7.5</span
                              ><span class="bcn-eq__label">hours</span></span
                            >
                            <div slot="content" class="bcn-eq__def">
                              <strong class="bcn-eq__def-title">Hours</strong>
                              <p class="bcn-eq__def-text">
                                Engine run time for the day, from the daily report.
                              </p>
                              <dl class="bcn-eq__def-facts">
                                <div>
                                  <dt>Value</dt>
                                  <dd>7.5 hours</dd>
                                </div>
                                <div>
                                  <dt>From</dt>
                                  <dd>Daily report</dd>
                                </div>
                              </dl>
                            </div></esa-popover
                          ><span class="bcn-eq__op" aria-hidden="true">×</span
                          ><esa-popover
                            class="bcn-eq__pop bcn-eq__pop--known"
                            trigger="hover"
                            position="bottom"
                            appearance="default"
                            ><span
                              class="bcn-eq__piece bcn-eq__piece--known"
                              tabindex="0"
                              data-eq-term="6"
                              aria-expanded="false"
                              ><span class="bcn-eq__value">530</span
                              ><span class="bcn-eq__label">g/bhp-hr</span></span
                            >
                            <div slot="content" class="bcn-eq__def">
                              <strong class="bcn-eq__def-title">CO2 Factor</strong>
                              <p class="bcn-eq__def-text">
                                Grams of CO2 per brake horsepower-hour. Illustrative value.
                              </p>
                              <dl class="bcn-eq__def-facts">
                                <div>
                                  <dt>Value</dt>
                                  <dd>530 g/bhp-hr</dd>
                                </div>
                                <div>
                                  <dt>From</dt>
                                  <dd>crawler dozers, OFFROAD2017</dd>
                                </div>
                              </dl>
                            </div></esa-popover
                          ><span class="bcn-eq__op" aria-hidden="true">=</span
                          ><esa-popover
                            class="bcn-eq__pop bcn-eq__pop--result"
                            trigger="hover"
                            position="bottom"
                            appearance="default"
                            ><span
                              class="bcn-eq__piece bcn-eq__piece--result"
                              tabindex="0"
                              data-eq-term="8"
                              aria-expanded="false"
                              ><span class="bcn-eq__value">0.61</span
                              ><span class="bcn-eq__label">t CO2e</span></span
                            >
                            <div slot="content" class="bcn-eq__def">
                              <strong class="bcn-eq__def-title">Emissions</strong>
                              <p class="bcn-eq__def-text">
                                Horsepower × load factor × hours × CO2 factor, divided by 1,000,000
                                grams per metric ton.
                              </p>
                              <dl class="bcn-eq__def-facts">
                                <div>
                                  <dt>Value</dt>
                                  <dd>0.61 t CO2e</dd>
                                </div>
                                <div>
                                  <dt>From</dt>
                                  <dd>Calculated by Beacon</dd>
                                </div>
                              </dl>
                            </div></esa-popover
                          ></span
                        ><!-- script type="module" removed (0 bytes) -->
                      </td>
                      <td>
                        <span data-ghg-basis-orig=""
                          ><span
                            class="esa-badge esa-badge--neutral esa-badge--sm typography-microcopy-xs-strong"
                            ><span class="esa-badge__text">Logged</span></span
                          ></span
                        ><span data-ghg-basis-adjusted="" hidden=""
                          ><span
                            class="esa-badge esa-badge--neutral esa-badge--sm typography-microcopy-xs-strong"
                            ><span class="esa-badge__text">Adjusted</span></span
                          ></span
                        ><span data-ghg-basis-removed="" hidden=""
                          ><span
                            class="esa-badge esa-badge--neutral esa-badge--sm typography-microcopy-xs-strong"
                            ><span class="esa-badge__text">Removed</span></span
                          ></span
                        >
                      </td>
                      <td class="bcn-ghgest__menu">
                        <esa-dropdown-menu
                          position="below-end"
                          data-ghg-row-menu="true"
                          width="auto"
                          ><span
                            class="esa-button esa-button--variant-chrome esa-button--appearance-fill esa-button--xs bcn-ghgest__kebab"
                            ><button
                              class="esa-button__native typography-microcopy-2xs"
                              type="button"
                              aria-label="Actions for DZ-02"
                              aria-haspopup="menu"
                              aria-expanded="false"
                              aria-controls="menu"
                            >
                              <span class="esa-button__label"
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
                                    <circle cx="12" cy="12" r="1"></circle>
                                    <circle cx="12" cy="5" r="1"></circle>
                                    <circle cx="12" cy="19" r="1"></circle></svg></span
                              ></span></button></span
                        ></esa-dropdown-menu>
                      </td>
                    </tr>
                    <tr
                      data-ghg-line="EX-04"
                      data-ghg-hp-idx="0"
                      data-ghg-result-idx="8"
                      data-ghg-lf="0.38"
                      data-ghg-co2="530"
                      data-ghg-hours-value="10.5"
                      data-ghg-tons="0.4477122"
                      data-ghg-measure="hours"
                      data-ghg-measure-idx="4"
                      data-ghg-rate="530"
                      data-ghg-hp="247"
                      data-ghg-compose='{"unitId":"EX-04","measure":"hours","factorSetId":"fs-exc-175","hp":{"value":247,"how":"inventory"},"lf":{"value":0.38,"how":"factor-set"},"rate":{"value":530,"how":"factor-set"},"activity":{"value":9,"how":"assumption","assumptionId":"mobilized"},"modifiers":[],"baselineRate":null}'
                      data-ghg-set-name="Excavators, 175 to 300 hp, OFFROAD2017"
                      data-ghg-assumption-name="Mobilized, no hours"
                      data-ghg-report-value=""
                      data-ghg-quote="Cat 336 excavator, unit EX-04: mobilized, on standby pending survey."
                    >
                      <td>
                        <button
                          type="button"
                          class="bcn-ghgest__unitcell"
                          data-ghg-open-equipment="EX-04"
                          aria-label="Open emission source EX-04"
                        >
                          <span class="bcn-cbadge bcn-cbadge--sm bcn-cbadge--record">EX-04</span
                          ><span class="bcn-ghgest__unitname" title="Medium Excavator"
                            >Medium Excavator</span
                          >
                        </button>
                      </td>
                      <td data-ghg-calc="">
                        <span
                          class="bcn-eq"
                          role="group"
                          aria-label="247 hp × 0.38 load factor × 9.0 hours × 530 g/bhp-hr = 0.45 t CO2e"
                          ><esa-popover
                            class="bcn-eq__pop bcn-eq__pop--known"
                            trigger="hover"
                            position="bottom"
                            appearance="default"
                            ><span
                              class="bcn-eq__piece bcn-eq__piece--known"
                              tabindex="0"
                              data-eq-term="0"
                              aria-expanded="false"
                              ><span class="bcn-eq__value">247</span
                              ><span class="bcn-eq__label">hp</span></span
                            >
                            <div slot="content" class="bcn-eq__def">
                              <strong class="bcn-eq__def-title">Horsepower</strong>
                              <p class="bcn-eq__def-text">Rated engine power of this unit.</p>
                              <dl class="bcn-eq__def-facts">
                                <div>
                                  <dt>Value</dt>
                                  <dd>247 hp</dd>
                                </div>
                                <div>
                                  <dt>From</dt>
                                  <dd>Equipment inventory</dd>
                                </div>
                              </dl>
                            </div></esa-popover
                          ><span class="bcn-eq__op" aria-hidden="true">×</span
                          ><esa-popover
                            class="bcn-eq__pop bcn-eq__pop--known"
                            trigger="hover"
                            position="bottom"
                            appearance="default"
                            ><span
                              class="bcn-eq__piece bcn-eq__piece--known"
                              tabindex="0"
                              data-eq-term="2"
                              aria-expanded="false"
                              ><span class="bcn-eq__value">0.38</span
                              ><span class="bcn-eq__label">load factor</span></span
                            >
                            <div slot="content" class="bcn-eq__def">
                              <strong class="bcn-eq__def-title">Load Factor</strong>
                              <p class="bcn-eq__def-text">
                                The share of rated horsepower an engine averages while it runs.
                              </p>
                              <dl class="bcn-eq__def-facts">
                                <div>
                                  <dt>Value</dt>
                                  <dd>0.38 load factor</dd>
                                </div>
                                <div>
                                  <dt>From</dt>
                                  <dd>CalEEMod default, excavators</dd>
                                </div>
                              </dl>
                            </div></esa-popover
                          ><span class="bcn-eq__op" aria-hidden="true">×</span
                          ><esa-popover
                            class="bcn-eq__pop bcn-eq__pop--assumed"
                            trigger="hover"
                            position="bottom"
                            appearance="default"
                            ><span
                              class="bcn-eq__piece bcn-eq__piece--assumed"
                              tabindex="0"
                              data-eq-term="4"
                              aria-expanded="false"
                              ><span class="bcn-eq__value">9.0</span
                              ><span class="bcn-eq__label">hours</span></span
                            >
                            <div slot="content" class="bcn-eq__def">
                              <strong class="bcn-eq__def-title">Hours</strong>
                              <p class="bcn-eq__def-text">
                                Engine run time for the day. The report lists the excavator as
                                mobilized with no hours.
                              </p>
                              <dl class="bcn-eq__def-facts">
                                <div>
                                  <dt>Value</dt>
                                  <dd>9.0 hours, assumed</dd>
                                </div>
                                <div>
                                  <dt>From</dt>
                                  <dd>Mobilized, no hours</dd>
                                </div>
                              </dl>
                            </div></esa-popover
                          ><span class="bcn-eq__op" aria-hidden="true">×</span
                          ><esa-popover
                            class="bcn-eq__pop bcn-eq__pop--known"
                            trigger="hover"
                            position="bottom"
                            appearance="default"
                            ><span
                              class="bcn-eq__piece bcn-eq__piece--known"
                              tabindex="0"
                              data-eq-term="6"
                              aria-expanded="false"
                              ><span class="bcn-eq__value">530</span
                              ><span class="bcn-eq__label">g/bhp-hr</span></span
                            >
                            <div slot="content" class="bcn-eq__def">
                              <strong class="bcn-eq__def-title">CO2 Factor</strong>
                              <p class="bcn-eq__def-text">
                                Grams of CO2 per brake horsepower-hour. Illustrative value.
                              </p>
                              <dl class="bcn-eq__def-facts">
                                <div>
                                  <dt>Value</dt>
                                  <dd>530 g/bhp-hr</dd>
                                </div>
                                <div>
                                  <dt>From</dt>
                                  <dd>excavators, OFFROAD2017</dd>
                                </div>
                              </dl>
                            </div></esa-popover
                          ><span class="bcn-eq__op" aria-hidden="true">=</span
                          ><esa-popover
                            class="bcn-eq__pop bcn-eq__pop--result"
                            trigger="hover"
                            position="bottom"
                            appearance="default"
                            ><span
                              class="bcn-eq__piece bcn-eq__piece--result"
                              tabindex="0"
                              data-eq-term="8"
                              aria-expanded="false"
                              ><span class="bcn-eq__value">0.45</span
                              ><span class="bcn-eq__label">t CO2e</span></span
                            >
                            <div slot="content" class="bcn-eq__def">
                              <strong class="bcn-eq__def-title">Emissions</strong>
                              <p class="bcn-eq__def-text">
                                Horsepower × load factor × hours × CO2 factor, divided by 1,000,000
                                grams per metric ton.
                              </p>
                              <dl class="bcn-eq__def-facts">
                                <div>
                                  <dt>Value</dt>
                                  <dd>0.45 t CO2e</dd>
                                </div>
                                <div>
                                  <dt>From</dt>
                                  <dd>Calculated by Beacon</dd>
                                </div>
                              </dl>
                            </div></esa-popover
                          ></span
                        >
                      </td>
                      <td>
                        <span data-ghg-basis-orig=""
                          ><span
                            class="esa-badge esa-badge--info esa-badge--sm typography-microcopy-xs-strong"
                            ><span class="esa-badge__text">Mobilized</span></span
                          ></span
                        ><span data-ghg-basis-adjusted="" hidden=""
                          ><span
                            class="esa-badge esa-badge--neutral esa-badge--sm typography-microcopy-xs-strong"
                            ><span class="esa-badge__text">Adjusted</span></span
                          ></span
                        ><span data-ghg-basis-removed="" hidden=""
                          ><span
```
