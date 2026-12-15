import Image from "next/image";
import { bioShort, education } from "@/src/content/about";
import { experiences } from "@/src/content/experience";
import { projects } from "@/src/content/projects";
import { skillGroups } from "@/src/content/skills";
import { emailLink, site, whatsappLink } from "@/src/content/site";
import FolderSequence from "./FolderSequence";
import styles from "./folders.module.css";

const motto = "I turn ideas into visuals worth a second look.";
const closingLine = "Let’s give them a reason to look twice.";
const featured = ["cerave-skin-campaign", "hut-ri-81-feed", "tren-desain-2025-fed", "id-card-lanyard", "menu-kuliner-usk"];
const folders = [
  { slug: "work", title: "Work", box: [5, 31, 45, 16], order: 5 },
  { slug: "about", title: "About", box: [52, 18, 45, 17], order: 4 },
  { slug: "experience", title: "Experience", box: [5, 18, 44, 13], order: 3 },
  { slug: "contact", title: "Contact", box: [50, 5, 47, 13], order: 2 },
  { slug: "cv", title: "CV", box: [5, 4.2, 43, 13.5], order: 1 },
];

function Letters({ text }: { text: string }) {
  return <>{Array.from(text, (letter, i) => <span aria-hidden="true" key={i}>{letter}</span>)}</>;
}

function NameLetters({ text, start = 0 }: { text: string; start?: number }) {
  let index = start;
  return <>{Array.from(text, (letter, i) => {
    if (!letter.trim()) return <span key={i} aria-hidden="true">{letter}</span>;
    const slug = featured[index++ % featured.length];
    return (
      <span key={i} data-glyph aria-hidden="true">
        <span data-ink>{letter}</span>
        <i className={styles.letterPrint} style={{ backgroundImage: `url(/images/work/thumbs/${slug}.webp)` }} />
      </span>
    );
  })}</>;
}

function Monogram() {
  const wordmark = "mk.";
  return (
    <a href="#top" className={styles.mark} aria-label={site.fullName} data-mark>
      <span className={styles.model} aria-hidden="true" data-model>
        {Array.from({ length: 16 }, (_, i) => (
          <span className={styles.edge} key={i}
            style={{ transform: `translateZ(-${(i + 1) * 0.005}em)` }}>{wordmark}</span>
        ))}
        <span className={styles.face}>{wordmark}</span>
      </span>
    </a>
  );
}

function Opening() {
  const [first, middle, last] = site.fullName.split(" ");
  return (
    <div data-opening>
      <header className={styles.header}>
        <Monogram />
        <nav aria-label="Portfolio" data-homebar>
          <a href="#folders">Folders</a>
          <a href="#folder-work">Work</a>
          <a href="#folder-contact">Contact ↗</a>
        </nav>
      </header>
      <div className={styles.opening} data-stage>
        <div className={styles.landscape} aria-hidden="true">
          <div className={styles.sun} data-sun />
          <canvas data-dune="0" />
          <canvas data-dune="1" />
          <canvas data-dune="2" />
          <div className={styles.grain} data-grain />
        </div>
        <section className={styles.identity} data-identity>
          <div className={styles.paper} data-paper aria-hidden="true" />
          <h1 aria-label={site.fullName} data-name>
            <span data-name-row><NameLetters text={first + " " + middle} /></span>
            <em data-name-row><NameLetters text={last} start={first.length + middle.length} /></em>
          </h1>
          <p>{site.role}</p>
        </section>
        <section className={styles.statement} data-statement>
          <h2 aria-label={motto} data-motto><Letters text={motto} /></h2>
        </section>
        <a className={styles.scroll} data-scroll href="#folders">Scroll to explore <span aria-hidden="true">↓</span></a>
      </div>
    </div>
  );
}

