import type { Metadata } from "next";
import LeafPage from "@/src/components/LeafPage";
import ScrollReveal from "@/src/components/ScrollReveal";
import Skills from "@/src/components/Skills";
import { bioShort, education } from "@/src/content/about";

export const metadata: Metadata = {
  title: "About · Muamar Khadafi Arsyad",
  description:
    "Graphic Designer with a Software Engineering background, 6-month internship at PT Feducation, and PDD work at Karang Taruna since January 2025.",
};

export default function AboutPage() {
  return (
    <LeafPage title="About" current="/about">
      {/* ScrollReveal staggers the .about-stage / .skill-row blocks in DOM
          order, so the reading order is simply the markup order. */}
      <ScrollReveal />
      <div className="grid gap-10 md:grid-cols-[200px_1fr] md:gap-16">
        <p className="about-stage font-mono text-xs text-ink3">Bio</p>
        <div>
          <p className="about-stage max-w-measure text-xl leading-relaxed text-ink2">
            {bioShort}
          </p>
          <p className="about-stage mt-5 max-w-measure text-lg leading-relaxed text-ink2">
            <strong className="text-ink">{education.institution}</strong>,{" "}
            {education.major} ({education.period}).{" "}
            <span className="text-ink3">{education.note}.</span>
          </p>
        </div>
      </div>

      <div className="mt-14 grid gap-10 md:grid-cols-[200px_1fr] md:gap-16">
        <p className="about-stage font-mono text-xs text-ink3">
          Skills &amp; tools
        </p>
        <Skills />
      </div>
    </LeafPage>
  );
}
