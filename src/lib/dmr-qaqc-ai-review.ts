// The AI Review panel. The run is a timed walk over the four sections; what it returns is the
// fixture's five suggestions. Decisions persist in the shared store.
import { SUGGESTIONS } from '../data/dmr-qaqc';
import { dmrQc, esc } from './dmr-qaqc-store';

type Dialog = HTMLElement & { show(): void; close(): void };
type Area = HTMLElement & { value: string; updateComplete: Promise<unknown> };

const STEP_MS = 750;

const wrap = (text: string, words: string[], tag: 's' | 'b') => {
  let html = esc(text);
  for (const w of words) html = html.replace(esc(w), () => `<${tag}>${esc(w)}</${tag}>`);
  return html;
};

export function mountAiReview(panel: HTMLElement) {
  const dialog = panel as Dialog;
  const q = <T extends HTMLElement = HTMLElement>(sel: string) => panel.querySelector<T>(sel)!;
  const steps = [...panel.querySelectorAll<HTMLElement>('[data-step]')];
  const editor = q('[data-dqa-instructions]');
  let kind = 'all';
  let editing: string | null = null;
  let running = false;
  let timers: number[] = [];

  /** An open edit is kept as the suggestion's text when the panel moves on from it. */
  const keep = () => {
    if (!editing) return;
    const value = q<Area>(`[data-suggestion="${editing}"] [data-suggested-edit]`).value.trim();
    if (value) dmrQc.state.suggestionText[editing] = value;
    editing = null;
    dmrQc.commit(true);
  };

  const openIds = () => SUGGESTIONS.filter((s) => dmrQc.state.suggestions[s.id] === 'open' && (kind === 'all' || s.kind === kind)).map((s) => s.id);

  function render() {
    const ready = dmrQc.state.aiRan && !running;
    q('[data-dqa-run]').hidden = ready;
    q('[data-dqa-list]').hidden = q('[data-dqa-tools]').hidden = q('[data-dqa-foot]').hidden = !ready;
    q('[data-dqa-last]').hidden = !ready;
    q('[data-dqa-tabs] [role="tab"] [data-count]').hidden = !ready;
    for (const b of panel.querySelectorAll<HTMLButtonElement>('[data-dqa-all]')) b.disabled = openIds().length === 0;

    for (const s of SUGGESTIONS) {
      const el = q(`[data-suggestion="${s.id}"]`);
      const state = dmrQc.state.suggestions[s.id];
      const text = dmrQc.state.suggestionText[s.id] ?? s.suggested;
      el.hidden = kind !== 'all' && s.kind !== kind;
      for (const b of el.querySelectorAll<HTMLElement>('[data-state]')) b.hidden = b.dataset.state !== state;
      const line = el.querySelector<HTMLElement>('[data-line]')!;
      line.hidden = state === 'open';
      line.textContent = `${s.current} → ${text}`;
      el.querySelector<HTMLElement>('[data-full]')!.hidden = state !== 'open';
      el.querySelector('[data-current-text]')!.innerHTML = wrap(s.current, s.struck, 's');
      const suggested = el.querySelector<HTMLElement>('[data-suggested-text]')!;
      suggested.innerHTML = text === s.suggested ? wrap(text, s.added, 'b') : esc(text);
      suggested.hidden = editing === s.id;
      el.querySelector<HTMLElement>('[data-suggested-edit]')!.hidden = editing !== s.id;
      const edit = el.querySelector<HTMLElement>('[data-act="edit"] .esa-button__label');
      if (edit) edit.textContent = editing === s.id ? 'Cancel' : 'Edit';
    }
  }

  function run() {
    timers.forEach(clearTimeout);
    keep();
    running = true;
    q('[data-dqa-tabs]').dispatchEvent(new CustomEvent('dq-open-tab', { detail: 0 }));
    const at = (n: number) => steps.forEach((s, i) => (s.dataset.step = i < n ? 'done' : i === n ? 'on' : 'wait'));
    at(0);
    render();
    timers = steps.map((_, i) =>
      window.setTimeout(() => {
        at(i + 1);
        if (i < steps.length - 1) return;
        running = false;
        dmrQc.state.aiRan = true;
        dmrQc.commit();
      }, STEP_MS * (i + 1)),
    );
  }

  /** Headings in the brand color, everything else as typed. */
  const paintInstructions = (text: string) => {
    editor.innerHTML = text.split('\n').map((l) => (/^#{1,6} /.test(l) ? `<span class="h">${esc(l)}</span>` : esc(l))).join('\n');
  };
  const closeWith = () => {
    timers.forEach(clearTimeout);
    running = false;
    dialog.close();
  };

  const approve = (id: string) => {
    if (editing === id) keep();
    dmrQc.approve(id);
  };

  panel.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    if (t.closest('[data-dqa-close]')) return closeWith();
    const all = t.closest<HTMLElement>('[data-dqa-all]')?.dataset.dqaAll;
    if (all) return openIds().forEach((id) => (all === 'approve' ? approve(id) : dmrQc.dismiss(id)));
    const act = t.closest<HTMLElement>('[data-act]')?.dataset.act;
    const id = t.closest<HTMLElement>('[data-suggestion]')?.dataset.suggestion;
    if (act && id) {
      if (act === 'approve') return approve(id);
      if (act === 'dismiss') {
        if (editing === id) editing = null;
        return dmrQc.dismiss(id);
      }
      if (editing === id) editing = null;
      else {
        keep();
        editing = id;
      }
      render();
      if (editing) {
        const area = q<Area>(`[data-suggestion="${id}"] [data-suggested-edit]`);
        area.value = dmrQc.state.suggestionText[id] ?? SUGGESTIONS.find((s) => s.id === id)!.suggested;
        void area.updateComplete.then(() => area.shadowRoot?.querySelector('textarea')?.focus({ preventScroll: true }));
      }
      return;
    }
    if (t.closest('[data-dqa-cancel]')) {
      dmrQc.state.instructionsDraft = null;
      dmrQc.commit(true);
      paintInstructions(dmrQc.state.instructions);
      q('[data-dqa-tabs]').dispatchEvent(new CustomEvent('dq-open-tab', { detail: 0 }));
    }
    if (t.closest('[data-dqa-save]')) {
      dmrQc.state.instructions = editor.innerText;
      dmrQc.state.instructionsDraft = null;
      dmrQc.commit();
      run();
    }
  });
  editor.addEventListener('input', () => {
    dmrQc.state.instructionsDraft = editor.innerText;
    dmrQc.commit(true);
  });
  editor.addEventListener('blur', () => paintInstructions(editor.innerText));
  q('[data-dqa-filter]').addEventListener('dq-pick', (e) => {
    kind = (e as CustomEvent<{ value: string }>).detail.value;
    render();
  });
  // Esc or a click on the scrim closes the panel from inside the lego.
  panel.addEventListener('close', () => {
    keep();
    timers.forEach(clearTimeout);
    running = false;
  });
  document.addEventListener('dq-ai-open', () => {
    paintInstructions(dmrQc.state.instructionsDraft ?? dmrQc.state.instructions);
    dialog.show();
    run();
  });
  dmrQc.addEventListener('change', render);
  render();
}
