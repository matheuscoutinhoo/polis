import { z } from "zod";
import { formatPartialDate } from "@/lib/format";

// Rites of the Brazilian political process. The content of an event records
// which rite it follows and its current stage (an editorial or AI
// classification, cited like any other claim). The steps that remain, their
// deadlines and their legal basis come from the rules below, never from the
// event itself. Each rule cites a passage (source key + excerpt locator) of an
// approved catalog source; a unit test checks that every passage exists in the
// editorial seed.

export type LegalRef = { key: string; locator: string };

const ref = (key: string, locator: string): LegalRef => ({ key, locator });
const cf = (article: string, locator: string) => ref(`cf88-art${article}`, locator);
const CAMARA_GUIDE = "camara-entenda-processo-legislativo";

const L = {
  conclusive: cf("58", "art. 58, § 2º, I"),
  inquiry: cf("58", "art. 58, § 3º"),
  majority: cf("47", "art. 47"),
  complementary: cf("69", "art. 69"),
  review: cf("65", "art. 65, caput e parágrafo único"),
  sanction: cf("66", "art. 66, caput e § 1º"),
  partialVeto: cf("66", "art. 66, §§ 2º e 3º"),
  vetoSession: cf("66", "art. 66, § 4º"),
  vetoOutcome: cf("66", "art. 66, §§ 5º e 6º"),
  vetoPromulgation: cf("66", "art. 66, § 7º"),
  publication: cf("84", "art. 84, I a V"),
  amendmentVote: cf("60", "art. 60, § 2º"),
  amendmentPromulgation: cf("60", "art. 60, §§ 1º a 3º"),
  amendmentLimits: cf("60", "art. 60, § 4º"),
  decreeForce: cf("62", "art. 62, caput"),
  decreeDeadline: cf("62", "art. 62, §§ 3º e 4º"),
  decreeUrgency: cf("62", "art. 62, § 6º"),
  decreeRite: cf("62", "art. 62, §§ 7º a 9º"),
  decreeReissue: cf("62", "art. 62, § 10"),
  decreeConversion: cf("62", "art. 62, § 12"),
  governor: cf("28", "art. 28, caput"),
  inauguration: cf("57", "art. 57, § 4º"),
  presidentialBallot: cf("77", "art. 77, caput"),
  runoff: cf("77", "art. 77, §§ 2º e 3º"),
  presidentialTerm: cf("82", "art. 82"),
  constitutionalAction: cf("102", "art. 102, caput e I, a"),
  injunction: cf("102", "art. 102, I, p"),
  bindingEffect: cf("102", "art. 102, § 2º"),
  guideSanction: ref(CAMARA_GUIDE, "Passo a passo — sanção e veto"),
  guideConclusive: ref(CAMARA_GUIDE, "Projeto de lei ordinária — Não vão ao Plenário"),
  guidePlenary: ref(CAMARA_GUIDE, "Projeto de lei ordinária — passo 4 (votação no Plenário)"),
  guideReturn: ref(CAMARA_GUIDE, "Projeto de lei ordinária — passo 6 (depois do Plenário)"),
  guideVeto: ref(CAMARA_GUIDE, "Projeto de lei ordinária — passo 7 (veto)"),
  guideDecree: ref(CAMARA_GUIDE, "Medida provisória — passo 1 (publicação)"),
  guideDecreeEnd: ref(CAMARA_GUIDE, "Medida provisória — passo 5 (depois do Plenário)"),
  guideAmendment: ref(CAMARA_GUIDE, "Proposta de emenda à Constituição — passo 4 (votação no Plenário)"),
  vetoQuorum: ref("agsenado-lgla-sancao", "Palavra final"),
  diplomation: ref("camara-eleicoes-2026-glossario-eleitor", "Diplomação"),
} satisfies Record<string, LegalRef>;

/** Deadlines of each election's calendar, when an approved source records them. */
const ELECTORAL_CALENDAR: Record<number, { diplomation: string; source: LegalRef }> = {
  2026: { diplomation: "2026-12-18", source: ref("agsenado-calendario-2026", "Calendário — Dezembro 2026") },
};

export const RITE_KEYS = ["LEI_ORDINARIA", "LEI_COMPLEMENTAR", "PEC", "MEDIDA_PROVISORIA", "ELEICAO_GERAL", "CPI", "SEM_RITO"] as const;
export type Rite = (typeof RITE_KEYS)[number];
export const HOUSE_KEYS = ["CAMARA", "SENADO"] as const;
export type House = (typeof HOUSE_KEYS)[number];
export const FRONT_KEYS = ["VETO", "STF", "REGULAMENTACAO"] as const;
export type Front = (typeof FRONT_KEYS)[number];

type Names = { short: string; the: string; theShort: string; in: string; to: string; toShort: string };

const HOUSE_NAMES: Record<House, Names> = {
  CAMARA: { short: "Câmara", the: "a Câmara dos Deputados", theShort: "a Câmara", in: "na Câmara dos Deputados", to: "à Câmara dos Deputados", toShort: "à Câmara" },
  SENADO: { short: "Senado", the: "o Senado Federal", theShort: "o Senado", in: "no Senado Federal", to: "ao Senado Federal", toShort: "ao Senado" },
};
const generic = (short: string, lower: string): Names => ({ short, the: `a ${lower}`, theShort: `a ${lower}`, in: `na ${lower}`, to: `à ${lower}`, toShort: `à ${lower}` });
const BILL_HOUSES: [Names, Names] = [generic("Casa iniciadora", "Casa iniciadora"), generic("Casa revisora", "Casa revisora")];
const AMENDMENT_HOUSES: [Names, Names] = [generic("Primeira Casa", "primeira Casa"), generic("Segunda Casa", "segunda Casa")];

