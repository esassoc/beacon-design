// Daily Monitoring Report QA/QC: the fixture all three pages read (index, record, report).
//
// General Information, Construction Activities and the seven report photos are the Aug 4
// daily report word for word, blanks included. Compliance concerns, edits, comments and
// versions come from the approved Figma screens.

export type QcStatus = 'not-started' | 'in-qaqc' | 'qc-complete' | 'final';
export type ChangeKind = 'beacon' | 'fulcrum' | 'both';
export type SectionId = 'locations' | 'concerns' | 'activities';
export type Tone = 'neutral' | 'warning' | 'success' | 'commitment';

export const QC_STATUS: Record<QcStatus, { label: string; tone: Tone }> = {
  'not-started': { label: 'Not Started', tone: 'neutral' },
  'in-qaqc': { label: 'In QA/QC', tone: 'warning' },
  'qc-complete': { label: 'QC Complete', tone: 'commitment' },
  final: { label: 'Final', tone: 'success' },
};

export const CHANGE_LABEL: Record<ChangeKind, string> = {
  beacon: 'Changed in Beacon',
  fulcrum: 'Changed in Fulcrum',
  both: 'Changed in Both',
};

/** One entry opens all three pages for the tab. Hides them in the browser only: see bcn-password-gate. */
export const GATE = { password: 'esa', storageKey: 'bcn-dmr-qaqc-open' };

export const ROUTES = {
  index: '/prototypes/monitoring/dmr-qaqc',
  record: '/prototypes/monitoring/dmr-qaqc/record',
  report: '/prototypes/monitoring/dmr-qaqc/report',
};

export const PROJECT = 'GridLiance West – Core Upgrades';
export const INSPECTOR = 'Mitch Wayman';
export const REVIEWER = 'Darius M. Davis';
export const RECORD_DATE = 'Tue Aug 4, 2026';
export const WORK_LOCATION = 'Sloan to Trout';

// ── Index ──────────────────────────────────────────────────────────────────

export interface ReportRow {
  id: string;
  date: string;
  dateLabel: string;
  inspector: string;
  workLocation: string;
  status: QcStatus;
  activities: number;
  photos: number;
  beaconEdits: number;
  changedInBoth: number;
}

/** The one report with a record behind it. */
export const RECORD_ID = '2026-08-04';

type Seed = [date: string, label: string, status: QcStatus, activities: number, photos: number, edits?: number, both?: number];
const SEEDS: Seed[] = [
  ['2026-08-07', 'Fri Aug 7', 'not-started', 3, 6],
  ['2026-08-06', 'Thu Aug 6', 'not-started', 1, 12],
  ['2026-08-05', 'Wed Aug 5', 'in-qaqc', 2, 9, 1],
  ['2026-08-04', 'Tue Aug 4', 'in-qaqc', 2, 8, 4, 1],
  ['2026-08-03', 'Mon Aug 3', 'qc-complete', 1, 0],
  ['2026-07-31', 'Fri Jul 31', 'qc-complete', 1, 4],
  ['2026-07-30', 'Thu Jul 30', 'qc-complete', 2, 9, 2],
  ['2026-07-29', 'Wed Jul 29', 'final', 3, 5],
  ['2026-07-28', 'Tue Jul 28', 'final', 1, 10],
  ['2026-07-27', 'Mon Jul 27', 'final', 2, 6],
  ['2026-07-24', 'Fri Jul 24', 'final', 3, 11, 3],
  ['2026-07-23', 'Thu Jul 23', 'final', 1, 7],
  ['2026-07-22', 'Wed Jul 22', 'final', 2, 12],
  ['2026-07-21', 'Tue Jul 21', 'final', 3, 8],
  ['2026-07-20', 'Mon Jul 20', 'final', 1, 4, 1],
  ['2026-07-17', 'Fri Jul 17', 'final', 2, 9],
  ['2026-07-16', 'Thu Jul 16', 'final', 3, 5],
  ['2026-07-15', 'Wed Jul 15', 'final', 1, 10],
  ['2026-07-14', 'Tue Jul 14', 'final', 2, 6, 2],
  ['2026-07-13', 'Mon Jul 13', 'final', 3, 11],
  ['2026-07-10', 'Fri Jul 10', 'final', 1, 7],
  ['2026-07-09', 'Thu Jul 9', 'final', 2, 12],
  ['2026-07-08', 'Wed Jul 8', 'final', 3, 8, 3],
  ['2026-07-07', 'Tue Jul 7', 'final', 1, 4],
  ['2026-07-06', 'Mon Jul 6', 'final', 2, 9],
  ['2026-07-02', 'Thu Jul 2', 'final', 3, 5],
  ['2026-07-01', 'Wed Jul 1', 'final', 1, 10, 1],
  ['2026-06-30', 'Tue Jun 30', 'final', 2, 6],
  ['2026-06-29', 'Mon Jun 29', 'final', 3, 11],
  ['2026-06-26', 'Fri Jun 26', 'final', 1, 7],
];

