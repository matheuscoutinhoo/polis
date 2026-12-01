"use client";

import { useEffect, useRef } from "react";
import { Icon } from "@/components/ui/icon";

type Section = { id: string; title: string };

/**
 * Follows the reading of the lesson path `targetId`: sets --lesson-progress
 * (0 to 1) on it and marks each section as read, current or upcoming against a
 * line at 45% of the screen. On small screens, where the rail beside the text
 * is hidden and a section's heading has left the screen by the time it is read,
 * a bar under the header carries the same stations along the reading: each one
 * is checked as its section is read, next to the title of the current one. It
 * writes to the DOM directly, so scrolling never re-renders the lesson.
 */
export function ReadingProgress({ targetId, sections }: { targetId: string; sections: Section[] }) {
  const trackerRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLSpanElement>(null);
  const withStations = sections.length > 1;

  useEffect(() => {
    const path = document.getElementById(targetId);
    if (!path) return;
    const elements = Array.from(path.querySelectorAll<HTMLElement>("[data-lesson-section]"));
    const tracker = trackerRef.current;
    const stations = new Map(Array.from(tracker?.querySelectorAll<HTMLElement>("[data-station]") ?? []).map((el) => [el.dataset.station ?? "", el]));
    const order = new Map(sections.map((section, index) => [section.id, index]));
    let frame = 0;
    let shown = -1;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.45;
      const box = path.getBoundingClientRect();
      const progress = box.height > 0 ? Math.min(1, Math.max(0, (line - box.top) / box.height)) : 0;
      path.style.setProperty("--lesson-progress", progress.toFixed(4));
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;

      let current = -1;
      let read = 0;
      for (const section of elements) {
        const rect = section.getBoundingClientRect();
        const state = rect.bottom < line ? "read" : rect.top <= line ? "current" : "upcoming";
        section.dataset.state = state;
        const id = section.getAttribute("aria-labelledby") ?? "";
        const station = stations.get(id);
        if (!station) continue;
        station.dataset.state = state;
        if (state === "current") station.setAttribute("aria-current", "step");
        else station.removeAttribute("aria-current");
        if (state === "read") read++;
        if (state === "current") current = order.get(id) ?? -1;
      }

      if (!tracker) return;
      // From the start of the lesson text until it leaves the screen above the header.
      tracker.dataset.visible = String(box.top <= line && box.bottom > 160);
      const active = current >= 0 ? current : Math.min(read, sections.length - 1);
      if (active !== shown && sections[active]) {
        shown = active;
        if (titleRef.current) titleRef.current.textContent = sections[active].title;
        if (countRef.current) countRef.current.textContent = `${active + 1}/${sections.length}`;
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [targetId, sections]);

  const bar = (
    <span aria-hidden="true" className="block h-[3px] bg-line-soft">
      <span ref={barRef} className="block h-full origin-left bg-action" style={{ transform: "scaleX(0)" }} />
    </span>
  );

  if (!withStations) return <span className="fixed inset-x-0 top-16 z-30 block md:hidden">{bar}</span>;

  return (
    <nav ref={trackerRef} aria-label="Progresso da leitura" data-visible="false" className="reading-tracker fixed inset-x-0 top-16 z-30 md:hidden">
      <div className="flex items-center gap-3 border-b border-line-soft bg-surface/95 px-4 py-2.5 backdrop-blur-sm min-[400px]:px-5">
        <ol className="flex flex-none items-center">
          {sections.map((section, index) => (
            <li key={section.id} className="tracker-item flex items-center">
              {index > 0 ? <span aria-hidden="true" className="tracker-link mx-1 h-0.5 w-2.5 rounded-full" /> : null}
              <a href={`#${section.id}`} data-station={section.id} data-state="upcoming" className="tracker-station relative flex h-7 w-7 items-center justify-center rounded-full">
                <Icon name="check" size={14} strokeWidth={2.75} />
                <span className="sr-only">{section.title}</span>
              </a>
            </li>
          ))}
        </ol>
        <p className="min-w-0 flex-1 truncate text-meta" aria-hidden="true">
          <span ref={countRef} className="font-semibold text-action">
            1/{sections.length}
          </span>{" "}
          <span ref={titleRef} className="text-ink">
            {sections[0]?.title}
          </span>
        </p>
      </div>
      {bar}
    </nav>
  );
}
