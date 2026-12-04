/* bcn-lego-checked: this file ships NO UI — it is a build-time handoff spec (data only,
   consumed by scripts/gen-handoff.mjs) that DESCRIBES already-built components. */

// Handoff spec for /prototypes/program-budget/settings: the lists behind categorization.

/** @type {{ sections: import('./help.mjs').HandoffSection[] }} */
export default {
  sections: [
    {
      label: 'Settings lists',
      selector: 'esa-tab-layout',
      intent: 'Disciplines, agencies and organizations, each a reorderable list.',
      decisions: [
        'Drag order sets chart colour order across the app; inactive entries keep their history but leave the charts.',
        'Programs, cost categories and fiscal years are disabled tabs: not in this prototype.',
      ],
      gotchas: ['Only disciplines can be added in the prototype; the other lists show a not-yet message.'],
    },
    {
      label: 'Add discipline',
      selector: '[data-add-disc]',
      intent: 'Add a discipline with its code, programs and the keywords the AI matches on.',
      decisions: ['A new discipline takes the next free chart colour, or Other (gray) once all six are used.'],
      acceptance: ['A discipline added here appears in the invoice review choices and the charts.'],
    },
  ],
};