export const REPORTS: ReportRow[] = SEEDS.map(([date, dateLabel, status, activities, photos, beaconEdits = 0, changedInBoth = 0]) => ({
  id: date,
  date,
  dateLabel,
  inspector: INSPECTOR,
  workLocation: WORK_LOCATION,
  status,
  activities,
  photos,
  beaconEdits,
  changedInBoth,
}));

// ── Photos ─────────────────────────────────────────────────────────────────

export interface Photo {
  id: string;
  time: string;
  caption: string;
  src: string;
  /** Checked for the report when the record opens. */
  inReport: boolean;
  /** Where the photo sits, for the Changes list. */
  place: string;
  /** Height of the image in the report, at 304px wide. */
  reportHeight: number;
}

const SIGNAGE = 'LNTP access road signage installed.';
const ROUTE = 'LNTP access route maintenance.';
export const PHOTOS: Photo[] = [
  { id: '0619', time: '06:19', caption: SIGNAGE, src: '/images/dmr-qaqc/photo-0619.jpg', inReport: true, place: 'Knight Ranch Road', reportHeight: 171 },
  { id: '0623', time: '06:23', caption: SIGNAGE, src: '/images/dmr-qaqc/photo-0623.jpg', inReport: true, place: 'Knight Ranch Road', reportHeight: 171 },
  { id: '0624', time: '06:24', caption: SIGNAGE, src: '/images/dmr-qaqc/photo-0624.jpg', inReport: false, place: 'Knight Ranch Road', reportHeight: 171 },
  { id: '0630', time: '06:30', caption: SIGNAGE, src: '/images/dmr-qaqc/photo-0630.jpg', inReport: true, place: 'Knight Ranch Road', reportHeight: 171 },
  { id: '0633', time: '06:33', caption: SIGNAGE, src: '/images/dmr-qaqc/photo-0633.jpg', inReport: true, place: 'Knight Ranch Road', reportHeight: 171 },
  { id: '1051', time: '10:51', caption: 'Dust control staging area.', src: '/images/dmr-qaqc/photo-1051.jpg', inReport: true, place: 'Dust Control Staging Area', reportHeight: 164 },
  { id: '1119', time: '11:19', caption: ROUTE, src: '/images/dmr-qaqc/photo-1119.jpg', inReport: true, place: 'LNTP Access Route', reportHeight: 171 },
  { id: '1121', time: '11:21', caption: ROUTE, src: '/images/dmr-qaqc/photo-1121.jpg', inReport: true, place: 'LNTP Access Route', reportHeight: 175 },
];
export const photoById = (id: string): Photo => PHOTOS.find((p) => p.id === id)!;

// ── Record ─────────────────────────────────────────────────────────────────

