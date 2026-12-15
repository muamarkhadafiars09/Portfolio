import { experiences } from "@/src/content/experience";

// .exp-row enters from the time-column side and .exp-part follows inside it;
// both are staggered in DOM order by ScrollReveal, so the reading order
// (period, role, org, bullets) is the markup order.
export default function Experience() {
  return (
    <ol className="border-t border-line">
      {experiences.map((e) => (
        <li
          key={`${e.org}-${e.period}`}
          className="exp-row grid gap-2 border-b border-line py-8 md:grid-cols-[200px_1fr] md:gap-10"
        >
          <div className="exp-part pt-1">
            <p className="font-medium text-ink3">{e.period}</p>
            <p className="mt-1 text-ink3">{e.type}</p>
          </div>
          <div>
            <h3 className="exp-part text-2xl font-bold text-ink">{e.title}</h3>
            <p className="exp-part mt-1 text-lg font-medium text-ink">{e.org}</p>
            <ul className="exp-part mt-4 list-disc space-y-2 pl-5 text-lg text-ink2 leading-relaxed">
              {e.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
