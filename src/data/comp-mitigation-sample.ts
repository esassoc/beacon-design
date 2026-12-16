// COMPENSATORY MITIGATION, the starting data: invented, and the only set that is committed
// or published. Everything named or numbered here is made up: components, start dates,
// impacts, ratios, permit maximums, sites, acres. Nothing is copied or scaled from a client
// file. astro.config.mjs can swap this module for a private one on the dev server, so both
// have the same exports.
import type { Credit, GroupMember, Habitat, HabitatGroup, MitigationPlan, PermitTerm, ScheduleComponent, ScheduleRevision, Site, SpeciesTotal } from './comp-mitigation';
export { HISTORY } from './comp-mitigation-history';

/** Names the set, so edits saved against one are never read into another. */
export const DATASET = '4';
export const YEARS: readonly number[] = [2029, 2030, 2031, 2032, 2033, 2034, 2035, 2036, 2037, 2038];
export const LAND_COVERS: readonly string[] = ['Cropland', 'Freshwater Marsh', 'Grassland', 'Open Water', 'Riparian', 'Seasonal Wetland'];

const other = 'Other Lands' as const;
const cdfw = 'CDFW Lands' as const;
const ITP = 'Incidental Take Permit' as const;
const BIOP = 'Biological Opinion' as const;
const EIR = 'Environmental Impact Report' as const;

const LISTED: readonly Habitat[] = [
  { id: 'hawk-forage', species: "Swainson's Hawk", habitatType: 'Foraging Habitat', ratio: 1, permitMaximum: 2100, lands: other, governingPermit: ITP, landCovers: ['Cropland', 'Grassland', 'Seasonal Wetland'], cantShare: [] },
  { id: 'hawk-nest', species: "Swainson's Hawk", habitatType: 'Nesting Habitat', ratio: 3, permitMaximum: 165, lands: other, governingPermit: ITP, landCovers: ['Riparian'], cantShare: [] },
  { id: 'owl', species: 'Western Burrowing Owl', habitatType: 'Nesting and Foraging Habitat', ratio: 2, permitMaximum: 1650, lands: other, governingPermit: ITP, landCovers: ['Cropland', 'Grassland'], cantShare: ['fox', 'badger'] },
  { id: 'crane-forage', species: 'Greater Sandhill Crane', habitatType: 'Foraging Habitat', ratio: 1, permitMaximum: 1400, lands: other, governingPermit: EIR, landCovers: ['Cropland', 'Grassland', 'Seasonal Wetland'], cantShare: [] },
  { id: 'crane-roost', species: 'Greater Sandhill Crane', habitatType: 'Roosting Habitat', ratio: 2, permitMaximum: 220, lands: other, governingPermit: ITP, landCovers: ['Freshwater Marsh', 'Seasonal Wetland'], cantShare: [] },
  { id: 'blackbird', species: 'Tricolored Blackbird', habitatType: 'Foraging Habitat', ratio: 1, permitMaximum: 900, lands: other, governingPermit: ITP, landCovers: ['Cropland', 'Freshwater Marsh', 'Grassland'], cantShare: [] },
  { id: 'snake-aquatic', species: 'Giant Garter Snake', habitatType: 'Aquatic Habitat', ratio: 2, permitMaximum: 310, lands: other, governingPermit: BIOP, landCovers: ['Freshwater Marsh', 'Open Water'], cantShare: ['salamander-aquatic'] },
  { id: 'snake-upland', species: 'Giant Garter Snake', habitatType: 'Upland Habitat', ratio: 2, permitMaximum: 420, lands: other, governingPermit: BIOP, landCovers: ['Cropland', 'Grassland'], cantShare: [] },
  { id: 'turtle-upland', species: 'Western Pond Turtle', habitatType: 'Upland Habitat', ratio: 1, permitMaximum: 260, lands: other, governingPermit: EIR, landCovers: ['Grassland', 'Riparian'], cantShare: [] },
  { id: 'turtle-aquatic', species: 'Western Pond Turtle', habitatType: 'Aquatic Habitat', ratio: 1, permitMaximum: 120, lands: other, governingPermit: BIOP, landCovers: ['Freshwater Marsh', 'Open Water'], cantShare: [] },
  { id: 'salamander-upland', species: 'California Tiger Salamander', habitatType: 'Upland Habitat', ratio: 3, permitMaximum: 400, lands: other, governingPermit: ITP, landCovers: ['Grassland', 'Seasonal Wetland'], cantShare: [] },
  { id: 'salamander-aquatic', species: 'California Tiger Salamander', habitatType: 'Aquatic Habitat', ratio: 2, permitMaximum: 44, lands: other, governingPermit: ITP, landCovers: ['Seasonal Wetland'], cantShare: ['snake-aquatic'] },
  { id: 'frog', species: 'California Red-Legged Frog', habitatType: 'Dispersal Habitat', ratio: 2, permitMaximum: 180, lands: other, governingPermit: BIOP, landCovers: ['Grassland', 'Riparian'], cantShare: [] },
  { id: 'fox', species: 'San Joaquin Kit Fox', habitatType: 'Low Quality Habitat', ratio: 1, permitMaximum: 200, lands: other, governingPermit: BIOP, landCovers: ['Grassland'], cantShare: ['owl'] },
  { id: 'badger', species: 'American Badger', habitatType: 'Modeled Habitat', ratio: 1, permitMaximum: 240, lands: other, governingPermit: EIR, landCovers: ['Grassland'], cantShare: ['owl'] },
  { id: 'beetle', species: 'Valley Elderberry Longhorn Beetle', habitatType: 'Riparian Habitat', ratio: 3, permitMaximum: 140, lands: other, governingPermit: BIOP, landCovers: ['Riparian'], cantShare: [] },
  { id: 'cuckoo', species: 'Western Yellow-Billed Cuckoo', habitatType: 'Migratory Habitat', ratio: 2, permitMaximum: 90, lands: other, governingPermit: BIOP, landCovers: ['Riparian'], cantShare: [] },
  { id: 'smelt', species: 'Longfin Smelt', habitatType: 'Tidal Shallow Water Habitat', ratio: 3, permitMaximum: 90, lands: other, governingPermit: ITP, landCovers: ['Open Water'], cantShare: [], realm: 'Aquatic' },
  { id: 'lilaeopsis', species: "Mason's Lilaeopsis", habitatType: 'Modeled Habitat', ratio: 1, permitMaximum: 12, lands: cdfw, governingPermit: ITP, landCovers: ['Freshwater Marsh', 'Open Water'], cantShare: [] },
];

