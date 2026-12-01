"use client";

import { useEffect, useRef } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/format";
import type { ProcessView } from "@/modules/events/procedure";

const STATE_LABEL = { done: "etapa concluída", current: "etapa atual", upcoming: "etapa seguinte" } as const;

/**
 * Stages of a rite as a track: done stages carry a check, the current one is
 * highlighted. On small screens the track scrolls sideways by touch, starting
 * with the current stage in view.
 */
export function StageTrack({ stages, end }: { stages: ProcessView["stages"]; end: "done" | "stopped" | null }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = ref.current;
    const current = box?.querySelector<HTMLElement>('[aria-current="step"]');
    if (!box || !current || box.scrollWidth <= box.clientWidth) return;
    box.scrollLeft = current.offsetLeft - (box.clientWidth - current.offsetWidth) / 2;
  }, []);

  return (
    <div ref={ref} className="scrollbar-none scroll-fade-x relative -mx-4 mt-6 overflow-x-auto overscroll-x-contain px-4 sm:-mx-6 sm:px-6 md:mx-0 md:overflow-visible md:px-0">
      <ol aria-label="Etapas do rito" className="flex w-max min-w-full md:w-auto">
        {stages.map((stage, index) => {
          const current = stage.state === "current";
          const finished = stage.state === "done" || (current && end === "done");
          const stopped = current && end === "stopped";
          return (
            <li key={stage.key} aria-current={current ? "step" : undefined} className="relative flex w-24 flex-none flex-col items-center px-1 text-center sm:w-28 md:w-auto md:min-w-0 md:flex-1">
              {index > 0 ? (
                <span aria-hidden="true" className={cn("absolute top-4 right-1/2 h-0.5 w-full -translate-y-1/2", stage.state === "upcoming" ? "bg-line" : "bg-action")} />
              ) : null}
              <span
                aria-hidden="true"
                className={cn(
                  "relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2",
                  stopped
                    ? "border-danger bg-danger-bg text-danger"
                    : finished
                      ? "border-action bg-action text-white"
                      : current
                        ? "border-action bg-surface text-action"
                        : "border-line bg-surface",
                  current && "ring-4 ring-action/15",
                )}
              >
                {stopped ? (
                  <Icon name="close" size={16} />
                ) : finished ? (
                  <Icon name="check" size={16} />
                ) : current ? (
                  <>
                    <span className="absolute inset-0 rounded-full bg-action/20 motion-safe:animate-ping" />
                    <span className="relative h-2.5 w-2.5 rounded-full bg-action" />
                  </>
                ) : (
                  <span className="h-2 w-2 rounded-full bg-line" />
                )}
              </span>
              <span className={cn("mt-2 text-meta leading-tight font-semibold", stage.state === "upcoming" ? "text-ink-soft" : "text-ink")}>{stage.label}</span>
              {stage.hint ? <span className="mt-0.5 text-label leading-tight text-ink-soft">{stage.hint}</span> : null}
              <span className="sr-only">, {STATE_LABEL[stage.state]}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
