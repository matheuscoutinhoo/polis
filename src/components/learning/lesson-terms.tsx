"use client";

import { useEffect } from "react";

/**
 * Button behavior of the highlighted terms of a lesson (lesson-blocks.tsx):
 * a click, Enter or Space on a word opens its definition, a native popover,
 * and the word reports whether it is open. One listener per page handles all
 * terms, including those of the opening paragraph.
 */
export function LessonTerms() {
  useEffect(() => {
    // Light dismiss may close an open definition on the pointer press over its own word;
    // the click that follows must then leave it closed instead of opening it again.
    let pressedOpen: string | null = null;
    const termOf = (target: EventTarget | null) => (target instanceof Element ? target.closest<HTMLElement>("[data-term]") : null);
    const popoverOf = (term: HTMLElement) => document.getElementById(term.dataset.term ?? "");

    const toggle = (term: HTMLElement, byPointer: boolean) => {
      const popover = popoverOf(term);
      if (!popover) return;
      const wasOpen = byPointer && pressedOpen === popover.id;
      pressedOpen = null;
      if (popover.matches(":popover-open")) {
        popover.hidePopover();
        return;
      }
      if (wasOpen) return;
      // `source` ties the definition to its word where supported (anchoring and focus order); older browsers ignore it.
      (popover.showPopover as (options?: { source?: HTMLElement }) => void).call(popover, { source: term });
    };
    const onPointerDown = (event: PointerEvent) => {
      const term = termOf(event.target);
      pressedOpen = term && popoverOf(term)?.matches(":popover-open") ? (term.dataset.term ?? null) : null;
    };
    const onClick = (event: MouseEvent) => {
      const term = termOf(event.target);
      if (!term) return;
      event.preventDefault();
      toggle(term, true);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const term = termOf(event.target);
      if (!term) return;
      event.preventDefault();
      toggle(term, false);
    };
    const onToggle = (event: Event) => {
      const popover = event.target;
      if (!(popover instanceof HTMLElement) || !popover.id || !("newState" in event)) return;
      const term = document.querySelector<HTMLElement>(`[data-term="${CSS.escape(popover.id)}"]`);
      term?.setAttribute("aria-expanded", String((event as ToggleEvent).newState === "open"));
    };

    // Capture: the press is seen before light dismiss closes the definition.
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKeyDown);
    // Toggle events do not bubble: listen while they travel down to the popover.
    document.addEventListener("toggle", onToggle, true);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("toggle", onToggle, true);
    };
  }, []);
  return null;
}
