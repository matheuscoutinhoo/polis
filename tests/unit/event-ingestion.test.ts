import { describe, expect, it } from "vitest";
import { localDate } from "@/lib/zoned-time";
import type { DraftReport } from "@/modules/ai/reference-check";
import { EMPTY_EVENT_CONTENT, type EventContent } from "@/modules/events/content";
import { autoPublishProblems } from "@/modules/events/ingest/audit";
import { decisionKind, eventIdentifiers, OTHER_DECISION, relateToKnown, type KnownMatter } from "@/modules/events/ingest/matters";
import { itemParagraphs, parseRss } from "@/modules/events/ingest/rss";
import { isRunDue, latestSlot, nextSlot, readIngestionSettings } from "@/modules/events/ingest/schedule";
import { classifyThemes, extractIdentifiers, relevance, titleSimilarity } from "@/modules/events/ingest/select";
import { EVENTS } from "../../prisma/seed-data/events";

const SENADO = `<?xml version="1.0" encoding="utf-8" ?>
<rss version="2.0"><channel><title>Senado Federal</title>
  <item>
    <title>Áudio: Comissão analisa projeto sobre resíduos</title>
    <link>https://www12.senado.leg.br/noticias/audios/2026/11/comissao-analisa-projeto</link>
    <description>Resumo do áudio.</description>
    <pubDate>2026-11-27T16:16:31Z</pubDate>
  </item>
  <item>
    <title>Sancionada lei que garante educação básica dos 4 aos 17 anos</title>
    <link>https://www12.senado.leg.br/noticias/materias/2026/11/27/sancionada-lei-educacao-basica</link>
    <description>A Lei 15.555, publicada no Diário Oficial desta sexta-feira (27), torna obrigatória a educação básica dos 4 aos 17 anos &amp; amplia programas.
Tramitação
A lei tem origem no projeto de lei (PL) 2.234/2024, que altera a Lei 8.069/1990 e foi aprovado pelo Senado em 4 de novembro.</description>
    <author>Da Agência Senado</author>
    <pubDate>2026-11-27T14:43:00Z</pubDate>
  </item>
</channel></rss>`;

const CAMARA = `<?xml version="1.0" encoding="utf-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/"><channel>
  <item>
    <title><![CDATA[Comissão aprova diretriz para telefonia móvel na área rural]]></title>
    <link>https://www.camara.leg.br/noticias/1323328-comissao-aprova-diretriz</link>
    <pubDate>Fri, 27 Nov 2026 14:19:00 GMT</pubDate>
    <content:encoded><![CDATA[<div class="image-container"><div class="midia-creditos"><em>Foto / Câmara dos Deputados</em></div><img src="x.jpg" alt="Deputado fala" /></div>
<p>A comissão aprovou o <span class="termoGlossario" title="Texto que altera a proposta > versão do relator">substitutivo</span> ao <a href="https://www.camara.leg.br/x">Projeto de Lei 9039/17</a>, sobre telefonia&nbsp;rural.</p>
<p><strong>Próximos passos</strong><br />
O projeto segue para a Comissão de Constituição e Justiça e de Cidadania.</p>
<p><a href="https://www.camara.leg.br/y">Saiba mais sobre a tramitação de projetos de lei</a></p>]]></content:encoded>
  </item>
</channel></rss>`;

describe("leitura dos feeds oficiais", () => {
  it("lê o feed do Senado: data ISO, entidades e um parágrafo por linha, sem intertítulos", () => {
    const [audio, article] = parseRss(SENADO);
    expect(audio.title).toBe("Áudio: Comissão analisa projeto sobre resíduos");
    expect(article.publishedAt?.toISOString()).toBe("2026-11-27T14:43:00.000Z");
    expect(article.author).toBe("Da Agência Senado");
    expect(itemParagraphs(article)).toEqual([
      "A Lei 15.555, publicada no Diário Oficial desta sexta-feira (27), torna obrigatória a educação básica dos 4 aos 17 anos & amplia programas.",
      "A lei tem origem no projeto de lei (PL) 2.234/2024, que altera a Lei 8.069/1990 e foi aprovado pelo Senado em 4 de novembro.",
    ]);
  });

  it("lê o feed da Câmara: CDATA, data RFC 822 e só os parágrafos do texto (sem foto, dicas do glossário, intertítulo ou “Saiba mais”)", () => {
    const [item] = parseRss(CAMARA);
    expect(item.title).toBe("Comissão aprova diretriz para telefonia móvel na área rural");
    expect(item.publishedAt?.toISOString()).toBe("2026-11-27T14:19:00.000Z");
    expect(itemParagraphs(item)).toEqual([
      "A comissão aprovou o substitutivo ao Projeto de Lei 9039/17, sobre telefonia rural.",
      "O projeto segue para a Comissão de Constituição e Justiça e de Cidadania.",
    ]);
  });
});