type Ctx = { first: Names; second: Names; houseKnown: boolean; year: number };
type Dyn<T> = T | ((ctx: Ctx) => T);

function at<T>(value: Dyn<T>, ctx: Ctx): T {
  return typeof value === "function" ? (value as (ctx: Ctx) => T)(ctx) : value;
}

const cap = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

type Branch = { when: string; then: string };

type StepRule = {
  id: string;
  title: Dyn<string>;
  detail: Dyn<string>;
  branches?: Dyn<Branch[]>;
  /** Exact date fixed by the rule (AAAA-MM-DD). */
  date?: (ctx: Ctx) => string | null;
  /** "until": the date is a deadline, not the day the step happens. */
  dateKind?: "on" | "until";
  legal: Dyn<LegalRef[]>;
  /** Dated items of the event timeline that schedule this same step. */
  matches?: RegExp | ((ctx: Ctx) => RegExp | null);
};

type StageRule = {
  key: string;
  /** Name of the stage in the editor and in the AI instructions. */
  name: string;
  label: Dyn<string>;
  hint?: Dyn<string | null>;
  current: Dyn<string>;
  /** Shown among the stages only while it is the current one. */
  optional?: boolean;
  /** The rite ends here: as expected ("done") or without the expected outcome ("stopped"). */
  end?: "done" | "stopped";
  ended?: { text: Dyn<string>; legal: LegalRef[] };
  next: Array<StepRule | { step: StepRule; condition: string }>;
};

type RiteRule = {
  key: Rite;
  name: string;
  about: string;
  legal: LegalRef[];
  notes: Array<{ text: string; legal: LegalRef[] }>;
  usesHouse: boolean;
  usesYear: boolean;
  houses: [Names, Names];
  stages: StageRule[];
};

/** Stage named after a house: "Câmara" with the role as a hint, or the role alone when the house is unknown. */
const houseLabel = (which: "first" | "second") => (ctx: Ctx) => ctx[which].short;
const houseHint = (role: string) => (ctx: Ctx) => (ctx.houseKnown ? role : null);

const ENTERS_INTO_FORCE = /entr(a|ará|ar|ou) em vigor|passa(rá)? a valer|vig[eê]ncia/i;

/** A vote in a named house ("Votação prevista no Plenário do Senado"); unknown houses match nothing. */
const voteIn = (which: "first" | "second") => (ctx: Ctx) =>
  ctx.houseKnown ? new RegExp(`^(?=.*\\b${ctx[which].short}\\b)(?=.*(vot|plen[aá]rio|aprecia|delibera))`, "i") : null;

const SANCTION: StepRule = {
  id: "sancao",
  title: "O presidente da República sanciona ou veta",
  detail:
    "Ele tem 15 dias úteis, contados do recebimento, para decidir. Pode vetar o projeto no todo ou em parte, por inconstitucionalidade ou por contrariedade ao interesse público; o veto parcial só alcança o texto inteiro de um artigo, parágrafo, inciso ou alínea. Se o prazo terminar sem manifestação, o silêncio vale como sanção.",
  branches: [
    { when: "Sanção", then: "o projeto vira lei e é publicado no Diário Oficial da União." },
    { when: "Veto parcial", then: "a parte sancionada vira lei, e os trechos vetados vão à análise do Congresso." },
    { when: "Veto total", then: "o projeto inteiro vai à análise do Congresso." },
  ],
  legal: [L.sanction, L.partialVeto, L.guideSanction, L.guideVeto],
  matches: /san[çc][ãa]o|sancion/i,
};

const PUBLICATION: StepRule = {
  id: "publicacao",
  title: "A lei é publicada e passa a valer",
  detail: "Sancionada, a lei é publicada no Diário Oficial da União e passa a valer na data prevista no próprio texto.",
  legal: [L.publication, L.guideSanction],
  matches: ENTERS_INTO_FORCE,
};

const ENTRY_INTO_FORCE: StepRule = {
  id: "vigencia",
  title: "A lei começa a valer",
  detail: "A lei já foi publicada, mas só passa a valer na data prevista no próprio texto. Até lá, continuam valendo as regras anteriores.",
  legal: [],
  matches: ENTERS_INTO_FORCE,
};

const VETO_REVIEW: StepRule = {
  id: "analise-do-veto",
  title: "O Congresso analisa o veto",
  detail:
    "Deputados e senadores analisam o veto em sessão conjunta, dentro de 30 dias a contar do recebimento. Para derrubá-lo, são necessários 257 votos de deputados e 41 de senadores, a maioria absoluta de cada Casa, contados separadamente. Se o prazo terminar sem votação, o veto passa à ordem do dia da sessão seguinte, e as demais proposições ficam sobrestadas até a votação final.",
  branches: [
    { when: "Veto mantido", then: "o texto vetado fica fora da lei; com veto parcial, a lei fica como está." },
    { when: "Veto derrubado", then: "os trechos vetados passam a integrar a lei e são promulgados pelo presidente da República em até 48 horas ou, se ele não o fizer, pelo presidente do Senado." },
  ],
  legal: [L.vetoSession, L.vetoQuorum, L.vetoOutcome, L.vetoPromulgation, L.guideVeto],
  matches: /veto/i,
};

