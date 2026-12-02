import { beforeEach, describe, expect, it } from "vitest";
import { db } from "@/lib/db";
import { getEventThread, listPossiblePreviousEvents, setPreviousEvent } from "@/modules/events/service";
import { resetDatabase } from "../support/fixtures";

async function createEvent(slug: string, eventDate: string, previousEventId: string | null = null, status: "PUBLISHED" | "DRAFT" = "PUBLISHED") {
  return db.event.create({
    data: { slug, title: slug, status, eventDate: new Date(`${eventDate}T12:00:00Z`), themes: ["economia"], statusLabel: "Em análise", content: {}, previousEventId },
  });
}

describe("acontecimentos ligados por atualizações", () => {
  beforeEach(async () => {
    await resetDatabase();
  });

  it("lista as publicações da matéria em ordem, pulando as que não estão publicadas", async () => {
    const camara = await createEvent("camara-aprova", "2026-10-01");
    const senado = await createEvent("senado-aprova", "2026-11-05", camara.id);
    const sancao = await createEvent("sancionada", "2026-11-26", senado.id);
    await createEvent("outra-materia", "2026-11-27");

    const slugs = async (id: string) => (await getEventThread(id)).map((e) => e.slug);
    expect(await slugs(camara.id)).toEqual(["camara-aprova", "senado-aprova", "sancionada"]);
    expect(await slugs(sancao.id)).toEqual(["camara-aprova", "senado-aprova", "sancionada"]);

    // A stage under review stays out of the public sequence, but the chain is not broken.
    await db.event.update({ where: { id: senado.id }, data: { status: "IN_REVIEW" } });
    expect(await slugs(sancao.id)).toEqual(["camara-aprova", "sancionada"]);
    // A single published post has no sequence to show.
    await db.event.update({ where: { id: camara.id }, data: { status: "DRAFT" } });
    expect(await getEventThread(sancao.id)).toEqual([]);
  });

  it("permite corrigir o vínculo, sem deixar uma publicação atualizar a si mesma ou uma atualização sua", async () => {
    const first = await createEvent("primeira", "2026-10-01");
    const second = await createEvent("segunda", "2026-11-01", first.id);
    const third = await createEvent("terceira", "2026-11-20", second.id);
    const other = await createEvent("outra", "2026-11-21");

    await expect(setPreviousEvent(first.id, first.id)).rejects.toThrow(/si mesmo/);
    await expect(setPreviousEvent(first.id, third.id)).rejects.toThrow(/já é uma atualização/);
    expect((await listPossiblePreviousEvents(first.id)).map((e) => e.id)).toEqual([other.id]);

    await setPreviousEvent(other.id, third.id);
    expect((await getEventThread(first.id)).map((e) => e.slug)).toEqual(["primeira", "segunda", "terceira", "outra"]);
    await setPreviousEvent(other.id, null);
    expect((await getEventThread(other.id)).map((e) => e.slug)).toEqual([]);
  });
});
