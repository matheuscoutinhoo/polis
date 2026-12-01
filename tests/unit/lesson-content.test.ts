import { describe, expect, it } from "vitest";
import { previewBlocks, unverifiedQuotes, type LessonBlock } from "@/modules/learning/content";
import { lessonSections, splitLabeled, splitQuoted } from "@/modules/learning/reading";
import { buildTermLibrary, conceptForms, prepareLessonReading, type TextPart } from "@/modules/learning/terms";

const excerpts = new Map([
  [
    "cf88-art30",
    [{ locator: "art. 30, I e V", text: "Art. 30. Compete aos Municípios: I - legislar sobre assuntos de interesse local; V - organizar e prestar os serviços públicos de interesse local." }],
  ],
]);

function lesson(quote: { text: string; locator: string; sourceKey?: string }) {
  return {
    intro: "Introdução suficiente para o esquema da lição.",
    blocks: [
      { type: "heading", text: "Seção" },
      { type: "paragraph", text: "Parágrafo com texto suficiente.", sources: ["cf88-art30"] },
      { type: "quote", sourceKey: quote.sourceKey ?? "cf88-art30", text: quote.text, locator: quote.locator },
    ],
    relatedConcepts: [{ term: "Município", explanation: "Ente da Federação com autonomia." }],
  };
}

describe("citações literais nas lições", () => {
  it("aceita um trecho copiado do excerto cadastrado, com localização mais precisa do mesmo artigo", () => {
    expect(unverifiedQuotes(lesson({ text: "V - organizar e prestar os serviços públicos de interesse local.", locator: "art. 30, V" }), excerpts)).toEqual([]);
  });

  it("recusa texto alterado, mesmo que parecido", () => {
    const problems = unverifiedQuotes(lesson({ text: "V - organizar e prestar todos os serviços públicos locais.", locator: "art. 30, V" }), excerpts);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toMatch(/não encontrada literalmente/);
  });

  it("recusa citação atribuída a fonte sem o trecho ou a outro artigo", () => {
    expect(unverifiedQuotes(lesson({ text: "I - legislar sobre assuntos de interesse local;", locator: "art. 30, I", sourceKey: "cf88-art31" }), excerpts)).toHaveLength(1);
    expect(unverifiedQuotes(lesson({ text: "I - legislar sobre assuntos de interesse local;", locator: "art. 31" }), excerpts)[0]).toMatch(/localização diferente/);
  });
});

describe("prévia das lições para quem não tem conta", () => {
  const heading = (text: string): LessonBlock => ({ type: "heading", text });
  const paragraph = (text: string): LessonBlock => ({ type: "paragraph", text, sources: [] });

  it("mostra só a primeira seção", () => {
    const blocks = [heading("Primeira seção"), paragraph("Texto da primeira seção."), heading("Segunda seção"), paragraph("Texto da segunda seção.")];
    expect(previewBlocks(blocks)).toEqual(blocks.slice(0, 2));
  });

  it("termina no primeiro título quando a lição começa sem título", () => {
    const blocks = [paragraph("Abertura sem título."), heading("Primeira seção"), paragraph("Texto da primeira seção.")];
    expect(previewBlocks(blocks)).toEqual(blocks.slice(0, 1));
  });

  it("limita o tamanho da prévia quando a primeira seção é longa", () => {
    const blocks = [heading("Seção longa"), paragraph("Primeiro parágrafo."), paragraph("Segundo parágrafo."), paragraph("Terceiro parágrafo.")];
    expect(previewBlocks(blocks, 3)).toEqual(blocks.slice(0, 3));
  });
});

describe("leitura das lições", () => {
  const heading = (text: string): LessonBlock => ({ type: "heading", text });
  const paragraph = (text: string): LessonBlock => ({ type: "paragraph", text, sources: [] });

  it("divide a lição nas seções do roteiro, com âncoras únicas e os destaques de cada uma", () => {
    const sections = lessonSections([
      paragraph("Abertura sem título."),
      heading("Estado: a organização permanente"),
      { type: "definition", term: "Estado", text: "Organização política permanente.", sources: [] },
      { type: "quote", text: "Art. 18. A organização…", sourceKey: "cf88-art18", locator: "art. 18" },
      heading("Limites"),
      { type: "limit", title: "Limites desta lição", text: "O trecho não define cada termo." },
      heading("Limites"),
      paragraph("Outra seção com o mesmo título."),
    ]);
    expect(sections.map((s) => s.id)).toEqual([null, "secao-estado-a-organizacao-permanente", "secao-limites", "secao-limites-2"]);
    expect(sections.map((s) => s.kinds)).toEqual([[], ["definition", "quote"], ["limit"], []]);
    expect(sections.flatMap((s) => s.blocks)).toHaveLength(5);
  });

  it("marca apenas trechos curtos entre aspas, sem perder texto", () => {
    const text = "Todo o poder “emana do povo”, que o exerce “nos termos desta Constituição”. Aspas sem fim “não marcam.";
    const parts = splitQuoted(text);
    expect(parts.filter((p) => p.quoted).map((p) => p.text)).toEqual(["“emana do povo”", "“nos termos desta Constituição”"]);
    expect(parts.map((p) => p.text).join("")).toBe(text);
  });

  it("separa o roteiro dos quadros de comparação em rótulos, sem tratar como rótulo o que não abre frase", () => {
    expect(splitLabeled("Mecanismo: é eleito quem tem mais votos. Cargos, segundo a Câmara: presidente e prefeitos. Limite: lei de 2025, art. 3º: vale só para eleições.")).toEqual([
      { label: "Mecanismo", text: "é eleito quem tem mais votos." },
      { label: "Cargos, segundo a Câmara", text: "presidente e prefeitos." },
      { label: "Limite", text: "lei de 2025, art. 3º: vale só para eleições." },
    ]);
    expect(splitLabeled("Texto corrido com um rótulo só: não vira lista.")).toEqual([{ label: null, text: "Texto corrido com um rótulo só: não vira lista." }]);
  });
});

