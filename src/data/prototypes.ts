// The spoke's prototype registry — the single source of truth that drives the
// home page index. Two MAJOR prototypes (engagement-scale efforts), each with
// the sub-pages built as part of it. Add a page row to its group when you ship
// a new screen; add a group only for a genuinely new engagement.
//
// Naming rule: NO tenant names (Prologis, AWS, …) in titles or descriptions —
// prototypes are described by the platform capability they exercise.

export type PrototypeStatus = 'live' | 'in-progress' | 'planned' | 'archived';

/** The tenant an effort was built for. 'platform' = ships to every tenant. */
export type PrototypeTenant = 'dcp' | 'prologis' | 'aws' | 'beale' | 'vw' | 'esa' | 'platform';

/** Display labels for the tenant facet. 'platform' borrows the product's own phrase. */
export const TENANT_LABEL: Record<PrototypeTenant, string> = {
  dcp: 'Delta Conveyance',
  prologis: 'Prologis',
  aws: 'AWS',
  beale: 'Beale',
  vw: 'Valley Water',
  esa: 'ESA internal',
  platform: 'All tenants',
};

export interface PrototypePage {
  /** URL-safe id. */
  slug: string;
  title: string;
  /** ONE line — rendered in the index table. */
  description: string;
  /** Internal route, root-relative and base-less — wrap with withBase() at render. */
  route: string;
  /** ISO date (YYYY-MM-DD) the page was first built. */
  createdAt: string;
  /** Jira id, e.g. "BCN-1317". Optional. */
  ticket?: string;
  status: PrototypeStatus;
  /** Override the group's tenant. Only when a page diverges from its effort. */
  tenant?: PrototypeTenant;
}

export interface PrototypeGroup {
  slug: string;
  title: string;
  /** One-liner under the group heading. */
  description: string;
  /** The tenant this EFFORT was built for — an engagement has one client. A page
      may override it, but that is the exception; the group carries the fact. */
  tenant: PrototypeTenant;
  pages: PrototypePage[];
}

/** One page with its tenant resolved from the effort it belongs to. */
export interface PrototypePageRow extends PrototypePage {
  tenant: PrototypeTenant;
}

/** An effort and its pages — the unit the index lists. */
export interface PrototypeEffort {
  slug: string;
  title: string;
  tenant: PrototypeTenant;
  pages: PrototypePageRow[];
  /** The newest page in the effort — when it was last worked on, and its sort key. */
  latest: string;
}

/**
 * Every EFFORT, newest first, with its pages newest first inside it.
 *
 * An effort has no build date of its own, so it takes its newest page's: "when was this
 * last touched" is the fact that orders the index. Ties fall back to title so the order
 * is stable across builds (several pages share a date).
 */
export function allPrototypeEfforts(): PrototypeEffort[] {
  return prototypeGroups
    .map((g) => {
      const pages = g.pages
        .map((p) => ({ ...p, tenant: p.tenant ?? g.tenant }))
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt) || a.title.localeCompare(b.title));
      return {
        slug: g.slug,
        title: g.title,
        tenant: g.tenant,
        pages,
        latest: pages.reduce((max, p) => (p.createdAt > max ? p.createdAt : max), ''),
      };
    })
    .sort((a, b) => b.latest.localeCompare(a.latest) || a.title.localeCompare(b.title));
}

