// Upcoming season. Add events here once dates are confirmed, e.g.
// { key: 'rkm-1', date: '10-12 APR', name: 'Romanian Karting Masters 1', location: 'Prejmer', country: 'RO' }
export const SEASON_YEAR = 2027;
export const events = [];

// Past results, newest first. Shown on the Season page under "2026 Results".
export const pastResults = [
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
    name: 'RMC Central & Eastern Europe 1',
    location: 'Jesolo',
    country: 'IT',
    category: 'Rotax',
    results: { en: ['Qualifying: P30', 'Race: P32'], ro: ['Calificări: P30', 'Cursă: P32'] },
  },
  {
    key: 'rok-winter-trophy-2026',
    date: '21-22 FEB 2026',
    name: 'ROK Winter Trophy',
    location: 'South Garda Karting, Lonato',
    country: 'IT',
    category: 'ROK',
    results: { en: ['Qualifying: P32', 'Race: DSQ'], ro: ['Calificări: P32', 'Cursă: DSQ'] },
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
