import { describe, expect, it } from "vitest";
import { parseEventPeriod, periodDates, periodRange, type PeriodRange } from "@/modules/events/periods";

const iso = (range: PeriodRange) => [range.from.toISOString(), range.to.toISOString()];

describe("período da lista de acontecimentos", () => {
  // Monday, 30 November 2026, 22:30 in Brasília: already 1 December in UTC.
  const NOW = new Date("2026-12-01T01:30:00Z");

  it("conta os dias pelo horário de Brasília, com semanas de segunda a domingo", () => {
    expect(iso(periodRange("hoje", NOW))).toEqual(["2026-11-30T03:00:00.000Z", "2026-12-01T03:00:00.000Z"]);
    expect(iso(periodRange("semana", NOW))).toEqual(["2026-11-30T03:00:00.000Z", "2026-12-07T03:00:00.000Z"]);
    expect(iso(periodRange("mes", NOW))).toEqual(["2026-11-01T03:00:00.000Z", "2026-12-01T03:00:00.000Z"]);
    expect(iso(periodRange("ano", NOW))).toEqual(["2026-01-01T03:00:00.000Z", "2027-01-01T03:00:00.000Z"]);
    expect(iso(periodRange("2025", NOW))).toEqual(["2025-01-01T03:00:00.000Z", "2026-01-01T03:00:00.000Z"]);
    // Sunday night still belongs to the week that began on Monday.
    expect(iso(periodRange("semana", new Date("2026-12-07T02:30:00Z")))).toEqual(["2026-11-30T03:00:00.000Z", "2026-12-07T03:00:00.000Z"]);
  });

  it("descreve as datas de cada período, inclusive a semana que atravessa o ano", () => {
    expect(periodDates("hoje", NOW)).toBe("30 de novembro de 2026");
    expect(periodDates("semana", NOW)).toBe("30 de novembro a 6 de dezembro de 2026");
    expect(periodDates("mes", NOW)).toBe("novembro de 2026");
    expect(periodDates("2025", NOW)).toBe("2025");
    expect(periodDates("semana", new Date("2027-01-01T15:00:00Z"))).toBe("28 de dezembro de 2026 a 3 de janeiro de 2027");
  });

  it("aceita no endereço só os períodos conhecidos e anos anteriores; o ano atual é “este ano”", () => {
    expect(parseEventPeriod("semana", NOW)).toBe("semana");
    expect(parseEventPeriod("2025", NOW)).toBe("2025");
    expect(parseEventPeriod("2026", NOW)).toBe("ano");
    expect([parseEventPeriod("2027", NOW), parseEventPeriod("ontem", NOW), parseEventPeriod("20255", NOW), parseEventPeriod(undefined, NOW)]).toEqual([null, null, null, null]);
  });
});