export interface Field {
  id: string;
  label: string;
  value: string;
  change?: ChangeKind;
  /** Fulcrum-only: 'lock' shows the badge, 'link' adds Edit in Fulcrum. */
  fulcrum?: 'lock' | 'link';
  tone?: Tone;
  /** Edits in place and saves to Beacon. */
  editable?: boolean;
  /** Changed in Both: what Fulcrum holds. */
  fulcrumValue?: string;
  /** Photo ids, for the Photos field. */
  photos?: string[];
}

export interface RecordCard {
  id: string;
  section: SectionId;
  title: string;
  /** The name the Changes list uses for this card. */
  shortTitle: string;
  open: boolean;
  /** Shown at the right of a closed card. */
  meta?: string;
  badge?: string;
  status?: { label: string; tone: Tone };
  fulcrumOnly?: boolean;
  /** Pin position on the 318 × 212 map. */
  pin?: [x: number, y: number];
  fields: Field[];
}

export const SECTIONS: { id: SectionId; title: string }[] = [
  { id: 'locations', title: 'Monitoring Locations' },
  { id: 'concerns', title: 'Compliance Concerns' },
  { id: 'activities', title: 'Construction Activities' },
];

export const CARDS: RecordCard[] = [
  {
    id: 'loc-knight',
    section: 'locations',
    title: 'Knight Ranch Road · Sign Installation',
    shortTitle: 'Knight Ranch Road',
    open: true,
    pin: [70, 148],
    fields: [
      { id: 'knight.work', label: 'Work Location', value: WORK_LOCATION },
      { id: 'knight.time', label: 'Time', value: '06:19 to 06:33' },
      { id: 'knight.type', label: 'Activity Type', value: 'In Compliance' },
      {
        id: 'knight.observed',
        label: 'Activities Observed',
        value: 'Site Prep: Sign installation along Knight Ranch Road; LNTP activity, Sloan to Trout, DT surveys',
        fulcrumValue: 'Site Prep: Sign installation along Knight Ranch Road and spur roads; LNTP activity, Sloan to Trout, DT surveys',
        change: 'both',
      },
      { id: 'knight.location', label: 'Location', value: '35.7790, -115.3207', fulcrum: 'link' },
      { id: 'knight.photos', label: 'Photos', value: '', photos: ['0619', '0623', '0624', '0630', '0633'] },
    ],
  },
  {
    id: 'loc-staging',
    section: 'locations',
    title: 'Dust Control Staging Area',
    shortTitle: 'Dust Control Staging Area',
    open: false,
    meta: 'Sloan to Trout · 10:51',
    pin: [150, 99],
    fields: [
      { id: 'staging.work', label: 'Work Location', value: WORK_LOCATION },
      { id: 'staging.time', label: 'Time', value: '10:51' },
      { id: 'staging.photos', label: 'Photos', value: '', photos: ['1051'] },
    ],
  },
  {
    id: 'loc-route',
    section: 'locations',
    title: 'LNTP Access Route · Grading',
    shortTitle: 'LNTP Access Route',
    open: false,
    meta: 'Sloan to Trout · 11:19',
    pin: [232, 52],
    fields: [
      { id: 'route.work', label: 'Work Location', value: WORK_LOCATION },
      { id: 'route.time', label: 'Time', value: '11:19 to 11:21' },
      { id: 'route.photos', label: 'Photos', value: '', photos: ['1119', '1121'] },
    ],
  },
  {
    id: 'con-dust',
    section: 'concerns',
    title: 'Dust leaving the access route during grading',
    shortTitle: 'CC-0804-01',
    open: true,
    pin: [97, 124],
    fields: [
      { id: 'dust.id', label: 'Concern ID', value: 'CC-0804-01', fulcrum: 'lock' },
      { id: 'dust.first', label: 'First Observed', value: 'Tue Aug 4, 2026 · 10:40', fulcrum: 'lock' },
      { id: 'dust.status', label: 'Status', value: 'Open', tone: 'warning', fulcrum: 'link' },
      { id: 'dust.level', label: 'Level', value: 'Level 1', change: 'fulcrum' },
      { id: 'dust.location', label: 'Location', value: 'Knight Ranch Road access route, Sloan to Trout' },
      {
        id: 'dust.description',
        label: 'Description',
        value:
          'Dust plume from blade and water truck activity drifting off the authorized access route toward the ROW edge. Foreman notified at 10:45.',
        editable: true,
      },
      {
        id: 'dust.action',
        label: 'Corrective Action',
        value: 'Second water truck pass added. CIC to recheck at 13:00.',
        change: 'beacon',
        editable: true,
      },
      { id: 'dust.photos', label: 'Photos', value: '', photos: ['1051'] },
    ],
  },
  {
    id: 'con-signage',
    section: 'concerns',
    title: 'Signage missing at spur road off Knight Ranch Road',
    shortTitle: 'Signage missing at spur road off Knight Ranch Road',
    open: false,
    badge: 'Level 1',
    fulcrumOnly: true,
    status: { label: 'Resolved', tone: 'success' },
    meta: '06:40',
    pin: [199, 82],
    fields: [
      { id: 'signage.first', label: 'First Observed', value: 'Tue Aug 4, 2026 · 06:40', fulcrum: 'lock' },
      { id: 'signage.status', label: 'Status', value: 'Resolved', tone: 'success', fulcrum: 'link' },
      { id: 'signage.level', label: 'Level', value: 'Level 1', fulcrum: 'lock' },
    ],
  },
  {
    id: 'con-gate',
    section: 'concerns',
    title: 'Desert tortoise fence gate left open, East Jean Yard',
    shortTitle: 'Desert tortoise fence gate left open, East Jean Yard',
    open: false,
    badge: 'Persistent',
    fulcrumOnly: true,
    status: { label: 'Open', tone: 'warning' },
    meta: 'Since Aug 3',
    pin: [270, 156],
    fields: [
      { id: 'gate.first', label: 'First Observed', value: 'Mon Aug 3, 2026', fulcrum: 'lock' },
      { id: 'gate.status', label: 'Status', value: 'Open', tone: 'warning', fulcrum: 'link' },
      { id: 'gate.location', label: 'Location', value: 'East Jean Yard', fulcrum: 'lock' },
    ],
  },
  {
    id: 'act-siteprep',
    section: 'activities',
    title: 'Site Prep',
    shortTitle: 'Construction Activities',
    open: true,
    fields: [
      {
        id: 'siteprep.description',
        label: 'Description',
        value: 'Sign installation along Knight Ranch Road; LNTP activity, Sloan to Trout, DT surveys',
        editable: true,
      },
    ],
  },
  {
    id: 'act-grading',
    section: 'activities',
    title: 'Grading',
    shortTitle: 'Construction Activities',
    open: true,
    fields: [
      {
        id: 'grading.description',
        label: 'Description',
        value:
          'LNTP activity, Sloan to Trout, Grading existing authorized access route. Dust control. Biological/Cultural monitors escort of moving equipment. Water trucks, blade, roller.',
        change: 'beacon',
        editable: true,
      },
    ],
  },
];

