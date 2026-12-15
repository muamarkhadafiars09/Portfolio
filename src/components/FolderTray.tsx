"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AnimatePresence,
  LazyMotion,
  domAnimation,
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * The landing's only navigation: the owner's folder stack, in layers.
 *
 * Every folder is his own artwork, exported from `reference hero section.svg`
 * as its own transparent layer of one 892 × 743 canvas
 * (`public/images/folders/tray-*.webp`), so a folder can come forward without
 * the rest of the stack moving. Stacking order is the paint order of the
 * original: Contact, Experience, About, Work, then the cover sheet — and the
 * CV card, which is not a folder, sits under all of them.
 *
 * Names: the folders print their own names in the artwork — debossed tone-on-tone
 * into the paper, which is how the design has it. Nothing is written over them;
 * the accessible name sits on each tab's hit band.
 *
 * Hit areas are the exposed strip of each tab, measured from the layers
 * (pixels of that layer no layer above it covers) and written as percentages
 * so they scale with the artwork.
 *
 * Motion, in two engines that never touch the same property:
 * - motion/react owns each layer's hover/focus lift (springs, so it tracks the
 *   pointer and reverses cleanly) — `transform` on `.tray__layer`.
 * - GSAP owns `.tray__depth`, one wrapper per layer, scrubbed against the
 *   tray's passage through the viewport at a rate proportional to how far back
 *   it sits. The pile reads as having depth; nothing is pinned, so the scroll
 *   stays native and the two-slide structure is untouched.
 * useReducedMotion drops all travel, and without scripting every tab is still
 * a plain link.
 */
type FolderKey = "contact" | "experience" | "about" | "work";

type Box = { left: number; top: number; width: number; height: number };

type Folder = {
  key: FolderKey;
  href: string;
  label: string;
  file?: false;
  box: Box;
};
type Cv = { key: "cv"; href: string; label: string; file: true; box: Box };

const FOLDERS: readonly Folder[] = [
  {
    key: "work",
    href: "/work",
    label: "Work",
    box: { left: 4.93, top: 30.69, width: 46.08, height: 16.55 },
  },
  {
    key: "about",
    href: "/about",
    label: "About",
    box: { left: 45.24, top: 17.7, width: 51.91, height: 17.43 },
  },
  {
    key: "experience",
    href: "/experience",
    label: "Experience",
    box: { left: 4.93, top: 17.7, width: 46.08, height: 16.55 },
  },
  {
    key: "contact",
    href: "/contact",
    label: "Contact",
    box: { left: 46.58, top: 5.32, width: 50.56, height: 16.89 },
  },
];

// The card's exposed strip, grown up into the paper above it to a 44px target
// and stopped at the Experience tab so it cannot steal that hit area.
const CV: Cv = {
  key: "cv",
  href: "/cv.pdf",
  label: "CV",
  file: true,
  box: { left: 4.93, top: 4.2, width: 43.05, height: 13.5 },
};

// DOM order is the paint order, back to front. `depth` is that same order as a
// parallax rate: the layer furthest back barely moves, the front ones move
// most, which is what sells a pile of paper as a pile.
const LAYERS = [
  { key: "contact", src: "/images/folders/tray-contact.webp", depth: 0.35 },
  { key: "experience", src: "/images/folders/tray-experience.webp", depth: 0.55 },
  { key: "about", src: "/images/folders/tray-about.webp", depth: 0.75 },
  { key: "work", src: "/images/folders/tray-work.webp", depth: 1 },
  { key: "cover", src: "/images/folders/tray-cover.webp", depth: 0.2 },
] as const;

/** Every layer file is 2× the CSS canvas. */
const FILE = { w: 1784, h: 1486 };
const FOLDER_KEYS: readonly FolderKey[] = ["contact", "experience", "about", "work"];
const LIFT = 13; // px at full proximity
const NEIGHBOUR = LIFT / 3;
const REACH = 0.45; // fraction of the tray width within which a folder reacts
const NAV_DELAY = 280; // ms of lift before the route changes
const SPRING = { stiffness: 320, damping: 30, mass: 0.6 } as const;
/** Half the parallax travel at depth 1: ±12px, small enough that a folder never
 *  drifts off its own hit strip (the strips are ~80px tall). */
const TRAVEL = 12;

