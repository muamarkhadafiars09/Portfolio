import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Lightbox from "@/src/components/Lightbox";
import { getProject, projects } from "@/src/content/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const project = getProject(params.slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.title} · Muamar Khadafi Arsyad`,
    description: project.description,
    openGraph: {
      title: `${project.title} · Muamar Khadafi Arsyad`,
      description: project.description,
      images: [project.cover],
      type: "article",
      locale: "en_US",
    },
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === project.slug);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];

  return (
    <div className="mx-auto max-w-site space-y-12 px-5 pb-24 pt-8">
      <nav aria-label="Breadcrumb">
        <Link
          href="/work"
          className="inline-flex min-h-[44px] items-center text-sm text-ink2 underline underline-offset-4 hover:text-ink transition-colors"
        >
          ← Back to Work
        </Link>
      </nav>

      <header>
        <p className="font-mono text-sm text-ink3">
          Work {idx + 1} of {projects.length}
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-5xl leading-[1.02]">
          {project.title}
        </h1>
        <p className="mt-3 text-ink2">
          {project.type} · {project.context}
          {project.year ? ` · ${project.year}` : ""}
        </p>
      </header>

      <figure>
        {/* The artwork itself is the lightbox trigger (a real link: Enter +
            click open the dialog when JS runs; the plain href opens the
            image natively when it doesn't — focus returns here on close).
            Frame aspect follows the artwork — landscape mockups get 3:2
            instead of letterboxing inside the portrait frame. */}
        <Lightbox
          src={project.cover}
          alt={`${project.title}, ${project.type}, ${project.context}`}
        >
          <span
            className={`relative mx-auto ${
              project.aspect === "3/2" ? "aspect-[3/2]" : "aspect-[4/5]"
            } block w-full max-w-[720px] overflow-hidden bg-surface rounded border border-line`}
          >
            <Image
              src={project.cover}
              alt={`${project.title}, ${project.type}, ${project.context}`}
              fill
              /* Already ≤1600px and shown at 720px: the optimizer would only
                 re-encode it (see WorkBinder thumbOf for why that matters). */
              unoptimized
              className={
                project.fit === "contain"
                  ? "object-contain"
                  : "object-cover object-top"
              }
              priority
            />
          </span>
        </Lightbox>
      </figure>

      {/* The rest of the series, same order as the campaign. One lightbox per
          sheet, reusing the cover's trigger. */}
      {project.gallery && project.gallery.length > 0 && (
        <section aria-labelledby="more-sheets" className="space-y-4">
          <h2 id="more-sheets" className="font-mono text-xs text-ink3">
            More sheets
          </h2>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {project.gallery.map((src, i) => (
              <li key={src}>
                <Lightbox
                  src={src}
                  alt={`${project.title}, sheet ${i + 2} of ${project.gallery!.length + 1}`}
                >
                  <span className="relative block aspect-[4/5] overflow-hidden rounded border border-line bg-surface">
                    <Image
                      src={src}
                      alt=""
                      fill
                      unoptimized
                      loading="lazy"
                      className="object-cover object-top"
                    />
                  </span>
                </Lightbox>
              </li>
            ))}
          </ul>
        </section>
      )}

      <dl className="grid gap-6 border-y border-line py-6 md:grid-cols-3">
        <div className="pt-1">
          <dt className="text-sm font-medium text-ink3">
            Role
          </dt>
          <dd className="mt-1 font-medium text-ink">{project.role}</dd>
        </div>
        <div className="pt-1">
          <dt className="text-sm font-medium text-ink3">
            Tools
          </dt>
          <dd className="mt-1 font-medium text-ink">
            {project.tools.length > 0 ? project.tools.join(", ") : "Not recorded"}
          </dd>
        </div>
        <div className="pt-1">
          <dt className="text-sm font-medium text-ink3">
            Context
          </dt>
          <dd className="mt-1 font-medium text-ink">{project.context}</dd>
        </div>
      </dl>

      <p className="max-w-measure text-lg text-ink2 leading-relaxed">{project.description}</p>

      {/* Case notes, not a case study: what the piece had to do, what it had to
          carry, and the reasons behind each decision — the part a caption
          cannot show. No metrics, because none were measured. */}
      {project.caseStudy && (
        <section aria-labelledby="case-notes" className="border-t border-line pt-8">
          <h2 id="case-notes" className="font-mono text-xs text-ink3">
            Case notes
          </h2>
          <dl className="mt-6 grid gap-x-8 gap-y-6 md:grid-cols-[170px_1fr]">
            {(
              [
                ["Goal & audience", project.caseStudy.goal],
                ["What it had to carry", project.caseStudy.brief],
                ["Type", project.caseStudy.typography],
                ["Colour", project.caseStudy.colour],
                ["Layout", project.caseStudy.layout],
                ["Formats", project.caseStudy.formats],
                ["My part", project.caseStudy.contribution],
              ] as const
            ).map(([label, text]) => (
              <div key={label} className="md:contents">
                <dt className="pt-0.5 text-sm font-medium text-ink3">{label}</dt>
                <dd className="mt-1.5 max-w-measure leading-relaxed text-ink2 md:mt-0">
                  {text}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <nav
        aria-label="Project navigation"
        className="flex items-center justify-between border-t border-line pt-8"
      >
        <Link
          href={`/karya/${prev.slug}`}
          className="inline-flex min-h-[44px] max-w-[45%] items-center text-sm underline underline-offset-4 hover:text-accent transition-colors"
        >
          Previous: {prev.title}
        </Link>
        <Link
          href={`/karya/${next.slug}`}
          className="inline-flex min-h-[44px] max-w-[45%] items-center justify-end text-right text-sm underline underline-offset-4 hover:text-accent transition-colors"
        >
          Next: {next.title}
        </Link>
      </nav>
    </div>
  );
}