export const GENERAL: Field[] = [
  { id: 'gi.inspector', label: 'Inspector', value: INSPECTOR },
  { id: 'gi.lead', label: 'Lead Inspector', value: '' },
  { id: 'gi.date', label: 'Date', value: RECORD_DATE },
  { id: 'gi.time', label: 'Time In / Time Out', value: '04:25 / 13:06' },
  { id: 'gi.work', label: 'Work Location(s)', value: 'Sloan to Trout – In Compliance' },
  { id: 'gi.weather', label: 'Weather', value: 'clear sky, 77°F/108°F' },
  { id: 'gi.contractors', label: 'Contractor(s)', value: 'SWCA' },
  { id: 'gi.deviation', label: 'Deviation Requests Reviewed', value: '' },
  {
    id: 'gi.tailboard',
    label: 'Tailboard Attended and Location',
    value: 'SWCA- Jean East 0430. Flare- Jean East 0700',
    fulcrumValue: 'SWCA- Jean East 0430',
    change: 'beacon',
  },
];

export const ALL_FIELDS: Field[] = [...CARDS.flatMap((c) => c.fields), ...GENERAL];
export const fieldById = (id: string): Field | undefined => ALL_FIELDS.find((f) => f.id === id);

// ── Changes ────────────────────────────────────────────────────────────────

