import Image from "next/image";
import Link from "next/link";
import { artRatio } from "@/src/content/binderPages";
import { featuredProjects, thumbOf } from "@/src/content/projects";

/**
 * The Work page's opening row: five sheets chosen for range — a campaign, a
 * print identity, an educational carousel, a promo sheet and an event poster —
 * so the gallery is not read as one organisation's poster feed. Every card
 * keeps its artwork's own ratio (a story frame is tall, an ID mockup is wide),
 * which is what makes the selection legible as different kinds of work.
 *
 * On a phone the row is a sideways swipe with snap points instead of a stack:
 * five cards stacked made the reader scroll a screen and a half before the
 * binder. From lg up it is the five-column grid.
 *
 * Server component: no JavaScript. The card's answer to pointer and keyboard
 * is CSS (globals.css, "Selected work" block); the binder below carries the
 * interaction.
 */
export default function SelectedWork() {
  return (
    <section id="selected" aria-labelledby="selected-title" className="scroll-mt-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-b border-line pb-3">
        <h2 id="selected-title" className="font-mono text-xs text-ink3">
          Selected work
        </h2>
        <p className="text-sm text-ink2">
          Five of thirteen: a campaign, a print identity, a carousel, a promo
          sheet and an event poster.
        </p>
      </div>

      <ul className="sw-row mt-6 flex snap-x snap-mandatory items-start gap-x-5 overflow-x-auto pb-1 lg:grid lg:grid-cols-5 lg:overflow-visible lg:pb-0">
        {featuredProjects().map((project) => (
          <li
            key={project.slug}
            className="sw-item w-[72vw] max-w-[330px] shrink-0 snap-start sm:w-[44vw] lg:w-auto lg:max-w-none"
          >
            <Link href={`/karya/${project.slug}`} className="sw-card group block">
              <span
                className="sw-card__frame relative block overflow-hidden rounded border border-line bg-surface"
                style={{ aspectRatio: artRatio(project) }}
              >
                <Image
                  src={thumbOf(project.cover)}
                  alt=""
                  fill
                  unoptimized
                  className="sw-card__img object-cover object-top"
                />
                {/* Says the sheet opens. Always faintly on for touch, where
                    there is no hover to reveal it. aria-hidden: the link's
                    name is the title, this is a decoration. */}
                <span className="sw-card__cue" aria-hidden="true">
                  View
                  <span className="sw-card__arrow">↗</span>
                </span>
              </span>
              <span className="mt-3 block text-sm font-medium leading-snug underline-offset-4 group-hover:underline">
                {project.title}
              </span>
              <span className="mt-1 block font-mono text-[11px] leading-relaxed text-ink3">
                {/* Stacked on a phone so the type never wraps mid-phrase with
                    a separator left dangling at the end of the line. */}
                <span className="block sm:inline">{project.type}</span>
                <span className="hidden sm:inline"> · </span>
                <span className="block sm:inline">{project.year ?? "n.d."}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-8 text-sm text-ink3">
        {/*
          On a phone the row scrolls sideways, so say so — a swipe is not
          obvious from a still frame, and the next card is only half visible.
          The arrow is decorative.
        */}
        <span className="lg:hidden">Swipe for the other sheets. </span>
        Every sheet is in the binder below, client by client.
      </p>
    </section>
  );
}