describe("seleção de notícias", () => {
  it("mantém decisões e ordena as de maior alcance primeiro", () => {
    const sanction = relevance("Sancionada lei que garante educação básica", []);
    const plenary = relevance("Deputados aprovam acordo de cooperação penal com a Guiana", []);
    const committee = relevance("Comissão aprova diretriz para telefonia móvel na área rural", []);
    expect([sanction.excluded, plenary.excluded, committee.excluded]).toEqual([null, null, null]);
    expect(plenary.score).toBeGreaterThan(committee.score);
    expect(sanction.score).toBeGreaterThan(committee.score);
  });

  it("deixa de fora agendas, debates, declarações, projetos apenas apresentados e áudios", () => {
    expect(relevance("Comissão debate financiamento da infraestrutura escolar; participe", []).excluded).toMatch(/agenda/);
    expect(relevance("Motta elogia escolha de novo ministro da Fazenda", []).excluded).toMatch(/declaração/);
    expect(relevance("Projeto estabelece normas de segurança para trabalhadores da saúde", []).excluded).toMatch(/sem decisão/);
    expect(relevance("Áudio: CRA aprova novas regras para aquicultura", []).excluded).toMatch(/áudio/);
    expect(relevance("Após debate, Senado aprova reforma do Código Eleitoral", []).excluded).toBeNull();
  });

  it("deixa de fora leis simbólicas e põe campanhas de conscientização depois das decisões de maior alcance", () => {
    expect(relevance("Lei homenageia legado dos poloneses no Brasil", []).excluded).toMatch(/simbólica/);
    expect(relevance("Sancionada lei que institui o Dia Nacional do Agricultor Familiar", []).excluded).toMatch(/simbólica/);
    const campaign = relevance("Sancionada lei que cria campanha de conscientização sobre os cânceres ginecológicos", []);
    const law = relevance("Nova lei atualiza ECA para garantir educação básica obrigatória", []);
    expect(campaign.excluded).toBeNull();
    expect(law.score).toBeGreaterThan(campaign.score);
    expect(relevance("Lei cria campanha permanente de prevenção de engasgos", []).excluded).toMatch(/campanha/);
    // An election campaign is not an awareness campaign.
    expect(relevance("Comissão aprova punição para deepfakes em campanha eleitoral", []).score).toBe(relevance("Comissão aprova punição para deepfakes nas eleições", []).score);
  });

  it("classifica temas pelo título e pelo texto, com instituições quando nada se aplica", () => {
    expect(classifyThemes("Comissão aprova carga horária para Filosofia no ensino médio", ["Os estudantes terão aulas obrigatórias nas escolas."])).toEqual(["educacao"]);
    expect(classifyThemes("Comissão aprova punição para deepfakes em campanha eleitoral", [])).toEqual(["direitos-digitais", "instituicoes"]);
    expect(classifyThemes("Comissão aprova comando manual em veículos adaptados", [])).toEqual(["instituicoes"]);
  });

  it("reconhece projetos e a lei nova, sem confundir PLN com PL nem usar leis citadas como contexto", () => {
    expect(extractIdentifiers("Comissão aprova diretriz para telefonia", ["A comissão aprovou o Projeto de Lei 9039/17."], 2026)).toEqual(["PL 9039/2017"]);
    expect(extractIdentifiers("Comissão mista aprova relatório do Orçamento", ["Foi aprovado o relatório preliminar (PLN 24/26)."], 2026)).toEqual(["PLN 24/2026"]);
    expect(extractIdentifiers("Sancionada lei que garante educação básica", ["A Lei 15.555, publicada nesta sexta, altera a Lei 8.069/1990."], 2026)).toEqual(["LEI 15555"]);
    expect(extractIdentifiers("Comissão aprova regra sobre resíduos", ["O texto altera a Lei 12.305/2010."], 2026)).toEqual([]);
  });

  it("reconhece a mesma notícia publicada pelas duas agências", () => {
    expect(titleSimilarity("Comissão mista aprova relatório preliminar do Orçamento de 2027", "CMO aprova relatório preliminar do Orçamento de 2027")).toBeGreaterThanOrEqual(0.5);
    expect(titleSimilarity("Comissão aprova punição para deepfakes em campanha eleitoral", "Comissão aprova carga horária mínima para Filosofia no ensino médio")).toBeLessThan(0.5);
  });
});

