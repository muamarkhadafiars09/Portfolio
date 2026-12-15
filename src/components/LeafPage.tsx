import Link from "next/link";
import Footer from "@/src/components/Footer";

/**
 * Shared shell for every destination page (Work, About, Experience, Contact,
 * and project details). The landing page does not use it — it has no chrome.
 *
 * Leaf bar: back to the folder tray on the left, the sheet slug in the middle,
 * the three sibling folders on the right (desktop only; on mobile the bar
 * stays down to "MK /" plus the slug so it never wraps).
 */
export default function LeafPage({
  title,
  lede,
  current,
  children,
}: {
  title: string;
  lede?: string;
  /** Route of this page, e.g. "/work" — used to leave it out of the sibling links. */
  current: string;
  children: React.ReactNode;
}) {
  const siblings = [
    { href: "/work", label: "Work" },
    { href: "/about", label: "About" },
    { href: "/experience", label: "Experience" },
    { href: "/contact", label: "Contact" },
  ].filter((l) => l.href !== current);

  return (
    <div className="leaf-enter mx-auto max-w-site px-5 pb-20 pt-8">
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-surface focus:px-3 focus:py-2"
      >
        Skip to content
      </a>

      <nav aria-label="Sections" className="leaf-bar">
        <Link href="/" className="leaf-bar__back" aria-label="Back to the folders">
          <span aria-hidden="true">←</span> MK /
        </Link>
        <span className="leaf-bar__slug">{title}</span>
        <ul className="leaf-bar__links">
          {siblings.map((l) => (
            <li key={l.href}>
              <Link href={l.href}>{l.label}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <header className="mt-10 md:mt-14">
        <h1 className="text-[38px] font-bold leading-[1.02] tracking-tight md:text-[56px]">
          {title}
        </h1>
        {/* The marker underline: drawn once on arrival, then part of the page.
            pathLength={1} lets globals.css drive the dash from 0 to 1 without
            measuring the path. */}
        <svg aria-hidden="true" className="leaf-draw" fill="none" viewBox="0 0 108 8">
          <path
            d="M1 5.6c9-3.4 18 2.4 27-.4s18-3 27 1 18 2.6 27-.2 16-2 25 1.2"
            pathLength={1}
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.6"
          />
        </svg>
        {lede && (
          <p className="mt-4 max-w-measure text-lg leading-relaxed text-ink2">
            {lede}
          </p>
        )}
        <hr className="mt-8 border-line" />
      </header>

      <div className="pt-10">{children}</div>

      <div className="mt-20">
        <Footer />
      </div>
    </div>
  );
}
