import { emailLink, site, whatsappLink } from "@/src/content/site";

// The card arrives in the order it asks to be read (ScrollReveal staggers
// .contact-stage then .contact-step in DOM order). Each button lifts 2px on
// hover (hover-capable devices only, via Tailwind's hoverOnlyWhenSupported)
// and presses to 0.98. Feedback only: the anchors navigate immediately, and
// nothing here implies a message was sent.
const press =
  "transition-[color,background-color,border-color,transform] duration-200 active:duration-75 motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.98]";

export default function Contact() {
  return (
    <section aria-labelledby="kontak-title">
      <div className="bg-ink rounded px-6 py-10 text-white md:px-12 md:py-14">
        <h3
          id="kontak-title"
          className="contact-stage text-3xl font-bold tracking-tight md:text-4xl"
        >
          Let&apos;s connect.
        </h3>
        <p className="contact-stage mt-3 max-w-measure text-lg leading-relaxed text-white/80">
          Open to full-time, freelance, or internship roles in graphic
          design and social media content creation. {site.responseNote}
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            data-flair
            href={emailLink}
            className={`contact-step inline-flex min-h-[48px] items-center rounded bg-surface px-6 font-medium text-ink hover:bg-base ${press}`}
          >
            Email me
          </a>
          <a
            data-flair
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className={`contact-step inline-flex min-h-[48px] items-center rounded border border-white/40 px-6 font-medium text-white hover:border-white hover:bg-white/10 ${press}`}
          >
            WhatsApp
          </a>
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className={`contact-step inline-flex min-h-[48px] items-center rounded px-4 font-medium text-white/90 underline underline-offset-4 hover:text-white ${press}`}
          >
            Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
