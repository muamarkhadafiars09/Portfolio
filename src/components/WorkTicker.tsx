"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { projects, thumbOf } from "@/src/content/projects";

/**
 * The contact sheet: every work in the binder, sliding past as one row of
 * prints and titles before the binder itself (the showcase strip on gsap.com,
 * with prints instead of video).
 *
 * The track holds two identical copies of the list and translates half its own
 * width, so the seam never shows and no measurement is needed on resize. The
 * second copy is `aria-hidden` and untabbable — it is the same twelve links,
 * and a screen reader should hear them once.
 *
 * The row scrolls by itself, so it needs a way to stop: WCAG 2.2.2 asks for a
 * control on any automatic movement that runs past five seconds alongside other
 * content. Hover and keyboard focus also hold it, but neither is discoverable
 * without already interacting, which is why the Pause button is there.
 *
 * No moving target on touch or with reduced motion: globals.css parks the track
 * there and the row becomes an ordinary swipeable strip, so the control is
 * hidden too.
 */
function Row({ clone = false }: { clone?: boolean }) {
  return (
    <ul aria-hidden={clone || undefined} className="work-ticker__list">
      {projects.map((project) => (
        <li key={project.slug}>
          <Link
            className="work-ticker__item"
            href={`/karya/${project.slug}`}
            tabIndex={clone ? -1 : undefined}
          >
            <Image
              alt=""
              height={33}
              src={thumbOf(project.cover)}
              unoptimized
              width={26}
            />
            <span>{project.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function WorkTicker() {
  const [paused, setPaused] = useState(false);

  return (
    <section aria-label="Work titles" className="work-ticker" data-paused={paused || undefined}>
      <div className="work-ticker__view">
        <div className="work-ticker__track">
          <Row />
          <Row clone />
        </div>
      </div>
      <button
        type="button"
        className="work-ticker__toggle"
        aria-label={paused ? "Play the work strip" : "Pause the work strip"}
        aria-pressed={paused}
        onClick={() => setPaused((value) => !value)}
      >
        {paused ? "Play" : "Pause"}
      </button>
    </section>
  );
}
