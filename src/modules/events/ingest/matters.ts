import { db } from "@/lib/db";
import { eventContentSchema, type EventContent } from "../content";
import { extractIdentifiers, FINAL_VOTE, matterNumbers, normalize, SAME_STORY_SIMILARITY, titleSimilarity, withoutContextElections } from "./select";

// Every event is about a matter: a bill, a law, a veto, a constitutional case
// or an election, recognized by its identifiers ("PL 1087/2025", "LEI 15270",
// "VET 32/2025", "ADI 7912", "ELEICOES 2026"). A news item about a matter the
// site already covers is either the same decision reported again (by the other
// agency, a day later), an earlier stage read after a later one (left out), or
// a new stage of it, which is published as a new event linked to the previous
// one. Earlier posts are not rewritten: each keeps the situation on its own
// date and points to the latest update.

export const AUTOMATIC_REVIEWER = "Busca automática";

export type House = "CAMARA" | "SENADO";

const DAY_MS = 24 * 60 * 60 * 1000;
/** The same decision about the same matter, reported within these days, is the same story. */
export const DUPLICATE_WINDOW_DAYS = 4;
/** Similar headlines mean the same story only within these days. */
export const SIMILARITY_WINDOW_DAYS = 10;
/** Decision that the headline does not make clear. */
export const OTHER_DECISION = "outra";

const COMMITTEE = "comiss(?:ao|oes)|cae|cas|ccj\\w*|cdh|cre|cma|cmo|cct|ce|ci|cra|csp|cdr|cft|ctfc|cpi|cpmi";

// Checked in order: the first rule that matches names the decision of the headline.
const DECISIONS: Array<[string, RegExp]> = [
  ["analise-de-veto", /\b(derrub\w*|mant(em|eve|ido|idos|ida|idas)|rejeit\w*|analis\w*|aprecia\w*)\b.{0,40}\bvetos?\b|\bvetos?\b.{0,40}\b(derrubad\w*|mantid\w*|rejeitad\w*)\b/],
  ["sancao", /\bsancion\w*/],
  ["veto", /\b(veta|vetam|vetou|vetad[ao]s?|vetos?)\b/],
  ["promulgacao", /\bpromulg\w*/],
  ["diplomacao", /\bdiplomacao\b|\bdiplomad[oa]s?\b|\b(tse|tre|justica eleitoral)\b.{0,40}\bdiplom\w*|\bdiplom\w*.{0,40}\b(eleit[oa]s?|tse|tre)\b/],
  // "Posse de armas" is not taking office.
  ["posse", /\b(toma|tomam|tomou|tomaram) posse\b|\bempossad\w*|\bcerimonia de posse\b|\bposse d[oa]s? (presidente|governador\w*|eleit\w*|deputad\w*|senador\w*|prefeit\w*|vereador\w*)\b/],
  ["sessao-conjunta", /\bcongresso\b.{0,40}\b(aprova|aprovam|aprovou|rejeita|rejeitam|conclui)\b/],
  ["comissao", new RegExp(`\\b(${COMMITTEE})\\b.{0,40}\\b(aprova|aprovam|aprovou|rejeita|rejeitam|conclui)\\b|\\b(aprovad[ao]s?|rejeitad[ao]s?) (na|no|pela|pelo|em) (${COMMITTEE})\\b`)],
  ["plenario", /\b(plenario|camara|senado|deputados|senadores)\b.{0,40}\b(aprova|aprovam|aprovou|rejeita|rejeitam|conclui|concluem)\b/],
  ["vigencia", /\b(entra|entram|entrou|entraram) em vigor\b|\b(passa|passam|passou|comeca|comecam|comecou) a valer\b/],
  ["judicial", /\b(stf|supremo|tse|stj|tst|tribunal|tribunais)\b/],
  // "Nova lei garante..." and "Lei 15.555 amplia...": the agencies' way of reporting a sanctioned law.
  ["sancao", /^lei\b|\bnova lei\b|\blei\b.{0,80}\bpublicad[ao]\b/],
  ["plenario", /\b(aprovad[ao]s?|rejeitad[ao]s?)\b/],
];

