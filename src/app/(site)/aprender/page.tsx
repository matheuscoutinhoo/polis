import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { SignupGate } from "@/components/auth/signup-gate";
import { CatalogTrail, type CatalogMode } from "@/components/learning/catalog-trail";
import { Icon } from "@/components/ui/icon";
import { ProgressBar } from "@/components/ui/progress";
import { EmptyState, TopicIcon, areaFromSlug, areaMeta, type Area } from "@/components/ui/topic";
import { cn, plural } from "@/lib/format";
import { getContentUser } from "@/lib/session";
import { getActiveResult } from "@/modules/diagnostic/service";
import { getCatalog, getLearningPathOptions } from "@/modules/learning/catalog";
import { catalogGroups, type LearningPath } from "@/modules/learning/path";
import { getLearnerSummary } from "@/modules/learning/progress";

export const metadata: Metadata = { title: "Aprender" };

function FilterCount({ value, active }: { value: number; active: boolean }) {
  return (
    <span className={cn("min-w-6 rounded-full px-1.5 text-center text-meta font-semibold text-ink-soft", active ? "bg-surface" : "bg-line-soft")}>
      <span className="sr-only">(</span>
      {value}
      <span className="sr-only"> {value === 1 ? "módulo" : "módulos"})</span>
    </span>
  );
}

function Intro() {
  return (
    <>
      <p className="eyebrow eyebrow-neutral">Aprender / Catálogo</p>
      <h1 className="mt-2 text-display-sm font-semibold md:text-display">Qual tema você quer explorar?</h1>
      <p className="mt-3 max-w-2xl text-lead text-ink-soft">Comece pelos fundamentos ou navegue livremente pelos assuntos.</p>
    </>
  );
}

