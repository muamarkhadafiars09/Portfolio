import type { Metadata } from "next";
import LeafPage from "@/src/components/LeafPage";
import ScrollReveal from "@/src/components/ScrollReveal";
import Experience from "@/src/components/Experience";

export const metadata: Metadata = {
  title: "Experience · Muamar Khadafi Arsyad",
  description:
    "Graphic Designer & Content Media intern at PT Feducation (Jan–Jun 2025), and PDD at Karang Taruna since January 2025.",
};

const steps = [
  {
    number: "1",
    title: "Understand the brief",
    text: "Reading the brief and making sure the goal of the content is clear before I start designing.",
  },
  {
    number: "2",
    title: "Quick drafts",
    text: "Making early drafts in Canva or Figma to check the direction with the team.",
  },
  {
    number: "3",
    title: "Refine & polish",
    text: "Applying revisions, tidying up typography, and making sure the information reads clearly.",
  },
  {
    number: "4",
    title: "Deliver on time",
    text: "Preparing final files in the required sizes and delivering before the deadline.",
  },
];

export default function ExperiencePage() {
  return (
    <LeafPage title="Experience" current="/experience">
      <ScrollReveal />
      <div className="grid gap-10 md:grid-cols-[200px_1fr] md:gap-16">
        <p className="font-mono text-xs text-ink3">Where I&apos;ve worked</p>
        <Experience />
      </div>

      <div className="mt-14 grid gap-10 md:grid-cols-[200px_1fr] md:gap-16">
        <p className="font-mono text-xs text-ink3">How I work</p>
        <ol className="grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
          {steps.map((s) => (
            <li key={s.title} className="step-item">
              <p className="step-part font-mono text-xs text-ink3">
                {s.number}
              </p>
              <h2 className="step-part mt-2 text-xl font-bold">{s.title}</h2>
              <p className="step-part mt-2 text-ink2 leading-relaxed">
                {s.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </LeafPage>
  );
}
