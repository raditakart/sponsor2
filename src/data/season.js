// Upcoming season. Add events here once dates are confirmed, e.g.
// { key: 'rkm-1', date: '10-12 APR', name: 'Romanian Karting Masters 1', location: 'Prejmer', country: 'RO' }
export const SEASON_YEAR = 2027;
export const events = [];

// Past results by season, newest first. Shown on the Season page.
export const pastSeasons = [
  {
    year: 2026,
    events: [
      {
        key: 'rkm-6-2026',
        date: '2-4 OCT 2026',
        name: 'Romanian Karting Masters · Round 6',
        location: 'Prejmer',
        country: 'RO',
        category: 'KZ2',
        results: {
          en: ['Qualifying: P7', 'Heat 1: P7', 'Heat 2: P4 (P3 KZ2)', 'Heat 3: P7 (P4 KZ2)', 'Heat 4: P7 (P4 KZ2)', 'Event: P4 KZ2'],
          ro: ['Calificări: P7', 'Manșa 1: P7', 'Manșa 2: P4 (P3 KZ2)', 'Manșa 3: P7 (P4 KZ2)', 'Manșa 4: P7 (P4 KZ2)', 'Clasament: P4 KZ2'],
        },
      },
      {
        key: 'rmc-ce-1-2026',
        date: '27 FEB - 1 MAR 2026',
        name: 'RMC Central & Eastern Europe · Round 1',
        location: 'Pista Azzurra, Jesolo',
        country: 'IT',
        category: 'Senior MAX',
        results: {
          en: ['76 drivers', 'Qualifying: P68', 'Heats: P27, P26, P28, P11', 'Pre-final: DNF', 'Event: P67'],
          ro: ['76 de piloți', 'Calificări: P68', 'Manșe: P27, P26, P28, P11', 'Prefinală: DNF', 'Clasament: P67'],
        },
      },
      {
        key: 'rok-winter-trophy-2026',
        date: '21-22 FEB 2026',
        name: 'ROK Cup Winter Trophy',
        location: 'South Garda Karting, Lonato',
        country: 'IT',
        category: 'Senior ROK',
        results: {
          en: ['35 drivers', 'Qualifying: P32', 'Heats: P32, P29, P30', 'Final: DSQ'],
          ro: ['35 de piloți', 'Calificări: P32', 'Manșe: P32, P29, P30', 'Finală: DSQ'],
        },
      },
    ],
  },
  {
    year: 2025,
    events: [
      {
        key: 'rmc-ro-6-2025',
        date: '24-26 OCT 2025',
        name: 'Rotax MAX Challenge Romania · Round 6',
        location: '',
        country: 'RO',
        category: 'Junior MAX',
        results: {
          en: ['17 drivers', 'Qualifying: P14', 'Heats: P9, P8', 'Final 1: P11', 'Final 2: P10', 'Event: P10'],
          ro: ['17 piloți', 'Calificări: P14', 'Manșe: P9, P8', 'Finala 1: P11', 'Finala 2: P10', 'Clasament: P10'],
        },
      },
      {
        key: 'rmc-ro-4-2025',
        date: '29-31 AUG 2025',
        name: 'Rotax MAX Challenge Romania · Round 4',
        location: '',
        country: 'RO',
        category: 'Junior MAX',
        results: {
          en: ['15 drivers', 'Qualifying: P6', 'Heats: DNF, P8', 'Final 1: P13', 'Final 2: P6', 'Event: P6'],
          ro: ['15 piloți', 'Calificări: P6', 'Manșe: DNF, P8', 'Finala 1: P13', 'Finala 2: P6', 'Clasament: P6'],
        },
      },
      {
        key: 'rmc-ro-3-2025',
        date: '1-3 AUG 2025',
        name: 'Rotax MAX Challenge Romania · Round 3',
        location: '',
        country: 'RO',
        category: 'Junior MAX',
        results: {
          en: ['15 drivers · Debut', 'Qualifying: P12', 'Heats: P9, P10', 'Final 1: P8', 'Final 2: P10', 'Event: P9'],
          ro: ['15 piloți · Debut', 'Calificări: P12', 'Manșe: P9, P10', 'Finala 1: P8', 'Finala 2: P10', 'Clasament: P9'],
        },
      },
    ],
  },
];

const MONTHS = { JAN: 0, FEB: 1, MAR: 2, APR: 3, MAY: 4, JUN: 5, JUL: 6, AUG: 7, SEP: 8, OCT: 9, NOV: 10, DEC: 11 };

function endDate(dateText) {
  const t = dateText.toUpperCase().replace(/\s*-\s*/g, '-').trim();
  const m = t.match(/(\d{1,2})\s([A-Z]{3})$/);
  if (!m) return new Date(SEASON_YEAR, 0, 1);
  return new Date(SEASON_YEAR, MONTHS[m[2]] ?? 0, Number(m[1]));
}

export function isFinished(event, today = new Date()) {
  const start = new Date(today);
  start.setHours(0, 0, 0, 0);
  return endDate(event.date) < start;
}

export function nextEvent(today = new Date()) {
  return events.find((event) => !isFinished(event, today)) ?? null;
}