function houseIn(title: string, fallback: House | null): string {
  const camara = title.search(/\b(camara|deputad[oa]s?)\b/);
  const senado = title.search(/\b(senado|senador\w*)\b/);
  if (camara >= 0 && (senado < 0 || camara < senado)) return "camara";
  if (senado >= 0) return "senado";
  return fallback ? fallback.toLowerCase() : "?";
}

/**
 * The decision a headline reports, so that the other agency's report of the
 * same decision is recognized and a later stage is not: "plenario-senado",
 * "comissao-camara", "sancao", "veto", "analise-de-veto", "posse-presidente"...
 * Votes are told apart by house: the one named in the headline or, failing
 * that, the house of the agency that published it.
 */
export function decisionKind(title: string, house: House | null): string {
  const normalized = normalize(title);
  // "Texto segue para promulgação", "vai à sanção": the final vote, reported before the promulgation or sanction it announces.
  const finalVote = FINAL_VOTE.test(normalized);
  const t = finalVote ? normalized.replace(FINAL_VOTE, " ") : normalized;
  const kind = DECISIONS.find(([, pattern]) => pattern.test(t))?.[0] ?? (finalVote ? "plenario" : OTHER_DECISION);
  if (kind === "comissao" || kind === "plenario") return `${kind}-${houseIn(t, house)}`;
  if (kind === "posse") {
    const office = /presiden/.test(t)
      ? "presidente"
      : /governador/.test(t)
        ? "governadores"
        : /(deputad|senador|parlamentar|congresso|legislatura|camara|senado)/.test(t)
          ? "congresso"
          : /(prefeit|vereador)/.test(t)
            ? "municipios"
            : "";
    return office ? `posse-${office}` : kind;
  }
  return kind;
}

/**
 * Identifiers of an event: those of its title and summary (as for a news item)
 * plus the bills, vetoes and constitutional cases named in its documented
 * stages and current situation, which belong to the same matter. Laws and
 * elections named there are context, not the matter.
 */
export function eventIdentifiers(title: string, content: EventContent | null, referenceYear: number): string[] {
  const ids = new Set(extractIdentifiers(title, content ? [content.summary.text, content.context.text] : [], referenceYear));
  if (content) {
    const steps = normalize([...content.timeline.map((t) => t.label), content.status.label, content.status.description].join(" | "));
    for (const id of matterNumbers(steps, referenceYear)) ids.add(id);
  }
  return withoutContextElections(ids).sort();
}

export type KnownMatter = {
  id: string;
  slug: string;
  title: string;
  status: string;
  /** Date of the event (ms); automatic events are dated at noon UTC of the day of the news. */
  date: number;
  /** When the site created the event (ms). */
  createdAt: number;
  /** Publication time of the news the event came from (ms), when known: events created by the current search. */
  newsAt: number | null;
  identifiers: string[];
  kind: string;
};

/** A news item, as compared with the events the site has. */
export type MatterNews = {
  title: string;
  identifiers: string[];
  kind: string;
  /** Publication time (ms). */
  at: number;
  /** Day of publication in the site's time zone (YYYY-MM-DD). */
  day: string;
};

export type MatterRelation = { relation: "duplicate" | "superseded" | "update"; event: KnownMatter };

// A sanction with partial vetoes is one act: one agency reports "sanciona", the other "veta trecho".
const decisionFamily = (kind: string) => (kind === "veto" ? "sancao" : kind);

// Usual order of the stages of a matter, to tell which came first on the same day when the hour of an event is unknown.
const STAGE_ORDER: Array<[string, number]> = [
  ["comissao", 1],
  ["diplomacao", 1],
  ["plenario", 2],
  ["sessao-conjunta", 2],
  ["posse", 2],
  ["sancao", 3],
  ["veto", 3],
  ["promulgacao", 3],
  ["analise-de-veto", 4],
  ["vigencia", 5],
];

