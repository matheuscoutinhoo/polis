// When lessons are split into more specific ones, events already in the database
// keep their links (the seed preserves them on deploy, because the editorial team
// may have edited them). Each move below re-points one link or one concept of a
// seeded event to the lesson that now explains it, and only while the link still
// points to the old lesson, so editorial changes are kept. Additions create a link
// that the event does not have yet.

export type EventLessonMove =
  | { event: string; kind: "link"; from: string; to: string }
  | { event: string; kind: "add-link"; to: string; relation: string }
  | { event: string; kind: "concept"; term: string; from: string; to: string };

/** Segmentation of the lessons into concepts (2026-11-30). */
export const EVENT_LESSON_MOVES: EventLessonMove[] = [
  { event: "eleicoes-gerais-2026", kind: "link", from: "como-o-brasil-se-organiza/os-tres-poderes", to: "como-o-brasil-se-organiza/poder-judiciario" },
  { event: "eleicoes-gerais-2026", kind: "concept", term: "Reclamação e decisão liminar", from: "como-o-brasil-se-organiza/os-tres-poderes", to: "como-o-brasil-se-organiza/poder-judiciario" },

  {
    event: "lei-15270-ir-isencao-ate-5-mil",
    kind: "add-link",
    to: "economia-no-debate-publico/capacidade-contributiva-e-progressividade",
    relation: "A lição explica a capacidade contributiva e a progressividade dos impostos e acompanha a Lei 15.270/2025 como caso real.",
  },
  {
    event: "lei-15270-ir-isencao-ate-5-mil",
    kind: "concept",
    term: "Tributação progressiva",
    from: "economia-no-debate-publico/orcamento-tributos-e-divida",
    to: "economia-no-debate-publico/capacidade-contributiva-e-progressividade",
  },
  { event: "lei-15270-ir-isencao-ate-5-mil", kind: "concept", term: "Sanção e veto", from: "leis-eleicoes-e-partidos/como-uma-lei-e-feita", to: "leis-eleicoes-e-partidos/sancao-veto-e-promulgacao" },
  {
    event: "lei-15270-ir-isencao-ate-5-mil",
    kind: "concept",
    term: "Ação direta de inconstitucionalidade (ADI)",
    from: "como-o-brasil-se-organiza/os-tres-poderes",
    to: "como-o-brasil-se-organiza/poder-judiciario",
  },

  { event: "lei-15211-eca-digital", kind: "link", from: "fundamentos-da-politica/democracia-cidadania-e-direitos", to: "fundamentos-da-politica/constituicao-e-direitos-fundamentais" },
  { event: "lei-15211-eca-digital", kind: "link", from: "como-o-brasil-se-organiza/os-tres-poderes", to: "como-o-brasil-se-organiza/poder-executivo" },
  { event: "lei-15211-eca-digital", kind: "concept", term: "Veto parcial", from: "leis-eleicoes-e-partidos/como-uma-lei-e-feita", to: "leis-eleicoes-e-partidos/sancao-veto-e-promulgacao" },
  {
    event: "lei-15211-eca-digital",
    kind: "concept",
    term: "Medida provisória (MP)",
    from: "leis-eleicoes-e-partidos/como-uma-lei-e-feita",
    to: "leis-eleicoes-e-partidos/medidas-provisorias-e-emendas-constitucionais",
  },
  { event: "lei-15211-eca-digital", kind: "concept", term: "Agência reguladora", from: "como-o-brasil-se-organiza/os-tres-poderes", to: "como-o-brasil-se-organiza/poder-executivo" },
  {
    event: "lei-15211-eca-digital",
    kind: "concept",
    term: "Direitos fundamentais no ambiente digital",
    from: "fundamentos-da-politica/democracia-cidadania-e-direitos",
    to: "fundamentos-da-politica/constituicao-e-direitos-fundamentais",
  },

  { event: "lei-15190-licenciamento-ambiental-vetos", kind: "link", from: "leis-eleicoes-e-partidos/como-uma-lei-e-feita", to: "leis-eleicoes-e-partidos/sancao-veto-e-promulgacao" },
  {
    event: "lei-15190-licenciamento-ambiental-vetos",
    kind: "link",
    from: "como-o-brasil-se-organiza/uniao-estados-e-municipios",
    to: "como-o-brasil-se-organiza/competencias-e-descentralizacao",
  },
  {
    event: "lei-15190-licenciamento-ambiental-vetos",
    kind: "concept",
    term: "Veto parcial e derrubada de veto",
    from: "leis-eleicoes-e-partidos/como-uma-lei-e-feita",
    to: "leis-eleicoes-e-partidos/sancao-veto-e-promulgacao",
  },
  {
    event: "lei-15190-licenciamento-ambiental-vetos",
    kind: "concept",
    term: "Competências dos entes federativos",
    from: "como-o-brasil-se-organiza/uniao-estados-e-municipios",
    to: "como-o-brasil-se-organiza/competencias-e-descentralizacao",
  },

  { event: "lei-15100-celulares-escolas", kind: "concept", term: "Regulamentação por decreto", from: "como-o-brasil-se-organiza/os-tres-poderes", to: "como-o-brasil-se-organiza/poder-executivo" },
];
