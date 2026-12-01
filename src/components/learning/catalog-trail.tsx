"use client";

import { addTransitionType, startTransition, useActionState, useState, ViewTransition, type ReactNode } from "react";
import { TRAIL_TRANSITION, trailTransition } from "@/components/polis/trail-flow";
import { Icon, type IconName } from "@/components/ui/icon";
import { cn, plural } from "@/lib/format";
import { setPathModeAction, type PathModeState } from "@/modules/diagnostic/actions";
import { STAGE_LABEL, type CatalogGroup } from "@/modules/learning/path";

export type CatalogMode = "GENERAL" | "AFFINITY";

const MODES: Array<{ mode: CatalogMode; label: string; icon: IconName; description: string }> = [
  { mode: "GENERAL", label: "Editorial", icon: "route", description: "Ordem editorial, igual para todas as pessoas: fundamentos, correntes e contexto." },
  { mode: "AFFINITY", label: "Por afinidade", icon: "target", description: "Depois dos fundamentos, começa pelas correntes mais próximas das suas respostas." },
];

const MODE_NAME: Record<CatalogMode, string> = { GENERAL: "ordem editorial", AFFINITY: "ordem por afinidade" };

/**
 * The catalog organized as the person's trail. Choosing an order saves it at
 * once (the same choice as on the result page) and moves the module cards to
 * their new places with a view transition. The cards are rendered on the
 * server; this component only arranges them. Without script, the buttons
 * submit the form and the page comes back in the saved order.
 */
export function CatalogTrail({
  cards,
  orders,
  saved,
  next,
  affinityAvailable,
  unavailableReason,
  filters,
}: {
  cards: Record<string, ReactNode>;
  orders: Record<CatalogMode, CatalogGroup[] | null>;
  saved: CatalogMode;
  /** Module of the next lesson in each order. */
  next: Record<CatalogMode, string | null>;
  affinityAvailable: boolean;
  /** Completes "A ordem por afinidade …" when it cannot be chosen. */
  unavailableReason: string;
  /** Shown between the order choice and the modules (the theme filters). */
  filters?: ReactNode;
}) {
  const [state, formAction, pending] = useActionState<PathModeState, FormData>(setPathModeAction, { mode: saved, saved: false });
  const [mode, setMode] = useState<CatalogMode>(saved);
  // Follow the order the server kept after a save (affinity may be unavailable).
  const [lastState, setLastState] = useState(state);
  if (state !== lastState) {
    setLastState(state);
    setMode(state.mode);
  }
  const shownMode: CatalogMode = mode === "AFFINITY" && orders.AFFINITY ? "AFFINITY" : "GENERAL";
  const groups = orders[shownMode] ?? orders.GENERAL ?? [];
  const description = MODES.find((m) => m.mode === shownMode)?.description;
  const unavailable = `A ordem por afinidade ${unavailableReason}`;

  const choose = (value: CatalogMode) => {
    startTransition(() => {
      addTransitionType(TRAIL_TRANSITION);
      setMode(value);
    });
  };

  return (
    <>
      <form action={formAction} className="surface-card mt-8 flex flex-col gap-3 p-4 md:flex-row md:items-center md:gap-6 md:p-5">
        <div className="min-w-0 md:flex-1">
          <p id="ordem-da-trilha" className="flex items-center gap-2 font-semibold">
            <Icon name="layers" size={18} className="flex-none text-action" /> Organizar a trilha
          </p>
          <p className="mt-1 text-meta text-ink-soft">{affinityAvailable ? description : `${description} ${unavailable}`}</p>
        </div>
        <div className="flex flex-col gap-2 md:items-end">
          <div role="group" aria-labelledby="ordem-da-trilha" className="grid grid-cols-2 gap-1 rounded-full bg-line-soft p-1">
            {MODES.map((option) => {
              const active = shownMode === option.mode;
              const disabled = option.mode === "AFFINITY" && !affinityAvailable;
              return (
                <button
                  key={option.mode}
                  type="submit"
                  name="mode"
                  value={option.mode}
                  aria-pressed={active}
                  disabled={disabled}
                  title={disabled ? unavailable : undefined}
                  onClick={(event) => {
                    if (active) event.preventDefault();
                    else choose(option.mode);
                  }}
                  className={cn(
                    "inline-flex min-h-[40px] items-center justify-center gap-2 rounded-full px-4 text-meta font-semibold transition-[background-color,color,box-shadow] duration-200",
                    active ? "bg-surface text-action shadow-[0_1px_3px_rgb(38_59_66/0.18)]" : "text-ink-soft hover:text-ink",
                    disabled && "cursor-not-allowed opacity-55 hover:text-ink-soft",
                  )}
                >
                  <Icon name={option.icon} size={16} className="flex-none" />
                  {option.label}
                </button>
              );
            })}
          </div>
          <p className="flex min-h-5 items-center gap-1.5 text-label text-ink-soft" aria-live="polite">
            {pending ? (
              "Salvando a ordem..."
            ) : state.saved ? (
              <>
                <Icon name="check" size={14} className="flex-none text-action" /> Ordem salva: a página inicial e o resultado seguem a mesma escolha.
              </>
            ) : (
              `Em uso: ${MODE_NAME[shownMode]}.`
            )}
          </p>
        </div>
      </form>

      {filters}

      <div className="mt-8 flex flex-col gap-10">
        {groups.map((group) => {
          const stage = STAGE_LABEL[group.stage];
          return (
            <section key={group.stage} aria-labelledby={`etapa-${group.stage}`}>
              <ViewTransition {...trailTransition("catalogo-etapa", group.stage)}>
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span aria-hidden="true" className="h-3.5 w-3.5 flex-none rotate-45 rounded-[3px] border-2 border-action bg-surface" />
                    <h2 id={`etapa-${group.stage}`} className="text-label font-semibold uppercase tracking-wider text-ink">
                      {stage.title}
                    </h2>
                    <span className="text-label text-ink-soft">{plural(group.slugs.length, "módulo", "módulos")}</span>
                  </div>
                  <p className="mt-1 pl-[26px] text-meta text-ink-soft">{stage.description}</p>
                </div>
              </ViewTransition>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.slugs.map((slug) => (
                  <li key={slug} className="flex">
                    <ViewTransition {...trailTransition("catalogo", slug)}>
                      <div className="relative flex w-full">
                        {cards[slug]}
                        {next[shownMode] === slug ? (
                          <span className="pointer-events-none absolute -top-2.5 left-4 z-10 inline-flex items-center gap-1 rounded-full bg-action px-2.5 py-0.5 text-label font-semibold text-white shadow-[0_2px_6px_rgb(38_59_66/0.25)]">
                            <Icon name="arrowRight" size={12} /> Próximo na trilha
                          </span>
                        ) : null}
                      </div>
                    </ViewTransition>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}