describe("atualizações de acontecimentos já cobertos", () => {
  it("reconhece vetos, ações no STF e eleições, só quando a manchete trata delas", () => {
    expect(extractIdentifiers("Congresso derruba vetos à lei do licenciamento", ["Os parlamentares derrubaram parte do Veto 29/2025 à Lei 15.190/2025."], 2026)).toEqual(["VET 29/2025", "LEI 15190"]);
    expect(extractIdentifiers("STF suspende trecho da lei", ["Nas ADIs 7913, 7916 e 7919, o relator suspendeu dispositivos; 30 deputados recorreram."], 2026)).toEqual([
      "ADI 7913",
      "ADI 7916",
      "ADI 7919",
    ]);
    expect(extractIdentifiers("TSE diploma Lula e Alckmin", ["O tribunal diplomou os eleitos nas eleições de 2026."], 2026)).toEqual(["ELEICOES 2026"]);
    // An election or a law only cited as context is not the matter of the news.
    expect(extractIdentifiers("Comissão aprova punição para deepfakes", ["A regra vale a partir das eleições de 2026 e altera a Lei 9.504/1997."], 2026)).toEqual([]);
  });

  it("não toma por matéria de uma votação a eleição ou a lei que ela só menciona", () => {
    const lead = ["A proposta chega ao plenário antes das eleições de 2026 e altera a Lei 13.675/2018."];
    // "Primeiro turno" of a vote and "posse de armas" are not steps of an election.
    expect(extractIdentifiers("Câmara aprova em primeiro turno PEC da Segurança Pública", lead, 2026)).toEqual([]);
    expect(extractIdentifiers("Comissão aprova projeto que flexibiliza posse de armas", lead, 2026)).toEqual([]);
    // "Segue para promulgação" announces the vote, not a law.
    expect(extractIdentifiers("Senado aprova PEC 18/2025; texto segue para promulgação", lead, 2026)).toEqual(["PEC 18/2025"]);
    // An event about a bill is about the bill, even if its context mentions the election.
    const content: EventContent = {
      ...EMPTY_EVENT_CONTENT,
      context: { text: "A votação ocorre a poucos meses das eleições de 2026.", sources: [] },
      timeline: [{ date: "2026-03-04", label: "Câmara aprova a PEC 18/2025 em primeiro turno", sources: [] }],
    };
    expect(eventIdentifiers("Eleições de 2026 pressionam a agenda da segurança pública", content, 2026)).toEqual(["PEC 18/2025"]);
  });

  it("identifica a matéria dos acontecimentos pelo título, pelo resumo e pelos números das etapas documentadas", () => {
    const ids = Object.fromEntries(EVENTS.map((event) => [event.slug, eventIdentifiers(event.title, event.content, 2026)]));
    expect(ids["lei-15100-celulares-escolas"]).toEqual(["LEI 15100", "PL 104/2015", "PL 4932/2024"]);
    expect(ids["lei-15211-eca-digital"]).toEqual(["LEI 15211", "PL 2628/2022", "VET 32/2025"]);
    expect(ids["lei-15270-ir-isencao-ate-5-mil"]).toEqual(expect.arrayContaining(["LEI 15270", "PL 1087/2025", "ADI 7912", "ADI 7934"]));
    expect(ids["eleicoes-gerais-2026"]).toEqual(["ELEICOES 2026"]);
  });

  it("distingue a decisão de cada manchete, com a Casa da votação", () => {
    const kinds = (titles: Array<[string, "CAMARA" | "SENADO"]>) => titles.map(([title, house]) => decisionKind(title, house));
    expect(
      kinds([
        ["Câmara aprova projeto que isenta IR de quem ganha até R$ 5 mil", "CAMARA"],
        ["Senado aprova isenção do IR; texto vai à sanção", "CAMARA"],
        ["Plenário aprova MP do salário mínimo", "SENADO"],
        ["Aprovado na CAE projeto que muda o Simples", "SENADO"],
        ["Sancionada com vetos lei do licenciamento", "SENADO"],
        ["Lei 15.555 amplia a educação obrigatória", "CAMARA"],
        ["Lula veta trecho de projeto sobre agrotóxicos", "SENADO"],
        ["Congresso derruba vetos à lei do licenciamento", "SENADO"],
        ["Lei que proíbe celulares nas escolas entra em vigor", "CAMARA"],
        ["STF suspende trecho da lei de licenciamento", "SENADO"],
        ["Senado aprova indicação de ministro do STF", "SENADO"],
        ["TSE diploma Lula e Alckmin", "SENADO"],
        ["Governadores tomam posse nos estados", "SENADO"],
        ["Comissão aprova projeto que flexibiliza posse de armas", "CAMARA"],
        // The final vote, not the promulgation or sanction it announces; the promulgation itself is a later stage.
        ["Senado aprova PEC da Segurança Pública; texto segue para promulgação", "CAMARA"],
        ["Vai à promulgação PEC que amplia o foro de prefeitos", "SENADO"],
        ["Aprovado na CAE, vai à sanção projeto que muda o Simples", "SENADO"],
        ["Congresso promulga PEC da Segurança Pública", "SENADO"],
      ]),
    ).toEqual([
      "plenario-camara",
      "plenario-senado",
      "plenario-senado",
      "comissao-senado",
      "sancao",
      "sancao",
      "veto",
      "analise-de-veto",
      "vigencia",
      "judicial",
      "plenario-senado",
      "diplomacao",
      "posse-governadores",
      "comissao-camara",
      "plenario-senado",
      "plenario-senado",
      "comissao-senado",
      "promulgacao",
    ]);
  });

  it("seleciona as etapas finais de projetos e de eleições, sem confundir posse de armas com posse em cargo", () => {
    expect(relevance("Vai à sanção projeto que cria cadastro nacional de pessoas desaparecidas", []).excluded).toBeNull();
    expect(relevance("TSE diploma Lula e Alckmin", []).reasons).toContain("diplomação dos eleitos");
    expect(relevance("Deputados eleitos tomam posse na Câmara", []).excluded).toBeNull();
    expect(relevance("Comissão aprova projeto que flexibiliza posse de armas", []).reasons).not.toContain("posse de eleitos");
  });

  describe("relação com o que o site já publicou", () => {
    const NOW = new Date("2026-12-10T12:00:00Z");
    const HOUR = 60 * 60 * 1000;
    const daysAgo = (days: number) => NOW.getTime() - days * 24 * HOUR;
    const known = (overrides: Partial<KnownMatter>): KnownMatter => ({
      id: "e1",
      slug: "camara-aprova-isencao",
      title: "Câmara aprova isenção do IR para quem ganha até R$ 5 mil",
      status: "PUBLISHED",
      date: daysAgo(2),
      createdAt: daysAgo(2),
      newsAt: null,
      identifiers: ["PL 1087/2025"],
      kind: "plenario-camara",
      ...overrides,
    });
    // News published `hoursAgo` before NOW (day in Brasília).
    const news = (title: string, identifiers: string[], kind: string, hoursAgo = 1) => {
      const at = NOW.getTime() - hoursAgo * HOUR;
      return { title, identifiers, kind, at, day: localDate(new Date(at)) };
    };

    it("a mesma decisão noticiada pela outra agência é a mesma história", () => {
      const relation = relateToKnown(news("Deputados aprovam projeto que isenta o IR até R$ 5 mil", ["PL 1087/2025"], "plenario-camara"), [known({})], NOW);
      expect(relation).toMatchObject({ relation: "duplicate", event: { id: "e1" } });
      // A sanction with vetoes is one act: "sanciona" by one agency, "veta trecho" by the other.
      const sanctioned = known({ title: "Lula sanciona com vetos lei da isenção do IR", identifiers: ["PL 1087/2025", "LEI 15270"], kind: "sancao" });
      expect(relateToKnown(news("Lula veta trecho da lei que isenta IR", ["LEI 15270"], "veto"), [sanctioned], NOW)).toMatchObject({ relation: "duplicate" });
    });

    it("a etapa seguinte, mesmo poucos dias depois, é uma atualização ligada à publicação anterior", () => {
      const senate = news("Senado aprova isenção do IR para quem ganha até R$ 5 mil", ["PL 1087/2025"], "plenario-senado");
      expect(relateToKnown(senate, [known({})], NOW)).toMatchObject({ relation: "update", event: { id: "e1" } });
      // Without a shared identifier, a similar headline about another decision is a new matter, not a guess.
      expect(relateToKnown({ ...senate, identifiers: [] }, [known({})], NOW)).toBeNull();
    });

    it("segue a publicação mais recente da matéria, de qualquer data, preferindo as publicadas", () => {
      const sanction = news("Sancionada lei que isenta IR até R$ 5 mil", ["PL 1087/2025", "LEI 15270"], "sancao");
      const old = known({ id: "e0", date: daysAgo(400), createdAt: daysAgo(380), identifiers: ["LEI 15270"], kind: "sancao" });
      const senate = known({ id: "e2", date: daysAgo(1), createdAt: daysAgo(1), kind: "plenario-senado" });
      const draft = known({ id: "e3", status: "DRAFT", date: daysAgo(0.5), createdAt: daysAgo(0.5), kind: "comissao-senado" });
      expect(relateToKnown(sanction, [old, known({}), senate, draft], NOW)).toMatchObject({ relation: "update", event: { id: "e2" } });
      // A matter covered long ago is followed, not repeated: the same kind of decision after the window is a new stage.
      expect(relateToKnown({ ...sanction, identifiers: ["LEI 15270"] }, [old], NOW)).toMatchObject({ relation: "update", event: { id: "e0" } });
    });

    it("uma etapa anterior lida depois da seguinte não vira atualização dela", () => {
      const pec = { identifiers: ["PEC 18/2025"], status: "PUBLISHED" };
      const committee = news("CCJ do Senado aprova PEC da Segurança Pública", ["PEC 18/2025"], "comissao-senado", 7);
      // Same search: the plenary vote of the same day, imported first because it scores higher.
      const plenary = known({ ...pec, id: "p", title: "Senado aprova PEC da Segurança Pública em dois turnos", kind: "plenario-senado", date: NOW.getTime(), createdAt: NOW.getTime(), newsAt: NOW.getTime() - HOUR });
      expect(relateToKnown(committee, [plenary], NOW)).toMatchObject({ relation: "superseded", event: { id: "p" } });
      // Earlier search, hour of the news unknown: the usual order of the stages decides.
      const imported = { ...plenary, createdAt: NOW.getTime() - 0.5 * HOUR, newsAt: null };
      expect(relateToKnown(committee, [imported], NOW)).toMatchObject({ relation: "superseded" });
      // News published after the event was created is later, whatever the stage.
      expect(relateToKnown({ ...committee, at: NOW.getTime() }, [imported], NOW)).toMatchObject({ relation: "update", event: { id: "p" } });
      // An event dated ahead of its creation (an election, a session) is scheduled, not a stage already reached.
      const election = known({ id: "el", identifiers: ["ELEICOES 2026"], kind: OTHER_DECISION, date: daysAgo(-60), createdAt: daysAgo(200) });
      expect(relateToKnown(news("TSE conclui apuração dos eleitos", ["ELEICOES 2026"], "judicial"), [election], NOW)).toMatchObject({ relation: "update", event: { id: "el" } });
    });
  });
});

