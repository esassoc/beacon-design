// The record's map pins, drawn once in the rail and once in the large map.
import { CARDS } from '../data/dmr-qaqc';

const LOCATION = '<svg viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="6" fill="var(--color-background-brand)" stroke="#fff" stroke-width="2"/></svg>';
const CONCERN = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M7 1.2 13 12.4H1Z" fill="var(--bcn-dq-pin-concern)" stroke="#fff" stroke-width="2" stroke-linejoin="round" paint-order="stroke"/></svg>';

export const PINS = CARDS.filter((c) => c.pin).map((c) => ({
  id: c.id,
  title: c.title,
  kind: c.section === 'concerns' ? 'concern' : 'location',
  left: `${((c.pin![0] / 318) * 100).toFixed(2)}%`,
  top: `${((c.pin![1] / 212) * 100).toFixed(2)}%`,
  svg: c.section === 'concerns' ? CONCERN : LOCATION,
}));
