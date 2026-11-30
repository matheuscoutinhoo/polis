import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ResultLimits, ResultReport, type ModuleProgress } from "@/components/questionnaire/result-report";
import { DeleteResultButton, HistoryLink, ResultHeader } from "@/components/questionnaire/result-shell";
import { Icon } from "@/components/ui/icon";
import { formatDate } from "@/lib/format";
import { requireUser } from "@/lib/session";
import { getResult, listResults } from "@/modules/diagnostic/service";
import { getPublishedPathLessons } from "@/modules/learning/catalog";
import { getLearnerSummary } from "@/modules/learning/progress";

export const metadata: Metadata = { title: "Resultado anterior do questionário", robots: { index: false } };

export default async function PastResultPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireUser(`/questionario/resultado/${id}`);
  const stored = await getResult(user.id, id);
  if (!stored) notFound();
  if (stored.active) redirect("/questionario/resultado");
  const [results, lessons, summary] = await Promise.all([listResults(user.id), getPublishedPathLessons(), getLearnerSummary(user.id)]);
  const latest = results[0];
  const progress: ModuleProgress = {};
  for (const lesson of lessons) {
    const entry = (progress[lesson.moduleSlug] ??= { done: 0, total: 0 });
    entry.total += 1;
    if (summary.progressByLesson.get(lesson.id)?.completedAt) entry.done += 1;
  }
  const { result } = stored;
  const comparable = result.affinityStatus === "OK" && result.affinities.some((a) => a.comparable);
  const sections = [
    { id: "sintese", label: "Síntese" },
    ...(comparable ? [{ id: "mais-proximas", label: result.closest.length ? "Mais próximas" : "Menos distantes" }] : []),
    { id: "calculo", label: "Como calculamos" },
    { id: "dimensoes", label: "Dimensões" },
    ...(result.affinityStatus === "OK" ? [{ id: "correntes", label: "Todas as correntes" }] : []),
  ];

  return (
    <div className="page-frame py-8 md:py-12">
      <nav aria-label="Trilha de navegação" className="mb-4 text-meta text-ink-soft">
        <Link href="/conta" className="text-link">
          Sua conta
        </Link>{" "}
        /{" "}
        <Link href="/conta/resultados" className="text-link">
          Resultados do questionário
        </Link>{" "}
        / {formatDate(stored.completedAt)}
      </nav>
      <ResultHeader result={result} completedAt={stored.completedAt} eyebrow="Resultado privado · anterior" sections={sections}>
        <div className="mt-5 flex max-w-3xl items-start gap-3 rounded-card bg-surface/80 p-4">
          <span aria-hidden="true" className="inline-flex h-8 w-8 flex-none items-center justify-center rounded-full bg-lilac text-lilac-ink">
            <Icon name="clock" size={16} />
          </span>
          <p className="min-w-0 text-body">
            Este é um resultado anterior, guardado só para você comparar. A trilha segue o resultado mais recente
            {latest ? `, de ${formatDate(latest.completedAt)}` : ""}.{" "}
            <Link href="/questionario/resultado" className="text-link font-semibold">
              Ver o resultado mais recente
            </Link>
          </p>
        </div>
      </ResultHeader>

      <ResultReport result={result} progress={progress} />

      <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
        <ResultLimits />
        <div className="surface-card flex flex-col gap-3 self-start p-5">
          <h3 className="text-lead font-semibold">Este resultado</h3>
          <Link href={`/conta/resultados?a=${latest?.id ?? ""}&b=${stored.id}`} className="text-link inline-flex min-h-[44px] items-center gap-1.5 font-semibold">
            <Icon name="scale" size={18} /> Comparar com o mais recente
          </Link>
          <HistoryLink count={results.length} />
          <DeleteResultButton resultId={stored.id} isOnly={results.length === 1} />
        </div>
      </div>
    </div>
  );
}