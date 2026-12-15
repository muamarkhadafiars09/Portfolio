"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { buildSpreads, type BinderPage } from "@/src/content/binderPages";
import { thumbOf } from "@/src/content/projects";

/* The binder: a closed leather cover you open into a two-page spread, rings
   on the spine, and the prints of every sheet taped onto the pages. Turning
   is a real sheet flip around the spine — the axis is vertical, so the pages
   swap left/right, not top/bottom.

   Motion contract (docs/plans/2026-10-22-portfolio-animation-prd.md):
   it reflects state, never blocks input, answers prefers-reduced-motion and
   touch screens by going instant, and is transform/opacity only. Without
   scripting the cover is removed by <noscript> and every sheet is still
   reachable as a plain link list below the binder. */

const DUR = 560;

/**
 * The binder prints never touch /_next/image.
 *
 * A 240px slot asked the optimizer to encode a fresh 256/320/384px variant of
 * every cover on first view. That both cost a server round trip per print and
 * — measured on this machine — left the URL wedged for the rest of the process
 * whenever a request was cancelled mid-encode (closing the tab while the
 * spread paints is enough): the next visitor's image would never finish
 * loading. The thumbs in /images/work/thumbs are pre-cut at 720px instead
 * (3× the slot on a 1x screen), so the page just references a file.
 */
type Phase = "closed" | "opening" | "open";

type Leaf = {
  front: number | null;
  back: number | null;
  from: number;
  to: number;
  target: number;
};

function prefersInstant(): boolean {
  return (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    window.matchMedia("(max-width: 560px)").matches
  );
}