function stageOrder(kind: string): number | null {
  return STAGE_ORDER.find(([stage]) => kind === stage || kind.startsWith(`${stage}-`))?.[1] ?? null;
}

const utcDay = (ms: number) => new Date(ms).toISOString().slice(0, 10);

/** Dated after the day it was created: a scheduled event (an election, a session), not a stage already reached. */
const scheduled = (event: KnownMatter) => utcDay(event.date) > utcDay(event.createdAt);

/** When the site covered the event: its date or, if written later, its creation; for a scheduled event, its creation. */
const coveredAt = (event: KnownMatter) => (scheduled(event) ? event.createdAt : Math.max(event.date, event.createdAt));

/** Whether an event reports a later stage of its matter than the news: then the news is about a stage already passed. */
function laterThan(event: KnownMatter, news: MatterNews): boolean {
  if (scheduled(event)) return false;
  const day = utcDay(event.date);
  if (day !== news.day) return day > news.day;
  if (event.newsAt !== null) return event.newsAt > news.at;
  // Created before the news came out: the event is about an earlier moment of that day.
  if (event.createdAt <= news.at) return false;
  const [eventStage, newsStage] = [stageOrder(event.kind), stageOrder(news.kind)];
  return eventStage !== null && newsStage !== null && eventStage > newsStage;
}

/**
 * How a news item relates to the events the site has:
 * - "duplicate": the same decision about the same matter (shared identifier)
 *   reported within DUPLICATE_WINDOW_DAYS, or a very similar headline within
 *   SIMILARITY_WINDOW_DAYS, unless the headlines report different decisions;
 * - "superseded": an earlier stage of a matter whose later stage the site
 *   already has (the committee vote read after the plenary vote of the same
 *   day): it is not an update, and following it would point backwards;
 * - "update": another, later stage of a matter already covered, at any
 *   distance in time; it follows the latest published event of that matter
 *   (or the latest one, if none is published yet);
 * - null: a new matter.
 */
export function relateToKnown(news: MatterNews, known: KnownMatter[], now: Date): MatterRelation | null {
  const shares = (event: KnownMatter) => news.identifiers.some((id) => event.identifiers.includes(id));
  const within = (event: KnownMatter, days: number) => coveredAt(event) >= now.getTime() - days * DAY_MS;
  const sameDecision = (event: KnownMatter) => decisionFamily(event.kind) === decisionFamily(news.kind) || event.kind === OTHER_DECISION || news.kind === OTHER_DECISION;
  const duplicate = known.find(
    (event) =>
      sameDecision(event) &&
      ((within(event, DUPLICATE_WINDOW_DAYS) && shares(event)) || (within(event, SIMILARITY_WINDOW_DAYS) && titleSimilarity(news.title, event.title) >= SAME_STORY_SIMILARITY)),
  );
  if (duplicate) return { relation: "duplicate", event: duplicate };
  const latest = (events: KnownMatter[]) => [...events].sort((a, b) => b.date - a.date || (b.newsAt ?? b.createdAt) - (a.newsAt ?? a.createdAt))[0];
  const related = known.filter(shares);
  const passed = latest(related.filter((event) => laterThan(event, news)));
  if (passed) return { relation: "superseded", event: passed };
  const previous = latest(related.filter((event) => event.status === "PUBLISHED")) ?? latest(related);
  return previous ? { relation: "update", event: previous } : null;
}

// Stored identifiers ------------------------------------------------------------

const identifierSource = {
  id: true,
  title: true,
  content: true,
  // The news an automatic event came from names the matter in its opening paragraphs.
  sources: {
    where: { source: { reviewedBy: AUTOMATIC_REVIEWER } },
    select: { source: { select: { title: true, excerpts: { orderBy: { createdAt: "asc" as const }, take: 3, select: { text: true } } } } },
  },
} as const;