const IF_VETOED = { step: VETO_REVIEW, condition: "Se houver veto" };

function billRite(key: "LEI_ORDINARIA" | "LEI_COMPLEMENTAR"): RiteRule {
  const complementary = key === "LEI_COMPLEMENTAR";
  const firstHouse: StepRule = {
    id: "casa-iniciadora",
    title: ({ first }) => `${cap(first.the)} conclui a análise`,
    detail: complementary
      ? "Por ser de lei complementar, o projeto só é aprovado com os votos da maioria absoluta dos membros da Casa. Aprovado, segue para a outra Casa, que o revisa."
      : "O projeto passa pelas comissões temáticas. Muitos têm tramitação conclusiva: as comissões decidem sem votação no Plenário, salvo recurso de um décimo dos membros da Casa. No Plenário, a votação exige a presença da maioria absoluta dos membros e a aprovação pela maioria dos votos. Aprovado, o projeto segue para a outra Casa, que o revisa.",
    legal: complementary ? [L.complementary, L.review] : [L.conclusive, L.guideConclusive, L.majority, L.guidePlenary, L.review],
    matches: voteIn("first"),
  };
  const secondHouse: StepRule = {
    id: "casa-revisora",
    title: ({ second }) => `${cap(second.the)} revisa o projeto`,
    detail: complementary
      ? "A Casa revisora discute e vota o projeto em um só turno; por ser de lei complementar, a aprovação exige a maioria absoluta dos membros."
      : "A Casa revisora discute e vota o projeto em um só turno.",
    branches: ({ first }) => [
      { when: "Aprovado sem mudanças", then: "segue para a sanção ou o veto do presidente da República." },
      { when: "Aprovado com mudanças", then: `volta ${first.to}, que analisa apenas as alterações: pode mantê-las ou recuperar o texto original.` },
      { when: "Rejeitado", then: "é arquivado." },
    ],
    legal: complementary ? [L.review, L.complementary, L.guideReturn] : [L.review, L.guideReturn],
    matches: voteIn("second"),
  };
  const backToFirst: StepRule = {
    id: "retorno",
    title: ({ first }) => `${cap(first.the)} analisa as mudanças`,
    detail: ({ second }) =>
      `Como ${second.theShort} mudou o texto, a Casa iniciadora analisa apenas as alterações: pode mantê-las ou recuperar o texto original. Concluída a votação, envia o projeto ao presidente da República.`,
    legal: [L.review, L.guideReturn, L.sanction],
    matches: voteIn("first"),
  };
  const tail = [SANCTION, PUBLICATION, IF_VETOED];
  return {
    key,
    name: complementary ? "Projeto de lei complementar" : "Projeto de lei ordinária",
    about: complementary
      ? "O projeto passa pelas duas Casas do Congresso e só é aprovado com a maioria absoluta dos membros de cada uma. Depois, vai à sanção ou ao veto do presidente da República."
      : "É o caminho comum das leis: o projeto passa pelas duas Casas do Congresso, a que o recebe primeiro e a revisora, e depois vai à sanção ou ao veto do presidente da República.",
    legal: complementary ? [L.complementary, L.review, L.sanction] : [L.review, L.sanction],
    notes: [],
    usesHouse: true,
    usesYear: false,
    houses: BILL_HOUSES,
    stages: [
      { key: "INICIADORA", name: "Em análise na Casa iniciadora", label: houseLabel("first"), hint: houseHint("Casa iniciadora"), current: ({ first }) => `Em análise ${first.in}`, next: [firstHouse, secondHouse, ...tail] },
      { key: "REVISORA", name: "Em análise na Casa revisora", label: houseLabel("second"), hint: houseHint("Casa revisora"), current: ({ second }) => `Em análise ${second.in}, a Casa revisora`, next: [secondHouse, ...tail] },
      {
        key: "RETORNO",
        name: "De volta à Casa iniciadora, para analisar as mudanças",
        label: ({ first }) => `Volta ${first.toShort}`,
        hint: "Análise das mudanças",
        current: ({ first }) => `De volta ${first.to}, que analisa as mudanças`,
        optional: true,
        next: [backToFirst, ...tail],
      },
      { key: "SANCAO", name: "Aguardando sanção ou veto", label: "Sanção ou veto", hint: "Presidente da República", current: "Aguardando sanção ou veto do presidente da República", next: tail },
      { key: "PUBLICADA", name: "Lei publicada, ainda sem vigência", label: "Publicação", hint: "Ainda sem vigência", current: "Lei publicada, mas ainda sem vigência", optional: true, next: [ENTRY_INTO_FORCE] },
      {
        key: "EM_VIGOR",
        name: "Lei em vigor",
        label: "Em vigor",
        current: "Lei em vigor: o processo legislativo terminou",
        end: "done",
        ended: {
          text: "O rito terminou e a lei está em vigor. Daqui em diante, mudanças dependem de novas decisões, como outra lei aprovada pelo Congresso ou um julgamento do STF sobre a validade do texto.",
          legal: [L.constitutionalAction],
        },
        next: [],
      },
      {
        key: "ARQUIVADO",
        name: "Rejeitado ou arquivado",
        label: "Arquivado",
        current: "Projeto rejeitado ou arquivado",
        end: "stopped",
        ended: { text: "O projeto foi rejeitado ou arquivado e não segue mais neste rito.", legal: [L.review] },
        next: [],
      },
    ],
  };
}