export const prototypeGroups: PrototypeGroup[] = [
  {
    slug: 'ghg-emissions',
    tenant: 'vw',
    title: 'GHG Emissions',
    description:
      "Monitoring › GHG Emissions: contractor daily reports become the construction-year GHG estimate an EIR mitigation measure requires, each unit's math written as an equation strip and every assumption kept and editable.",
    pages: [
      {
        slug: 'ghg-emissions-index',
        title: 'GHG Emissions',
        description: 'Reports (daily reports plus uploaded haul truck logs and headcount sheets), Data (Equipment, Emission Factors, Assumptions), Annual Summary against the EIR estimate and offset credits with reductions, and Activity; records open in right slide-in panels.',
        route: '/prototypes/ghg-emissions',
        createdAt: '2026-12-01',
        status: 'in-progress',
      },
      {
        slug: 'ghg-emissions-report',
        title: 'Daily Report DR-0115',
        description: "One report as equation strips beside the source document; the generator's missing hours open the triage choices, and a new assumption applies on save.",
        route: '/prototypes/ghg-emissions/reports/dr-0115',
        createdAt: '2026-12-01',
        status: 'in-progress',
      },
      {
        slug: 'ghg-emissions-settings',
        title: 'GHG Settings',
        description: "The tenant admin's list of the components GHG Emissions tracks (4 of 18 years), with a Configure Years panel of on/off switches, each year's targets (EIR estimate, purchased credits, notes) edited in a side drawer, and Stop tracking that keeps a year's reports.",
        route: '/prototypes/ghg-emissions/settings',
        createdAt: '2026-12-17',
        status: 'in-progress',
      },
    ],
  },
  {
    slug: 'program-budget',
    tenant: 'esa',
    title: 'Program Budget',
    description:
      'A standalone budget tracker for a multi-agency flood study: spend against the approved budget by agency, program and discipline, contractor invoices read and categorized by AI for review, contract run-out dates, and a forecast by discipline and quarter.',
    pages: [
      {
        slug: 'program-budget-overview',
        title: 'Spend overview',
        description: 'Approved budget, spent to date and projected at completion, with spend by agency, program or discipline per month, quarter or fiscal year (forecast months dashed), cumulative spend against the budget, and study-to-date spend by discipline.',
        route: '/prototypes/program-budget',
        createdAt: '2026-12-03',
        status: 'in-progress',
      },
      {
        slug: 'program-budget-invoices',
        title: 'Invoices',
        description: 'Upload contractor invoices and agency charges; each file is split into cost lines with a suggested discipline, agency, program and cost category. A review queue approves AI-suggested invoices in bulk or opens one to check.',
        route: '/prototypes/program-budget/invoices',
        createdAt: '2026-12-03',
        status: 'in-progress',
      },
      {
        slug: 'program-budget-invoice',
        title: 'Invoice review',
        description: 'One invoice beside its file: every cost line with its suggested categories and confidence, the line the AI could not decide (pick one candidate or split the amount), and approval once every line is decided.',
        route: '/prototypes/program-budget/invoices/HDR-3137',
        createdAt: '2026-12-03',
        status: 'in-progress',
      },
      {
        slug: 'program-budget-contracts',
        title: 'Contracts',
        description: 'Each contract and agency staff budget with its value (typed over when a task order changes), spent, remaining, monthly rate and the month the money runs out, flagged when that falls before the contract ends.',
        route: '/prototypes/program-budget/contracts',
        createdAt: '2026-12-03',
        status: 'in-progress',
      },
      {
        slug: 'program-budget-forecast',
        title: 'Forecast',
        description: 'The forecast method (flat past spend, flat budget remaining, or edited by quarter), a discipline × quarter grid to type over, and a preview of quarterly spend with the forecast dashed.',
        route: '/prototypes/program-budget/forecast',
        createdAt: '2026-12-03',
        status: 'in-progress',
      },
      {
        slug: 'program-budget-settings',
        title: 'System settings',
        description: 'The disciplines, agencies and organizations behind categorization and charts: drag to reorder chart colors, turn entries off without losing history, and add a discipline with the keywords the AI matches on.',
        route: '/prototypes/program-budget/settings',
        createdAt: '2026-12-03',
        status: 'in-progress',
      },
    ],
  },
  {
    slug: 'permits',
    tenant: 'esa',
    title: 'Permits (ESA design pass)',
    description:
      'A fork of the Permit Tracker below, re-shelled as an ESA-branded micro-app for permits: ESA logo and palette over the same Beacon refinements, verdict-first readiness, consolidated page actions, and a client-facing share view. The Permit Tracker itself is untouched.',
    pages: [
      {
        slug: 'permits-projects',
        title: 'Projects',
        description: 'My projects as readiness cards (the verdict, the expected all-issued date against construction start, the permit mix), over All projects.',
        route: '/prototypes/permits',
        createdAt: '2026-10-30',
        status: 'in-progress',
      },
      {
        slug: 'permits-project',
        title: 'Project',
        description: 'One project in a project-scoped rail (Overview, Permits, Schedule): the Overview answers whether every permit will be issued by construction start, site by site. Share opens a client-facing status link.',
        route: '/prototypes/permits/projects/coal-creek-fish-passage',
        createdAt: '2026-10-30',
        status: 'in-progress',
      },
      {
        slug: 'permits-share',
        title: 'Shared status (client view)',
        description: 'The read-only page a client or agency partner opens from a share link: readiness, the schedule and every permit’s status, with internal notes, owners and files left out.',
        route: '/prototypes/permits/shared/coal-creek-fish-passage',
        createdAt: '2026-10-30',
        status: 'in-progress',
      },
      {
        slug: 'permits-permits',
        title: 'All Permits (Library)',
        description: 'Every permit on every project in one grid.',
        route: '/prototypes/permits/permits',
        createdAt: '2026-10-30',
        status: 'in-progress',
      },
      {
        slug: 'permits-permit',
        title: 'Permit',
        description: 'One permit: its status and days in review in the header, then the agency timeline, what the application needs, the file, and how long it usually takes here.',
        route: '/prototypes/permits/permits/cc1-cao',
        createdAt: '2026-10-30',
        status: 'in-progress',
      },
      {
        slug: 'permits-permit-types',
        title: 'Permit types',
        description: 'The permit-type library: governing law, agencies, time to issue, and critical areas ordinances with AI-suggested, human-validated rules.',
        route: '/prototypes/permits/permit-types',
        createdAt: '2026-10-30',
        status: 'in-progress',
      },
    ],
  },
  {
    slug: 'permit-tracker',
    tenant: 'esa',
    title: 'Permit Tracker',
    description:
      'A standalone companion app to Beacon (its own shell and nav) for tracking permit issuance across ESA projects: projects, their sites, and the federal, state and local permits each needs before groundbreaking, with dependencies and timelines learned from past projects.',
    pages: [
      {
        slug: 'permit-tracker-projects',
        title: 'Projects',
        description: 'My projects (cards for the active projects you are on the team of: permits issued of total, in agency review, waiting) over All projects, a grid of every project filtered to active, closed or all.',
        route: '/prototypes/permit-tracker',
        createdAt: '2026-10-24',
        status: 'in-progress',
      },
      {
        slug: 'permit-tracker-project',
        title: 'Project',
        description:
          'One project: whether its permits will all be issued by the construction start, overall and site by site, and the permits as a List, a Board whose statuses each project configures (the Actions board model), or a Schedule of bars on a calendar with each permit under the one it waits on. Team adds and removes the people working on it.',
        route: '/prototypes/permit-tracker/projects/coal-creek-fish-passage',
        createdAt: '2026-10-24',
        status: 'in-progress',
      },
      {
        slug: 'permit-tracker-permits',
        title: 'Permits',
        description: 'Every permit on every project in one grid: where it applies, agency, owner, status and dates, each linking to its permit page and its project. Shows permits on active projects by default, or closed or all.',
        route: '/prototypes/permit-tracker/permits',
        createdAt: '2026-10-28',
        status: 'in-progress',
      },
      {
        slug: 'permit-tracker-permit',
        title: 'Permit',
        description:
          'One permit: a timeline of submittal, agency review rounds, issuance and expiry read from its status history (Change status logs each step); what the application needs and which permits it waits on; the permit file; the full status history; and how long this permit usually takes at this agency. Each editable section opens its own side drawer.',
        route: '/prototypes/permit-tracker/permits/cc1-cao',
        createdAt: '2026-10-24',
        status: 'in-progress',
      },
      {
        slug: 'permit-tracker-permit-types',
        title: 'Permit types',
        description: 'A library of the permit types: each one’s governing law and application needs, and every agency that issues it with its time to issue and past permits. Critical Areas Review links to each city’s and county’s ordinance online, with how review works and the wetland and stream buffer tables, read from the code for five southwest Washington jurisdictions. Rules are suggested by AI, edited and validated by a person, each section badged with its status and history; the Agencies grid flags jurisdictions whose ordinance changed after review, and Check for updates re-reads the code sites. Governing law is editable.',
        route: '/prototypes/permit-tracker/permit-types',
        createdAt: '2026-10-24',
        status: 'in-progress',
      },
    ],
  },
  {
    slug: 'comments',
    tenant: 'platform',
    title: 'Comments',
    description:
      'A Planning module for responding to public comment on an environmental document: submissions arrive split into comments, each filed under a topic and subtopic and read as a highlight in its topic color. Comments roll up to summary responses, and progress is a burn-down to zero comments without a planned response.',
    pages: [
      {
        slug: 'comments-index',
        title: 'Submissions',
        description: 'One comment period: its dates, response format and burn-down, then every submission By date (a mail-style inbox where untouched submissions read bold) or By topic (topic > subtopic > each comment as a highlighted quote).',
        route: '/prototypes/comments',
        createdAt: '2026-10-05',
        status: 'in-progress',
      },
      {
        slug: 'comments-submission',
        title: 'Submission',
        description: 'One submission with its comments as highlighter passages (topic = hue, subtopic = shade). Click one and a single card opens in the margin beside it: refile it, point it at another response or a new one, or remove it. Drag a passage\'s end grips to resize it; select text to add a comment, already filed by a quiet helper. J / K step through the highlights.',
        route: '/prototypes/comments/sub-18',
        createdAt: '2026-10-05',
        status: 'in-progress',
      },
      {
        slug: 'comments-response',
        title: 'Response',
        description: 'One summary response: its text with guidance + Redraft (one new draft, one-step undo), the comments it answers grouped by submission, and the past responses it was drafted from. Accept plans every linked comment at once, and the burn-down beside it counts down by that many.',
        route: '/prototypes/comments/response',
        createdAt: '2026-10-05',
        status: 'in-progress',
      },
    ],
  },
  {
    slug: 'actions-obligations',
    tenant: 'dcp',
    title: 'Actions and Obligations',
    description:
      'The second tracking record type. Actions are countable work that closes; obligations are standing duties in effect while their conditions apply — speed limits, buffers, work windows, daily inspections, take notices, training records. Built on the real 402-obligation registry, on three category axes, with no compliance-status model.',
    pages: [
      {
        slug: 'setup-obligations',
        title: 'Project setup — Obligations (step 5)',
        description:
          'Where the 402 standing duties get scoped to a project. The registry lives inside setup rather than on a page of its own, organised as the hierarchical view the flat catalog deliberately is not: 17 subject areas over 69 headings. The reviewer is deciding APPLICABILITY, not correctness, so everything starts included and the job is confirming an area or marking what does not apply. Subject is the spine because activity cannot be — construction activities in Beacon are per-project and hand-authored, and they group the registry without narrowing it (excluding all in-water work drops 34 of 402). The registry renders as a nested tree (17 areas > 69 headings > 402 duties, each opening in place to its record) from ONE configurable component: `review` here, `browse` read-only for the full-registry page expected later. Selection is a selection, not a decision — select all/none/several, then Approve or Not applicable, matching prod’s approve-all. 188 duties are filed under more than one area, so a decision is held on the duty and syncs everywhere it appears.',
        route: '/prototypes/setup-obligations',
        createdAt: '2026-09-08',
        status: 'in-progress',
      },
      {
        slug: 'obligations-registry',
        title: 'Obligations Registry (read-only)',
        description:
          'The hierarchical registry outside setup — 17 subject areas over 69 headings over 402 duties, each opening in place to its record. Same component as setup step 5 with mode="browse": no selectors, no verbs, nothing to decide. It exists to prove the tree is one configurable component rather than two surfaces that drift. Distinct from the data catalog’s obligations list, which is deliberately flat.',
        route: '/prototypes/obligations-registry',
        createdAt: '2026-09-08',
        status: 'in-progress',
      },
      {
        slug: 'setup-obligations-panes',
        title: 'Project setup — Obligations (two-pane alternative)',
        description:
          'The same step 5 argument in prod’s other setup geometry: setup-wizard-sidebar picking one subject area, a main pane reviewing its duties. Kept beside the tree as an alternative look — the tree shows the whole registry’s shape at once, this shows one area at a time with more room for it.',
        route: '/prototypes/setup-obligations-panes',
        createdAt: '2026-09-08',
        status: 'in-progress',
      },
      {
        slug: 'obligation-tracking',
        title: 'Obligation Tracking',
        description:
          'The awareness surface, as two tabs. FEED carries four views, all four cuts of one event set — All (a timeline of events, each carrying the duties it switched on), Important (the same events narrowed to the reader’s saved subject areas, per-user), To-do (the notices they raised) and Pinned (the duties this reader is watching). Important and Pinned also read the other way round: a pivot swaps the parent and the child, so a pane becomes one duty and its children become the events that reached it. REGISTRY is the setup wizard’s own four-level tree in read-only mode, one component with a mode. Both halves run on the wizard’s fixture: the ITP pass, 333 obligations carrying the requirements they were drafted from. No status model and no verdict: an obligation holds no time, the event does.',
        route: '/prototypes/obligation-tracking',
        createdAt: '2026-09-15',
        status: 'in-progress',
      },
      {
        slug: 'actions',
        title: 'Actions',
        description:
          'The redesign of Compliance Tracking as Actions: one card per action implementation on a Kanban board whose columns each project defines per action type (Plans move Drafting, Internal Review, Submitted to Agency, Agency Comments, Approved), every column mapped to Not Started, In Progress or Completed. Configure board edits the workflows beside a live preview. Board, Table and Timeline views share one filter bar; the component switcher sits beside the H1; cards open the implementation dialog ported from prod.',
        route: '/prototypes/actions',
        createdAt: '2026-10-06',
        status: 'in-progress',
      },
      {
        slug: 'plans',
        title: 'Plans (Jamie replica)',
        description:
          "A faithful replica of Jamie's Planning feature on Beacon develop (BCN-1652): the plan list, a plan's Gantt with planned windows, cut-offs, landmarks and dependencies, Plan settings, the element drawer, Move plan with its schedule preview, row actions, edit-mode drag and live refresh across tabs. Replicated as built, not redesigned.",
        route: '/prototypes/plans/',
        createdAt: '2026-10-17',
        status: 'in-progress',
      },
      {
        slug: 'obligation-feed',
        title: 'Obligations (feed)',
        description:
          'The Feed half of Obligation Tracking, polished with the Lists work and read like a mail client. Four views as icon tabs (All, Important, To-do, Pinned), a pale rail of two-line record cards grouped Today / Yesterday / This week / This month / Older, and the open record as one contained report: its facts, its files, and the obligations it relates to, each marked Triggered or Evidence. The feed is a log of evidence linked to obligations, so the links are editable: Add obligations opens a filtered side panel, and an x on each card unlinks it behind a confirm. The component switcher beside the H1 scopes the page; the By record / By obligation pivot, the component filter and the nested implementations were cut.',
        route: '/prototypes/obligation-feed',
        createdAt: '2026-09-23',
        status: 'in-progress',
      },
      {
        slug: 'data-catalog-obligations',
        title: 'Obligations list (Data Catalog)',
        description:
          'The flat catalog of all 402 obligations — the filing cabinet, deliberately not the registry tree. Sortable and filterable on class and the three category axes (subject, activity, species) plus the commitments that state each duty, with CSV export. No status column: the status model was dropped, and catalog surfaces carry configuration rather than tracking data.',
        route: '/prototypes/data-catalog-obligations',
        createdAt: '2026-09-03',
        status: 'in-progress',
      },
      {
        slug: 'data-catalog-obligation',
        title: 'Obligation detail (Data Catalog)',
        description:
          'The record itself, one static route per obligation: standard, condition and parameters as the reading column; class, the three category axes, and the commitments that state it in the rail. The exemplar route is the speed-limit record, which carries a live source conflict (10 mph in one document, 15 in two others) and the fourteen commitments that collapse into it.',
        route: '/prototypes/data-catalog-obligation/1-087',
        createdAt: '2026-09-03',
        status: 'in-progress',
      },
    ],
  },
  {
    slug: 'marketing-site',
    tenant: 'platform',
    title: 'Marketing Site',
    description:
      'The public face of the product: pre-login pages that explain what Beacon is, who it serves, and why spreadsheets fail — marketing chrome (photo hero, serif display voice, tone bands), not app chrome.',
    pages: [
      {
        slug: 'homepage',
        title: 'Homepage',
        description:
          'The public landing page: photo hero, compliance-scale stats, the six client questions, Without/With Beacon, Catalog → Plan → Execute, market cards, the interactive California project dot map, and the three get-started doors.',
        route: '/prototypes/homepage',
        createdAt: '2026-08-03',
        status: 'live',
      },
    ],
  },
  {
    slug: 'settings',
    tenant: 'platform',
    title: 'Unified Settings',
    description:
      'One settings framework spanning ESA and tenant administration: the two split admin surfaces reconceived as zones of a single place, where an ESA-only page sits beside its tenant-admin neighbors under one nav and one search — rather than living in a separate application. /settings has no landing page of its own; the rail is the index, so the route lands on the first page the user can reach.',
    pages: [
      {
        slug: 'settings-page',
        title: 'Settings page',
        description:
          'The capturable exemplar for all 20 standard pages that share one route shape: the registry’s section array IS the page, rendered as setting rows, record collections, or term pairs. Every control commits itself and the row confirms it — no page Save anywhere in settings.',
        route: '/prototypes/settings/terminology',
        createdAt: '2026-07-29',
        status: 'live',
      },
      {
        slug: 'settings-feature-flags',
        title: 'Feature Flags',
        description:
          'Flags split by lifecycle — capability, rollout, default preference — with every row self-describing, self-saving, and carrying the date it last changed. No page-wide Save.',
        route: '/prototypes/settings/feature-flags',
        createdAt: '2026-07-29',
        status: 'live',
      },
      {
        slug: 'settings-operations',
        title: 'Operations',
        description:
          'Maintenance jobs as a console: reach stated before the run, and confirmation in place with a typed-name gate for platform-wide jobs. Prod fires four of these from an anchor with no href and no confirm.',
        route: '/prototypes/settings/operations',
        createdAt: '2026-07-29',
        status: 'live',
      },
      {
        slug: 'settings-tenants',
        title: 'Tenants',
        description:
          'Every tenant on the platform with its subdomain, modules, and user count, plus the drawer that provisions a new one from the baseline configuration.',
        route: '/prototypes/settings/tenants',
        createdAt: '2026-07-29',
        status: 'live',
      },
    ],
  },
  {
    slug: 'project-dashboard',
    tenant: 'dcp',
    title: 'Project Dashboard',
    description:
      'The logged-in project HOMEPAGE — a profile-style landing that answers "where am I, and what should I do next?" and acts as a front door to the app, with detail pushed down to the component dashboards.',
    pages: [
      {
        slug: 'project-dashboard',
        title: 'Project Dashboard',
        description:
          'The project homepage, built on ACTIONS AS THE SPINE: a profile-style header (cover band, org seal, project name, phase) with inline cover/logo editing; a 30/60/90-day timeline of action due dates, season windows, and milestones; Tracking · Monitoring · Reporting modules that each carry their own overdue and due-soon actions (criticality lives in the module that owns the work); a project-scope row leading the starred component cards; a slim four-step Setup Wizard card; and a rail with project-data side panels, the project boundary map, and project details. Revised against the 2026-08-04 product-meeting review.',
        route: '/prototypes/project-dashboard',
        createdAt: '2026-07-14',
        status: 'in-progress',
      },
    ],
  },
  {
    slug: 'component-dashboard',
    tenant: 'dcp',
    title: 'Component Dashboard',
    description:
      'The follow-up to the Project Dashboard, one level down the tree: a component index that exists to route, and a per-component homepage that scopes tracking, monitoring, reporting, work areas, and setup to the one part of the project a person is actually working on.',
    pages: [
      {
        slug: 'component-dashboard',
        title: 'Component Dashboard',
        description:
          'The per-component homepage — the project dashboard slimmed to one component. A white identity bar carrying a glyph-and-color mark instead of a cover photo, a timeline and Tracking · Monitoring · Reporting modules scoped to this component, the work-areas grid lifted off its retired tab complete with bulk import and delete, a footprint map drawn from the work areas\' real coordinates, and a deliberately thin data rail — because a component owns almost nothing of its own but its milestone overrides.',
        route: '/prototypes/component-dashboard',
        createdAt: '2026-08-13',
        ticket: 'BCN-1412',
        status: 'in-progress',
      },
      {
        slug: 'components',
        title: 'Components (index)',
        description:
          'The middle of the tree, whose whole job is getting you to one component: a grid carrying each component\'s identity mark and a colored status so two dozen rows stay scannable, and a map of their footprints along the project alignment — with project-wide component health rolled up into a summary band above.',
        route: '/prototypes/components',
        createdAt: '2026-07-16',
        ticket: 'BCN-1412',
        status: 'in-progress',
      },
    ],
  },
  {
    slug: 'global-search',
    tenant: 'dcp',
    title: 'Global Search',
    description:
      'Cross-entity search for the whole project — the "/" omnibox (mounted app-wide in the chrome) and the full results page.',
    pages: [
      {
        slug: 'global-search',
        title: 'Global Search',
        description:
          'A centered command palette (bcn-omni-search, opened by the topbar search field or "/") + full results page, scoped across Source Documents, Commitments, Requirements, Actions, Components, Evidence of Compliance, Work Areas, and Observations. Inline ghost-text typeahead; a null-state landing + Recents that gives way to a scope-facet rail once you type. Full-text search of commitment/requirement body text with highlighted snippets (Beacon Commitment-Search style); grouped results, per-scope counts; ⌘+Enter forks to the results page carrying the query + active scope.',
        route: '/prototypes/global-search',
        createdAt: '2026-06-29',
        status: 'in-progress',
      },
    ],
  },
  {
    slug: 'tracking-improvements',
    tenant: 'prologis',
    title: 'Tracking Improvements',
    description:
      'Requirement-centric compliance tracking — the Tracker grid, the Data Catalog detail/editing surfaces, and the streamlined-workflow variants.',
    pages: [
      {
        slug: 'requirement-tracker',
        title: 'Requirement Tracker',
        description:
          'Project Tracking as an AG Grid — Grid / Kanban / Timeline toggle, 130 real FEIR requirements, full tracking dialog (reference, discussion, evidence).',
        route: '/prototypes/requirement-tracker',
        createdAt: '2026-06-08',
        ticket: 'BCN-1136',
        status: 'in-progress',
      },
      {
        slug: 'data-catalog-actions',
        title: 'Actions list (Data Catalog)',
        description:
          'Enables the disabled Actions catalog entry — teal Beacon grid, config-only columns, row click to the Action detail.',
        route: '/prototypes/data-catalog-actions',
        createdAt: '2026-06-09',
        ticket: 'BCN-1317',
        status: 'in-progress',
      },
      {
        slug: 'data-catalog-action',
        title: 'Action detail (Data Catalog)',
        description:
          'Read-only view of the whole Action plus the fixed-size upsert modal (two-pane requirements assignment | Details/Timing/Evidence/Notifications tabs).',
        route: '/prototypes/data-catalog-action',
        createdAt: '2026-06-09',
        ticket: 'BCN-1317',
        status: 'in-progress',
      },
      {
        slug: 'data-catalog-source-document',
        title: 'Source Document detail (Data Catalog)',
        description:
          'The document home — description, commitments roster with per-commitment requirement counts, files, agency reference details, two-node lineage; single-pane upsert (prod field set) + in-app PDF viewer.',
        route: '/prototypes/data-catalog-source-document',
        createdAt: '2026-06-10',
        status: 'in-progress',
      },
      {
        slug: 'data-catalog-commitment',
        title: 'Commitment detail (Data Catalog)',
        description:
          'The parent entity — serif parsed commitment text, requirements grouped by the six builder phases with counts/Add/empty states, rolled-up Related Data, version timeline, components, lineage; single-pane upsert (prod field set).',
        route: '/prototypes/data-catalog-commitment',
        createdAt: '2026-06-10',
        status: 'in-progress',
      },
      {
        slug: 'data-catalog-requirement',
        title: 'Requirement detail — standard (Data Catalog)',
        description:
          'The first first-class Requirement detail page (regular workflow) — requirement-owned reference data + applicability, the one linked Action as jump-off; single-pane upsert with no timing/evidence/notifications (those live on the Action).',
        route: '/prototypes/data-catalog-requirement',
        createdAt: '2026-06-10',
        status: 'in-progress',
      },
      {
        slug: 'data-catalog-requirements-streamlined',
        title: 'Requirements list — streamlined (Data Catalog)',
        description:
          'The aliased Actions catalog under the streamlined workflow — requirement-centric columns including Species and Construction Activities; the native entity survives as "Terms".',
        route: '/prototypes/data-catalog-requirements-streamlined',
        createdAt: '2026-06-09',
        ticket: 'BCN-1163',
        status: 'in-progress',
      },
      {
        slug: 'data-catalog-requirement-streamlined',
        title: 'Requirement detail — streamlined (Data Catalog)',
        description:
          'The merged Requirement (1:1:1 collapse): reference data integrated in read + edit, one-time Timing, zero tracking leakage — "Track this Requirement" deep-links to the Tracker.',
        route: '/prototypes/data-catalog-requirement-streamlined',
        createdAt: '2026-06-09',
        ticket: 'BCN-1163',
        status: 'in-progress',
      },
    ],
  },
  {
    slug: 'permit-tracking',
    tenant: 'aws',
    title: 'Permit Tracking',
    description:
      'Linear-infrastructure permitting as ONE feature (Tracking → Permit Tracking): the map-first dashboard and the CRUD workspace are tabs of a single page (BCN-1266 / BCN-1267).',
    pages: [
      {
        slug: 'permit-tracking',
        title: 'Permit Tracking',
        description:
          'Map tab (default): the four real Phase-1 paths colored by derived permit status (cartographic readiness ramp), Path + Status filters, mileage strip + insight cards. Data tab: Permits × Segments AG Grids with the editable permit drawer — saves repaint the map.',
        route: '/prototypes/permit-tracking',
        createdAt: '2026-06-05',
        ticket: 'BCN-1266',
        status: 'in-progress',
      },
    ],
  },
  {
    slug: 'site-clearance',
    tenant: 'dcp',
    title: 'Site Clearance',
    description:
      'Monitoring Portal decision support — clearance surveys + observation buffers derive a go/no-go status per work area (map-first), with the clearance drawer as the write surface.',
    pages: [
      {
        slug: 'site-clearance',
        title: 'Site Clearance',
        description:
          'Map tab: 231 work areas colored by derived clearance status (zoom-adaptive markers), observation buffers, view presets (All/Cleared/Blocked/Scheduled/Unscheduled) + Status/Planned-start filters, readiness strip. Data tab: Work Areas × Observations grids. Timeline tab: Work starts / Clearance visits / Blocks-lift swimlanes on one TODAY-marked axis. Activity tab: date-grouped feed + Upcoming sidebar. Work-area drawer is the approved Decision-first v2: always-visible dates band, 2-second decision block (Confirm block on provisionals), 2×2 disciplines board whose cells open a STACKED discipline drawer with the full review history — clearance surveys, re-surveys, management determinations; the latest completed review sets each discipline status, scheduled reviews ride the history — plus add/edit review forms that re-derive and repaint everywhere on save.',
        route: '/prototypes/site-clearance',
        createdAt: '2026-06-11',
        status: 'in-progress',
      },
      {
        slug: 'work-area-drawer-specimen',
        title: 'Work Area drawer — 3 structure options (specimen)',
        description:
          'Decision-first v2 deep dive (client-selected): always-visible date band, 2-second confirm line, discipline cells opening a stacked child drawer with per-discipline review history (June → September re-survey) — round-1 three-option exploration kept below as reference.',
        route: '/prototypes/work-area-drawer-specimen',
        createdAt: '2026-06-11',
        status: 'in-progress',
      },
      {
        slug: 'site-clearance-simple',
        title: 'Site Clearance — simplified model',
        description:
          'Side-by-side comparison variant: the DIRECT status-per-discipline model. Each discipline lead SETS their own clearance status (one status select) instead of it being derived from a review history; surveys, field notes, and relocations attach as an append-only EVIDENCE LOG that justifies the status without deriving it. Same work areas, palette, rollup, and blocked-until math as the rich page — scoped to the work-area list + drawer + discipline editor so the model contrast is unmistakable. For weighing whether the survey-derivation complexity is worth it.',
        route: '/prototypes/site-clearance-simple',
        createdAt: '2026-06-17',
        status: 'in-progress',
      },
      {
        slug: 'site-clearance-bio',
        title: 'Site Clearance — Biological',
        description:
          'The full Site Clearance prototype (Map / Data / Timeline / Activity tabs, the Decision-first review-history model) narrowed to the BIOLOGICAL gate only — for Leah/DWR’s bio team, since the broader DCA team isn’t ready to converge on Beacon as the cross-discipline (Bio/Cultural/Noise/Geology) surface. No 2×2 discipline board and no stacked child drawer: a work area’s status IS its biological clearance status, and the bio review history (clearance surveys, re-surveys, management determinations; the latest completed review sets the status, scheduled reviews ride the history) is inlined directly in the work-area drawer with add/edit review forms that re-derive and repaint everywhere on save. Same 231 KMZ sites, SWHA buffer / provisional-block model, palette, and blocked-until math.',
        route: '/prototypes/site-clearance-bio',
        createdAt: '2026-06-30',
        status: 'in-progress',
      },
    ],
  },
  {
    slug: 'monitoring-portal',
    tenant: 'dcp',
    title: 'Monitoring Portal',
    description:
      'The field-monitoring command center, restructured (2026-08) around n data streams: a Monitoring Data catalog of Fulcrum→Databricks streams with a generic landing per stream, a composable dashboard assembled from stream-contributed widgets (WordPress-dashboard × iOS-widget-grid model), and the former type-specific views recast as installable add-ons.',
    pages: [
      {
        slug: 'monitoring-dashboard',
        title: 'Dashboard (composable)',
        description:
          'The portal landing as a composable widget grid (WordPress dashboard × iOS home screen): 1/2/3-column widgets with glanceable visualizations — active-observation donut with outstanding issues, species bars, commitment-compliance rollup, mileage and runtime trends, WEAP training counts — each linking through to its data stream.',
        route: '/prototypes/monitoring/dashboard',
        createdAt: '2026-06-16',
        ticket: 'BCN-1315',
        status: 'in-progress',
      },
      {
        slug: 'monitoring-data',
        title: 'Monitoring Data catalog',
        description:
          'The scaling answer to n data streams: a Data Catalog-style card per Fulcrum/Survey123/CASP stream landing through Databricks (observations and their typed subsets — nesting birds, compliance concerns, biological resources — DMRs, surveys, vehicle mileage, equipment runtime, WEAP trainings), each opening a generic AG Grid index with the View As hybrid/map/grid pattern on geospatial streams.',
        route: '/prototypes/monitoring/data',
        createdAt: '2026-08-24',
        status: 'in-progress',
      },
      {
        slug: 'monitoring-field-documentation',
        title: 'Notifications & Daily Logs',
        description:
          'Every expected field document for the 2026 geotechnical campaign as a drill hole × document matrix: landowner, public and tribal notifications, 14-day and 72-hr site clearances and the USA ticket back-dated in working days from each drill start, plus one biological, field coordinator and geologist log per drill day. Received is green, past due with nothing uploaded is red, received late is amber; a row opens the hole’s dated checklist with each Survey123 or Fulcrum record. A Timeline view shares the filters: working days across, each notice as a status dot on its due date, the USA ticket window, and drill bars coloured by each day’s logs, with a TODAY line.',
        route: '/prototypes/monitoring/field-documentation',
        createdAt: '2026-09-25',
        status: 'in-progress',
      },
      {
        slug: 'monitoring-surveys',
        title: 'Surveys',
        description:
          'Survey documents as an AG Grid (date, surveyor, type, species, work area) with a draft/QC/final status column, a "QC’d only" default filter that hides un-QC’d drafts, and a not-in-compliance warning chip.',
        route: '/prototypes/monitoring/surveys',
        createdAt: '2026-06-16',
        ticket: 'BCN-1265',
        status: 'in-progress',
      },
      {
        slug: 'monitoring-compliance-dashboard',
        title: 'Compliance Dashboard',
        description:
          'A differently-configured Monitoring Portal dashboard for projects where the firm holds a third-party compliance-inspection role over a separate field inspector: the prior day’s inspection sweep as a clickable severity donut (in-compliance / needs-attention / non-compliance) alongside needs-attention and non-compliance category bar charts, a needs-attention panel with a map inset plus spreadsheet/KMZ export, and a 90-day opened-vs-resolved trend — demonstrating the portal’s per-project widget configurability.',
        route: '/prototypes/monitoring/compliance-dashboard',
        createdAt: '2026-08-05',
        status: 'in-progress',
        tenant: 'platform',
      },
      {
        slug: 'monitoring-compliance-observations',
        title: 'Compliance Dashboard — Observations',
        description:
          'The filterable list/map companion to the Compliance Dashboard: severity, category, and status facets, a List ↔ Map toggle, and a read-only detail panel per observation — the drill-down target for the dashboard’s donut segments and outstanding-item rows.',
        route: '/prototypes/monitoring/compliance-observations',
        createdAt: '2026-08-05',
        status: 'in-progress',
        tenant: 'platform',
      },
      {
        slug: 'monitoring-daily-reports',
        title: 'Daily Reports',
        description:
          'Fieldstone Environmental Monitoring’s field-inspector activity, one row per site visit, with a real downloadable report document per row — matching the Monitoring Portal’s existing Daily Reports grid.',
        route: '/prototypes/monitoring/daily-reports',
        createdAt: '2026-08-05',
        status: 'in-progress',
        tenant: 'platform',
      },
      {
        slug: 'monitoring-daily-report-review',
        title: 'Daily Report Review',
        description:
          'QA/QC review of one Daily Monitoring Report: correct monitoring data (batched and pushed back to Fulcrum) or rewrite report wording (Beacon only), with a change log of who changed what and when, then preview and generate the regulator report as a PDF.',
        route: '/prototypes/monitoring/daily-report-review',
        createdAt: '2026-10-15',
        status: 'in-progress',
        tenant: 'platform',
      },
    ],
  },
  {
    slug: 'fish-studies',
    tenant: 'dcp',
    title: 'Fish Studies',
    description:
      'Science-plan project management — one COA-keyed study dataset projected as the crosswalk grid, a water-year gantt, and the narrative sketch + CDFW review-comment cycle, with on-demand document outputs (the single-source-of-truth pitch for Aaron/Paul).',
    pages: [
      {
        slug: 'fish-studies',
        title: 'Science Plan (studies index)',
        description:
          'The crosswalk projection: 36 ITP studies as a filterable AG Grid (Category / Lead / Plan Status / Phase / Species) with a Grid ↔ Timeline view toggle, derived stats, and a "Generate outputs" picker (Word / Excel / Excel / PDF) from one dataset. Row → study detail.',
        route: '/prototypes/fish-studies',
        createdAt: '2026-06-15',
        status: 'in-progress',
      },
      {
        slug: 'fish-study',
        title: 'Study detail / sketch',
        description:
          'The narrative projection: the 9-field science-plan sketch (focal species, objectives + research questions, components → methods/metrics, reporting) + the CDFW review-comment cycle pinned per field, with details / dependencies / deliverables / RACI roles / planning in the rail. One static page per COA; flagship studies (10.19.1, 10.26, 10.18.3, 10.21.10) are deep-filled.',
        route: '/prototypes/fish-study/10.19.1',
        createdAt: '2026-06-15',
        status: 'in-progress',
      },
      {
        slug: 'fish-gantt',
        title: 'Study Planning (work breakdown)',
        description:
          'The four-tier work breakdown — Program → Study → Sub-study → Task — that socializes the recursive data model. Stable type-prefixed IDs (PRG/STY/SUB/TSK) are identity, the COA dot-number a secondary reference; the Task is the schedulable month unit whose status, funding, and span roll up to the parents. Add / rename / reparent / delete at every tier; the row drawer is the per-node EDIT surface (Name, ID, date range, per-water-year budget, add-child / delete), with the full record on the node details page.',
        route: '/prototypes/fish-gantt',
        createdAt: '2026-07-15',
        status: 'in-progress',
      },
      {
        slug: 'fish-node',
        title: 'Node details (work breakdown)',
        description:
          'The per-node details page behind the Study Planning drawer — the full record for any ?id= (PRG/STY/SUB/TSK): identity with COA reference + parent, timing with water years + field seasons, the funding plan, the status roll-up meter, and constraints/notes. The drawer keeps only the slim edit surface.',
        route: '/prototypes/fish-node',
        createdAt: '2026-07-16',
        status: 'in-progress',
      },
      {
        slug: 'fish-model-map',
        title: 'Data model map',
        description:
          'The architecture diagram of the Study Planning feature: regulatory sources (Commitment/COA in the Data Catalog, Milestone anchors) → the stored four-tier work-breakdown with its satellites (RoleAssignment, FundingEntry, PlanAssumption, StudyProfile) → the render-time derivations (NodeRollUp, Readiness chains) → the five projected surfaces (Gantt, Roles, Readiness, Exports, Detail pages). Stored vs computed vs external, on one screen.',
        route: '/prototypes/fish-model-map',
        createdAt: '2026-07-21',
        status: 'in-progress',
      },
      {
        slug: 'fish-detail',
        title: 'Record detail pages (work breakdown)',
        description:
          'The unified per-node detail page — one static route per Program / Study / Sub-study / Task. Read-only on landing: lineage rail (data-catalog spine), identity / timing / funding as key-values, children + sibling records, assignments; study tier adds the authored science-plan sketch, the CDFW review thread, and the crosswalk facts rail. All editing happens in side drawers (Edit record, Edit assignments) with live roll-up recompute. Supersedes fish-node and the fish-study pages.',
        route: '/prototypes/fish-detail/STY-014',
        createdAt: '2026-07-21',
        status: 'in-progress',
      },
      {
        slug: 'fish-science-plan',
        title: 'Science Plan reader',
        description:
          'The draft science plan as a document surface: the fixed Feb-2026 outline with per-section COA chips linking to the study detail pages, and section-anchored CDFW comment threads (comment → response, intent, status). Search / status / intent / COA filters with a derived open-addressed-resolved tally; comment STATUS is the one live datum of the fixed corpus. Closes the brief’s science-plan linking + comment-tracking bullet.',
        route: '/prototypes/fish-science-plan',
        createdAt: '2026-07-21',
        status: 'in-progress',
      },
    ],
  },
  {
    slug: 'evidence',
    tenant: 'dcp',
    title: 'Evidence',
    description:
      'Connecting evidence of compliance to the actions it proves — a global workspace instead of a filing cabinet you have to navigate into.',
    pages: [
      {
        slug: 'evidence-drawer',
        title: 'Attach Evidence of Compliance',
        description:
          'A new drawer pattern: a global workspace that rises from the BOTTOM of the viewport at 96 × 92 and layers above dialogs, joining evidence on the left to actions on the right. Files dropped together stay one piece of evidence (the container is never named); the action list is hard-scoped to one component with no null state, remembered across sessions; and a Find-matches utility drops suggested actions into the same list you search, each with the reason it was picked and a dismiss. Four entry points: cold from the bottom bar, from one action, from a bulk selection, and from evidence already in Beacon.',
        route: '/prototypes/evidence-drawer',
        createdAt: '2026-08-06',
        status: 'in-progress',
      },
      {
        slug: 'evidence-triage',
        title: 'Evidence Inbox',
        description:
          'The inbox for evidence that arrives without anyone attaching it — synced surveys, daily monitoring reports, finalized Beacon reports and drop-box submissions, which land in the evidence table today with nothing connecting them to an action. A two-pane surface: a queue grouped into relative buckets (Today, Yesterday, Earlier this week, Last week) whose rows report source, file count, component and a suggestion count but carry no verbs, and a review panel where the record is decided — its facts, a collapsed file list, the suggested actions with their commitment code and facets, and a collapsed section for attaching it to an action you pick yourself. Filter by source, component and match strength; unread is tracked per user and shown as a dot plus a header count; clear the queue and it says so.',
        route: '/prototypes/evidence-triage',
        createdAt: '2026-08-14',
        status: 'in-progress',
      },
    ],
  },
  {
    slug: 'help-guidance',
    tenant: 'platform',
    title: 'Help & Guidance',
    description:
      'In-context help on every page — a floating utility bar (the Aldo compass mark) opens a route-aware guidance drawer, backed by one browsable knowledge base.',
    pages: [
      {
        slug: 'help',
        title: 'Help & Guidance',
        description:
          'The knowledge base: searchable hero, browse-by-category tiles, and a hash-routed article browser (18 articles grounded in the product docs). The same dataset powers the app-wide floating help bar + guidance drawer — open ANY prototype page and the drawer shows guidance for that page.',
        route: '/prototypes/help',
        createdAt: '2026-07-16',
        status: 'in-progress',
      },
      {
        slug: 'help-category',
        title: 'Help category page',
        description:
          'The comprehensive per-category surface the home’s cards link into — one static route per help category, shown here as Tracking. A breadcrumb back to the help home, the category’s full article list (title over a one-line summary, hairline-divided), and a reading pane scoped to that category which lands on its first article. Registered as the capturable exemplar for all seven categories; they share one route shape.',
        route: '/prototypes/help/tracking',
        createdAt: '2026-07-22',
        status: 'in-progress',
      },
      {
        slug: 'release-notes',
        title: 'Release Notes',
        description:
          'Every Beacon release as one post, newest first: two or three features with captioned screenshots, then the release’s full Added / Changed / Fixed changelog in the Claude Code layout. Real customer-facing 1.39–1.41 notes; the help bar’s What’s-new popover lists the latest post’s features.',
        route: '/prototypes/release-notes',
        createdAt: '2026-07-22',
        status: 'in-progress',
      },
      {
        slug: 'help-dots',
        title: 'Help Dots',
        description:
          'On the Lists page, Guidance puts pulsing Aldo dots on the page instead of opening the drawer, with a dark button to open Help & Guidance; each dot opens a popover about the thing it marks, one with a screenshot.',
        route: '/prototypes/help-dots',
        createdAt: '2026-10-20',
        status: 'in-progress',
      },
    ],
  },
  {
    slug: 'due-diligence',
    tenant: 'beale',
    title: 'Due Diligence',
    description:
      'Project Almond\'s acquisition-through-permitting lifecycle: broad site screening against five fixed property criteria across California\'s Central Valley and SoCal, a single-site desktop Critical Issues Assessment for the one candidate that clears screening (phase 1), and active permit tracking for the CIA\'s permit matrix (phase 2) — handing off to Beacon\'s existing compliance-tracking module as phase 3.',
    pages: [
      {
        slug: 'due-diligence-siting',
        title: 'Site Screening',
        description:
          'Five candidate properties, code-named after California-grown produce, screened against region, ownership, size, zoning, and substation-proximity criteria. A map of pins colored pass/fail, an AG Grid with a checkmark per criterion, and a candidate drawer with the full checklist and an Advance action — enabled only for the one candidate that clears all five.',
        route: '/prototypes/due-diligence-siting',
        createdAt: '2026-08-20',
        status: 'in-progress',
      },
      {
        slug: 'due-diligence-boundary',
        title: 'Project Boundary',
        description:
          'Draw or simulate an upload of the advancing candidate\'s boundary on an editable Leaflet map (bcn-boundary-draw-map), with a live vertices/perimeter/area/centroid summary and a provenance callout back to the screening result.',
        route: '/prototypes/due-diligence-boundary',
        createdAt: '2026-08-20',
        status: 'in-progress',
      },
      {
        slug: 'due-diligence-overview',
        title: 'Project Overview',
        description:
          'The single-site dashboard: a four-step workflow card (Boundary → Constraints → Permits → Report), project facts, team, critical issues, findings by severity, and recent activity.',
        route: '/prototypes/due-diligence-overview',
        createdAt: '2026-08-20',
        status: 'in-progress',
      },
      {
        slug: 'due-diligence-constraints',
        title: 'Constraints Cross-Reference',
        description:
          'Ten toggleable GIS layers (fire hazard, hazardous waste sites, biological critical habitat, cultural sensitivity, hydrology, transmission) cross-referenced against the boundary, with a findings list sorted by severity and a shared detail drawer reached from either the map or the list.',
        route: '/prototypes/due-diligence-constraints',
        createdAt: '2026-08-20',
        status: 'in-progress',
      },
      {
        slug: 'due-diligence-permits',
        title: 'Permit Matrix',
        description:
          'The permit-and-approval matrix auto-derived from constraint findings (local CUP, generator air permit, USACE/CDFW, SCE large-load interconnection), a preliminary CEQA Appendix G pass, and AHJ outreach notes.',
        route: '/prototypes/due-diligence-permits',
        createdAt: '2026-08-20',
        status: 'in-progress',
      },
      {
        slug: 'due-diligence-report',
        title: 'CIA Report',
        description:
          'The formatted Critical Issues Assessment deliverable, auto-assembled from the boundary, constraint findings, and permit matrix: a sticky-TOC document with resource-by-resource findings and recommendations, a permit matrix appendix, and explicit limitations.',
        route: '/prototypes/due-diligence-report',
        createdAt: '2026-08-20',
        status: 'in-progress',
      },
      {
        slug: 'permitting-dashboard',
        title: 'Permit Dashboard (phase 2)',
        description:
          'Permitting\'s landing page: permits outstanding, approved-to-date, and the expected permitting completion date (the latest target date across all tracked permits), plus a Needs Attention list (due within 45 days) and a by-status breakdown. No permit grid here — that\'s Permit Details, its sibling page.',
        route: '/prototypes/permitting-dashboard',
        createdAt: '2026-08-27',
        status: 'in-progress',
      },
      {
        slug: 'permitting-details',
        title: 'Permit Details (phase 2)',
        description:
          'The 11 permits from the CIA\'s permit matrix become actively tracked items: a status ladder (Pending Determination → Not Started → In Preparation → Submitted → Under Agency Review → Approved), target dates, and agency reference numbers. Every field — Level, Agency, Requirement, Target Date, Reference No., Notes, Status — is editable from the record drawer and saved to a browser-local overlay, so an edit here shows up on the Permit Dashboard too.',
        route: '/prototypes/permitting-details',
        createdAt: '2026-08-27',
        status: 'in-progress',
      },
    ],
  },
  {
    slug: 'setup-wizard',
    tenant: 'dcp',
    title: 'Setup Wizard — Actions and Obligations',
    description:
      'The wizard as five steps. A requirement routes to an action or an obligation, not both (PM check-in 2026-09-14): step 4 becomes a review of pre-drafted actions with timing reduced to specific-or-relative and one-time-or-recurring, and a new step 5 reviews the obligations as one category > subcategory > obligation list that is approved at once.',
    pages: [
      {
        slug: 'setup-wizard-overview',
        title: 'Wizard overview',
        description:
          'The wizard home with five numbered steps in the setup ramp — Source Documents, Commitments, Requirements, Actions, Obligations — and the fifth entity color.',
        route: '/prototypes/setup-wizard',
        createdAt: '2026-09-14',
        status: 'live',
      },
      {
        slug: 'setup-wizard-actions',
        title: 'Step 4 — Actions',
        description:
          'Review, not creation: 267 actions drafted from the ITP\'s 854 requirements in one pass, scoped by phase and type; each requirement routes to an action, an obligation, or not applicable; scope and exclusivity are gone; timing is two switches.',
        route: '/prototypes/setup-wizard/actions',
        createdAt: '2026-09-14',
        status: 'live',
      },
      {
        slug: 'setup-wizard-obligations',
        title: 'Step 5 — Obligations',
        description:
          'One list, category > subcategory > obligation, 333 rows from the registry: view, add, edit, remove, move — then approve the taxonomy at once. Filters by category, class and search.',
        route: '/prototypes/setup-wizard/obligations',
        createdAt: '2026-09-14',
        status: 'live',
      },
      {
        slug: 'setup-wizard-obligations-chain',
        title: 'Step 5 — Obligations by Commitment',
        description:
          'The same obligations read from the other end: commitment > requirement > obligation. A scope chip narrows to orphaned requirements (in no obligation and no action) or requirements in multiple obligations; a requirement drawer adds, edits, unlinks and removes obligations in place.',
        route: '/prototypes/setup-wizard/obligations-chain',
        createdAt: '2026-09-14',
        status: 'live',
      },
    ],
  },
  {
    slug: 'setup-wizard-ci',
    tenant: 'dcp',
    title: 'Setup Wizard — Compliance Index',
    description:
      'The wizard as four steps: Source Documents, Commitments, Requirements, Compliance Index. One processing run builds the index from the approved requirements, then extracts, files and merges every action and obligation into it, watched through a live log. Review happens one subcategory at a time in a large dialog, with the commitment text and the ITP page beside the tree. Follows the CI.5 pipeline on esassoc/Beacon feature/BCN-1740-obligations-draft.',
    pages: [
      {
        slug: 'setup-wizard-ci-run',
        title: 'Step 4 — Building the index',
        description:
          'The processing run over the ITP\'s 854 requirements: Build the index, Extract, File, Merge, each with its own count and bar, six live counts, a clock, and a monospace log naming what each requirement became. Replayed from the fixture; hands off to the index when it finishes.',
        route: '/prototypes/setup-wizard-ci/run',
        createdAt: '2026-09-28',
        status: 'in-progress',
      },
      {
        slug: 'setup-wizard-ci-index',
        title: 'Step 4 — Compliance Index',
        description:
          'The index as the hub: coverage rollup, then category > subcategory rows with their actions, obligations and review state. A row opens the subcategory full screen: its actions and obligations by class, obligations filed in from elsewhere, merge and dismiss, approve and move to the next, and any requirement read against its commitment text or the ITP PDF.',
        route: '/prototypes/setup-wizard-ci',
        createdAt: '2026-09-28',
        status: 'in-progress',
      },
    ],
  },
  {
    slug: 'setup-wizard-3-step',
    tenant: 'dcp',
    title: 'Setup Wizard — Three Steps',
    description:
      'Source Documents, Commitments, Compliance Index. Requirements stop being a step: they arrive as highlights inside each commitment. Step 1 scopes and steers each document\'s scan in a conversation with Aldo, with the PDF itself as the visual, boxes drawn as commitments are found and parsed, and every steer kept as a record. Step 2 reviews every commitment against its source, exceptions first, with entity merges made once per project. Step 3 is the Compliance Index as a book\'s index, reviewed a subcategory at a time.',
    pages: [
      {
        slug: 'setup-wizard-3-step-scan',
        title: 'Step 1 — Source Documents',
        description:
          'Source documents hold files, as in prod: upload, name, download and delete, with each file scanned on its own and its state in the Library. The step panel holds the console (Scan or Resume, Pause, Restart, the page in view of the file\'s count, and the speed) and a scrubber of every page. The Library and Aldo fold into rails. The PDF renders live under a pinned page toolbar: select (Shift adds), mark, edit ID and name, delete, split, merge, continue onto the next page, hide Aldo\'s boxes, follow the scan, zoom, undo and redo. The run stops after its first three commitments so the person can check each one\'s ID, name and text, then reads the rest. What waits on the person is listed under Aldo\'s log as Needs you until answered; questions are answered, not obeyed; and the person can mark every commitment by hand instead. Every steer and edit is kept with the page it came on.',
        route: '/prototypes/setup-wizard-3-step',
        createdAt: '2026-10-14',
        status: 'in-progress',
      },
      {
        slug: 'setup-wizard-3-step-review',
        title: 'Step 2 — Commitments',
        description:
          'Every commitment with its requirements as highlights over the words they came from, the selected requirement\'s data beside it with each value anchored to its source words, and a Text / Page toggle for the PDF crop. Needs a person filters to quotes not in the source, uncovered text, duplicate requirements, entity merges and unclear types. Project entities merges milestone and season phrasings once for every commitment; Confirm all takes the clean remainder.',
        route: '/prototypes/setup-wizard-3-step/review',
        createdAt: '2026-10-14',
        status: 'in-progress',
      },
      {
        slug: 'setup-wizard-3-step-compliance-index',
        title: 'Step 3: Compliance Index',
        description:
          'The Compliance Index in develop\'s two phases. Build the index from every approved requirement, then shape it by hand (rename, lock, delete, drag, add) and re-run it with guidance typed to Aldo. Then one Draft run reads, files, merges and completes the actions and obligations, and a person reviews them a subcategory at a time: approve, discard, merge, edit, with Suggest subcategories for what fit nowhere. Every draft rests on step 2 requirement IDs that open the commitment as step 2 marked it up.',
        route: '/prototypes/setup-wizard-3-step/compliance-index',
        createdAt: '2026-10-14',
        status: 'in-progress',
      },
    ],
  },
  {
    slug: 'lists',
    tenant: 'dcp',
    title: 'Lists',
    description:
      'One index for every list on a project, of any type: action, obligation or commitment. Every list opens to one detail route with a tree per type — implementations with evidence under actions and obligations, requirements under commitments — plus bulk evidence through the bottom drawer, Word and CSV export (and a JSON endpoint for obligation lists), and a Danger Zone.',
    pages: [
      {
        slug: 'lists-index',
        title: 'Lists',
        description:
          'Every list on the project in one stack, filtered by type, each row carrying its name, its member count and when it last changed. Add list picks the type first, then the name and description.',
        route: '/prototypes/lists',
        createdAt: '2026-09-15',
        status: 'in-progress',
      },
      {
        slug: 'lists-obligation-detail',
        title: 'Obligation list',
        description:
          'One obligation list as the registry tree scoped to its members: categories and subcategories renamed for this list alone; each obligation can be moved, retitled or re-described for this list but never edited. Its implementations show evidence counts (no status — obligations have no lifecycle), filterable by component and evidence. Export adds the JSON endpoint that feeds a Fulcrum form.',
        route: '/prototypes/lists/construction-kickoff-summary',
        createdAt: '2026-09-15',
        status: 'in-progress',
      },
      {
        slug: 'lists-action-detail',
        title: 'Action list',
        description:
          'One action list filed by Compliance Index, type, commitment or A–Z. Each action lists its implementations — status, component, evidence count — filterable by component, status and evidence; bulk evidence lands through the bottom drawer. Word and CSV export, no API.',
        route: '/prototypes/lists/annual-reporting',
        createdAt: '2026-09-23',
        status: 'in-progress',
      },
      {
        slug: 'lists-commitment-detail',
        title: 'Commitment list',
        description:
          'One commitment list, flat in code order, each commitment opening to its requirements; a Source Document filter narrows the list, and a requirement opens its source text in a side panel. Word and CSV export, no API.',
        route: '/prototypes/lists/quarterly-agency-briefing',
        createdAt: '2026-09-23',
        status: 'in-progress',
      },
      {
        slug: 'list-export-obligation-pdf',
        title: 'Obligation list PDF',
        description:
          'An obligation list as the PDF its Export card downloads, on Letter: title block, a summary table, then category › subcategory in the list’s own names and wording, with class, audience, applies when and commitments per obligation.',
        route: '/prototypes/list-export-documents/construction-kickoff-summary',
        createdAt: '2026-10-19',
        status: 'in-progress',
      },
      {
        slug: 'list-export-action-pdf',
        title: 'Action list PDF',
        description:
          'An action list as a PDF on Letter, grouped by type: a summary table, then frequency, timing and commitments per action, and one line per component for where it stands.',
        route: '/prototypes/list-export-documents/annual-reporting',
        createdAt: '2026-10-19',
        status: 'in-progress',
      },
      {
        slug: 'list-export-compliance-index-pdf',
        title: 'Compliance Index PDF',
        description:
          'Every action and obligation on the project in one PDF, from the Compliance Index’s Export card on Lists: a summary table, then the detail by category › subcategory, Unfiled last.',
        route: '/prototypes/list-export-documents/compliance-index',
        createdAt: '2026-10-19',
        status: 'in-progress',
      },
      {
        slug: 'list-export-commitment-pdf',
        title: 'Commitment list PDF',
        description:
          'A commitment list as a PDF on Letter, by permit section in code order: a summary table, then each commitment with its requirements in the permit’s words.',
        route: '/prototypes/list-export-documents/quarterly-agency-briefing',
        createdAt: '2026-10-19',
        status: 'in-progress',
      },
      {
        slug: 'lists-compliance-index',
        title: 'Compliance Index on Lists',
        description:
          'The project’s canonical Compliance Index, the first Compliance Index list: every action and obligation by category › subcategory, Unfiled last, with the Details and Export rail every list has.',
        route: '/prototypes/lists/compliance-index',
        createdAt: '2026-10-19',
        status: 'in-progress',
      },
      {
        slug: 'lists-compliance-index-custom',
        title: 'Custom Compliance Index list',
        description:
          'A Compliance Index list made from the canonical index: its own categories and subcategories over the index’s items, regrouped for a contractor’s field crews, with Edit details and a Danger Zone.',
        route: '/prototypes/lists/contractor-field-index',
        createdAt: '2026-10-19',
        status: 'in-progress',
      },
      {
        slug: 'lists-new-list',
        title: 'Aldo on Lists',
        description:
          'Its own epic, after the setup wizard’s Aldo. Create list lands on the new, empty list with Aldo open beside it; say what the list is for, and Aldo proposes what fits. On every list, Aldo waits above Details.',
        route: '/prototypes/lists/new-obligation-list?aldo',
        createdAt: '2026-10-19',
        status: 'in-progress',
      },
    ],
  },
];
