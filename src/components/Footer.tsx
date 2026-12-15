import { site } from "@/src/content/site";

export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-ink3">
        <p>
          © 2026 {site.fullName} · {site.location}
        </p>
        {/* The CV is otherwise only reachable from the landing's Cv tab, and
            most arrivals land here from a shared /work or /karya link. It is a
            plain anchor: a PDF is a file, not a route. */}
        <div className="flex flex-wrap items-center gap-x-6">
          <a
            href="/cv.pdf"
            className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-ink"
          >
            CV (PDF)
          </a>
          <a
            href="/"
            className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-ink"
          >
            Back to the folders
          </a>
        </div>
      </div>
    </footer>
  );
}
