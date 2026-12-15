"use client";

import { useEffect } from "react";

/**
 * Writes the pointer's position into `--fx/--fy` on whichever `[data-flair]`
 * control is under it, so the CSS disc (globals.css) grows from the point the
 * pointer actually entered instead of the centre.
 *
 * One delegated listener for the whole document, one rAF per frame at most, and
 * nothing at all on a touch device — where the stylesheet only shows the disc
 * on `hover: hover`, so there would be nothing to position. The listener is
 * passive and never reads layout except in the frame it writes in.
 */
export default function PointerFlair() {
  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;

    let element: HTMLElement | null = null;
    let x = 0;
    let y = 0;
    let queued = false;

    const flush = () => {
      queued = false;
      if (!element) return;
      const rect = element.getBoundingClientRect();
      element.style.setProperty("--fx", `${x - rect.left}px`);
      element.style.setProperty("--fy", `${y - rect.top}px`);
    };

    const onMove = (event: PointerEvent) => {
      const hit = event.target instanceof Element ? event.target.closest("[data-flair]") : null;
      if (!(hit instanceof HTMLElement)) return;
      element = hit;
      x = event.clientX;
      y = event.clientY;
      if (queued) return;
      queued = true;
      requestAnimationFrame(flush);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  return null;
}
