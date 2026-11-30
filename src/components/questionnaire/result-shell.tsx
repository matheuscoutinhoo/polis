import type { ReactNode } from "react";
import Link from "next/link";
import { leanText } from "@/components/questionnaire/result-components";
import { DIMENSION_ICON, RangeTrack } from "@/components/questionnaire/result-visuals";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Icon, type IconName } from "@/components/ui/icon";
import { cn, formatDate } from "@/lib/format";
import { deleteResultAction } from "@/modules/diagnostic/actions";
import { DIMENSION_BY_KEY } from "@/modules/diagnostic/dimensions";
import { leanOf, type DimensionResult, type QuestionnaireResult } from "@/modules/diagnostic/scoring";

function MetaChip({ icon, children }: { icon: IconName; children: ReactNode }) {
  return (
    <li className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 text-meta text-ink">
      <Icon name={icon} size={14} className="flex-none" />
      {children}
    </li>
  );
}

const SHORT_LEVEL = { INTERMEDIATE: "Intermediária", LIGHT: "Leve", MODERATE: "Moderada", STRONG: "Forte" } as const;

/** A dimension's reading in two or three words, for the overview ("Moderada · redistribuição"). */
function shortReading(result: DimensionResult) {
  if (result.status !== "OK" || result.score === null) return "Sem respostas suficientes";
  if (result.pattern === "MIXED") return "Posições divididas";
  const lean = leanOf(result.score);
  if (!lean.side) return SHORT_LEVEL.INTERMEDIATE;
  const dimension = DIMENSION_BY_KEY[result.key];
  return `${SHORT_LEVEL[lean.level]} · ${lean.side === "POSITIVE" ? dimension.positiveShort : dimension.negativeShort}`;
}

