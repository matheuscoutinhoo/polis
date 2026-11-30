"use client";

import { useEffect, useRef } from "react";

/**
 * Follows the reading of the lesson path `targetId`: sets --lesson-progress
 * (0 to 1) on it, marks each section as read, current or upcoming, and fills
 * the thin bar under the header on small screens. It writes to the DOM
 * directly, so scrolling never re-renders the lesson.
 */
export function ReadingProgress({ targetId }: { targetId: string }) {
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const path = document.getElementById(targetId);
    if (!path) return;
    const sections = Array.from(path.querySelectorAll<HTMLElement>("[data-lesson-section]"));
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.45;
      const box = path.getBoundingClientRect();
      const progress = box.height > 0 ? Math.min(1, Math.max(0, (line - box.top) / box.height)) : 0;
      path.style.setProperty("--lesson-progress", progress.toFixed(4));
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        section.dataset.state = rect.bottom < line ? "read" : rect.top <= line ? "current" : "upcoming";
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
  }, [targetId]);

  return (
    <span aria-hidden="true" className="fixed inset-x-0 top-16 z-30 block h-[3px] bg-line-soft md:hidden">
      <span ref={barRef} className="block h-full origin-left bg-action" style={{ transform: "scaleX(0)" }} />
    </span>
  );
}