describe("agenda da busca", () => {
  const hours = [7, 19];

  it("calcula os horários no fuso de Brasília (UTC−3)", () => {
    const morning = new Date("2026-11-27T12:00:00Z"); // 09:00 em Brasília
    expect(latestSlot(morning, hours).toISOString()).toBe("2026-11-27T10:00:00.000Z");
    expect(nextSlot(morning, hours).toISOString()).toBe("2026-11-27T22:00:00.000Z");
    const beforeDawn = new Date("2026-11-27T09:30:00Z"); // 06:30 em Brasília
    expect(latestSlot(beforeDawn, hours).toISOString()).toBe("2026-11-26T22:00:00.000Z");
    expect(localDate(new Date("2026-11-28T01:30:00Z"))).toBe("2026-11-27");
  });

  it("roda uma vez por horário, recupera horário perdido e repete falhas com intervalo", () => {
    const now = new Date("2026-11-27T12:00:00Z");
    const minutesAgo = (m: number) => new Date(now.getTime() - m * 60_000);
    expect(isRunDue(now, [])).toBe(true);
    expect(isRunDue(now, [{ status: "SUCCESS", startedAt: minutesAgo(100) }])).toBe(false);
    expect(isRunDue(now, [{ status: "SKIPPED", startedAt: minutesAgo(100) }])).toBe(false);
    expect(isRunDue(now, [{ status: "RUNNING", startedAt: minutesAgo(5) }])).toBe(false);
    expect(isRunDue(now, [{ status: "FAILED", startedAt: minutesAgo(10) }])).toBe(false);
    expect(isRunDue(now, [{ status: "FAILED", startedAt: minutesAgo(40) }])).toBe(true);
    expect(isRunDue(now, [100, 70, 40].map((m) => ({ status: "FAILED", startedAt: minutesAgo(m) })))).toBe(false);
  });

  it("liga o agendamento em produção, desliga em desenvolvimento e aceita ajustes", () => {
    expect(readIngestionSettings({ NODE_ENV: "production" })).toMatchObject({ enabled: true, hours: [7, 19], timeZone: "America/Sao_Paulo", maxPublished: 3 });
    expect(readIngestionSettings({ NODE_ENV: "production", EVENTS_AUTO_FETCH: "off" }).enabled).toBe(false);
    expect(readIngestionSettings({ NODE_ENV: "development" }).enabled).toBe(false);
    expect(readIngestionSettings({ NODE_ENV: "development", EVENTS_AUTO_FETCH: "on" }).enabled).toBe(true);
    expect(readIngestionSettings({ EVENTS_FETCH_HOURS: "19, 6, 25, x", EVENTS_FETCH_MAX: "50", EVENTS_FETCH_TIMEZONE: "Lua/Base" })).toMatchObject({
      hours: [6, 19],
      maxPublished: 3,
      timeZone: "America/Sao_Paulo",
    });
  });
});