function FolderLayer({
  name,
  src,
  lift,
}: {
  name: FolderKey;
  src: string;
  lift: MotionValue<number>;
}) {
  const smooth = useSpring(lift, SPRING);
  const transform = useTransform(smooth, (v) =>
    v < 0.05 ? "none" : `translateY(${-v}px) scale(${1 + v * 0.0009})`,
  );
  return (
    <m.div className={`tray__layer tray__layer--${name}`} style={{ transform }}>
      <Image src={src} alt="" width={FILE.w} height={FILE.h} priority unoptimized />
    </m.div>
  );
}

export default function FolderTray() {
  const reduceMotion = useReducedMotion();
  const router = useRouter();
  const trayRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);
  const [leaving, setLeaving] = useState<string | null>(null);

  const work = useMotionValue(0);
  const about = useMotionValue(0);
  const experience = useMotionValue(0);
  const contact = useMotionValue(0);
  const lifts: Record<FolderKey, MotionValue<number>> = { work, about, experience, contact };

  const active = leaving ?? hovered ?? focused;
  const activeLabel = active ? [...FOLDERS, CV].find((b) => b.key === active)?.label : null;
  const cvOut = active === "cv";

  // The pile's depth: one timeline, one trigger on the tray's passage through
  // the viewport, every layer scrubbed at its own rate from the same clock.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tray = trayRef.current;
        if (!tray) return;
        const layers = gsap.utils.toArray<HTMLElement>(".tray__depth", tray);
        if (!layers.length) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: tray,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        });
        for (const el of layers) {
          const f = Number(el.dataset.depth) || 1;
          tl.fromTo(
            el,
            { y: TRAVEL * f },
            { y: -TRAVEL * f, ease: "none" },
            0,
          );
        }
      });
      return () => mm.revert();
    },
    { scope: trayRef },
  );

  // A lifted folder must not stay lifted if the OS setting flips mid-session.
  useEffect(() => {
    if (!reduceMotion) return;
    for (const mv of [work, about, experience, contact]) mv.set(0);
  }, [reduceMotion, work, about, experience, contact]);

  function setLifts(targets: Partial<Record<FolderKey, number>>) {
    for (const key of FOLDER_KEYS) lifts[key].set(targets[key] ?? 0);
  }

  // `leaving` is a latch: it holds the deck still for the 280ms between the
  // lift and the route change. Leaving the page normally throws the state away,
  // but the CV is a real file navigation and a browser may hand this page back
  // from bfcache with React state intact — including that latch. Left set, the
  // deck never lifts or names a folder again, while every band still navigates
  // (the click handler bails out before it can preventDefault). pageshow is the
  // event a restore fires, so it is where the latch is released.
  useEffect(() => {
    function resume() {
      setLeaving(null);
      setHovered(null);
      setFocused(null);
      setLifts({});
    }
    window.addEventListener("pageshow", resume);
    return () => window.removeEventListener("pageshow", resume);
    // setLifts only writes to the motion values above, which never change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Distance from the pointer to each tab's strip: the closest folder takes the
  // full lift, the runner-up a third, everything else stays put. Height and
  // width come from the same percentages as the hit areas, so the response and
  // the clickable region can never drift apart.
  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (reduceMotion || leaving) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width) return;
    const reach = rect.width * REACH;
    const scored = FOLDERS.map(({ key, box }) => {
      const x = rect.left + (box.left / 100) * rect.width;
      const y = rect.top + (box.top / 100) * rect.height;
      const dx = Math.max(x - event.clientX, 0, event.clientX - x - (box.width / 100) * rect.width);
      const dy = Math.max(y - event.clientY, 0, event.clientY - y - (box.height / 100) * rect.height);
      return { key, near: Math.max(0, 1 - Math.hypot(dx, dy) / reach) };
    }).sort((a, b) => b.near - a.near);

    const targets: Partial<Record<FolderKey, number>> = {
      [scored[0].key]: LIFT * scored[0].near,
      [scored[1].key]: NEIGHBOUR * scored[1].near,
    };
    // A folder holding keyboard focus stays out, whatever the pointer does.
    if (focused && focused !== "cv") {
      targets[focused as FolderKey] = Math.max(targets[focused as FolderKey] ?? 0, LIFT);
    }
    setLifts(targets);
  }

  function onPointerLeave() {
    setHovered(null);
    if (reduceMotion) return;
    const held = focused && focused !== "cv" ? focused : null;
    setLifts(held ? { [held as FolderKey]: LIFT } : {});
  }

  function onBandFocus(key: string) {
    setFocused(key);
    if (!reduceMotion && key !== "cv") lifts[key as FolderKey].set(LIFT);
  }

  function onBandBlur(key: string) {
    setFocused(null);
    if (key !== "cv" && hovered !== key) lifts[key as FolderKey].set(0);
  }

  // The tab lifts first, then the route changes — the selection is the same
  // gesture as the hover. Modified clicks, no-JS and reduced motion all keep
  // the plain link behaviour.
  function onBandClick(
    event: React.MouseEvent<HTMLAnchorElement>,
    band: { key: string; href: string; file?: boolean },
  ) {
    if (
      leaving ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    event.preventDefault();
    setLeaving(band.key);
    if (band.key !== "cv") lifts[band.key as FolderKey].set(LIFT);
    window.setTimeout(() => {
      if (band.file) window.location.assign(band.href);
      else router.push(band.href);
    }, NAV_DELAY);
  }

  return (
    <LazyMotion features={domAnimation} strict>
      <div
        className="tray"
        ref={trayRef}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        {/* The CV card: a loose card inside the stack, not a folder, so it
            keeps its own slot under the folders and is pulled out from behind
            them — 13% of its own height plus a 3° tilt, because a white card
            rising out of a white page has no edge to read without one. It
            never leaves the tray, so it cannot reach the text above. */}
        <m.div
          aria-hidden="true"
          className="tray__cv"
          initial={false}
          animate={cvOut ? { y: reduceMotion ? "0%" : "-13%", rotate: reduceMotion ? 0 : -3 } : { y: "0%", rotate: 0 }}
          transition={{ type: "spring", stiffness: 420, damping: 34, mass: 0.6 }}
        >
          {/* unoptimized: the file is already exactly the size of this slot,
              and the optimizer can wedge when a request is cancelled. */}
          <Image src="/images/folders/tray-cv.webp" alt="" width={785} height={1034} unoptimized />
        </m.div>

        {LAYERS.map((layer) => {
          if (layer.key === "cover") {
            return (
              <div className="tray__depth" key={layer.key} data-depth={layer.depth}>
                <div className="tray__layer tray__layer--cover">
                  <Image src={layer.src} alt="" width={FILE.w} height={FILE.h} priority unoptimized />
                </div>
              </div>
            );
          }
          return (
            <div className="tray__depth" key={layer.key} data-depth={layer.depth}>
              <FolderLayer name={layer.key} src={layer.src} lift={lifts[layer.key]} />
            </div>
          );
        })}

        <nav
          aria-label="Sections"
          className="tray__bands"
          onPointerLeave={() => setHovered(null)}
        >
          {[...FOLDERS, CV].map((band) => {
            const shared = {
              "aria-label": band.file
                ? `Open the ${band.label} PDF`
                : `Open ${band.label}`,
              className: `tray__band tray__band--${band.key}`,
              style: {
                left: `${band.box.left}%`,
                top: `${band.box.top}%`,
                width: `${band.box.width}%`,
                height: `${band.box.height}%`,
              },
              onPointerEnter: () => setHovered(band.key),
              onPointerLeave: () => setHovered(null),
              onFocus: () => onBandFocus(band.key),
              onBlur: () => onBandBlur(band.key),
              onClick: (event: React.MouseEvent<HTMLAnchorElement>) => onBandClick(event, band),
            };
            return band.key === "cv" ? (
              <a key={band.key} href={band.href} {...shared} />
            ) : (
              <Link key={band.key} href={band.href} {...shared} />
            );
          })}
        </nav>

        {/* One reserved line under the stack: names the folder under the pointer
            or holding focus. Motion owns the swap so the line crossfades in
            place (both spans share one grid cell) instead of snapping. */}
        <p className="tray__hint" aria-hidden="true">
          <AnimatePresence initial={false}>
            <m.span
              key={active ?? "idle"}
              // Same contrast step the old CSS gave the hovered line.
              style={{ color: activeLabel ? "var(--ink-2)" : undefined }}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduceMotion ? 0 : -4 }}
              transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
            >
              {activeLabel ? `Open ${activeLabel}` : ""}
            </m.span>
          </AnimatePresence>
        </p>
      </div>
    </LazyMotion>
  );
}