// What each source document says, as [ratio, acres of impact]; mitigation required is their
// product. The Biological Opinion covers federally listed species only, the Incidental Take
// Permit state-listed ones, and the EIR every habitat. Left out, the document is silent.
type Term = readonly [ratio: number, impact: number];
const TERMS_BY_HABITAT: Readonly<Record<string, Partial<Record<'BO' | 'ITP' | 'EIR', Term>>>> = {
  'hawk-forage': { ITP: [1, 2100], EIR: [1, 1980] },
  'hawk-nest': { ITP: [3, 55], EIR: [2, 60] },
  owl: { ITP: [2, 825], EIR: [1.5, 1180] },
  'crane-forage': { EIR: [1, 1400] },
  'crane-roost': { ITP: [2, 110], EIR: [1.5, 120] },
  blackbird: { ITP: [1, 900], EIR: [1, 860] },
  'snake-aquatic': { BO: [2, 155], ITP: [2, 150], EIR: [1.5, 160] },
  'snake-upland': { BO: [2, 210], ITP: [1.5, 210], EIR: [1, 225] },
  'turtle-upland': { EIR: [1, 260] },
  'turtle-aquatic': { BO: [1, 120], EIR: [1, 115] },
  'salamander-upland': { BO: [3, 130], ITP: [2.5, 160], EIR: [2, 150] },
  'salamander-aquatic': { BO: [2, 22], ITP: [2, 22], EIR: [1, 25] },
  frog: { BO: [2, 90], EIR: [1.5, 96] },
  fox: { BO: [1, 200], ITP: [1.5, 140], EIR: [1, 190] },
  badger: { EIR: [1, 240] },
  beetle: { BO: [3, 47], EIR: [2, 50] },
  cuckoo: { BO: [2, 45], ITP: [2, 45], EIR: [1, 50] },
  smelt: { ITP: [3, 30], EIR: [2, 32] },
  lilaeopsis: { ITP: [1, 12], EIR: [1, 12] },
};
const DOCUMENTS = { BO: BIOP, ITP, EIR } as const;
const TERMS: readonly PermitTerm[] = Object.entries(TERMS_BY_HABITAT).flatMap(([habitat, byDoc]) =>
  (Object.entries(byDoc) as [keyof typeof DOCUMENTS, Term][]).map(([doc, [ratio, impact]]) => ({ habitat, document: DOCUMENTS[doc], ratio, impact, required: ratio * impact })),
);

