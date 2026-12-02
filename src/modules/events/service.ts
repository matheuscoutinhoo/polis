import { db } from "@/lib/db";
import { logger } from "@/lib/logger";
import { BRASILIA_TIME_ZONE, wallClock } from "@/lib/zoned-time";
import { checkEventPublication, eventContentSchema, publicEventContent, EMPTY_EVENT_CONTENT, type EventContent } from "./content";
import { refreshEventIdentifiers } from "./ingest/matters";
import { RELATIVE_PERIODS, periodRange, type PeriodRange, type RelativePeriod } from "./periods";
import type { LegalRef } from "./procedure";
import { isEventTheme } from "./themes";

const publicSourceSelect = {
  id: true,
  key: true,
  title: true,
  url: true,
  author: true,
  publishedOn: true,
  sourceUpdatedOn: true,
  accessedAt: true,
  locator: true,
  materialType: true,
  reuseCondition: true,
  scopeNote: true,
  reviewStatus: true,
  reviewedAt: true,
  publisher: { select: { name: true, acronym: true } },
} as const;

/** Filters of the public list: a theme and the dates of the events (see periods.ts). */
export type PublishedEventsFilter = { theme?: string | null; range?: PeriodRange | null };

export async function listPublishedEvents(options: PublishedEventsFilter & { skip?: number; take?: number } = {}) {
  const { skip, take, ...filter } = options;
  return db.event.findMany({
    where: publishedWhere(filter),
    orderBy: [{ eventDate: "desc" }, { publishedAt: "desc" }],
    skip,
    take,
    select: {
      id: true,
      slug: true,
      title: true,
      eventDate: true,
      publishedAt: true,
      updatedAt: true,
      lastReviewedAt: true,
      themes: true,
      statusLabel: true,
      content: true,
      aiAssisted: true,
      autoPublished: true,
      // The update chain, for the visual link between posts about the same matter.
      previousEvent: { select: { slug: true, title: true, status: true, isDemo: true } },
      nextEvents: {
        where: { status: "PUBLISHED", isDemo: false },
        orderBy: [{ eventDate: "desc" }, { createdAt: "desc" }],
        take: 1,
        select: { slug: true, title: true, eventDate: true },
      },
    },
  });
}

function publishedWhere({ theme, range }: PublishedEventsFilter = {}) {
  return {
    status: "PUBLISHED" as const,
    isDemo: false,
    ...(theme && isEventTheme(theme) ? { themes: { has: theme } } : {}),
    ...(range ? { eventDate: { gte: range.from, lt: range.to } } : {}),
  };
}

export async function countPublishedEvents(filter: PublishedEventsFilter = {}) {
  return db.event.count({ where: publishedWhere(filter) });
}

export type PeriodCounts = { all: number; periods: Record<RelativePeriod, number>; years: Array<{ year: number; count: number }> };

/**
 * Published events in each option of the period filter, within the theme when
 * one is chosen: any date, the relative periods and each earlier year that has
 * events. The years come from every theme (a year may show zero within a theme);
 * the list page hides options without events.
 */
export async function countPublishedEventsByPeriod(theme: string | null, now = new Date()): Promise<PeriodCounts> {
  const themeKey = theme && isEventTheme(theme) ? theme : "";
  const [all, relative, years] = await Promise.all([
    countPublishedEvents({ theme }),
    Promise.all(RELATIVE_PERIODS.map((period) => countPublishedEvents({ theme, range: periodRange(period.key, now) }))),
    // "eventDate" holds UTC (timestamp without time zone): read it as UTC, then take the year in Brasília.
    db.$queryRaw<Array<{ year: number; matching: bigint }>>`
      SELECT CAST(date_part('year', ("eventDate" AT TIME ZONE 'UTC') AT TIME ZONE ${BRASILIA_TIME_ZONE}) AS integer) AS year,
             COUNT(*) FILTER (WHERE ${themeKey} = '' OR ${themeKey} = ANY ("themes")) AS matching
      FROM events
      WHERE status = 'PUBLISHED' AND "isDemo" = false
      GROUP BY 1
      ORDER BY 1 DESC`,
  ]);
  const currentYear = wallClock(now).year;
  return {
    all,
    periods: Object.fromEntries(RELATIVE_PERIODS.map((period, index) => [period.key, relative[index]])) as Record<RelativePeriod, number>,
    years: years.filter((row) => row.year < currentYear).map((row) => ({ year: row.year, count: Number(row.matching) })),
  };
}

export type ThemeCounts = { all: number; themes: Record<string, number> };

/**
 * Published events of each theme within the chosen dates (any date without a
 * range), and how many there are in all themes, for the theme filter.
 */