const amendmentFirst: StepRule = {
  id: "pec-primeira-casa",
  title: ({ first }) => `${cap(first.the)} vota a proposta em dois turnos`,
  detail: "Em cada turno, a proposta precisa dos votos de três quintos dos membros da Casa (na Câmara, 308 deputados). Aprovada nos dois turnos, segue para a outra Casa.",
  legal: [L.amendmentVote, L.guideAmendment],
};
const amendmentSecond: StepRule = {
  id: "pec-segunda-casa",
  title: ({ second }) => `${cap(second.the)} vota a proposta em dois turnos`,
  detail: "A outra Casa repete o rito: dois turnos de votação, com os votos de três quintos dos membros em cada um.",
  legal: [L.amendmentVote, L.guideAmendment],
};
const amendmentPromulgation: StepRule = {
  id: "pec-promulgacao",
  title: "As Mesas da Câmara e do Senado promulgam a emenda",
  detail: "A emenda não vai à sanção do presidente da República: é promulgada pelas Mesas das duas Casas, com número de ordem, e passa a fazer parte da Constituição.",
  legal: [L.amendmentPromulgation],
  matches: /promulga/i,
};

const decreeCommittee: StepRule = {
  id: "mp-comissao",
  title: "A comissão mista dá o parecer",
  detail: "Uma comissão de deputados e senadores examina a medida e emite parecer antes da votação nos plenários.",
  legal: [L.decreeRite],
};
const decreeHouse: StepRule = {
  id: "mp-camara",
  title: "A Câmara dos Deputados vota a medida",
  detail: "A votação das medidas provisórias começa pela Câmara.",
  legal: [L.decreeRite],
};
const decreeSenate: StepRule = {
  id: "mp-senado",
  title: "O Senado Federal vota a medida",
  detail: "Depois, o Plenário do Senado vota a medida, em sessão separada.",
  branches: [
    { when: "Aprovada sem mudanças", then: "é convertida em lei e promulgada pelo Congresso." },
    { when: "Aprovada com mudanças", then: "vira projeto de lei de conversão e vai à sanção ou ao veto do presidente; até lá, a medida continua valendo integralmente." },
    { when: "Rejeitada ou não votada no prazo", then: "perde a eficácia desde a edição, e o Congresso regula por decreto legislativo as relações jurídicas surgidas enquanto ela valeu." },
  ],
  legal: [L.decreeRite, L.guideDecreeEnd, L.decreeConversion, L.decreeDeadline],
};
const decreeSanction: StepRule = {
  id: "mp-sancao",
  title: "O presidente sanciona ou veta o projeto de lei de conversão",
  detail: "Ele tem 15 dias úteis, contados do recebimento, para decidir; até lá, a medida continua valendo integralmente. Se o prazo terminar sem manifestação, o silêncio vale como sanção.",
  legal: [L.decreeConversion, L.sanction, L.partialVeto, L.guideDecreeEnd],
  matches: /san[çc][ãa]o|sancion/i,
};

