// Gesetzliche Feiertage in Hessen (Deutschland) — für jedes Jahr dynamisch berechnet

function getEasterSunday(year: number): Date {
  // Anonymous Gregorian algorithm (Meeus/Jones/Butcher)
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31); // 3=März, 4=April
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day, 12, 0, 0);
}

function addDays(date: Date, days: number): Date {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + days);
  return copy;
}

function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const holidayCache = new Map<number, Record<string, string>>();

export function getHessenHolidays(year: number): Record<string, string> {
  const cached = holidayCache.get(year);
  if (cached) return cached;

  const easter = getEasterSunday(year);
  const map: Record<string, string> = {
    [`${year}-01-01`]: 'Neujahr',
    [toIsoDate(addDays(easter, -2))]: 'Karfreitag',
    [toIsoDate(addDays(easter, 1))]: 'Ostermontag',
    [`${year}-05-01`]: 'Tag der Arbeit',
    [toIsoDate(addDays(easter, 39))]: 'Christi Himmelfahrt',
    [toIsoDate(addDays(easter, 50))]: 'Pfingstmontag',
    [toIsoDate(addDays(easter, 60))]: 'Fronleichnam',
    [`${year}-10-03`]: 'Tag der Deutschen Einheit',
    [`${year}-12-25`]: '1. Weihnachtsfeiertag',
    [`${year}-12-26`]: '2. Weihnachtsfeiertag'
  };

  holidayCache.set(year, map);
  return map;
}

export function getHessenHolidayName(dateStr: string): string | null {
  if (!dateStr || dateStr.length < 10) return null;
  const year = Number(dateStr.slice(0, 4));
  if (Number.isNaN(year)) return null;
  return getHessenHolidays(year)[dateStr.slice(0, 10)] || null;
}