/** A habitat's ratio and permit maximum are the highest its documents give; the ratio's document governs. */
const HABITATS: readonly Habitat[] = LISTED.map((h) => {
  const mine = TERMS.filter((t) => t.habitat === h.id);
  const ratio = Math.max(...mine.map((t) => t.ratio!));
  return { ...h, ratio, permitMaximum: Math.max(...mine.map((t) => t.required!)), governingPermit: mine.find((t) => t.ratio === ratio)!.document };
});

const COMPONENTS: readonly Omit<ScheduleComponent, 'start'>[] = [
  { id: 'test-borings', name: 'Test Borings', impacts: {} },
  { id: 'access-road', name: 'Levee Access Road', impacts: { 'hawk-forage': 60, owl: 20, 'snake-upland': 20, badger: 10, fox: 10 } },
  { id: 'power', name: 'Power Line Relocation', impacts: { 'hawk-forage': 90, owl: 45, 'crane-forage': 40, frog: 10, 'salamander-upland': 10 } },
  { id: 'south-shaft', name: 'South Launch Shaft', impacts: { 'hawk-forage': 410, 'hawk-nest': 10, owl: 160, 'crane-forage': 120, blackbird: 170, 'snake-aquatic': 20, 'snake-upland': 40, 'turtle-upland': 50, beetle: 10, lilaeopsis: 3 } },
  { id: 'north-intake', name: 'North Intake', impacts: { 'hawk-forage': 140, 'hawk-nest': 20, 'crane-forage': 260, 'crane-roost': 20, blackbird: 80, 'snake-aquatic': 30, 'turtle-aquatic': 20, beetle: 20, cuckoo: 10, lilaeopsis: 4, smelt: 8 } },
  { id: 'pumping-plant', name: 'Pumping Plant', impacts: { owl: 190, 'salamander-upland': 60, 'salamander-aquatic': 10, frog: 40, fox: 80, badger: 90, blackbird: 60 } },
  { id: 'aqueduct', name: 'Aqueduct Pipeline', impacts: { owl: 120, 'salamander-upland': 50, 'salamander-aquatic': 10, frog: 30, fox: 50, badger: 60, 'hawk-forage': 120 } },
  { id: 'south-intake', name: 'South Intake', impacts: { 'hawk-forage': 180, 'hawk-nest': 20, 'crane-forage': 310, 'crane-roost': 40, 'snake-aquatic': 40, 'turtle-aquatic': 30, beetle: 10, cuckoo: 20, lilaeopsis: 5, smelt: 12 } },
  { id: 'maintenance-shafts', name: 'Maintenance Shafts', impacts: { 'hawk-forage': 130, 'crane-forage': 90, 'snake-upland': 30, 'turtle-upland': 40, blackbird: 70 } },
  { id: 'discharge', name: 'Discharge Structure', impacts: { owl: 30, frog: 10, 'turtle-aquatic': 10, badger: 10 } },
  { id: 'alder-ponds', name: 'Alder Ponds Restoration', impacts: {}, builds: ['Alder Ponds'] },
  { id: 'heron-tract', name: 'Heron Tract Restoration', impacts: {}, builds: ['Heron Tract'] },
  { id: 'miller-island', name: 'Miller Island Restoration', impacts: {}, builds: ['Miller Island'] },
];

const started = (starts: Readonly<Record<string, string>>): ScheduleComponent[] => COMPONENTS.map((c) => ({ ...c, start: starts[c.id] }));

