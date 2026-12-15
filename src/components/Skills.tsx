import { languages, skillGroups } from "@/src/content/skills";

// .skill-row fades in reading order, opacity only: a reference list
// assembles itself quietly, nothing here needs to travel.
export default function Skills() {
  return (
    <dl className="border-t border-line">
      {skillGroups.map((g) => (
        <div
          key={g.title}
          className="skill-row grid gap-2 border-b border-line py-6 md:grid-cols-[200px_1fr] md:gap-10"
        >
          <dt className="text-lg font-bold text-ink">{g.title}</dt>
          <dd className="text-lg text-ink2 leading-relaxed">
            {g.items.join(" · ")}
          </dd>
        </div>
      ))}
      <div className="skill-row grid gap-2 border-b border-line py-6 md:grid-cols-[200px_1fr] md:gap-10">
        <dt className="text-lg font-bold text-ink">Languages</dt>
        <dd className="text-lg text-ink2 leading-relaxed">
          {languages.map((l) => `${l.name} (${l.level})`).join(" · ")}
        </dd>
      </div>
    </dl>
  );
}
