/* bcn-lego-checked: this file ships NO UI — it is a build-time handoff spec (data only,
   consumed by scripts/gen-handoff.mjs) that DESCRIBES already-built components. */

// Handoff spec for /prototypes/program-budget/forecast: how the forecast is built.

/** @type {{ sections: import('./help.mjs').HandoffSection[] }} */
export default {
  sections: [
    {
      label: 'Method',
      selector: '[data-bcn-fm]',
      intent: 'Choose how the forecast is projected: from discipline averages, from contract remaining, or edited by hand.',
      decisions: [
        'The averaging window and forecast horizon are set here and feed every forecast in the app.',
        'Typing a quarter in the table switches the method to Edited.',
      ],
    },
    {
      label: 'Forecast table',
      selector: '[data-bcn-ft]',
      intent: 'Forecast spend per discipline per quarter, editable.',
      decisions: ['Typed cells are highlighted; clearing a cell returns it to the projected value.'],
      acceptance: ['Editing a quarter changes Projected at completion on the overview.'],
    },
    {
      label: 'Preview',
      selector: '[data-bcn-budget-chart="forecast-preview"]',
      intent: 'Quarterly spend by discipline, actuals then forecast, so the effect of a change is visible.',
    },
  ],
};