export const REVISIONS: readonly ScheduleRevision[] = [
  {
    id: 'rev-4',
    name: 'Rev 4',
    published: '2026-11-12',
    components: started({
      'test-borings': '2029-04-02', 'access-road': '2031-03-10', power: '2032-05-03', 'south-shaft': '2033-02-14',
      'pumping-plant': '2034-01-16', 'north-intake': '2034-09-05', aqueduct: '2035-06-04', 'south-intake': '2036-04-07',
      'maintenance-shafts': '2037-03-02', discharge: '2038-07-12',
      'alder-ponds': '2030-08-05', 'heron-tract': '2030-04-01', 'miller-island': '2031-05-05',
    }),
  },
  {
    id: 'rev-3',
    name: 'Rev 3',
    published: '2026-06-24',
    components: started({
      'test-borings': '2029-04-02', 'access-road': '2031-03-10', power: '2031-10-06', 'south-shaft': '2032-08-16',
      'pumping-plant': '2034-01-16', 'north-intake': '2033-05-09', aqueduct: '2036-02-04', 'south-intake': '2035-04-02',
      'maintenance-shafts': '2036-09-14', discharge: '2037-07-13',
      'alder-ponds': '2030-08-05', 'heron-tract': '2030-04-01', 'miller-island': '2031-03-03',
    }),
  },
  {
    id: 'rev-2',
    name: 'Rev 2',
    published: '2025-12-10',
    components: started({
      'test-borings': '2029-01-08', 'access-road': '2030-06-03', power: '2031-04-07', 'south-shaft': '2031-11-03',
      'pumping-plant': '2033-03-07', 'north-intake': '2032-05-10', aqueduct: '2034-08-07', 'south-intake': '2034-03-06',
      'maintenance-shafts': '2035-09-03', discharge: '2037-02-02',
      'alder-ponds': '2029-09-03', 'heron-tract': '2029-06-04', 'miller-island': '2030-04-01',
    }),
  },
];

/** What the next file holds: any file uploaded in Update Schedule loads it. */
export const INCOMING: ScheduleRevision = {
  id: 'rev-5',
  name: 'Rev 5',
  published: '2026-12-08',
  components: [
    { id: 'alder-ponds-restoration', name: 'Alder Ponds Restoration', start: '2030-08-05', impacts: {} },
    { id: 'aqueduct-pipeline', name: 'Aqueduct Pipeline', start: '2035-10-01', impacts: { owl: 120, 'salamander-upland': 50, 'salamander-aquatic': 10, frog: 30, fox: 50, badger: 60, 'hawk-forage': 120 } },
    { id: 'discharge-structure', name: 'Discharge Structure', start: '2038-07-12', impacts: { owl: 30, frog: 10, 'turtle-aquatic': 10, badger: 10 } },
    { id: 'fiber-relocation', name: 'Fiber Relocation', start: '2032-03-01', impacts: { 'hawk-forage': 30, owl: 15, 'snake-upland': 10 } },
    { id: 'heron-tract-restoration', name: 'Heron Tract Restoration', start: '2031-06-02', impacts: {} },
    { id: 'levee-access-and-haul-road', name: 'Levee Access and Haul Road', start: '2031-03-10', impacts: { 'hawk-forage': 75, owl: 25, 'snake-upland': 25, badger: 10, fox: 10 } },
    { id: 'maintenance-shafts', name: 'Maintenance Shafts', start: null, impacts: { 'hawk-forage': 130, 'crane-forage': 90, 'snake-upland': 30, 'turtle-upland': 40, blackbird: 70 } },
    { id: 'miller-island-restoration', name: 'Miller Island Restoration', start: '2032-09-07', impacts: {} },
    { id: 'north-intake', name: 'North Intake', start: '2034-09-05', impacts: { 'hawk-forage': 140, 'hawk-nest': 20, 'crane-forage': 260, 'crane-roost': 20, blackbird: 80, 'snake-aquatic': 30, 'turtle-aquatic': 20, beetle: 20, cuckoo: 10, smelt: 8 } },
    { id: 'power-line-relocation', name: 'Power Line Relocation', start: '2032-05-03', impacts: { 'hawk-forage': 90, owl: 45, 'crane-forage': 40, frog: 10, 'salamander-upland': 10 } },
    { id: 'pumping-plant', name: 'Pumping Plant', start: '2033-08-15', impacts: { owl: 190, 'salamander-upland': 60, 'salamander-aquatic': 10, frog: 40, fox: 80, badger: 90, blackbird: 60 } },
    { id: 'south-intake', name: 'South Intake', start: '2036-04-07', impacts: { 'hawk-forage': 180, 'hawk-nest': 20, 'crane-forage': 310, 'crane-roost': 40, 'snake-aquatic': 40, 'turtle-aquatic': 30, beetle: 10, cuckoo: 20, smelt: 12 } },
    { id: 'south-launch-shaft', name: 'South Launch Shaft', start: '2032-11-01', impacts: { 'hawk-forage': 410, 'hawk-nest': 10, owl: 160, 'crane-forage': 120, blackbird: 170, 'snake-aquatic': 20, 'snake-upland': 40, 'turtle-upland': 50, beetle: 10 } },
  ],
};

