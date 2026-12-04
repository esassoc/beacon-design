/* bcn-lego-checked: this file ships NO UI — it is a build-time handoff spec (data only,
   consumed by scripts/gen-handoff.mjs) that DESCRIBES already-built components. */

// Handoff spec for /prototypes/program-budget/invoices/<id>: one invoice beside its file.

/** @type {{ sections: import('./help.mjs').HandoffSection[] }} */
export default {
  sections: [
    {
      label: 'Invoice header',
      selector: '[data-bcn-irh]',
      intent: 'Which invoice this is, its status and facts, and the Reject / Save draft / Approve actions.',
      decisions: ['Approve stays disabled until every cost line has a discipline.'],
      acceptance: ['On HDR-3137, Approve is disabled until line 4 is decided.'],
    },
    {
      label: 'Source file',
      selector: '[data-bcn-ifp]',
      intent: 'The invoice as received, with the cost line being edited highlighted.',
      decisions: ['Focusing a cost line highlights its row in the file, so the reviewer can check the AI against the source.'],
    },
    {
      label: 'Cost lines',
      selector: '[data-bcn-cl]',
      intent: 'Every cost line with its suggested discipline, agency, program and cost category, and the confidence behind each.',
      decisions: [
        'A line the AI could not decide shows its candidates; the reviewer picks one or splits the amount between them.',
        'Splits must add up to the line amount before they can be saved.',
      ],
      gotchas: [
        'Edits save in the browser only.',
        'The copy says a changed suggestion teaches the AI for that contractor; the prototype does not model that learning.',
      ],
    },
  ],
};
