/* bcn-lego-checked: this file ships NO UI — it is a build-time handoff spec (data only,
   consumed by scripts/gen-handoff.mjs) that DESCRIBES already-built components. */

// Handoff spec for /prototypes/program-budget: the budget app's landing page. Approved
// budget against spend, spend over time, cumulative spend and the study-to-date share.

/** @type {{ sections: import('./help.mjs').HandoffSection[] }} */
export default {
  sections: [
    {
      label: 'Headline figures',
      selector: '[data-bcn-budget-stats]',
      intent: 'Approved budget, spent to date, projected at completion and invoices awaiting review.',
      decisions: [
        'Projected at completion is spent to date plus the forecast; green when under budget, red when over.',
        'Every figure re-computes from saved edits: approving an invoice raises spent to date and lowers the review count.',
      ],
      acceptance: ['Approving an invoice on the review page changes Spent to date and Invoices awaiting review here.'],
    },
    {
      label: 'Spend over time',
      selector: '[data-bcn-budget-chart="spend-by"]',
      intent:
        'Stacked spend per month, quarter or fiscal year, grouped by agency, program or discipline, with forecast periods after the last actual month.',
      decisions: [
        'The controls (Time scale, Period, Group by, Include) sit inside the chart card they drive and share one row height.',
        'Forecast periods are translucent and dashed, with a "Forecast" marker at the boundary; the legend lists only the groups.',
        'The subtitle reads "Actuals from <month> to <month> · forecasts from <month> to <month>" and follows the Period and Include choices.',
        'View as data opens the same figures as a table; Export downloads it as CSV.',
      ],
      gotchas: ['A quarter can mix actual and forecast months; its actual part stacks first.'],
      acceptance: ['Unticking Forecast removes the forecast columns and the second half of the subtitle.'],
    },
    {
      label: 'Cumulative spend',
      selector: '[data-bcn-budget-chart="cumulative"]',
      intent: 'Cumulative spend against the approved budget over the whole study, as a total or one line per agency or discipline.',
      decisions: [
        'Total shows the approved budget as a reference line and labels spent to date beside the boundary point, clear of both lines.',
        'Agency and Discipline legends show every entry at once (no legend pages).',
      ],
    },
    {
      label: 'Spend share',
      selector: '[data-bcn-budget-chart="spend-share"]',
      intent: 'Study-to-date spend as a donut by discipline (default), agency or program, with the total in the centre.',
      decisions: [
        'Same card height as Cumulative spend so the row stays level.',
        'Slice colours follow the settings order, the same colours the other charts use.',
        'Hovering a slice shows its dollars and share of the total.',
      ],
    },
  ],
};