// ── The plan as each revision holds it ──────────────────────────────────────
// `since` is the revision that first held a membership or credit; later ones carry it.

const SITES: readonly Site[] = [
  { id: 'heron-grassland', name: 'Heron Tract', landCover: 'Grassland', acres: 780 },
  { id: 'heron-cropland', name: 'Heron Tract', landCover: 'Cropland', acres: 240 },
  { id: 'heron-wetland', name: 'Heron Tract', landCover: 'Seasonal Wetland', acres: 60 },
  { id: 'alder-grassland', name: 'Alder Ponds', landCover: 'Grassland', acres: 260 },
  { id: 'alder-marsh', name: 'Alder Ponds', landCover: 'Freshwater Marsh', acres: 150 },
  { id: 'alder-water', name: 'Alder Ponds', landCover: 'Open Water', acres: 90 },
  { id: 'alder-riparian', name: 'Alder Ponds', landCover: 'Riparian', acres: 110 },
  { id: 'miller-cropland', name: 'Miller Island', landCover: 'Cropland', acres: 900 },
  { id: 'miller-grassland', name: 'Miller Island', landCover: 'Grassland', acres: 120 },
  { id: 'miller-marsh', name: 'Miller Island', landCover: 'Freshwater Marsh', acres: 80 },
  { id: 'miller-riparian', name: 'Miller Island', landCover: 'Riparian', acres: 45 },
];

type Seed<T> = T & { since: string };
type GroupSeed = Omit<HabitatGroup, 'members'> & { members: readonly Seed<GroupMember>[] };

const GROUPS: readonly GroupSeed[] = [
  { id: 'heron-fields', name: 'Heron Grassland', site: 'heron-grassland', acres: 520, yearAvailable: 2032, members: [
    { habitat: 'hawk-forage', since: 'rev-2' }, { habitat: 'owl', assigned: { 2032: 430 }, since: 'rev-2' }, { habitat: 'blackbird', assigned: { 2032: 360 }, since: 'rev-2' } ] },
  { id: 'heron-rise', name: 'Heron Rise', site: 'heron-grassland', acres: 105, yearAvailable: 2032, members: [
    { habitat: 'badger', since: 'rev-2' }, { habitat: 'turtle-upland', assigned: { 2032: 50 }, since: 'rev-2' } ] },
  { id: 'heron-cropland', name: 'Heron Cropland', site: 'heron-cropland', acres: 120, yearAvailable: 2032, members: [{ habitat: 'crane-forage', since: 'rev-3' }] },
  { id: 'heron-edges', name: 'Heron Field Edges', site: 'heron-cropland', acres: 60, yearAvailable: 2033, members: [{ habitat: 'snake-upland', since: 'rev-3' }] },
  { id: 'alder-uplands', name: 'Alder Uplands', site: 'alder-grassland', acres: 140, yearAvailable: 2032, members: [
    { habitat: 'hawk-forage', since: 'rev-3' }, { habitat: 'owl', assigned: { 2032: 110 }, since: 'rev-3' }, { habitat: 'snake-upland', assigned: { 2032: 90 }, since: 'rev-2' }, { habitat: 'turtle-upland', assigned: { 2032: 75 }, since: 'rev-2' } ] },
  { id: 'alder-marsh', name: 'Alder Marsh', site: 'alder-marsh', acres: 130, yearAvailable: 2033, members: [
    { habitat: 'snake-aquatic', since: 'rev-2' }, { habitat: 'turtle-aquatic', assigned: { 2033: 85 }, since: 'rev-2' }, { habitat: 'blackbird', assigned: { 2033: 45 }, since: 'rev-4' } ] },
  { id: 'alder-riparian', name: 'Alder Riparian', site: 'alder-riparian', acres: 99, yearAvailable: 2033, members: [
    { habitat: 'hawk-nest', since: 'rev-2' }, { habitat: 'beetle', assigned: { 2033: 70 }, since: 'rev-2' }, { habitat: 'cuckoo', assigned: { 2033: 30 }, since: 'rev-2' } ] },
  { id: 'miller-cropland', name: 'Miller Cropland', site: 'miller-cropland', acres: 480, yearAvailable: 2033, members: [
    { habitat: 'crane-forage', since: 'rev-2' }, { habitat: 'blackbird', assigned: { 2033: 150 }, since: 'rev-3' } ] },
  { id: 'miller-west', name: 'Miller West Fields', site: 'miller-cropland', acres: 380, yearAvailable: 2034, members: [{ habitat: 'hawk-forage', since: 'rev-2' }] },
  { id: 'miller-levee', name: 'Miller Levee Grassland', site: 'miller-grassland', acres: 65, yearAvailable: 2034, members: [{ habitat: 'owl', since: 'rev-4' }] },
  { id: 'miller-marsh', name: 'Miller Marsh', site: 'miller-marsh', acres: 60, yearAvailable: 2034, members: [{ habitat: 'crane-roost', since: 'rev-2' }] },
  { id: 'miller-shoreline', name: 'Miller Shoreline', site: 'miller-marsh', acres: 12, yearAvailable: 2033, members: [{ habitat: 'lilaeopsis', since: 'rev-2' }] },
  { id: 'miller-riparian', name: 'Miller Riparian', site: 'miller-riparian', acres: 40, yearAvailable: 2034, members: [{ habitat: 'beetle', since: 'rev-4' }] },
];

