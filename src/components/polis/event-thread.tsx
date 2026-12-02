import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { cn, formatDate, plural } from "@/lib/format";
import type { ThreadEvent } from "@/modules/events/service";

// Visual link between posts about the same matter: each new stage is a new
// event linked to the previous one, and earlier posts point to the latest.

const href = (slug: string) => `/acontecimentos/${slug}`;

/** Above the title of an earlier post: the matter has moved on since. */
export function NewerUpdateNotice({ newest, later }: { newest: ThreadEvent; later: number }) {
  return (
    <Link
      href={href(newest.slug)}
      className="group mt-6 flex items-start gap-3 rounded-card border border-blue-ink/25 bg-blue p-4 transition-colors hover:border-blue-ink/50 focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_2px_var(--color-action)] md:items-center md:p-5"
    >
      <span aria-hidden="true" className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full bg-surface text-blue-ink">
        <Icon name="history" size={20} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-label font-semibold tracking-wider text-blue-ink uppercase">
          {later > 1 ? `Esta matéria teve ${plural(later, "atualização", "atualizações")} depois deste acontecimento` : "Há uma atualização mais recente"}
        </span>
        <span className="mt-1 block font-semibold text-ink group-hover:underline">{newest.title}</span>
        <span className="block text-meta text-ink-soft">
          {formatDate(newest.eventDate)} · {newest.statusLabel}
        </span>
      </span>
      <Icon name="arrowRight" size={20} className="mt-2.5 flex-none text-blue-ink transition-transform group-hover:translate-x-0.5 md:mt-0" />
    </Link>
  );
}

/** Under the title of an update: the earlier post it continues. */
export function PreviousUpdateLine({ previous }: { previous: ThreadEvent }) {
  return (
    <p className="mt-3 flex items-start gap-2 border-l-4 border-lilac-ink/40 py-1 pl-3 text-meta text-ink-soft">
      <Icon name="history" size={16} className="mt-0.5 flex-none text-lilac-ink" />
      <span>
        <span className="font-semibold text-lilac-ink">Atualização de </span>
        <Link href={href(previous.slug)} className="text-link">
          {previous.title}
        </Link>{" "}
        <span className="whitespace-nowrap">({formatDate(previous.eventDate)})</span>
      </span>
    </p>
  );
}

/** Every published post about the matter, oldest first, on a rail; the current one is marked. */
export function EventThread({ thread, currentId }: { thread: ThreadEvent[]; currentId: string }) {
  const newestId = thread[thread.length - 1]?.id;
  return (
    <ol aria-label="Acontecimentos desta matéria" className="mt-5">
      {thread.map((item, index) => {
        const current = item.id === currentId;
        const newest = item.id === newestId;
        const date = <time dateTime={item.eventDate.toISOString().slice(0, 10)}>{formatDate(item.eventDate)}</time>;
        return (
          <li key={item.id} className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-3 sm:grid-cols-[8.5rem_1.75rem_minmax(0,1fr)] sm:gap-x-4">
            <p className="hidden pt-3 text-right text-meta text-ink-soft sm:block">{date}</p>
            <div aria-hidden="true" className="relative flex justify-center">
              <span
                className={cn(
                  "relative z-10 mt-3 flex items-center justify-center rounded-full",
                  current ? "h-7 w-7 bg-lilac-ink text-white ring-4 ring-lilac" : newest ? "h-4 w-4 border-2 border-lilac-ink bg-surface" : "h-3 w-3 bg-lilac-ink/60",
                )}
              >
                {current ? <Icon name="history" size={14} /> : null}
              </span>
              {index < thread.length - 1 ? <span className="absolute top-6 bottom-0 w-0.5 rounded-full bg-lilac-ink/30" /> : null}
            </div>
            <div className="min-w-0 pb-4">
              <div className={cn("rounded-card p-4", current ? "bg-lilac" : "border border-line bg-surface")}>
                <p className="text-meta text-ink-soft sm:hidden">{date}</p>
                {current || newest || index === 0 ? (
                  <div className="flex flex-wrap items-center gap-2">
                    {current ? <span className="inline-flex items-center rounded-[6px] bg-surface px-2 py-1 text-label leading-none font-semibold text-lilac-ink">Você está aqui</span> : null}
                    {newest ? <Badge tone="blue">Mais recente</Badge> : null}
                    {index === 0 ? <Badge tone="neutral">Primeira publicação</Badge> : null}
                  </div>
                ) : null}
                <p className="mt-1.5 font-semibold leading-snug">
                  {current ? (
                    item.title
                  ) : (
                    <Link href={href(item.slug)} className="hover:text-action-hover hover:underline">
                      {item.title}
                    </Link>
                  )}
                </p>
                <p className="mt-1 text-meta text-ink-soft">Situação: {item.statusLabel}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
