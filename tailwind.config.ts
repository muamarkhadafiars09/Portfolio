import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  // Touch browsers fake a hover on first tap and leave it stuck (mobile audit
  // 2026-09-26: :hover persisted after tap on all 3 device profiles). This
  // compiles every hover:/group-hover:/peer-hover: variant inside
  // `@media (hover: hover) and (pointer: fine)` (the exact emission of
  // lib/corePlugins.js for this flag), so mouse-only styles never latch
  // on Android/iOS.
  // Touch press feedback lives in globals.css's :active rules instead.
  future: {
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
      colors: {
        base: "#FAFAF7",
        surface: "#FFFFFF",
        ink: "#16150F",
        ink2: "#4A4840",
        // must match --ink-3 in globals.css — AA on paper needs ≥4.5:1 (this is 5.02:1)
        ink3: "#6F6C63",
        line: "#E5E1D8",
        accent: "#B91C1C",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        // Italic accents only — system serif keeps the page to one webfont
        // for faster loads on mid-range Android devices.
        serif: ["Georgia", "Times New Roman", "serif"],
      },
      borderRadius: {
        // The system's single structural radius (10px) — every button, card,
        // photo frame and dialog shared one arbitrary `rounded-[10px]` literal
        // (13× across 7 files). Overriding DEFAULT makes bare `rounded` the
        // system value instead of inventing a name; verified by grep that no
        // explicit default scale key (rounded-sm/md/lg/…) is used anywhere in
        // this codebase, so nothing is silently re-skinned.
        DEFAULT: "10px",
      },
      maxWidth: {
        site: "1120px",
        // 68ch rendered ~103 characters per line; 50ch lands the body copy
        // in the readable 65–75 range.
        measure: "50ch",
      },
    },
  },
  plugins: [],
};

export default config;