const CREDITS: readonly Seed<Credit>[] = [
  { id: 'bank-salamander-upland', source: 'Mitigation Bank', habitat: 'salamander-upland', status: 'Purchased', acres: 60, yearAvailable: 2032, assigned: { 2032: 40 }, since: 'rev-3' },
  { id: 'bank-salamander-aquatic', source: 'Mitigation Bank', habitat: 'salamander-aquatic', status: 'Purchased', acres: 44, yearAvailable: 2034, assigned: { 2034: 44 }, since: 'rev-4' },
  { id: 'bank-frog', source: 'Mitigation Bank', habitat: 'frog', status: 'Purchased', acres: 30, yearAvailable: 2032, assigned: { 2032: 30 }, since: 'rev-3' },
  { id: 'bank-fox', source: 'Mitigation Bank', habitat: 'fox', status: 'Purchased', acres: 90, yearAvailable: 2032, assigned: { 2032: 60 }, since: 'rev-3' },
  { id: 'bank-smelt', source: 'Mitigation Bank', habitat: 'smelt', status: 'Purchased', acres: 45, yearAvailable: 2034, assigned: { 2034: 45 }, since: 'rev-4' },
  { id: 'third-owl', source: 'Third-Party Procurement', habitat: 'owl', status: 'Targeted', acres: 700, yearAvailable: null, assigned: {}, since: 'rev-4' },
  { id: 'third-frog', source: 'Third-Party Procurement', habitat: 'frog', status: 'Targeted', acres: 110, yearAvailable: 2035, assigned: {}, since: 'rev-4' },
];

// Whole-species totals: the owl's permit asks for more than its impacts ever reach, and the
// pond turtle's Biological Opinion caps both of its habitats together.
const SPECIES_TOTALS: readonly SpeciesTotal[] = [
  { id: 'total-owl', species: 'Western Burrowing Owl', document: ITP, applies: 'At Least', acres: 2400 },
  { id: 'total-turtle', species: 'Western Pond Turtle', document: BIOP, applies: 'At Most', acres: 150 },
];

/** The plan a revision was published with: what that one added plus everything carried in. */
function planIn(revision: string): MitigationPlan {
  const age = (id: string) => REVISIONS.findIndex((r) => r.id === id);
  const held = ({ since }: { since: string }) => age(since) >= age(revision);
  const drop = <T extends { since: string }>({ since: _, ...rest }: T) => rest;
  return {
    habitats: HABITATS,
    sites: SITES,
    groups: GROUPS.map((g) => ({ ...g, members: g.members.filter(held).map(drop) })).filter((g) => g.members.length),
    credits: CREDITS.filter(held).map(drop),
    terms: TERMS,
    speciesTotals: SPECIES_TOTALS,
  };
}

export const PLANS: Readonly<Record<string, MitigationPlan>> = Object.fromEntries(REVISIONS.map((r) => [r.id, planIn(r.id)]));