describe("termos destacados nas lições", () => {
  const heading = (text: string): LessonBlock => ({ type: "heading", text });
  const paragraph = (text: string): LessonBlock => ({ type: "paragraph", text, sources: [] });
  const lesson = (href: string, concepts: Array<[string, string]>, blocks: LessonBlock[] = [paragraph("Texto qualquer de outra lição.")], intro = "Abertura da lição.") => ({
    href,
    title: `Lição ${href}`,
    content: { intro, blocks, relatedConcepts: concepts.map(([term, explanation]) => ({ term, explanation })) },
  });
  const vocabulary = [
    { term: "Czar", forms: ["czar", "czarista"], definition: "Título do imperador da Rússia." },
    { term: "STF", forms: ["STF"], definition: "Supremo Tribunal Federal." },
    { term: "Coligação", forms: ["coligação"], definition: "Aliança entre partidos." },
  ];
  const marked = (parts: TextPart[]) => parts.filter((p) => p.term).map((p) => `${p.term!.view.kind}:${p.text}`);
  const paragraphs = (reading: ReturnType<typeof prepareLessonReading>) => reading.sections.map((s) => s.blocks.flatMap((b) => ("parts" in b ? marked(b.parts) : [])));

  it("marca os conceitos da lição em cada seção e os de outras lições e o vocabulário uma vez por lição, sem tocar em citações", () => {
    const blocks = [
      heading("Primeira parte"),
      paragraph("O planejamento central fixava metas; a mais-valia, para Marx, e o “czar” citado. De novo o planejamento central."),
      heading("Segunda parte"),
      paragraph("Ainda o planejamento central, a mais-valia e os czares."),
    ];
    const library = buildTermLibrary(
      [lesson("/a", [["Mais-valia", "Valor criado pelo trabalho e apropriado pelo capitalista."]]), lesson("/b", [["Planejamento central", "Metas fixadas pelo Estado."]], blocks)],
      vocabulary,
    );
    const reading = prepareLessonReading({ intro: "A Rússia czarista mudou.", blocks }, { library, lessonHref: "/b", lessonTitle: "Lição /b" });
    expect(marked(reading.intro)).toEqual(["vocabulary:czarista"]);
    expect(paragraphs(reading)).toEqual([["lesson:planejamento central", "trail:mais-valia"], ["lesson:planejamento central"]]);
    const trail = reading.sections[0].blocks.flatMap((b) => ("parts" in b ? b.parts : [])).find((p) => p.term?.view.kind === "trail");
    expect(trail?.term?.view.lesson).toEqual({ title: "Lição /a", href: "/a" });
    const first = reading.sections[0].blocks[0];
    expect("parts" in first && first.parts.map((p) => p.text).join("")).toBe((blocks[1] as { text: string }).text);
    expect("parts" in first && first.parts.find((p) => p.quote)?.text).toBe("“czar”");
    // Visitors see only the editorial vocabulary.
    const visitor = prepareLessonReading({ intro: "A Rússia czarista mudou.", blocks }, { library, lessonHref: "/b", vocabularyOnly: true });
    expect([...marked(visitor.intro), ...paragraphs(visitor).flat()]).toEqual(["vocabulary:czarista"]);
  });

  it("reconhece plurais e siglas só em maiúsculas, e não marca o termo na seção cujo título já o nomeia", () => {
    const library = buildTermLibrary([], vocabulary);
    const blocks = [heading("Tribunais"), paragraph("As coligações recorreram ao STF; os stf não contam."), heading("Quem era o czar"), paragraph("O czar governava sozinho.")];
    const reading = prepareLessonReading({ intro: "Czar era um título.", blocks }, { library, lessonHref: "/x" });
    // The first word of the opening paragraph carries the drop cap.
    expect(marked(reading.intro)).toEqual([]);
    expect(paragraphs(reading)).toEqual([["vocabulary:coligações", "vocabulary:STF"], []]);
  });

  it("deixa dentro da própria lição conceitos qualificados, ambíguos ou explicados para “esta lição”", () => {
    expect(conceptForms("Comunismo, no pensamento de Marx")).toEqual({ forms: ["Comunismo"], sides: [], qualified: true });
    expect(conceptForms("Comissão parlamentar de inquérito (CPI)")).toEqual({ forms: ["Comissão parlamentar de inquérito", "CPI"], sides: [], qualified: false });
    expect(conceptForms("Saquaremas e luzias").sides).toEqual(["Saquaremas", "luzias"]);
    const library = buildTermLibrary(
      [
        lesson("/a", [
          ["Comunismo, no pensamento de Marx", "Sociedade sem classes."],
          ["Centro", "Posição entre esquerda e direita."],
          ["Autoridade do saber", "Rótulo usado nesta lição para a autoridade aceita."],
          ["Comissão parlamentar de inquérito (CPI)", "Comissão que investiga um fato determinado."],
        ]),
      ],
      [],
    );
    const text = "O comunismo, o centro da cidade, a autoridade do saber e a CPI.";
    const other = prepareLessonReading({ intro: "Abertura.", blocks: [paragraph(text)] }, { library, lessonHref: "/b" });
    expect(paragraphs(other)).toEqual([["trail:CPI"]]);
    const own = prepareLessonReading({ intro: "Abertura.", blocks: [paragraph(text)] }, { library, lessonHref: "/a" });
    expect(paragraphs(own)).toEqual([["lesson:comunismo", "lesson:centro", "lesson:autoridade do saber", "lesson:CPI"]]);
  });
});