export async function countPublishedEventsByTheme(range: PeriodRange | null): Promise<ThemeCounts> {
  // "eventDate" holds UTC wall-clock time (timestamp without time zone): compare it with UTC strings, not with zoned instants.
  const from = (range?.from ?? new Date(Date.UTC(1900, 0, 1))).toISOString().slice(0, 23);
  const to = (range?.to ?? new Date(Date.UTC(9999, 0, 1))).toISOString().slice(0, 23);
  const [all, rows] = await Promise.all([
    countPublishedEvents({ range }),
    db.$queryRaw<Array<{ theme: string; count: bigint }>>`
      SELECT t.theme AS theme, COUNT(DISTINCT events.id) AS count
      FROM events CROSS JOIN LATERAL unnest("themes") AS t(theme)
      WHERE status = 'PUBLISHED' AND "isDemo" = false
        AND "eventDate" >= CAST(${from} AS timestamp) AND "eventDate" < CAST(${to} AS timestamp)
      GROUP BY t.theme`,
  ]);
  return { all, themes: Object.fromEntries(rows.filter((row) => isEventTheme(row.theme)).map((row) => [row.theme, Number(row.count)])) };
}

export async function getPublishedEvent(slug: string) {
  const event = await db.event.findFirst({
    where: { slug, status: "PUBLISHED", isDemo: false },
    include: {
      sources: { where: { source: { reviewStatus: "APPROVED" } }, include: { source: { select: publicSourceSelect } } },
      lessons: { include: { lesson: { select: { slug: true, title: true, module: { select: { slug: true, title: true } } } } } },
      topics: { where: { status: "VISIBLE" }, orderBy: { lastActivityAt: "desc" }, take: 5, select: { id: true, title: true, commentCount: true, forum: { select: { slug: true, title: true } } } },
      forums: { where: { status: "VISIBLE" }, select: { slug: true, title: true } },
    },
  });
  if (!event) return null;
  const validKeys = new Set(event.sources.map((s) => s.source.key));
  const content = publicEventContent(eventContentSchema.parse(event.content), validKeys);
  return { ...event, content };
}

/**
 * Approved catalog passages cited by the rules of the political process
 * (modules/events/procedure.ts), by "key|locator". A passage that is missing
 * or whose source is not approved is simply not shown.
 */
export async function getLegalPassages(refs: LegalRef[]): Promise<Map<string, { title: string; url: string; publisher: string; text: string }>> {
  const keys = [...new Set(refs.map((r) => r.key))];
  const passages = new Map<string, { title: string; url: string; publisher: string; text: string }>();
  if (keys.length === 0) return passages;
  const sources = await db.source.findMany({
    where: { key: { in: keys }, reviewStatus: "APPROVED" },
    select: { key: true, title: true, url: true, publisher: { select: { name: true, acronym: true } }, excerpts: { orderBy: { createdAt: "asc" }, select: { locator: true, text: true } } },
  });
  for (const source of sources) {
    for (const excerpt of source.excerpts) {
      const id = `${source.key}|${excerpt.locator}`;
      if (!passages.has(id)) passages.set(id, { title: source.title, url: source.url, publisher: source.publisher.acronym ?? source.publisher.name, text: excerpt.text });
    }
  }
  return passages;
}

// Updates of a matter -------------------------------------------------------------

/** Longest chain followed when walking the updates of a matter (also stops a cycle). */
const MAX_CHAIN = 40;

export type ThreadEvent = { id: string; slug: string; title: string; eventDate: Date; statusLabel: string };

/** Ids of every event linked to this one by updates, earlier and later, whatever their status. */
async function chainIds(eventId: string): Promise<string[]> {
  const rows = await db.$queryRaw<Array<{ id: string }>>`
    WITH RECURSIVE earlier AS (
      SELECT id, "previousEventId", 0 AS depth FROM events WHERE id = ${eventId}
      UNION ALL
      SELECT e.id, e."previousEventId", earlier.depth + 1 FROM events e JOIN earlier ON e.id = earlier."previousEventId" WHERE earlier.depth < ${MAX_CHAIN}
    ),
    root AS (SELECT id FROM earlier ORDER BY depth DESC LIMIT 1),
    later AS (
      SELECT id, 0 AS depth FROM root
      UNION ALL
      SELECT e.id, later.depth + 1 FROM events e JOIN later ON e."previousEventId" = later.id WHERE later.depth < ${MAX_CHAIN}
    )
    SELECT DISTINCT id FROM later`;
  return rows.map((row) => row.id);
}

/**
 * Published posts about the same matter as this event, oldest first: each update
 * is a new event linked to the previous one. Empty when there is no other post.
 * Unpublished links in the middle are skipped, so the chain stays connected.
 */
