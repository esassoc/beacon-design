/* bcn-lego-checked: this file ships NO UI — it is a build-time handoff spec (data only,
   consumed by scripts/gen-handoff.mjs) that DESCRIBES already-built components. */

// Handoff spec for /prototypes/program-budget/contracts: contract values and run-out.

/** @type {{ sections: import('./help.mjs').HandoffSection[] }} */
export default {
  sections: [
    {
      label: 'Totals',
      selector: '[data-bcn-budget-stats]',
      intent: 'Total contract value, spent, remaining and the combined monthly spend.',
    },
    {
      label: 'Contracts',
      selector: '[data-bcn-contracts]',
      intent: "Each contract's value, spent, remaining, monthly average and the month its money runs out.",
      decisions: [
        'Contract value is editable in the grid; a typed value is highlighted and can be reset.',
        'A run-out date before the contract end is flagged.',
      ],
      acceptance: ["Raising a contract's value moves its run-out date later, in the grid and the chart."],
    },
    {
      label: 'Run-out chart',
      selector: '[data-bcn-budget-chart="run-out"]',
      intent: "Each contract's remaining balance falling at its monthly average until it reaches zero or the contract ends.",
      decisions: ['Contracts that run out early are marked in red with the month; a contract end is a vertical tick.'],
    },
  ],
};