function Folders() {
  return (
    <section className={styles.folders} id="folders" tabIndex={-1} aria-labelledby="folder-title">
      <h2 id="folder-title">Explore the <em>folders</em></h2>
      <nav className={styles.stack} data-folder-stack aria-label="Open a portfolio folder">
        {folders.map(({ slug, title, box: [left, top, width, height], order }) => {
          const cv = slug === "cv";
          return (
            <div key={slug} className={styles.piece} data-piece style={{ zIndex: order }}>
              <div className={styles.sheet} data-sheet={slug}>
                <Image className={cv ? styles.cv : styles.art}
                  src={`/images/folders/tray-${slug}.webp`} width={cv ? 785 : 1784}
                  height={cv ? 1034 : 1486} alt="" loading="eager" unoptimized />
              </div>
              <a href={cv ? "/cv.pdf" : "#folder-" + slug} aria-label={cv ? "Open CV (PDF)" : title}
                data-folder-pick={slug} className={styles.hit}
                style={{ left: left + "%", top: top + "%", width: width + "%", height: height + "%" }} />
            </div>
          );
        })}
        <div className={styles.piece} data-piece style={{ zIndex: 6 }}>
          <Image className={styles.art} src="/images/folders/tray-cover.webp" width={1784} height={1486}
            alt="" loading="eager" unoptimized />
        </div>
      </nav>
      <nav className={styles.shortcuts} aria-label="Section shortcuts">
        {folders.map(({ slug, title }) => (
          <a key={slug} href={slug === "cv" ? "/cv.pdf" : "#folder-" + slug} data-folder-pick={slug}>
            {title}{slug === "cv" && " ↗"}
          </a>
        ))}
      </nav>
    </section>
  );
}

function About() {
  return (
    <section className={styles.about} id="folder-about" tabIndex={-1} aria-labelledby="about-title">
      <div className={styles.aboutStage} data-about>
        <h2 id="about-title">About <em>me</em></h2>
        <div>
          <p>{bioShort}</p>
          <div className={styles.education} data-education>
            <strong>{education.major}</strong>
            <p>{education.institution} · {education.period}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className={styles.experience} id="folder-experience" tabIndex={-1} aria-labelledby="experience-title">
      <div className={styles.experienceStage} data-experience-stage>
        <h2 id="experience-title" data-rise>Experience</h2>
        <div className={styles.track} data-experience-track>
          {experiences.map(({ title, org, period, bullets }, index) => (
            <article key={org} data-experience>
              <Image src={index === 0 ? "/images/work/thumbs/tren-desain-2025-fed.webp" : "/images/work/thumbs/hut-ri-81-feed.webp"}
                width={720} height={900} alt="" unoptimized />
              <div>
                <p>{period}</p>
                <h3>{org}</h3>
                <strong>{title}</strong>
                <p>{bullets[0]}</p>
              </div>
            </article>
          ))}
        </div>
        <a className={styles.more} href="/experience">Full experience ↗</a>
      </div>
    </section>
  );
}

function Toolkit() {
  const apps = skillGroups.find(group => group.title === "Tools")!.items;
  return (
    <section className={styles.toolkit} id="toolkit" aria-labelledby="tools-title">
      <div data-tools>
        <h2 id="tools-title">Toolkit</h2>
        <div className={styles.cards}>
          {apps.map(app => (
            <article key={app} data-card={app}>
              <span className={styles.symbol} aria-hidden="true" />
              <h3>{app}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className={styles.work} id="folder-work" tabIndex={-1} aria-labelledby="work-title">
      <h2 id="work-title" data-rise>Selected <em>work</em></h2>
      {projects.filter(project => featured.includes(project.slug)).map(({ slug, title, year, type }) => (
        <a className={styles.project} data-project key={slug} href={`/karya/${slug}`}>
          <div>
            <h3>{title}</h3>
            <p>{type}{year && " · " + year}</p>
          </div>
          <Image src={`/images/work/thumbs/${slug}.webp`} width={720} height={900}
            alt="" loading="eager" unoptimized />
          <span aria-hidden="true">↗</span>
        </a>
      ))}
      <a className={styles.more} href="/work">All projects ↗</a>
    </section>
  );
}

function Contact() {
  return (
    <footer className={styles.contact} id="folder-contact" tabIndex={-1} aria-labelledby="contact-title">
      <p>{site.availability} · {site.location}</p>
      <h2 id="contact-title">Get in <em>touch</em></h2>
      <a href={emailLink}>{site.email} ↗</a>
      <nav aria-label="Contact links">
        <a href={whatsappLink}>WhatsApp ↗</a>
        <a href={site.instagram}>Instagram ↗</a>
        <a href="#folders">Folders ↑</a>
        <a href="#top">Back to top ↑</a>
      </nav>
    </footer>
  );
}

export default function Portfolio() {
  return (
    <FolderSequence>
      <Opening />
      <Folders />
      <About />
      <Experience />
      <Toolkit />
      <Work />
      <div data-closing>
        <div className={styles.closingStage} data-closing-stage>
          <section className={styles.opening}>
            <div className={styles.statement}>
              <h2 aria-label={closingLine} data-closing-line>
                <Letters text={closingLine} />
              </h2>
            </div>
          </section>
          <Contact />
        </div>
      </div>
    </FolderSequence>
  );
}
