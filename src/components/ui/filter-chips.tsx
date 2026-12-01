"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/format";

/** Count inside a filter chip; screen readers hear it as "(3 módulos)". */
export function FilterCount({ value, active, unit }: { value: number; active: boolean; unit: readonly [singular: string, plural: string] }) {
  return (
    <span className={cn("min-w-6 rounded-full px-1.5 text-center text-meta font-semibold text-ink-soft", active ? "bg-surface" : "bg-line-soft")}>
      <span className="sr-only">(</span>
      {value}
      <span className="sr-only"> {value === 1 ? unit[0] : unit[1]})</span>
    </span>
  );
}

/**
 * A row of filter chips: it wraps on wider screens and, on small ones, scrolls
 * sideways by touch, without a visible scrollbar and with soft edges. `relative`
 * keeps the absolutely positioned sr-only counts inside the scroller's clip.
 */
export function ChipScroller({ label, className, children }: { label: string; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  // The chosen chip may sit beyond the edge of a small screen: center it, sideways only (after every render, so also after a filter change).
  useEffect(() => {
    const nav = ref.current;
    const chip = nav?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!nav || !chip || nav.scrollWidth <= nav.clientWidth) return;
    nav.scrollLeft = chip.offsetLeft - (nav.clientWidth - chip.offsetWidth) / 2;
  });
  return (
    <nav
      ref={ref}
      aria-label={label}
      className={cn(
        "scrollbar-none scroll-fade-x relative -mx-4 overflow-x-auto overscroll-x-contain px-4 pb-1 min-[400px]:-mx-5 min-[400px]:px-5 sm:mx-0 sm:overflow-visible sm:px-0 sm:pb-0",
        className,
      )}
    >
      <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap">{children}</div>
    </nav>
  );
}
