"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Scroll entrances, one ScrollTrigger.batch per variant.
 *
 * Every variant here used to be a CSS transition toggled by a `.is-visible`
 * class. The motion is the same; the engine is GSAP, so scrubbed work
 * (the tray's depth, see FolderTray) and triggered work share one clock and
 * one place to look. Each entry carries its reason:
 *
 * - `.about-stage`   reading order, in short beats (60ms). 8px of travel only:
 *                    a page being set, not sliding in.
 * - `.exp-row`       enters from the time-column side (x, from the left), so
 *                    movement runs along the chronological axis. 90ms per row.
 * - `.exp-part`      inside a row: period+type, role, org, bullets — 55ms
 *                    apart, starting after the row has landed, so the row
 *                    reads top-down instead of arriving as one block.
 * - `.skill-row`     a reference list assembling quietly. 240ms base because
 *                    the bio stages own 0–180ms: the list follows them.
 * - `.step-item`     the process counts itself off, 100ms per step, 10px rise.
 * - `.step-part`     number → title → text, 45ms, opacity only: a second
 *                    travel would stack on the card's own rise.
 * - `.contact-stage` heading → paragraph, 70ms.
 * - `.contact-step`  the three ways to reach out. Opacity only, deliberately:
 *                    the buttons own their hover lift and press scale, and an
 *                    animated transform would out-specify both.
 *
 * Two-way, like the system it replaces: entering plays in, leaving back
 * reverses out (ease-in, short) so a section never stays hidden after a
 * scroll up and never plays twice from one direction.
 */

type Variant = {
  sel: string;
  from: gsap.TweenVars;
  to: gsap.TweenVars;
  delay: number;
};

const VARIANTS: Variant[] = [
  {
    sel: ".about-stage",
    from: { opacity: 0, y: 8 },
    to: { opacity: 1, y: 0, duration: 0.7, ease: "power2.out", stagger: 0.06 },
    delay: 0,
  },
  {
    sel: ".exp-row",
    from: { opacity: 0, x: -16 },
    to: { opacity: 1, x: 0, duration: 0.7, ease: "power2.out", stagger: 0.09 },
    delay: 0,
  },
  {
    sel: ".exp-part",
    from: { opacity: 0, y: 6 },
    to: { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", stagger: 0.055 },
    delay: 0.09,
  },
  {
    sel: ".skill-row",
    from: { opacity: 0, y: 7 },
    to: { opacity: 1, y: 0, duration: 0.7, ease: "power2.out", stagger: 0.06 },
    delay: 0.24,
  },
  {
    sel: ".step-item",
    from: { opacity: 0, y: 10 },
    to: { opacity: 1, y: 0, duration: 0.56, ease: "power2.out", stagger: 0.1 },
    delay: 0,
  },
  {
    sel: ".step-part",
    from: { opacity: 0 },
    to: { opacity: 1, duration: 0.42, ease: "power1.out", stagger: 0.045 },
    delay: 0.06,
  },
  {
    sel: ".contact-stage",
    from: { opacity: 0, y: 8 },
    to: { opacity: 1, y: 0, duration: 0.7, ease: "power2.out", stagger: 0.07 },
    delay: 0,
  },
  {
    sel: ".contact-step",
    from: { opacity: 0 },
    to: { opacity: 1, duration: 0.7, ease: "power2.out", stagger: 0.07 },
    // The heading and the paragraph own 0 and 70ms; the actions continue the
    // same count instead of restarting it, so the card reads as one sequence.
    delay: 0.14,
  },
];

/** Where a block counts as arrived: its top at 88% of the viewport. */
const START = "top 88%";

export default function ScrollReveal() {
  useGSAP(() => {
    // matchMedia, not a one-off check: flipping the OS preference mid-session
    // tears every trigger down and clears the inline styles it wrote.
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      for (const { sel, from, to, delay } of VARIANTS) {
        const els = gsap.utils.toArray<HTMLElement>(sel);
        if (!els.length) continue;

        gsap.set(els, from);

        const play = (batch: Element[]) =>
          gsap.to(batch, { ...to, delay, overwrite: "auto" });
        // Reversing out is faster than arriving and lands with an ease-in:
        // a block on its way out is no longer being read.
        const hide = (batch: Element[]) =>
          gsap.to(batch, {
            ...from,
            duration: 0.25,
            ease: "power1.in",
            delay: 0,
            overwrite: "auto",
          });

        // All four edges, not just the downward pair: a page opened at a hash
        // starts with blocks above the viewport that have never entered, and
        // scrolling up into them only fires onEnterBack. Without it they stay
        // at the hidden frame forever.
        ScrollTrigger.batch(els, {
          start: START,
          onEnter: play,
          onEnterBack: play,
          onLeave: hide,
          onLeaveBack: hide,
        });
      }

      // Fonts and images settle after mount and move every trigger's start.
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    });

    return () => mm.revert();
  });

  return null;
}
