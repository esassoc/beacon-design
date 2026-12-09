// COMPENSATORY MITIGATION — who changed what, per revision, newest first. Invented people
// and edits that end where each revision's plan in comp-mitigation.ts stands.
import type { HistoryEntry } from '../lib/comp-mitigation-edit';

const PRIYA = 'Priya Raman';
const MAYA = 'Maya Okafor';
const JORDAN = 'Jordan Ellis';
const OWL = 'Western Burrowing Owl Nesting and Foraging';

export const HISTORY: Readonly<Record<string, readonly HistoryEntry[]>> = {
  'rev-4': [
    { id: 'h9', at: '2026-12-04T14:12', person: PRIYA, action: 'Changed', record: 'Habitat Group', recordId: 'heron-fields', name: 'Heron Grassland', habitats: ['owl'], changes: [{ field: 'Habitat', before: '', after: OWL }, { field: 'Year', before: '', after: '2032' }, { field: 'Acres Assigned', before: '390 ac', after: '430 ac' }] },
    { id: 'h8', at: '2026-12-04T13:55', person: PRIYA, action: 'Changed', record: 'Habitat Group', recordId: 'heron-fields', name: 'Heron Grassland', habitats: ['hawk-forage', 'owl', 'blackbird'], changes: [{ field: 'Acres', before: '480 ac', after: '520 ac' }] },
    { id: 'h7', at: '2026-12-01T10:20', person: MAYA, action: 'Added', record: 'Credit', recordId: 'third-owl', name: `Third-Party Procurement, ${OWL}`, habitats: ['owl'], changes: [{ field: 'Status', before: '', after: 'Targeted' }, { field: 'Acres', before: '', after: '700 ac' }, { field: 'Year Available', before: '', after: 'Not Set' }] },
    { id: 'h6', at: '2026-11-24T16:05', person: JORDAN, action: 'Changed', record: 'Habitat Group', recordId: 'alder-marsh', name: 'Alder Marsh', habitats: ['snake-aquatic', 'turtle-aquatic', 'blackbird'], changes: [{ field: 'Habitats Added', before: '', after: 'Tricolored Blackbird Foraging' }] },
    { id: 'h5', at: '2026-11-20T09:41', person: PRIYA, action: 'Added', record: 'Habitat Group', recordId: 'miller-riparian', name: 'Miller Riparian', habitats: ['beetle'], changes: [{ field: 'Site', before: '', after: 'Miller Island Riparian' }, { field: 'Acres', before: '', after: '40 ac' }, { field: 'Year Available', before: '', after: '2034' }, { field: 'Habitats', before: '', after: 'Valley Elderberry Longhorn Beetle Riparian' }] },
    { id: 'h4', at: '2026-11-20T09:30', person: PRIYA, action: 'Added', record: 'Habitat Group', recordId: 'miller-levee', name: 'Miller Levee Grassland', habitats: ['owl'], changes: [{ field: 'Site', before: '', after: 'Miller Island Grassland' }, { field: 'Acres', before: '', after: '65 ac' }, { field: 'Year Available', before: '', after: '2034' }, { field: 'Habitats', before: '', after: OWL }] },
    { id: 'h3', at: '2026-11-13T11:08', person: JORDAN, action: 'Changed', record: 'Credit', recordId: 'bank-salamander-aquatic', name: 'Mitigation Bank, California Tiger Salamander Aquatic', habitats: ['salamander-aquatic'], changes: [{ field: 'Status', before: 'Targeted', after: 'Purchased' }, { field: 'Year Available', before: 'Not Set', after: '2034' }] },
  ],
  'rev-3': [
    { id: 'h2', at: '2026-07-16T15:22', person: JORDAN, action: 'Added', record: 'Habitat Group', recordId: 'heron-cropland', name: 'Heron Cropland', habitats: ['crane-forage'], changes: [{ field: 'Site', before: '', after: 'Heron Tract Cropland' }, { field: 'Acres', before: '', after: '120 ac' }, { field: 'Year Available', before: '', after: '2032' }, { field: 'Habitats', before: '', after: 'Greater Sandhill Crane Foraging' }] },
    { id: 'h1', at: '2026-07-01T10:02', person: MAYA, action: 'Changed', record: 'Credit', recordId: 'bank-fox', name: 'Mitigation Bank, San Joaquin Kit Fox Low Quality', habitats: ['fox'], changes: [{ field: 'Acres', before: '60 ac', after: '90 ac' }] },
  ],
  'rev-2': [],
};
