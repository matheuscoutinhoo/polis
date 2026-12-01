import { beforeEach, describe, expect, it } from "vitest";
import { db } from "@/lib/db";
import { periodRange, type EventPeriod } from "@/modules/events/periods";
import { countPublishedEventsByPeriod, countPublishedEventsByTheme, listPublishedEvents } from "@/modules/events/service";
import { resetDatabase } from "../support/fixtures";

// Tuesday, 1 December 2026, noon in Brasília.
const NOW = new Date("2026-12-01T15:00:00Z");

async function createEvent(slug: string, eventDate: string, themes: string[], options: { status?: "PUBLISHED" | "DRAFT"; isDemo?: boolean } = {}) {
  await db.event.create({
    data: { slug, title: slug, status: options.status ?? "PUBLISHED", isDemo: options.isDemo ?? false, eventDate: new Date(eventDate), themes, statusLabel: "Em vigor", content: {} },
  });
}

describe("lista pública de acontecimentos por período", () => {
  beforeEach(async () => {
    await resetDatabase();
    await createEvent("hoje", "2026-12-01T12:00:00Z", ["economia"]);
    // 23:00 on Monday, 30 November, in Brasília: already 1 December in UTC.
    await createEvent("segunda-a-noite", "2026-12-01T02:00:00Z", ["educacao"]);
    await createEvent("domingo", "2026-11-29T12:00:00Z", ["economia"]);
    // 23:00 on 31 December 2025 in Brasília.
    await createEvent("virada", "2026-01-01T02:00:00Z", ["economia"]);
    await createEvent("ano-passado", "2025-06-10T12:00:00Z", ["educacao"]);
    await createEvent("antigo", "2023-03-01T12:00:00Z", ["saude"]);
    await createEvent("rascunho", "2026-12-01T13:00:00Z", ["economia"], { status: "DRAFT" });
    await createEvent("demonstracao", "2026-12-01T13:00:00Z", ["economia"], { isDemo: true });
  });

  it("conta cada opção do filtro pelo dia em Brasília e lista só o período escolhido", async () => {
    expect(await countPublishedEventsByPeriod(null, NOW)).toEqual({
      all: 6,
      periods: { hoje: 1, semana: 2, mes: 1, ano: 3 },
      years: [
        { year: 2025, count: 2 },
        { year: 2023, count: 1 },
      ],
    });
    // Within a theme, the earlier years keep their option, even without events.
    expect(await countPublishedEventsByPeriod("economia", NOW)).toEqual({
      all: 3,
      periods: { hoje: 1, semana: 1, mes: 1, ano: 2 },
      years: [
        { year: 2025, count: 1 },
        { year: 2023, count: 0 },
      ],
    });

    const slugs = async (period: EventPeriod, theme: string | null = null) => (await listPublishedEvents({ theme, range: periodRange(period, NOW) })).map((e) => e.slug);
    expect(await slugs("semana")).toEqual(["hoje", "segunda-a-noite"]);
    expect(await slugs("2025")).toEqual(["virada", "ano-passado"]);
    expect(await slugs("ano", "economia")).toEqual(["hoje", "domingo"]);
  });

  it("conta os temas dentro do período escolhido, para esconder os que não têm acontecimentos", async () => {
    expect(await countPublishedEventsByTheme(null)).toEqual({ all: 6, themes: { economia: 3, educacao: 2, saude: 1 } });
    // Monday 23:00 in Brasília belongs to this week; the turn of the year belongs to 2025.
    expect(await countPublishedEventsByTheme(periodRange("semana", NOW))).toEqual({ all: 2, themes: { economia: 1, educacao: 1 } });
    expect(await countPublishedEventsByTheme(periodRange("2025", NOW))).toEqual({ all: 2, themes: { economia: 1, educacao: 1 } });
    expect(await countPublishedEventsByTheme(periodRange("hoje", NOW))).toEqual({ all: 1, themes: { economia: 1 } });
  });
});