type IdentifierRow = { id: string; title: string; content: unknown; sources: Array<{ source: { title: string; excerpts: Array<{ text: string }> } }> };

function identifiersOf(row: IdentifierRow, referenceYear: number): string[] {
  const content = eventContentSchema.safeParse(row.content);
  const ids = new Set(eventIdentifiers(row.title, content.success ? content.data : null, referenceYear));
  for (const { source } of row.sources) {
    for (const id of extractIdentifiers(source.title, source.excerpts.map((e) => e.text), referenceYear)) ids.add(id);
  }
  return withoutContextElections(ids).sort();
}

// Recognizing the matter is not an editorial change: a raw update keeps "updatedAt", shown to readers as the last update.
async function saveIdentifiers(id: string, identifiers: string[], at: Date): Promise<void> {
  await db.$executeRaw`UPDATE events SET identifiers = ${identifiers}::text[], "identifiersAt" = ${at} WHERE id = ${id}`;
}

/** Recomputes the identifiers of these events (after an import, an editorial save or the seed). */
export async function refreshEventIdentifiers(ids: string[], now = new Date()): Promise<void> {
  if (ids.length === 0) return;
  const rows = await db.event.findMany({ where: { id: { in: ids } }, select: identifierSource });
  for (const row of rows) await saveIdentifiers(row.id, identifiersOf(row, now.getUTCFullYear()), now);
}

/**
 * Identifiers of events that never had them computed (created before this
 * field existed). Saved unless `persist` is false (simulated searches write
 * nothing); returned so that the search can use them either way.
 */
export async function indexMissingIdentifiers({ persist, now = new Date() }: { persist: boolean; now?: Date }): Promise<Map<string, string[]>> {
  const rows = await db.event.findMany({ where: { identifiersAt: null }, orderBy: { createdAt: "desc" }, take: 2000, select: identifierSource });
  const computed = new Map(rows.map((row) => [row.id, identifiersOf(row, now.getUTCFullYear())]));
  if (persist) {
    for (const [id, identifiers] of computed) await saveIdentifiers(id, identifiers, now);
  }
  return computed;
}

/**
 * Events that may relate to the news of a search: those sharing an identifier
 * with them (at any date) and those of the last days (similar headlines).
 * Demonstrations and archived events are left out.
 */
export async function loadKnownMatters(now: Date, identifiers: string[], computed: Map<string, string[]> = new Map()): Promise<KnownMatter[]> {
  const ids = [...new Set(identifiers)];
  const since = new Date(now.getTime() - SIMILARITY_WINDOW_DAYS * DAY_MS);
  const rows = await db.event.findMany({
    where: {
      isDemo: false,
      status: { not: "ARCHIVED" },
      OR: [
        ...(ids.length ? [{ identifiers: { hasSome: ids } }] : []),
        ...(computed.size ? [{ id: { in: [...computed.keys()] } }] : []),
        { createdAt: { gte: since } },
        { eventDate: { gte: since } },
      ],
    },
    select: {
      id: true,
      slug: true,
      title: true,
      status: true,
      eventDate: true,
      createdAt: true,
      identifiers: true,
      sources: { where: { source: { reviewedBy: AUTOMATIC_REVIEWER } }, take: 1, select: { source: { select: { publisher: { select: { key: true } } } } } },
    },
  });
  return rows
    .map((row): KnownMatter => {
      const publisher = row.sources[0]?.source.publisher.key;
      return {
        id: row.id,
        slug: row.slug,
        title: row.title,
        status: row.status,
        date: row.eventDate.getTime(),
        createdAt: row.createdAt.getTime(),
        newsAt: null,
        identifiers: computed.get(row.id) ?? row.identifiers,
        kind: decisionKind(row.title, publisher === "camara" ? "CAMARA" : publisher === "senado" ? "SENADO" : null),
      };
    })
    .filter((event) => Math.max(event.date, event.createdAt) >= since.getTime() || event.identifiers.some((id) => ids.includes(id)));
}