/** The five dimensions at a glance; each row jumps to its card. */
function DimensionGlance({ result }: { result: QuestionnaireResult }) {
  return (
    <nav aria-label="Seu mapa em cinco dimensões" className="self-start rounded-card bg-surface p-3 md:p-4">
      <p className="px-2 text-label font-semibold uppercase tracking-wider text-ink-soft">Seu mapa em cinco dimensões</p>
      <ul className="mt-2 flex flex-col">
        {result.dimensions.map((d) => {
          const dimension = DIMENSION_BY_KEY[d.key];
          const valid = d.status === "OK" && d.score !== null;
          return (
            <li key={d.key}>
              <a
                href={`#dim-${d.key}`}
                className="group flex items-center gap-3 rounded-control px-2 py-2 transition-colors hover:bg-paper focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_2px_var(--color-action)]"
              >
                <span aria-hidden="true" className="inline-flex h-8 w-8 flex-none items-center justify-center rounded-full bg-selected text-action">
                  <Icon name={DIMENSION_ICON[d.key]} size={16} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-baseline justify-between gap-x-2 text-meta">
                    <span className="font-semibold text-ink group-hover:text-action-hover">{dimension.shortTitle}</span>
                    <span aria-hidden="true" className="ml-auto text-label text-ink-soft">
                      {shortReading(d)}
                    </span>
                  </span>
                  {valid ? (
                    <>
                      <RangeTrack score={d.score} height="h-1.5" className="mt-2" />
                      <span aria-hidden="true" className="mt-1 flex justify-between gap-2 text-[0.6875rem] leading-4 text-ink-soft">
                        <span>{dimension.negativeShort}</span>
                        <span>{dimension.positiveShort}</span>
                      </span>
                    </>
                  ) : null}
                  <span className="sr-only">: {leanText(d, dimension)}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/**
 * Header of a result in the color of ideas: title, facts about the answers, the
 * five dimensions at a glance and, optionally, shortcuts to the page sections.
 */
export function ResultHeader({
  result,
  completedAt,
  eyebrow,
  sections,
  children,
}: {
  result: QuestionnaireResult;
  completedAt: Date;
  eyebrow: string;
  sections?: Array<{ id: string; label: string }>;
  children?: ReactNode;
}) {
  return (
    <header className="relative isolate overflow-hidden rounded-panel bg-lilac p-5 md:p-8">
      <Icon name="target" size={300} strokeWidth={1.25} className="pointer-events-none absolute -bottom-28 -left-20 -z-10 text-lilac-ink opacity-[0.08]" />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)] lg:gap-10">
        <div className="min-w-0">
          <p className="eyebrow text-lilac-ink">{eyebrow}</p>
          <h1 className="mt-2 font-serif text-[2rem] leading-tight font-semibold md:text-[2.5rem] md:leading-[3rem]">O que suas respostas indicam</h1>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Sobre este resultado">
            <MetaChip icon="event">Concluído em {formatDate(completedAt)}</MetaChip>
            <MetaChip icon="check">{result.answeredCount} situações respondidas</MetaChip>
            <MetaChip icon="info">{result.unknownCount} com “Não sei”</MetaChip>
            <MetaChip icon="document">Método {result.scoringVersion}</MetaChip>
          </ul>
          {children}
        </div>
        <DimensionGlance result={result} />
      </div>
      {sections?.length ? (
        <nav aria-label="Nesta página" className="mt-6 flex flex-wrap items-center gap-2 border-t border-lilac-ink/15 pt-4">
          <span className="mr-1 inline-flex items-center gap-1.5 text-label font-semibold uppercase tracking-wider text-lilac-ink">
            <Icon name="route" size={14} /> Nesta página
          </span>
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="inline-flex min-h-[36px] items-center rounded-full bg-surface px-3 text-meta font-semibold text-ink transition-colors hover:bg-selected hover:text-action-press focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_2px_var(--color-action)]"
            >
              {section.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}

const PRIVACY: Array<{ icon: IconName; title: string; text: string }> = [
  { icon: "lock", title: "Só você vê", text: "O resultado é privado e fica guardado na sua conta." },
  { icon: "route", title: "Ordena seus estudos", text: "Serve só para a ordem da trilha; não muda o conteúdo das lições." },
  { icon: "info", title: "Não é diagnóstico", text: "Não define sua identidade política e não tem precisão científica." },
];

/** What this result is for, in three short cards. */
export function ResultPrivacy({ className }: { className?: string }) {
  return (
    <ul className={cn("mt-5 grid gap-2 sm:grid-cols-3", className)} aria-label="Como usar este resultado">
      {PRIVACY.map((item) => (
        <li key={item.title} className="flex items-start gap-2.5 rounded-card bg-surface/80 p-3">
          <span aria-hidden="true" className="inline-flex h-8 w-8 flex-none items-center justify-center rounded-full bg-lilac text-lilac-ink">
            <Icon name={item.icon} size={16} />
          </span>
          <span className="min-w-0 text-meta">
            <span className="block font-semibold text-ink">{item.title}</span>
            <span className="block text-ink-soft">{item.text}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Deletes one result after confirmation; warns when it is the only one left. */
export function DeleteResultButton({ resultId, isOnly, label = "Apagar este resultado" }: { resultId: string; isOnly: boolean; label?: string }) {
  return (
    <div className="flex">
      <ConfirmDialog
        triggerLabel={label}
        triggerVariant="text"
        triggerIcon="trash"
        title="Apagar este resultado?"
        description={
          isOnly
            ? "É o seu único resultado: as respostas e o mapa serão apagados e, para voltar a usar lições, acontecimentos e fóruns, será preciso responder ao questionário de novo."
            : "As respostas e o mapa deste resultado serão apagados. Os outros resultados continuam no seu histórico; se este for o mais recente, o anterior passa a ordenar a trilha."
        }
        confirmLabel="Apagar resultado"
        pendingLabel="Apagando..."
        action={deleteResultAction}
      >
        <input type="hidden" name="resultId" value={resultId} />
      </ConfirmDialog>
    </div>
  );
}
export function HistoryLink({ count }: { count: number }) {
  return (
    <Link href="/conta/resultados" className="text-link inline-flex min-h-[44px] items-center gap-1.5 font-semibold">
      <Icon name="layers" size={18} />
      {count > 1 ? `Comparar seus ${count} resultados` : "Histórico de resultados"}
    </Link>
  );
}