export default function WorkBinder({ pages }: { pages: BinderPage[] }) {
  const spreads = useMemo(() => buildSpreads(pages.length), [pages.length]);

  const [phase, setPhase] = useState<Phase>("closed");
  const [spread, setSpread] = useState(0);
  const [view, setView] = useState(spreads[0]);
  const [leaf, setLeaf] = useState<Leaf | null>(null);

  const busy = useRef(false);
  const leafRef = useRef<HTMLDivElement>(null);
  const coverCardRef = useRef<HTMLButtonElement>(null);
  const coverStageRef = useRef<HTMLDivElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);

  /* A spread's pages are not in the DOM until they are shown, so a page seen
     for the first time mid-turn would flash blank mats. Warm the next spread
     a step ahead — same src and sizes as the prints, so the real page is a
     cache hit instead of a download. */
  const warm = useMemo(() => {
    if (phase === "closed") return [];
    const next = spreads[spread + 1];
    if (!next) return [];
    return [next.left, next.right]
      .filter((n): n is number => n !== null)
      .flatMap((n) => pages[n].prints);
  }, [phase, spread, spreads, pages]);

  /* Deep link / reload: #spread-2 opens the binder on that spread. */
  useEffect(() => {
    const m = /#spread-(\d+)/.exec(window.location.hash);
    if (!m) return;
    const n = Math.max(0, Math.min(spreads.length - 1, Number(m[1]) - 1));
    setPhase("open");
    setSpread(n);
    setView(spreads[n]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const writeHash = (n: number) => {
    try {
      history.replaceState(null, "", `#spread-${n + 1}`);
    } catch {
      /* file:// or sandboxed — the binder still works */
    }
  };

  const openBinder = useCallback(() => {
    if (phase !== "closed") return;
    const instant = prefersInstant();
    setPhase(instant ? "open" : "opening");
    writeHash(spread);
    if (instant) return;

    const card = coverCardRef.current;
    const stage = coverStageRef.current;
    const shell = shellRef.current;
    if (!card || !stage || !shell) return;

    shell.animate(
      [
        { opacity: 0, transform: "translateY(12px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 440, delay: 140, easing: "cubic-bezier(.22,.9,.3,1)", fill: "backwards" },
    );
    const hinge = card.animate(
      [
        { transform: "rotateY(0deg)", opacity: 1 },
        { transform: "rotateY(-72deg)", opacity: 1, offset: 0.6 },
        { transform: "rotateY(-96deg)", opacity: 0 },
      ],
      { duration: DUR, easing: "cubic-bezier(.4,0,.5,1)", fill: "forwards" },
    );
    stage.animate([{ opacity: 1, offset: 0.6 }, { opacity: 0 }], {
      duration: DUR,
      fill: "forwards",
    });
    hinge.onfinish = () => setPhase("open");
  }, [phase, spread]);

  const turn = useCallback(
    (dir: 1 | -1) => {
      if (busy.current || phase === "closed") return;
      const target = spread + dir;
      if (target < 0 || target >= spreads.length) return;

      const current = spreads[spread];
      const next = spreads[target];

      if (prefersInstant()) {
        setSpread(target);
        setView(next);
        writeHash(target);
        return;
      }

      busy.current = true;
      /* The half the sheet uncovers changes immediately; the half it lands on
         changes when the sheet is down — otherwise a duplicate page shows
         under the lifting sheet. */
      setLeaf({
        front: dir > 0 ? current.right : next.right,
        back: dir > 0 ? next.left : current.left,
        from: dir > 0 ? 0 : -180,
        to: dir > 0 ? -180 : 0,
        target,
      });
      setView(
        dir > 0
          ? { left: current.left, right: next.right }
          : { left: next.left, right: current.right },
      );
    },
    [phase, spread, spreads],
  );

  useEffect(() => {
    const el = leafRef.current;
    if (!leaf || !el) return;
    el.classList.add("is-turning");
    const anim = el.animate(
      [
        { transform: `rotateY(${leaf.from}deg) scale(1)` },
        { transform: "rotateY(-90deg) scale(.955)", offset: 0.5 },
        { transform: `rotateY(${leaf.to}deg) scale(1)` },
      ],
      { duration: DUR, easing: "cubic-bezier(.4,0,.55,1)", fill: "forwards" },
    );
    anim.onfinish = () => {
      setSpread(leaf.target);
      setView(spreads[leaf.target]);
      setLeaf(null);
      busy.current = false;
      writeHash(leaf.target);
    };
  }, [leaf, spreads]);

  /* The prints land on the page. Once the cover is off (or a turn has settled)
     each print on the spread fades in and settles 6px down, 60ms apart, in
     reading order — left page first, then right. `translate` is animated as
     its own property, so the print's rotation (`transform`) and the hover lift
     that overwrites `transform` are both untouched; the 5-step cap keeps a
     busy spread under half a second of stagger. Reduced motion and the phone's
     stacked list stay instant. */
  useEffect(() => {
    if (phase !== "open" || leaf) return;
    if (prefersInstant()) return;
    const shell = shellRef.current;
    if (!shell) return;
    shell.querySelectorAll<HTMLElement>(".binder-page .binder-print").forEach((el, i) => {
      el.animate(
        [
          { opacity: 0, translate: "0 6px" },
          { opacity: 1, translate: "0 0" },
        ],
        {
          duration: 520,
          delay: Math.min(i, 5) * 60,
          easing: "cubic-bezier(.22,.9,.3,1)",
          fill: "backwards",
        },
      );
    });
  }, [phase, spread, leaf]);

  const renderPage = (slot: number | null, interactive = true) =>
    slot === null ? (
      /* The inside of the front cover: leather, with the binder's contents
         pasted onto it — twelve works were reachable only by turning pages
         otherwise, so the first spread answers "what is in here" before a
         single turn. */
      <div className="binder-inside">
        <Image
          src="/images/binder/leather.webp"
          alt=""
          fill
          unoptimized
          className="binder-inside__art"
        />
        <div className="binder-index">
          <p className="binder-index__title">Contents</p>
          <ol className="binder-index__list">
            {pages.flatMap((page) =>
              page.prints.map((print) => (
                <li key={print.slug}>
                  <span className="binder-index__name">{print.title}</span>
                  <span className="binder-index__year">
                    {print.year ?? "n.d."}
                  </span>
                </li>
              )),
            )}
          </ol>
        </div>
      </div>
    ) : (
      pages[slot].prints.map((print, i) => (
        <Link
          key={print.slug}
          href={`/karya/${print.slug}`}
          className="binder-print"
          data-slot={i}
          data-count={pages[slot].prints.length}
          /* story-format art needs its own slot geometry (see globals.css) */
          data-tall={print.ratio === "9 / 16" ? "" : undefined}
          /* the leaf holds a copy of a page for 560ms — keep it out of the tab
             order so keyboard focus never lands on the turning sheet */
          tabIndex={interactive ? undefined : -1}
          style={{ "--ar": print.ratio } as React.CSSProperties}
          aria-label={`${print.title}: open project`}
        >
          <span className="binder-print__art">
            <Image
              src={thumbOf(print.cover)}
              alt=""
              fill
              unoptimized
              style={{ objectFit: "cover" }}
            />
          </span>
          {/* Printed under the mat, in the print's own rotated frame, so it
              reads as written on the page rather than as a UI label. */}
          <span className="binder-print__caption" aria-hidden="true">
            {print.title}
            {print.year ? `, ${print.year}` : ""}
          </span>
        </Link>
      ))
    );

  const pageLabel = (slot: number | null) =>
    slot === null ? "Contents" : `Page ${slot + 1} of ${pages.length}`;
  const status =
    view.left === null
      ? `Page ${(view.right ?? 0) + 1} of ${pages.length}`
      : `Pages ${(view.left ?? 0) + 1}–${(view.right ?? view.left ?? 0) + 1} of ${pages.length}`;

  return (
    <div className="work-binder" data-open={phase !== "closed"}>
      <noscript>
        {/* No quotes in this CSS on purpose: React escapes `"` to `&quot;`
            inside the SSR string and `<style>` is a raw-text element, so an
            attribute selector would arrive as `[data-open=&quot;false&quot;]`
            and never match. `false` is a valid unquoted CSS identifier. */}
        <style>{`
          .binder-cover { display: none; }
          .work-binder[data-open=false] .binder-shell,
          .work-binder[data-open=false] .binder-nav { visibility: visible; }
        `}</style>
      </noscript>

      <div className="binder-stage">
        <div className="binder-shell" ref={shellRef}>
          <Image
            src="/images/binder/leather.webp"
            alt=""
            fill
            unoptimized
            className="binder-shell__art"
          />
          <div
            className="binder-spread"
            tabIndex={0}
            role="group"
            aria-label="Work binder, use the left and right arrow keys to turn pages"
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") turn(-1);
              else if (e.key === "ArrowRight") turn(1);
            }}
            onPointerDown={(e) => {
              drag.current = { x: e.clientX, y: e.clientY };
            }}
            onPointerUp={(e) => {
              const start = drag.current;
              drag.current = null;
              if (!start || phase === "closed") return;
              const dx = e.clientX - start.x;
              const dy = e.clientY - start.y;
              if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.4) {
                turn(dx < 0 ? 1 : -1);
              }
            }}
          >
            <section
              className={`binder-page binder-page--l${view.left === null ? " binder-page--cover" : ""}`}
              aria-label={pageLabel(view.left)}
            >
              {renderPage(view.left)}
            </section>
            <section className="binder-page binder-page--r" aria-label={pageLabel(view.right)}>
              {renderPage(view.right)}
            </section>

            {leaf && (
              <div
                className="binder-leaf"
                ref={leafRef}
                aria-hidden="true"
                style={{ transform: `rotateY(${leaf.from}deg)` }}
              >
                <div className="binder-leaf__face binder-leaf__face--front">
                  {renderPage(leaf.front, false)}
                </div>
                <div className="binder-leaf__face binder-leaf__face--back">
                  {renderPage(leaf.back, false)}
                </div>
              </div>
            )}
          </div>

          <div className="binder-rings" aria-hidden="true">
            {Array.from({ length: 8 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
        </div>

        {warm.length > 0 && (
          <div className="binder-preload" aria-hidden="true">
            {warm.map((print) => (
              <Image
                key={print.slug}
                src={thumbOf(print.cover)}
                alt=""
                fill
                unoptimized
                loading="eager"
              />
            ))}
          </div>
        )}

        <nav className="binder-nav" aria-label="Binder pages">
          <div className="binder-nav__group">
            <button
              type="button"
              className="binder-nav__btn"
              data-flair
              onClick={() => turn(-1)}
              disabled={spread === 0 || phase === "closed"}
            >
              Previous work
            </button>
            <button
              type="button"
              className="binder-nav__btn"
              data-flair
              onClick={() => turn(1)}
              disabled={spread === spreads.length - 1 || phase === "closed"}
            >
              Next work
            </button>
          </div>
          <p className="binder-nav__status" aria-live="polite">
            {status}
          </p>
        </nav>

        {phase !== "open" && (
          <div className="binder-cover" ref={coverStageRef}>
            <button
              type="button"
              className="binder-cover__card"
              ref={coverCardRef}
              onClick={openBinder}
              aria-label="Open the work binder"
            >
              <Image
                src="/images/binder/cover.webp"
                alt=""
                width={1120}
                height={885}
                unoptimized
                className="binder-cover__art"
              />
              <span className="binder-cover__cta" aria-hidden="true">
                Open the binder
              </span>
            </button>
          </div>
        )}
      </div>

      <noscript>
        <ul className="binder-fallback">
          {pages.map((page) =>
            page.prints.map((print) => (
              <li key={print.slug}>
                <Link href={`/karya/${print.slug}`}>{print.title}</Link>
              </li>
            )),
          )}
        </ul>
      </noscript>
    </div>
  );
}
