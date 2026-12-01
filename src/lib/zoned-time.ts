// Calendar arithmetic in a time zone with Intl only (no time-zone library).
// The Polis shows, schedules and groups dates in Brasília time.

export const BRASILIA_TIME_ZONE = "America/Sao_Paulo";

export type WallClock = { year: number; month: number; day: number; hour: number; minute: number; second: number };

/** Wall-clock fields of `date` in `timeZone`. */
export function wallClock(date: Date, timeZone = BRASILIA_TIME_ZONE): WallClock {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  return { year: get("year"), month: get("month"), day: get("day"), hour: get("hour"), minute: get("minute"), second: get("second") };
}

function offsetMs(date: Date, timeZone: string): number {
  const w = wallClock(date, timeZone);
  return Date.UTC(w.year, w.month - 1, w.day, w.hour, w.minute, w.second) - Math.floor(date.getTime() / 1000) * 1000;
}

/** Instant of a wall-clock time in `timeZone` (day and month may overflow; Date.UTC normalizes them). */
export function zonedInstant(year: number, month: number, day: number, hour = 0, timeZone = BRASILIA_TIME_ZONE): Date {
  const guess = Date.UTC(year, month - 1, day, hour);
  const first = guess - offsetMs(new Date(guess), timeZone);
  return new Date(guess - offsetMs(new Date(first), timeZone));
}

/** "AAAA-MM-DD" of `date` in `timeZone`. */
export function localDate(date: Date, timeZone = BRASILIA_TIME_ZONE): string {
  const w = wallClock(date, timeZone);
  return `${w.year}-${String(w.month).padStart(2, "0")}-${String(w.day).padStart(2, "0")}`;
}
