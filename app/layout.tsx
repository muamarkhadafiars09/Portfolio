import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import PointerFlair from "@/src/components/PointerFlair";
import { site } from "@/src/content/site";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-sans",
  // "optional" = zero font-swap layout shift: under Slow-4G throttling the swap
  // measured CLS 0.106 (the dominant shift); optional keeps system-ui on slow
  // first visits and applies the font pre-paint once cached. swap traded
  // readability on slow links for a >0.1 CLS — not worth it.
  display: "optional",
});

// Every tab/social title derives from this const (site.fullName + site.role,
// both defined only in site.ts) — retitle all titles in one edit.
const pageTitle = `${site.fullName} · ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL("https://muamar-khadafi.vercel.app"),
  title: pageTitle,
  description:
    "Portfolio of Muamar Khadafi Arsyad, Graphic Designer: posters, banners, carousels, and social media content for digital and print. 6-month internship at PT Feducation + Karang Taruna PDD. South Jakarta, Open to Work.",
  openGraph: {
    title: pageTitle,
    description:
      "Posters, carousels, and social media posts for digital and print. 6-month internship at PT Feducation + Karang Taruna PDD.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description:
      "Posters, carousels, and social media posts for digital and print. 6-month internship at PT Feducation + Karang Taruna PDD.",
  },
};

export const viewport: Viewport = {
  // The page is light-only — paper #FAFAF7 from top to bottom, no dark
  // scheme — so a single themeColor covers every user preference and
  // Android Chrome tints its toolbar to match instead of defaulting to
  // plain white (mobile-native §10; scheme-specific entries would be
  // dead code here). Keep in sync with --base (globals.css) and the
  // `base` token (tailwind.config.ts).
  themeColor: "#FAFAF7",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${sans.variable} font-sans`}>
        {/* ScrollReveal.tsx (GSAP) is what un-hides the reveal variants in
            globals.css, and it only runs from a client effect, so those
            variants are scoped under `.js` instead of applying
            unconditionally: this script runs before <body> is parsed, so
            content is only ever hidden when a script is actually running to
            un-hide it. With scripting off nothing is hidden. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add("js");`,
          }}
        />
        {/* Navigation lives in the pages, not here: the landing is nothing but
            the folder stack, and every other page carries a leaf bar back to
            it (LeafPage.tsx). `main` is bare so the landing can run edge to
            edge; each page supplies its own container. */}
        <main id="konten">{children}</main>
        <PointerFlair />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: site.fullName,
              jobTitle: site.role,
              address: site.location,
              email: site.email,
              sameAs: [site.instagram],
            }),
          }}
        />
      </body>
    </html>
  );
}
