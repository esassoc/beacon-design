/* bcn-lego-checked: this file ships NO UI — it is a build-time handoff spec (data only,
   consumed by scripts/gen-handoff.mjs) that DESCRIBES already-built components. */

// Handoff spec for /prototypes/program-budget/invoices: upload, then the review queue.

/** @type {{ sections: import('./help.mjs').HandoffSection[] }} */
export default {
  sections: [
    {
      label: 'Upload',
      selector: '[data-pbi]',
      intent: 'Drop contractor invoices or agency charge files; each is read into cost lines with suggested categories.',
      decisions: [
        'Files still being read show as processing and cannot be opened yet.',
        'A CSV template is offered for agencies that send charges as a spreadsheet.',
      ],
      gotchas: ['In the prototype, uploads are simulated; no file is read.'],
    },
    {
      label: 'Review queue',
      selector: '[data-pbq]',
      intent: 'Every invoice awaiting review, with its status, so a reviewer can approve the clean ones in bulk and open the rest.',
      decisions: [
        'An invoice with any undecided cost line is Needs review and cannot be bulk-approved.',
        'Approve sends AI-suggested lines to Records as Preliminary.',
        "Opening a row goes to that invoice's review page.",
      ],
      acceptance: ['Approving an invoice removes it from the queue; the sidebar count follows on the next page load.'],
    },
  ],
};