export async function getEventThread(eventId: string): Promise<ThreadEvent[]> {
  const ids = await chainIds(eventId);
  if (ids.length < 2) return [];
  const events = await db.event.findMany({
    where: { id: { in: ids }, status: "PUBLISHED", isDemo: false },
    orderBy: [{ eventDate: "asc" }, { createdAt: "asc" }],
    select: { id: true, slug: true, title: true, eventDate: true, statusLabel: true },
  });
  return events.length > 1 ? events : [];
}

/** Events that came after this one in its chain of updates (they cannot become its previous one). */
async function laterIds(eventId: string): Promise<Set<string>> {
  const rows = await db.$queryRaw<Array<{ id: string }>>`
    WITH RECURSIVE later AS (
      SELECT id, 0 AS depth FROM events WHERE "previousEventId" = ${eventId}
      UNION ALL
      SELECT e.id, later.depth + 1 FROM events e JOIN later ON e."previousEventId" = later.id WHERE later.depth < ${MAX_CHAIN}
    )
    SELECT DISTINCT id FROM later`;
  return new Set(rows.map((row) => row.id));
}

/** Events an editor can choose as the one this event updates: any other event, except its own updates. */
export async function listPossiblePreviousEvents(eventId: string, take = 300) {
  const excluded = await laterIds(eventId);
  const events = await db.event.findMany({
    where: { id: { not: eventId }, isDemo: false, status: { not: "ARCHIVED" } },
    orderBy: [{ eventDate: "desc" }, { createdAt: "desc" }],
    take: take + excluded.size,
    select: { id: true, title: true, eventDate: true, status: true },
  });
  return events.filter((event) => !excluded.has(event.id)).slice(0, take);
}

/** Links an event to the earlier one it updates (or removes the link), refusing loops. */
export async function setPreviousEvent(eventId: string, previousId: string | null) {
  if (previousId) {
    if (previousId === eventId) throw new Error("Um acontecimento não pode ser atualização de si mesmo.");
    if ((await laterIds(eventId)).has(previousId)) throw new Error("Esse acontecimento já é uma atualização deste. Escolha um acontecimento anterior.");
    if (!(await db.event.findUnique({ where: { id: previousId }, select: { id: true } }))) throw new Error("Acontecimento anterior não encontrado.");
  }
  await db.event.update({ where: { id: eventId }, data: { previousEventId: previousId } });
}

export const ADMIN_EVENT_FILTERS = ["DRAFT", "IN_REVIEW", "PUBLISHED", "AUTOMATIC"] as const;
export type AdminEventFilter = (typeof ADMIN_EVENT_FILTERS)[number];

export async function listEventsForAdmin(filter?: AdminEventFilter | null, take = 100) {
  return db.event.findMany({
    where: !filter ? {} : filter === "AUTOMATIC" ? { origin: "AUTOMATIC" } : { status: filter },
    orderBy: [{ updatedAt: "desc" }],
    take,
    select: {
      id: true,
      slug: true,
      title: true,
      status: true,
      isDemo: true,
      eventDate: true,
      updatedAt: true,
      publishedAt: true,
      aiAssisted: true,
      origin: true,
      autoPublished: true,
      _count: { select: { sources: true } },
    },
  });
}

