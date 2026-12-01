import { describe, expect, it } from "vitest";
import { EVENTS } from "../../prisma/seed-data/events";
import { ALL_SOURCES } from "../../prisma/seed-data/sources";
import { EMPTY_EVENT_CONTENT, checkEventPublication, eventContentSchema } from "@/modules/events/content";
import { allLegalRefs, describeProcess, eventProcedureSchema, isOver, sundaysOf, type EventProcedure } from "@/modules/events/procedure";

const procedure = (value: Partial<EventProcedure> & Pick<EventProcedure, "rite">) => eventProcedureSchema.parse(value);
const base = { timeline: [], asOf: "2026-11-21", today: "2026-12-01", eventYear: 2026 };

describe("rules of the political process", () => {
  it("cite only passages that exist in the editorial catalog", () => {
    const missing = allLegalRefs().filter((ref) => !ALL_SOURCES.find((s) => s.key === ref.key)?.excerpts.some((e) => e.locator === ref.locator));
    expect(missing).toEqual([]);
  });

  it("lists what remains of a bill after the first house, with the houses named and the veto as a possible outcome", () => {
    const view = describeProcess({ ...base, procedure: procedure({ rite: "LEI_ORDINARIA", stage: "INICIADORA", house: "SENADO" }) });
    expect(view.stages.map((s) => [s.label, s.state])).toEqual([
      ["Senado", "current"],
      ["Câmara", "upcoming"],
      ["Sanção ou veto", "upcoming"],
      ["Em vigor", "upcoming"],
    ]);
    expect(view.current?.text).toBe("Em análise no Senado Federal");
    expect(view.next.map((s) => s.id)).toEqual(["casa-iniciadora", "casa-revisora", "sancao", "publicacao", "analise-do-veto"]);
    expect(view.next[1].title).toBe("A Câmara dos Deputados revisa o projeto");
    expect(view.next[1].branches.find((b) => b.when === "Aprovado com mudanças")?.then).toContain("volta ao Senado Federal");
    expect(view.next.at(-1)?.condition).toBe("Se houver veto");
    expect(view.closing).toBeNull();
  });

  it("shows an optional stage only while it is the current one", () => {
    const back = describeProcess({ ...base, procedure: procedure({ rite: "LEI_ORDINARIA", stage: "RETORNO", house: "CAMARA" }) });
    expect(back.stages.map((s) => s.label)).toEqual(["Câmara", "Senado", "Volta à Câmara", "Sanção ou veto", "Em vigor"]);
    expect(back.stages.filter((s) => s.state === "done")).toHaveLength(2);
  });

  it("gives a house step the date of a vote scheduled in that house", () => {
    const timeline = [{ date: "2026-12-15", label: "Votação prevista no Plenário do Senado.", sources: ["agenda"] }];
    const view = describeProcess({ ...base, timeline, procedure: procedure({ rite: "LEI_ORDINARIA", stage: "REVISORA", house: "CAMARA" }) });
    expect(view.next[0]).toMatchObject({ id: "casa-revisora", date: "2026-12-15", sources: ["agenda"] });
    expect(view.scheduled).toEqual([]);
    // Without the house, the vote cannot be tied to a step and stays as a foreseen date.
    const unknown = describeProcess({ ...base, timeline, procedure: procedure({ rite: "LEI_ORDINARIA", stage: "REVISORA" }) });
    expect(unknown.next[0].date).toBeNull();
    expect(unknown.scheduled).toHaveLength(1);
  });

  it("dates the end of an election from the Constitution and takes dates and sources from the event timeline", () => {
    const timeline = [
      { date: "2026-10-25", label: "Segundo turno.", sources: ["a"] },
      { date: "2026-12-18", label: "Prazo final previsto para a diplomação dos eleitos.", sources: ["calendario"] },
      { date: "2027-01-05", label: "Posse presidencial prevista.", sources: ["calendario"] },
      { date: "2027-03", label: "Reunião prevista.", sources: ["b"] },
    ];
    const view = describeProcess({ ...base, timeline, procedure: procedure({ rite: "ELEICAO_GERAL", stage: "DIPLOMACAO", year: 2026 }) });
    expect(view.past.map((t) => t.date)).toEqual(["2026-10-25"]);
    expect(view.next.map((s) => [s.id, s.date, s.dateKind])).toEqual([
      ["diplomacao", "2026-12-18", "until"],
      ["posse-presidente", "2027-01-05", "on"],
      ["posse-governadores", "2027-01-06", "on"],
      ["posse-congresso", "2027-02-01", "on"],
    ]);
    expect(view.next[0].sources).toEqual(["calendario"]);
    expect(view.next[2].sources).toEqual([]);
    // Items no step describes stay as dates foreseen in the sources.
    expect(view.scheduled).toEqual([{ date: "2027-03", label: "Reunião prevista.", sources: ["b"], overdue: false }]);

    const later = describeProcess({ ...base, today: "2027-01-07", timeline, procedure: procedure({ rite: "ELEICAO_GERAL", stage: "DIPLOMACAO", year: 2026 }) });
    expect(later.next.filter((s) => s.overdue).map((s) => s.id)).toEqual(["diplomacao", "posse-presidente", "posse-governadores"]);
  });

  it("closes a finished rite and keeps parallel fronts, exact (veto) or without a fixed deadline (STF)", () => {
    const view = describeProcess({ ...base, procedure: procedure({ rite: "LEI_ORDINARIA", stage: "EM_VIGOR", house: "CAMARA", pending: ["VETO", "STF"] }) });
    expect(view.next).toEqual([]);
    expect(view.closing?.kind).toBe("done");
    expect(view.stages.at(-1)).toMatchObject({ label: "Em vigor", state: "current" });
    expect(view.fronts.map((f) => [f.key, f.steps.map((s) => s.id), Boolean(f.open)])).toEqual([
      ["VETO", ["analise-do-veto"], false],
      ["STF", [], true],
    ]);
  });

  it("says why there are no exact next steps when there is no fixed rite or no classification", () => {
    const none = describeProcess({ ...base, procedure: procedure({ rite: "SEM_RITO" }) });
    expect(none.rite).toBeNull();
    expect(none.closing).toMatchObject({ kind: "none" });
    expect(none.closing?.text).toContain("não segue um rito");
    const unclassified = describeProcess({ ...base, procedure: null });
    expect(unclassified.closing?.text).toContain("ainda não indica");
  });

  it("validates the stage against the rite and keeps content saved before the classification", () => {
    expect(eventProcedureSchema.safeParse({ rite: "PEC", stage: "SANCAO" }).success).toBe(false);
    expect(eventProcedureSchema.safeParse({ rite: "SEM_RITO", stage: "EM_VIGOR" }).success).toBe(false);
    const old: Record<string, unknown> = { ...EMPTY_EVENT_CONTENT };
    delete old.procedure;
    expect(eventContentSchema.parse(old).procedure).toBeNull();
    // A stored classification the rules no longer accept counts as none.
    expect(eventContentSchema.parse({ ...EMPTY_EVENT_CONTENT, procedure: { rite: "PEC", stage: "ETAPA_ANTIGA" } }).procedure).toBeNull();
  });

  it("computes election Sundays and partial dates", () => {
    expect(sundaysOf(2026, 10)).toEqual({ first: "2026-10-04", last: "2026-10-25" });
    expect(sundaysOf(2030, 10)).toEqual({ first: "2030-10-06", last: "2030-10-27" });
    expect(isOver("2027-02", "2027-02-28")).toBe(false);
    expect(isOver("2027-02", "2027-03-01")).toBe(true);
    expect(isOver("2026-12-18", "2026-12-18")).toBe(false);
  });

  it("classifies every seeded event with sources attached to it", () => {
    for (const event of EVENTS) {
      expect(eventProcedureSchema.safeParse(event.content.procedure).success, event.slug).toBe(true);
      const check = checkEventPublication(event.content, new Set(event.sourceKeys));
      expect(check.blocking, event.slug).toEqual([]);
      expect(event.content.procedure!.sources.every((key) => event.sourceKeys.includes(key)), event.slug).toBe(true);
    }
  });
});