export default async function CatalogPage({ searchParams }: { searchParams: Promise<{ tema?: string }> }) {
  const params = await searchParams;
  const area = areaFromSlug(params.tema);
  const user = await getContentUser();

  if (!user) {
    return (
      <div className="page-frame py-8 md:py-12">
        <Intro />
        <SignupGate
          path={area ? `/aprender?tema=${areaMeta[area].slug}` : "/aprender"}
          eyebrow="Acesso com conta"
          title="Crie uma conta para explorar os temas"
          perks={["Módulos de todos os temas", "Lições completas, com fontes", "Trilha ordenada pelo questionário", "Progresso e conquistas salvos"]}
          className="mt-8"
        >
          Os módulos e as lições ficam disponíveis para quem tem conta. Depois do cadastro, você responde ao questionário de afinidades, que ordena a sua trilha.
        </SignupGate>
      </div>
    );
  }

  const [modules, summary, result] = await Promise.all([getCatalog(), getLearnerSummary(user.id), getActiveResult(user.id)]);
  const paths = await getLearningPathOptions(result);
  const progress = summary.progressByLesson;
  const visible = area ? modules.filter((m) => m.area === area) : modules;
  const visibleSlugs = new Set(visible.map((m) => m.slug));
  const areas = Object.keys(areaMeta) as Area[];

  // Both orders of the trail, limited to the theme being filtered.
  const groupsOf = (path: LearningPath | null) =>
    path
      ? catalogGroups(path, modules)
          .map((group) => ({ ...group, slugs: group.slugs.filter((slug) => visibleSlugs.has(slug)) }))
          .filter((group) => group.slugs.length > 0)
      : null;
  const nextModule = (path: LearningPath | null) => path?.ordered.find((lesson) => !progress.get(lesson.id)?.completedAt)?.moduleSlug ?? null;
  const savedMode: CatalogMode = user.pathMode === "AFFINITY" && paths.AFFINITY ? "AFFINITY" : "GENERAL";
  const unavailableReason = result ? "não está disponível: o resultado tem poucas respostas válidas." : "fica disponível depois de responder ao questionário.";

  const cards: Record<string, ReactNode> = {};
  for (const mod of visible) {
    const done = mod.lessons.filter((l) => progress.get(l.id)?.completedAt).length;
    const gap = mod.status === "DOCUMENTARY_GAP";
    cards[mod.slug] = (
      <div className={cn("topic-card surface-card relative flex w-full flex-col p-5", gap && "bg-paper")}>
        <div className="flex items-start justify-between gap-3">
          <TopicIcon area={mod.area as Area} size={44} />
          <span className="text-label font-semibold uppercase tracking-wider text-ink-soft">Módulo {String(mod.number).padStart(2, "0")}</span>
        </div>
        <h3 className="mt-4 text-h3 font-semibold">
          {gap ? (
            mod.title
          ) : (
            <Link href={`/aprender/${mod.slug}`} className="after:absolute after:inset-0 after:rounded-card focus-visible:outline-none">
              {mod.title}
            </Link>
          )}
        </h3>
        <p className="mt-2 flex-1 text-body text-ink-soft">{mod.summary}</p>
        {gap ? (
          <p className="mt-3 rounded-control bg-sand p-3 text-meta text-sand-ink">
            <span className="font-semibold">Em preparação: lacuna documental.</span> {mod.gapNote}
          </p>
        ) : (
          <div className="mt-4">
            <p className="text-meta text-ink-soft">
              {plural(mod.lessons.length, "lição", "lições")} · {areaMeta[mod.area as Area].label} · {done} concluída(s)
            </p>
            <ProgressBar className="mt-2" value={done} max={mod.lessons.length} label={`Progresso no módulo ${mod.title}`} />
            <p className="mt-3 flex items-center justify-between text-meta font-semibold text-action">
              <span>{done === mod.lessons.length && done > 0 ? "Revisar módulo" : done > 0 ? "Continuar módulo" : "Explorar módulo"}</span>
              <Icon name="arrowRight" size={18} />
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="page-frame py-8 md:py-12">
      <Intro />

      <CatalogTrail
        cards={cards}
        orders={{ GENERAL: groupsOf(paths.GENERAL), AFFINITY: groupsOf(paths.AFFINITY) }}
        saved={savedMode}
        next={{ GENERAL: nextModule(paths.GENERAL), AFFINITY: nextModule(paths.AFFINITY) }}
        affinityAvailable={paths.AFFINITY !== null}
        unavailableReason={unavailableReason}
        filters={
          // `relative` keeps the absolutely positioned sr-only counts inside the scroller's clip; touch scrolling stays, the scrollbar is hidden.
          <nav
            aria-label="Filtrar por tema"
            className="scrollbar-none scroll-fade-x relative -mx-4 mt-6 overflow-x-auto overscroll-x-contain px-4 pb-1 min-[400px]:-mx-5 min-[400px]:px-5 sm:mx-0 sm:overflow-visible sm:px-0 sm:pb-0"
          >
            <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
              <Link href="/aprender" className="chip gap-2 pl-2" aria-current={!area ? "true" : undefined}>
                <span className={cn("inline-flex h-7 w-7 items-center justify-center rounded-full", !area ? "bg-surface text-action" : "bg-line-soft text-ink-soft")} aria-hidden="true">
                  <Icon name="grid" size={16} />
                </span>
                Todos os temas
                <FilterCount value={modules.length} active={!area} />
              </Link>
              {areas.map((key) => {
                const meta = areaMeta[key];
                const active = area === key;
                return (
                  <Link
                    key={key}
                    href={`/aprender?tema=${meta.slug}`}
                    aria-current={active ? "true" : undefined}
                    className={cn("chip gap-2 pl-2", active && `${meta.bg} ${meta.border} font-semibold text-ink`)}
                  >
                    <span className={cn("inline-flex h-7 w-7 items-center justify-center rounded-full", active ? "bg-surface" : meta.bg, meta.ink)} aria-hidden="true">
                      <Icon name={meta.icon} size={16} />
                    </span>
                    {meta.label}
                    <FilterCount value={modules.filter((m) => m.area === key).length} active={active} />
                  </Link>
                );
              })}
            </div>
          </nav>
        }
      />

      {visible.length === 0 ? (
        <div className="mt-8">
          <EmptyState icon="book" title={area ? `Nenhum módulo publicado em ${areaMeta[area].label} ainda` : "O catálogo está sendo preparado"}>
            {area ? (
              <p>
                Veja{" "}
                <Link href="/aprender" className="text-link">
                  todos os temas
                </Link>
                .
              </p>
            ) : (
              <p>Os módulos aparecem aqui assim que o conteúdo editorial for publicado.</p>
            )}
          </EmptyState>
        </div>
      ) : null}
    </div>
  );
}