describe("verificações antes da publicação automática", () => {
  const evidence = {
    title: "Sancionada lei que garante educação básica dos 4 aos 17 anos",
    paragraphs: ["A Lei 15.555, publicada nesta sexta-feira (27), torna obrigatória a educação básica.", "O projeto foi aprovado pelo Senado em 4 de novembro de 2026."],
    publishedOn: "2026-11-27",
  };
  const report: DraftReport = {
    model: "teste",
    generatedAt: "2026-11-27T20:00:00Z",
    centralFactSupported: true,
    unsupportedPoints: [],
    invalidReferences: [],
    removedItems: [],
    relationWarnings: [],
    recommendationFlags: [],
  };
  function content(overrides: Partial<EventContent> = {}): EventContent {
    return {
      ...EMPTY_EVENT_CONTENT,
      summary: { text: "A Lei 15.555 torna obrigatória a educação básica dos 4 aos 17 anos.", sources: ["s"] },
      context: { text: "O projeto foi aprovado pelo Senado antes da sanção.", sources: ["s"] },
      status: { label: "Sancionada", description: "Publicada no Diário Oficial.", asOf: "2026-11-27", sources: ["s"] },
      timeline: [
        { date: "2026-11-04", label: "Aprovação no Senado", sources: ["s"] },
        { date: "2026-11-27", label: "Publicação da Lei 15.555", sources: ["s"] },
      ],
      ...overrides,
    };
  }

  it("aceita uma análise cujos números e datas estão na notícia", () => {
    expect(autoPublishProblems(content(), report, evidence)).toEqual([]);
  });

  it("segura números e datas que a notícia não traz, fato central não confirmado e recomendação", () => {
    const problems = autoPublishProblems(
      content({
        context: { text: "A mudança atinge 47 milhões de estudantes.", sources: ["s"] },
        timeline: [{ date: "2025-11-15", label: "Apresentação do projeto", sources: ["s"] }],
      }),
      { ...report, centralFactSupported: false, recommendationFlags: ["summary: vote em"] },
      evidence,
    );
    expect(problems).toHaveLength(4);
    expect(problems.join(" ")).toMatch(/fato central/);
    expect(problems.join(" ")).toMatch(/recomendação/);
    expect(problems.join(" ")).toMatch(/Números ausentes.*47 milhões/);
    expect(problems.join(" ")).toMatch(/Datas sem respaldo na notícia: 2025-11-15/);
  });
});