/** First and last Sundays of a month (AAAA-MM-DD). */
export function sundaysOf(year: number, month: number): { first: string; last: string } {
  const firstWeekday = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const first = 1 + ((7 - firstWeekday) % 7);
  const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const last = first + Math.floor((days - first) / 7) * 7;
  const iso = (day: number) => `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  return { first: iso(first), last: iso(last) };
}

// The inauguration on 5 and 6 January applies from the 2026 election on; earlier terms began on 1 January.
const NEW_INAUGURATION_FROM = 2026;

const ballotFirst: StepRule = {
  id: "primeiro-turno",
  title: "Primeiro turno",
  date: ({ year }) => sundaysOf(year, 10).first,
  detail: "Presidente e governadores só se elegem no primeiro turno com a maioria absoluta dos votos, sem contar brancos e nulos.",
  legal: [L.presidentialBallot, L.runoff, L.governor],
  matches: /primeiro turno|1º turno/i,
};
const ballotSecond: StepRule = {
  id: "segundo-turno",
  title: "Segundo turno, onde houver",
  date: ({ year }) => sundaysOf(year, 10).last,
  detail: "Se nenhum candidato a presidente ou a governador alcançar a maioria absoluta, os dois mais votados disputam o segundo turno, e vence quem obtiver a maioria dos votos válidos.",
  legal: [L.presidentialBallot, L.runoff, L.governor],
  matches: /segundo turno|2º turno/i,
};
const diplomation: StepRule = {
  id: "diplomacao",
  title: "Diplomação dos eleitos",
  date: ({ year }) => ELECTORAL_CALENDAR[year]?.diplomation ?? null,
  dateKind: "until",
  detail: "A Justiça Eleitoral entrega os diplomas: o ato oficial que atesta que cada candidato foi eleito e está apto a tomar posse. O prazo final é fixado no calendário eleitoral.",
  legal: ({ year }) => [L.diplomation, ...(ELECTORAL_CALENDAR[year] ? [ELECTORAL_CALENDAR[year].source] : [])],
  matches: /diploma/i,
};
const presidentInauguration: StepRule = {
  id: "posse-presidente",
  title: "Posse do presidente e do vice-presidente da República",
  date: ({ year }) => (year >= NEW_INAUGURATION_FROM ? `${year + 1}-01-05` : null),
  detail: "O mandato presidencial, de quatro anos, começa em 5 de janeiro do ano seguinte ao da eleição.",
  legal: [L.presidentialTerm],
  matches: /posse.{0,40}presiden|presiden.{0,40}posse/i,
};
const governorInauguration: StepRule = {
  id: "posse-governadores",
  title: "Posse dos governadores e vice-governadores",
  date: ({ year }) => (year >= NEW_INAUGURATION_FROM ? `${year + 1}-01-06` : null),
  detail: "Os governadores eleitos tomam posse em 6 de janeiro do ano seguinte ao da eleição, para mandato de quatro anos.",
  legal: [L.governor],
  matches: /posse.{0,40}governador|governador.{0,40}posse/i,
};
const congressInauguration: StepRule = {
  id: "posse-congresso",
  title: "Posse de senadores e deputados federais",
  date: ({ year }) => `${year + 1}-02-01`,
  detail: "A partir de 1º de fevereiro do primeiro ano da legislatura, Câmara e Senado fazem sessões preparatórias para dar posse aos eleitos e eleger as Mesas de cada Casa.",
  legal: [L.inauguration],
  matches: /posse.{0,60}(senador|deputad)|(senador|deputad).{0,60}posse/i,
};
const inaugurations = [presidentInauguration, governorInauguration, congressInauguration];

const inquiryWork: StepRule = {
  id: "cpi-investigacao",
  title: "A CPI investiga até o fim do prazo",
  detail: "A comissão apura o fato determinado que motivou sua criação, dentro do prazo fixado, com poderes de investigação próprios das autoridades judiciais.",
  legal: [L.inquiry],
};
const inquiryConclusions: StepRule = {
  id: "cpi-conclusoes",
  title: "As conclusões vão ao Ministério Público, se for o caso",
  detail: "A CPI não aplica punições. Se for o caso, suas conclusões são encaminhadas ao Ministério Público, que pode promover a responsabilidade civil ou criminal dos envolvidos.",
  legal: [L.inquiry],
};

const RITES: Record<Rite, RiteRule> = {
  LEI_ORDINARIA: billRite("LEI_ORDINARIA"),
  LEI_COMPLEMENTAR: billRite("LEI_COMPLEMENTAR"),
  PEC: {
    key: "PEC",
    name: "Proposta de emenda à Constituição",
    about: "Mudar a Constituição exige mais do que uma lei: dois turnos de votação em cada Casa do Congresso, com três quintos dos votos, e não há sanção nem veto do presidente.",
    legal: [L.amendmentVote, L.amendmentPromulgation],
    notes: [
      {
        text: "Não pode ser votada proposta tendente a abolir a forma federativa de Estado; o voto direto, secreto, universal e periódico; a separação dos Poderes; e os direitos e garantias individuais. A Constituição também não pode ser emendada durante intervenção federal, estado de defesa ou estado de sítio.",
        legal: [L.amendmentLimits, L.amendmentPromulgation],
      },
    ],
    usesHouse: true,
    usesYear: false,
    houses: AMENDMENT_HOUSES,
    stages: [
      { key: "PRIMEIRA_CASA", name: "Em votação na primeira Casa", label: houseLabel("first"), hint: "2 turnos, 3/5 dos votos", current: ({ first }) => `Em análise ${first.in}`, next: [amendmentFirst, amendmentSecond, amendmentPromulgation] },
      { key: "SEGUNDA_CASA", name: "Em votação na segunda Casa", label: houseLabel("second"), hint: "2 turnos, 3/5 dos votos", current: ({ second }) => `Em análise ${second.in}`, next: [amendmentSecond, amendmentPromulgation] },
      { key: "PROMULGACAO", name: "Aprovada; aguarda promulgação", label: "Promulgação", hint: "Mesas da Câmara e do Senado", current: "Aprovada nas duas Casas; aguarda a promulgação", next: [amendmentPromulgation] },
      {
        key: "PROMULGADA",
        name: "Emenda promulgada",
        label: "Na Constituição",
        current: "Emenda promulgada",
        end: "done",
        ended: { text: "A emenda foi promulgada e já faz parte da Constituição.", legal: [L.amendmentPromulgation] },
        next: [],
      },
      {
        key: "ARQUIVADA",
        name: "Rejeitada ou arquivada",
        label: "Arquivada",
        current: "Proposta rejeitada ou arquivada",
        end: "stopped",
        ended: { text: "A proposta foi rejeitada ou arquivada e não segue mais neste rito.", legal: [] },
        next: [],
      },
    ],
  },
  MEDIDA_PROVISORIA: {
    key: "MEDIDA_PROVISORIA",
    name: "Medida provisória",
    about: "O presidente da República edita a medida, que vale como lei desde a publicação. Para continuar valendo, ela precisa ser aprovada pela Câmara e pelo Senado dentro do prazo.",
    legal: [L.decreeForce, L.guideDecree],
    notes: [
      {
        text: "Prazo: a medida perde a eficácia se não for convertida em lei em 60 dias, prorrogáveis uma vez por mais 60, sem contar o recesso do Congresso. Se não for votada em 45 dias, entra em regime de urgência e tranca a pauta da Casa em que estiver.",
        legal: [L.decreeDeadline, L.decreeRite, L.decreeUrgency, L.guideDecree],
      },
    ],
    usesHouse: false,
    usesYear: false,
    houses: BILL_HOUSES,
    stages: [
      { key: "COMISSAO_MISTA", name: "Em análise na comissão mista", label: "Comissão mista", hint: "Deputados e senadores", current: "Em vigor e em análise na comissão mista", next: [decreeCommittee, decreeHouse, decreeSenate] },
      { key: "CAMARA", name: "Em votação na Câmara", label: "Câmara", current: "Em vigor e em votação na Câmara dos Deputados", next: [decreeHouse, decreeSenate] },
      { key: "SENADO", name: "Em votação no Senado", label: "Senado", current: "Em vigor e em votação no Senado Federal", next: [decreeSenate] },
      { key: "SANCAO", name: "Projeto de lei de conversão aguardando sanção", label: "Sanção ou veto", hint: "Lei de conversão", current: "Projeto de lei de conversão aguardando sanção ou veto", optional: true, next: [decreeSanction, IF_VETOED] },
      {
        key: "CONVERTIDA",
        name: "Convertida em lei",
        label: "Lei",
        current: "Convertida em lei",
        end: "done",
        ended: { text: "A medida provisória foi convertida em lei, e o rito terminou.", legal: [L.guideDecreeEnd] },
        next: [],
      },
      {
        key: "SEM_EFICACIA",
        name: "Rejeitada ou sem eficácia por falta de votação",
        label: "Sem validade",
        current: "A medida perdeu a eficácia",
        end: "stopped",
        ended: { text: "A medida perdeu a eficácia, por rejeição ou por falta de votação no prazo, e não pode ser reeditada na mesma sessão legislativa.", legal: [L.decreeDeadline, L.decreeReissue] },
        next: [],
      },
    ],
  },
  ELEICAO_GERAL: {
    key: "ELEICAO_GERAL",
    name: "Eleições gerais",
    about: "Depois da votação, a Justiça Eleitoral diploma os eleitos, que então tomam posse nas datas fixadas pela Constituição.",
    legal: [L.presidentialBallot, L.diplomation, L.presidentialTerm],
    notes: [],
    usesHouse: false,
    usesYear: true,
    houses: BILL_HOUSES,
    stages: [
      { key: "CAMPANHA", name: "Campanha eleitoral", label: "Campanha", current: "Campanha eleitoral em andamento", next: [ballotFirst, ballotSecond, diplomation, ...inaugurations] },
      { key: "PRIMEIRO_TURNO", name: "Votação do primeiro turno", label: "1º turno", hint: ({ year }) => formatShort(sundaysOf(year, 10).first), current: "Votação do primeiro turno", next: [ballotFirst, ballotSecond, diplomation, ...inaugurations] },
      { key: "SEGUNDO_TURNO", name: "Votação do segundo turno", label: "2º turno", hint: ({ year }) => formatShort(sundaysOf(year, 10).last), current: "Votação do segundo turno", next: [ballotSecond, diplomation, ...inaugurations] },
      { key: "DIPLOMACAO", name: "Votação concluída; aguarda a diplomação", label: "Diplomação", hint: "Justiça Eleitoral", current: "Votação concluída; aguarda a diplomação dos eleitos", next: [diplomation, ...inaugurations] },
      { key: "POSSE", name: "Eleitos diplomados; aguardam a posse", label: "Posse", current: "Eleitos diplomados; aguardam a posse", next: inaugurations },
      {
        key: "CONCLUIDA",
        name: "Eleitos empossados",
        label: "Mandatos",
        current: "Eleitos empossados",
        end: "done",
        ended: {
          text: ({ year }) => `Os eleitos tomaram posse. A próxima eleição geral está prevista para ${formatPartialDate(sundaysOf(year + 4, 10).first)}, já que os mandatos de presidente e de governador duram quatro anos.`,
          legal: [L.presidentialBallot, L.presidentialTerm, L.governor],
        },
        next: [],
      },
    ],
  },
  CPI: {
    key: "CPI",
    name: "Comissão parlamentar de inquérito",
    about: "A CPI investiga um fato determinado, por prazo certo, com poderes de investigação próprios das autoridades judiciais. Ela é criada a pedido de um terço dos membros da Casa.",
    legal: [L.inquiry],
    notes: [],
    usesHouse: false,
    usesYear: false,
    houses: BILL_HOUSES,
    stages: [
      { key: "INVESTIGACAO", name: "CPI em funcionamento", label: "Investigação", current: "CPI em funcionamento", next: [inquiryWork, inquiryConclusions] },
      { key: "RELATORIO", name: "Relatório final em análise", label: "Relatório final", current: "Relatório final em análise", next: [inquiryConclusions] },
      {
        key: "CONCLUIDA",
        name: "CPI encerrada",
        label: "Conclusões",
        current: "CPI encerrada",
        end: "done",
        ended: { text: "A CPI encerrou os trabalhos. Se as conclusões foram enviadas ao Ministério Público, cabe a ele decidir se promove a responsabilidade dos envolvidos.", legal: [L.inquiry] },
        next: [],
      },
    ],
  },
  SEM_RITO: {
    key: "SEM_RITO",
    name: "Sem rito fixo",
    about: "",
    legal: [],
    notes: [],
    usesHouse: false,
    usesYear: false,
    houses: BILL_HOUSES,
    stages: [],
  },
};

const FRONTS: Record<Front, { name: string; title: string; steps: StepRule[]; open: { text: string; legal: LegalRef[] } | null }> = {
  VETO: { name: "Veto aguardando análise do Congresso", title: "Veto em análise no Congresso", steps: [VETO_REVIEW], open: null },
  STF: {
    name: "Ações em andamento no STF",
    title: "Ações no Supremo Tribunal Federal",
    steps: [],
    open: {
      text: "Não há prazo fixo para o julgamento. Enquanto as ações tramitam, o STF pode decidir pedidos de medida cautelar; a decisão definitiva de mérito vale para todos e vincula os demais órgãos do Judiciário e a administração pública.",
      legal: [L.constitutionalAction, L.injunction, L.bindingEffect],
    },
  },
  REGULAMENTACAO: {
    name: "Regulamentação pendente",
    title: "Regulamentação pelo Executivo",
    steps: [],
    open: {
      text: "A Constituição não fixa um prazo geral: cabe ao presidente da República expedir decretos e regulamentos para a fiel execução das leis. A própria lei pode fixar um prazo para isso.",
      legal: [L.publication],
    },
  },
};

const NO_FIXED_RITE =
  "Este acontecimento não segue um rito com etapas e prazos fixos, como os de um projeto de lei ou de uma eleição. É o caso, por exemplo, de decisões judiciais sem data de julgamento, atos do governo e anúncios. Por isso, a Polis não aponta próximos passos exatos.";
const UNCLASSIFIED = "A análise ainda não indica em que etapa de um rito este acontecimento está. Por isso, a Polis não aponta próximos passos exatos.";

export const eventProcedureSchema = z
  .object({
    rite: z.enum(RITE_KEYS),
    stage: z.string().trim().max(40).default(""),
    house: z.enum(HOUSE_KEYS).nullable().default(null),
    year: z.number().int().min(1990).max(2100).nullable().default(null),
    pending: z.array(z.enum(FRONT_KEYS)).max(FRONT_KEYS.length).default([]),
    sources: z.array(z.string().min(1).max(120)).max(12).default([]),
  })
  .superRefine((value, ctx) => {
    const rite = RITES[value.rite];
    const valid = rite.stages.length === 0 ? value.stage === "" : rite.stages.some((stage) => stage.key === value.stage);
    if (!valid) ctx.addIssue({ code: "custom", path: ["stage"], message: `Etapa inválida para o rito “${rite.name}”.` });
    if (new Set(value.pending).size !== value.pending.length) ctx.addIssue({ code: "custom", path: ["pending"], message: "Frente em aberto repetida." });
  });

export type EventProcedure = z.infer<typeof eventProcedureSchema>;

/** Rites and stages for the editor and the AI instructions. */
export const RITE_OPTIONS = RITE_KEYS.map((key) => {
  const rite = RITES[key];
  return { key, name: rite.name, usesHouse: rite.usesHouse, usesYear: rite.usesYear, stages: rite.stages.map((stage) => ({ key: stage.key, name: stage.name })) };
});

export const FRONT_OPTIONS = FRONT_KEYS.map((key) => ({ key, name: FRONTS[key].name }));

/** Every stage key, plus the placeholder used when there is no fixed rite. */
export const STAGE_KEYS: [string, ...string[]] = ["NENHUMA", ...new Set(RITE_KEYS.flatMap((key) => RITES[key].stages.map((stage) => stage.key)))];

/** Every passage the rules can cite, to check it against the catalog. */
export function allLegalRefs(): LegalRef[] {
  return [...Object.values(L), ...Object.values(ELECTORAL_CALENDAR).map((entry) => entry.source)];
}

type TimelineEntry = { date: string; label: string; sources: string[] };

export type ProcessStep = {
  id: string;
  title: string;
  detail: string;
  branches: Branch[];
  /** "Se houver veto": the step happens only in one outcome of the previous one. */
  condition: string | null;
  date: string | null;
  dateKind: "on" | "until";
  /** Sources of the event timeline that schedule this step. */
  sources: string[];
  /** The date passed after the analysis was last updated. */
  overdue: boolean;
  legal: LegalRef[];
};

export type ProcessView = {
  /** The analysis says which rite the event follows (SEM_RITO included). */
  classified: boolean;
  rite: { key: Rite; name: string; about: string; legal: LegalRef[]; notes: Array<{ text: string; legal: LegalRef[] }> } | null;
  stages: Array<{ key: string; label: string; hint: string | null; state: "done" | "current" | "upcoming" }>;
  current: { text: string; end: "done" | "stopped" | null; sources: string[] } | null;
  /** Documented stages up to the reference date of the analysis. */
  past: TimelineEntry[];
  next: ProcessStep[];
  /** Dated items after the reference date that no step of the rite describes. */
  scheduled: Array<TimelineEntry & { overdue: boolean }>;
  fronts: Array<{ key: Front; title: string; steps: ProcessStep[]; open: { text: string; legal: LegalRef[] } | null }>;
  /** Why there is no exact next step: the rite ended, or the event follows no fixed rite. */
  closing: { kind: "done" | "stopped" | "none"; text: string; legal: LegalRef[] } | null;
};

/** Whether a (possibly partial) date is over on `today`: "2027-02" only after February. */
export function isOver(date: string, today: string): boolean {
  return today.slice(0, date.length) > date;
}

function formatShort(date: string): string {
  const [year, month, day] = date.split("-").map(Number);
  const months = ["jan.", "fev.", "mar.", "abr.", "maio", "jun.", "jul.", "ago.", "set.", "out.", "nov.", "dez."];
  return `${day} ${months[month - 1]} ${year}`;
}

/**
 * Where an event is in its rite and what comes next. The timeline is split at
 * the reference date of the analysis (`asOf`): earlier items are documented
 * stages; later ones are scheduled and, when they describe a step of the rite,
 * give it its date and sources. `today` (AAAA-MM-DD, Brasília) marks dates that
 * passed since the last update.
 */
export function describeProcess({
  procedure,
  timeline,
  asOf,
  today,
  eventYear,
}: {
  procedure: EventProcedure | null;
  timeline: TimelineEntry[];
  asOf: string;
  today: string;
  eventYear: number;
}): ProcessView {
  const reference = asOf || today;
  const indexed = timeline.map((item, index) => ({ ...item, index }));
  const past = indexed.filter((item) => !item.date || item.date <= reference).map(({ date, label, sources }) => ({ date, label, sources }));
  const upcoming = indexed.filter((item) => item.date && item.date > reference).sort((a, b) => a.date.localeCompare(b.date) || a.index - b.index);
  const used = new Set<number>();

  const rite = procedure ? RITES[procedure.rite] : null;
  const ctx: Ctx = {
    ...(procedure?.house ? { first: HOUSE_NAMES[procedure.house], second: HOUSE_NAMES[procedure.house === "CAMARA" ? "SENADO" : "CAMARA"] } : { first: (rite?.houses ?? BILL_HOUSES)[0], second: (rite?.houses ?? BILL_HOUSES)[1] }),
    houseKnown: Boolean(procedure?.house),
    year: procedure?.year ?? eventYear,
  };

  const resolve = (rule: StepRule, condition: string | null): ProcessStep => {
    const ruleDate = rule.date ? rule.date(ctx) : null;
    const pattern = typeof rule.matches === "function" ? rule.matches(ctx) : (rule.matches ?? null);
    const match = pattern ? upcoming.find((item) => !used.has(item.index) && pattern.test(item.label) && (!ruleDate || item.date === ruleDate)) : undefined;
    if (match) used.add(match.index);
    const date = ruleDate ?? match?.date ?? null;
    return {
      id: rule.id,
      title: at(rule.title, ctx),
      detail: at(rule.detail, ctx),
      branches: rule.branches ? at(rule.branches, ctx) : [],
      condition,
      date,
      dateKind: rule.dateKind ?? "on",
      sources: match?.sources ?? [],
      overdue: date ? isOver(date, today) : false,
      legal: at(rule.legal, ctx),
    };
  };

  const stage = rite?.stages.find((s) => s.key === procedure?.stage) ?? null;
  const shown = !rite || !stage ? [] : stage.end === "stopped" ? [stage] : rite.stages.filter((s) => s.end !== "stopped" && (!s.optional || s.key === stage.key));
  const currentIndex = shown.findIndex((s) => s.key === stage?.key);
  const next = stage ? stage.next.map((entry) => ("step" in entry ? resolve(entry.step, entry.condition) : resolve(entry, null))) : [];
  const fronts = (procedure?.pending ?? []).map((key) => ({ key, title: FRONTS[key].title, steps: FRONTS[key].steps.map((step) => resolve(step, null)), open: FRONTS[key].open }));

  let closing: ProcessView["closing"] = null;
  if (stage?.end && stage.ended) closing = { kind: stage.end, text: at(stage.ended.text, ctx), legal: stage.ended.legal };
  else if (!procedure) closing = { kind: "none", text: UNCLASSIFIED, legal: [] };
  else if (!stage) closing = { kind: "none", text: NO_FIXED_RITE, legal: [] };

  return {
    classified: procedure !== null,
    rite: rite && rite.stages.length ? { key: rite.key, name: rite.name, about: rite.about, legal: rite.legal, notes: rite.notes } : null,
    stages: shown.map((s, index) => ({ key: s.key, label: at(s.label, ctx), hint: s.hint ? at(s.hint, ctx) : null, state: index < currentIndex ? "done" : index === currentIndex ? "current" : "upcoming" })),
    current: stage ? { text: at(stage.current, ctx), end: stage.end ?? null, sources: procedure?.sources ?? [] } : null,
    past,
    next,
    scheduled: upcoming.filter((item) => !used.has(item.index)).map(({ date, label, sources }) => ({ date, label, sources, overdue: isOver(date, today) })),
    fronts,
    closing,
  };
}

/** Passages cited in a view, to load them from the catalog. */
export function legalRefsOf(view: ProcessView): LegalRef[] {
  const steps = [...view.next, ...view.fronts.flatMap((front) => front.steps)];
  return [
    ...(view.rite?.legal ?? []),
    ...(view.rite?.notes.flatMap((note) => note.legal) ?? []),
    ...steps.flatMap((step) => step.legal),
    ...view.fronts.flatMap((front) => front.open?.legal ?? []),
    ...(view.closing?.legal ?? []),
  ];
}

/** Text for the AI instructions: each rite with its stages, generated from the rules. */
export function procedureGuide(): string {
  return RITE_OPTIONS.filter((rite) => rite.stages.length)
    .map((rite) => `  - ${rite.key} (${rite.name}): ${rite.stages.map((stage) => `${stage.key} = ${stage.name}`).join("; ")}.`)
    .join("\n");
}
