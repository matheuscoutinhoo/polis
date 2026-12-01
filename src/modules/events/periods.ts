import { BRASILIA_TIME_ZONE, wallClock, zonedInstant } from "@/lib/zoned-time";

// Time filter of the public list of events, by the date of each event (the
// date of the central fact, shown on the timeline) in Brasília time. Calendar
// periods: today, this week (Monday to Sunday), this month and this year, and
// each earlier year as a whole.

export const RELATIVE_PERIODS = [
  { key: "hoje", label: "Hoje", during: "hoje", of: "de hoje" },
  { key: "semana", label: "Esta semana", during: "nesta semana", of: "desta semana" },
  { key: "mes", label: "Este mês", during: "neste mês", of: "deste mês" },
  { key: "ano", label: "Este ano", during: "neste ano", of: "deste ano" },
] as const;

export type RelativePeriod = (typeof RELATIVE_PERIODS)[number]["key"];

/** A relative period or an earlier year ("2025"). */
export type EventPeriod = RelativePeriod | `${number}`;

/** Start (inclusive) and end (exclusive) of a period. */
export type PeriodRange = { from: Date; to: Date };

export function isRelativePeriod(value: unknown): value is RelativePeriod {
  return typeof value === "string" && RELATIVE_PERIODS.some((p) => p.key === value);
}

/** The period asked for in the address, or null (any date). The current year is "ano"; other years must be earlier ones. */
export function parseEventPeriod(value: unknown, now = new Date(), timeZone = BRASILIA_TIME_ZONE): EventPeriod | null {
  if (isRelativePeriod(value)) return value;
  if (typeof value !== "string" || !/^\d{4}$/.test(value)) return null;
  const year = Number(value);
  const current = wallClock(now, timeZone).year;
  if (year === current) return "ano";
  return year >= 1900 && year < current ? (value as `${number}`) : null;
}

export function periodRange(period: EventPeriod, now = new Date(), timeZone = BRASILIA_TIME_ZONE): PeriodRange {
  const today = wallClock(now, timeZone);
  const midnight = (year: number, month: number, day: number) => zonedInstant(year, month, day, 0, timeZone);
  switch (period) {
    case "hoje":
      return { from: midnight(today.year, today.month, today.day), to: midnight(today.year, today.month, today.day + 1) };
    case "semana": {
      const sinceMonday = (new Date(Date.UTC(today.year, today.month - 1, today.day)).getUTCDay() + 6) % 7;
      const monday = today.day - sinceMonday;
      return { from: midnight(today.year, today.month, monday), to: midnight(today.year, today.month, monday + 7) };
    }
    case "mes":
      return { from: midnight(today.year, today.month, 1), to: midnight(today.year, today.month + 1, 1) };
    case "ano":
      return { from: midnight(today.year, 1, 1), to: midnight(today.year + 1, 1, 1) };
    default: {
      const year = Number(period);
      return { from: midnight(year, 1, 1), to: midnight(year + 1, 1, 1) };
    }
  }
}

/** Dates a period covers, for the summary of the list: "30 de novembro a 6 de dezembro de 2026", "dezembro de 2026", "2025". */
export function periodDates(period: EventPeriod, now = new Date(), timeZone = BRASILIA_TIME_ZONE): string {
  const { from, to } = periodRange(period, now, timeZone);
  const format = (date: Date, options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("pt-BR", { ...options, timeZone }).format(date);
  const full = (date: Date) => format(date, { day: "numeric", month: "long", year: "numeric" });
  switch (period) {
    case "hoje":
      return full(from);
    case "semana": {
      const last = new Date(to.getTime() - 1);
      const sameYear = wallClock(from, timeZone).year === wallClock(last, timeZone).year;
      return `${sameYear ? format(from, { day: "numeric", month: "long" }) : full(from)} a ${full(last)}`;
    }
    case "mes":
      return format(from, { month: "long", year: "numeric" });
    default:
      return String(wallClock(from, timeZone).year);
  }
}

/** How the list names a period: label, "nesta semana" and "desta semana" forms. */
export function periodWords(period: EventPeriod): { label: string; during: string; of: string } {
  const relative = RELATIVE_PERIODS.find((p) => p.key === period);
  return relative ?? { label: period, during: `em ${period}`, of: `de ${period}` };
}