export async function getEventForAdmin(id: string) {
  return db.event.findUnique({
    where: { id },
    include: {
      sources: { include: { source: { select: { ...publicSourceSelect, excerpts: { select: { id: true, locator: true, text: true } } } } } },
      lessons: { include: { lesson: { select: { id: true, title: true, slug: true, module: { select: { slug: true, title: true } } } } } },
      previousEvent: { select: { id: true, title: true, eventDate: true, status: true } },
      nextEvents: { orderBy: [{ eventDate: "asc" }, { createdAt: "asc" }], select: { id: true, title: true, eventDate: true, status: true } },
    },
  });
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export async function createEventDraft(input: {
  title: string;
  eventDate: Date;
  themes: string[];
  editorNotes?: string | null;
  isDemo?: boolean;
  origin?: "EDITORIAL" | "AUTOMATIC";
  /** Earlier event about the same matter that this one updates. */
  previousEventId?: string | null;
}) {
  const base = slugify(input.title) || "acontecimento";
  let slug = base;
  for (let i = 2; await db.event.findUnique({ where: { slug }, select: { id: true } }); i++) slug = `${base}-${i}`;
  return db.event.create({
    data: {
      slug,
      title: input.title,
      eventDate: input.eventDate,
      themes: input.themes.filter(isEventTheme),
      statusLabel: "Em análise",
      content: EMPTY_EVENT_CONTENT,
      editorNotes: input.editorNotes ?? null,
      isDemo: Boolean(input.isDemo),
      origin: input.origin ?? "EDITORIAL",
      status: "DRAFT",
      previousEventId: input.previousEventId ?? null,
    },
  });
}

/** Material changes to a published analysis send it back to review. */
export async function saveEventContent(id: string, input: { title: string; eventDate: Date; themes: string[]; content: EventContent; editorNotes?: string | null }) {
  const current = await db.event.findUnique({ where: { id }, select: { status: true } });
  if (!current) throw new Error("Acontecimento não encontrado.");
  const content = eventContentSchema.parse(input.content);
  const saved = await db.event.update({
    where: { id },
    data: {
      title: input.title,
      eventDate: input.eventDate,
      themes: input.themes.filter(isEventTheme),
      content,
      statusLabel: content.status.label || "Em análise",
      editorNotes: input.editorNotes ?? null,
      status: current.status === "PUBLISHED" ? "IN_REVIEW" : current.status,
    },
  });
  // The title and the documented stages name the matter: the search recognizes its next stages by them.
  await refreshEventIdentifiers([id]);
  return saved;
}

export async function evaluatePublication(id: string) {
  const event = await db.event.findUnique({
    where: { id },
    include: { sources: { include: { source: { select: { key: true, reviewStatus: true } } } } },
  });
  if (!event) throw new Error("Acontecimento não encontrado.");
  const validKeys = new Set(event.sources.filter((s) => s.source.reviewStatus === "APPROVED").map((s) => s.source.key));
  return { event, validKeys, check: checkEventPublication(event.content, validKeys) };
}

export async function publishEvent(id: string, reviewer: { id: string; name: string }, reason: string) {
  const { event, check } = await evaluatePublication(id);
  if (!check.publishable) return { ok: false as const, check };
  if (event.isDemo) return { ok: false as const, check: { ...check, publishable: false, blocking: ["Exemplos de demonstração não entram no feed de acontecimentos."] } };
  const now = new Date();
  await db.$transaction([
    db.event.update({ where: { id }, data: { status: "PUBLISHED", autoPublished: false, publishedAt: event.publishedAt ?? now, lastReviewedAt: now, reviewedBy: reviewer.name } }),
    db.moderationAction.create({ data: { actorId: reviewer.id, action: "PUBLISH_EVENT", targetType: "EVENT", targetId: id, reason } }),
  ]);
  logger.info("event.published", { eventId: id, omitted: check.omitted.length });
  return { ok: true as const, check };
}

/**
 * Publication by the automatic search: same gate, no human reviewer. The event
 * is marked as auto-published (shown on its page) until a person publishes it
 * again after review; the log entry has no actor ("sistema").
 */
export async function publishEventAutomatically(id: string, reason: string) {
  const { event, check } = await evaluatePublication(id);
  if (!check.publishable || event.isDemo) return { ok: false as const, check };
  await db.$transaction([
    db.event.update({ where: { id }, data: { status: "PUBLISHED", autoPublished: true, publishedAt: event.publishedAt ?? new Date() } }),
    db.moderationAction.create({ data: { actorId: null, action: "PUBLISH_EVENT", targetType: "EVENT", targetId: id, reason } }),
  ]);
  logger.info("event.published_automatically", { eventId: id, omitted: check.omitted.length });
  return { ok: true as const, check };
}

export async function unpublishEvent(id: string, actorId: string, reason: string) {
  await db.$transaction([
    db.event.update({ where: { id }, data: { status: "IN_REVIEW" } }),
    db.moderationAction.create({ data: { actorId, action: "UNPUBLISH_EVENT", targetType: "EVENT", targetId: id, reason } }),
  ]);
}

export async function attachSourceToEvent(eventId: string, sourceId: string) {
  const source = await db.source.findUnique({ where: { id: sourceId }, select: { reviewStatus: true } });
  if (!source || source.reviewStatus !== "APPROVED") throw new Error("Só fontes aprovadas podem ser vinculadas.");
  await db.eventSource.upsert({ where: { eventId_sourceId: { eventId, sourceId } }, create: { eventId, sourceId }, update: {} });
}

export async function detachSourceFromEvent(eventId: string, sourceId: string) {
  await db.eventSource.deleteMany({ where: { eventId, sourceId } });
}

export async function linkLessonToEvent(eventId: string, lessonId: string, relation: string) {
  await db.eventLesson.upsert({ where: { eventId_lessonId: { eventId, lessonId } }, create: { eventId, lessonId, relation }, update: { relation } });
}

export async function unlinkLessonFromEvent(eventId: string, lessonId: string) {
  await db.eventLesson.deleteMany({ where: { eventId, lessonId } });
}