export interface Change {
  /** A field id, or `photo.<id>`. */
  key: string;
  title: string;
  kind: ChangeKind;
  by: string[];
  /** Newest first. */
  at: number;
}

const hm = (h: number, m: number, day = 5) => day * 1440 + h * 60 + m;
/** "Aug 5, 8:20 AM" for minutes counted from the start of the month. */
export const stamp = (at: number): string => {
  const h = Math.floor((at % 1440) / 60);
  return `Aug ${Math.floor(at / 1440)}, ${h % 12 || 12}:${String(at % 60).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
};
export const beaconLine = (at: number) => `Beacon · ${REVIEWER} · ${stamp(at)}`;
export const fulcrumLine = (at: number) => `Fulcrum · ${INSPECTOR} · ${stamp(at)}`;

export const CHANGES: Change[] = [
  { key: 'dust.level', title: 'Level · CC-0804-01', kind: 'fulcrum', by: [fulcrumLine(hm(14, 44))], at: hm(14, 44) },
  { key: 'knight.observed', title: 'Activities Observed · Knight Ranch Road', kind: 'both', by: [beaconLine(hm(8, 20)), fulcrumLine(hm(14, 40))], at: hm(14, 40) },
  { key: 'grading.description', title: 'Grading · Construction Activities', kind: 'beacon', by: [beaconLine(hm(8, 35))], at: hm(8, 35) },
  { key: 'photo.0624', title: 'Photo 06:24 Left Out · Knight Ranch Road', kind: 'beacon', by: [beaconLine(hm(8, 31))], at: hm(8, 31) },
  { key: 'dust.action', title: 'Corrective Action · CC-0804-01', kind: 'beacon', by: [beaconLine(hm(8, 26))], at: hm(8, 26) },
  { key: 'gi.tailboard', title: 'Tailboard Attended and Location', kind: 'beacon', by: [beaconLine(hm(8, 12))], at: hm(8, 12) },
];

/** Times the approved screens fix, and where new edits start counting. */
export const TIMES = { firstEdit: hm(8, 40, 6), aiRun: hm(9, 0, 6), qcComplete: hm(9, 2, 6), sync: hm(6, 12, 6) };

/** What a field is called in the Changes list. */
export function changeTitle(fieldId: string): string {
  const card = CARDS.find((c) => c.fields.some((f) => f.id === fieldId));
  const field = fieldById(fieldId);
  if (!card) return field?.label ?? '';
  return card.section === 'activities' ? `${card.title} · ${card.shortTitle}` : `${field?.label} · ${card.shortTitle}`;
}

// ── AI Review ──────────────────────────────────────────────────────────────

export type SuggestionKind = 'wording' | 'format' | 'abbreviations';
export const SUGGESTION_KIND: Record<SuggestionKind, string> = {
  wording: 'Wording',
  format: 'Times and Format',
  abbreviations: 'Abbreviations',
};

export interface Suggestion {
  id: string;
  fieldId: string;
  place: string;
  kind: SuggestionKind;
  /** The part of the field the suggestion covers. */
  current: string;
  suggested: string;
  /** Words struck in Current, and set in bold in Suggested. */
  struck: string[];
  added: string[];
  instruction: string;
  state: 'open' | 'dismissed';
}

const VERB = 'Sentences that are missing a verb or are hard to follow';
const HHMM = 'Times written as HH:MM, 24-hour';
export const SUGGESTIONS: Suggestion[] = [
  {
    id: 's1',
    fieldId: 'knight.observed',
    place: 'Monitoring Locations · Knight Ranch Road · Activities Observed',
    kind: 'abbreviations',
    current: 'Site Prep: Sign installation along Knight Ranch Road; LNTP activity, Sloan to Trout, DT surveys',
    suggested: 'Site Prep: Sign installation along Knight Ranch Road; LNTP activity, Sloan to Trout, desert tortoise (DT) surveys',
    struck: ['DT'],
    added: ['desert tortoise (DT)'],
    instruction: 'Abbreviations spelled out the first time they appear',
    state: 'open',
  },
  {
    id: 's2',
    fieldId: 'grading.description',
    place: 'Construction Activities · Grading',
    kind: 'wording',
    current: 'Biological/Cultural monitors escort of moving equipment. Water trucks, blade, roller.',
    suggested: 'Biological/Cultural monitors escorted moving equipment. Water trucks, blade, roller.',
    struck: ['escort of'],
    added: ['escorted'],
    instruction: VERB,
    state: 'open',
  },
  {
    id: 's3',
    fieldId: 'gi.tailboard',
    place: 'General Information · Tailboard Attended and Location',
    kind: 'format',
    current: 'SWCA- Jean East 0430. Flare- Jean East 0700',
    suggested: 'SWCA, Jean East 04:30. Flare, Jean East 07:00.',
    struck: ['0430', '0700'],
    added: ['04:30', '07:00.'],
    instruction: HHMM,
    state: 'open',
  },
  {
    id: 's4',
    fieldId: 'gi.weather',
    place: 'General Information · Weather',
    kind: 'format',
    current: 'clear sky, 77°F/108°F',
    suggested: 'Clear sky, 77°F to 108°F',
    struck: [],
    added: [],
    instruction: HHMM,
    state: 'dismissed',
  },
  {
    id: 's5',
    fieldId: 'dust.action',
    place: 'Compliance Concerns · CC-0804-01 · Corrective Action',
    kind: 'wording',
    current: 'Second water truck pass added. CIC to recheck at 13:00.',
    suggested: 'Second water truck pass added. The CIC will recheck at 13:00.',
    struck: ['CIC to recheck'],
    added: ['The CIC will recheck'],
    instruction: VERB,
    state: 'open',
  },
];

export const INSTRUCTIONS = `# DMR QA/QC review

Read every field the inspector wrote and suggest fixes. Suggest, never change.

## Check for
- Spelling and typos, including place names (Knight Ranch Road, Sloan to Trout, Jean East).
- Sentences that are missing a verb or are hard to follow.
- Times written as HH:MM, 24-hour. Time In is before Time Out, and every photo time falls between them.
- Abbreviations spelled out the first time they appear (DT, LNTP, ROW, CIC).
- The same location named the same way everywhere in the report.
- Photo captions repeated word for word on several photos.

## Leave alone
- Don't fact check what the inspector saw in the field.
- Don't change compliance status, concern levels or concern status.
- Don't rewrite for style if the meaning is already clear.
- Don't touch fields that can only change in Fulcrum.

## Tone
Plain, past tense, third person. Keep the inspector's words where they work.`;

// ── Report ─────────────────────────────────────────────────────────────────

export const LETTERHEAD = ['Bureau of Land Management', 'Daily Monitoring Report', 'Core Upgrades'];

export const REPORT_COMMENT = {
  title: 'Photo 06:23',
  text: 'Sun glare hides the sign on the right. Leave this one out?',
  by: `${REVIEWER} · Aug 6, 9:24 AM`,
};

/** Monitoring section of the side nav, as this tenant sees it. */
export const NAV_ITEMS = [
  { id: 'mp-dashboard', label: 'Monitoring Portal' },
  { id: 'dmr-qaqc', label: 'Daily Monitoring Reports' },
  { id: 'observations', label: 'Observations' },
  { id: 'persistent-observations', label: 'Persistent Observations' },
];
