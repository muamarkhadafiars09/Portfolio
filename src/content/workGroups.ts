import { projects, type Project } from "./projects";

export const WORK_GROUPS = [
  {
    // Latest first: the newest work is the first folder in the binder.
    slug: "spec-work",
    tab: "Spec work",
    name: "Self-initiated spec work",
    note: "Campaigns I set myself as exercises. The brand is real, the brief is mine, and none of it was commissioned.",
    sheets: ["cerave-skin-campaign"],
  },
  {
    slug: "karang-taruna",
    tab: "Karang Taruna",
    name: "Karang Taruna Sub Unit 1302",
    note: "Publication, decoration & documentation for Karang Taruna Sub Unit 1302 and the RT/RW level, since January 2025.",
    sheets: [
      "id-card-lanyard", "semarak-hutri-lomba", "hut-ri-81-feed", "dirgahayu-ri-80-anak",
      "twibbon-hut-ri-80", "sumpah-pemuda", "puasa-ramadan",
    ],
  },
  {
    slug: "mushola-baiturrahman",
    tab: "Mushola Baiturrahman",
    name: "Mushola Baiturrahman, Lenteng Agung",
    note: "Maulid Nabi prayer event poster for Mushola Baiturrahman, Lenteng Agung.",
    sheets: ["maulid-nabi-2025"],
  },
  {
    slug: "pt-feducation",
    tab: "PT Feducation",
    name: "PT Feducation",
    note: "Made during a 6-month internship as Graphic Designer & Content Media, January to June 2025.",
    sheets: ["tren-desain-2025-fed", "ui-vs-ux-fed"],
  },
  {
    slug: "smk-islam-wijaya-kusuma",
    tab: "SMK Islam Wijaya Kusuma",
    name: "SMK Islam Wijaya Kusuma",
    note: "Culinary menu poster for the school's USK activity.",
    sheets: ["menu-kuliner-usk"],
  },
  {
    slug: "brin",
    tab: "BRIN",
    name: "BRIN - Biro Komunikasi Publik, Umum, dan Kesekretariatan",
    note: "PKL completion certificate design, presented March 2026.",
    sheets: ["certificate-pkl-brin"],
  },
] as const satisfies readonly {
  slug: string; tab: string; name: string; note: string; sheets: readonly string[];
}[];

export type WorkGroup = (typeof WORK_GROUPS)[number];

const bySlug = new Map(projects.map((p) => [p.slug, p]));

export function groupProjects(group: WorkGroup): Project[] {
  return group.sheets.map((s) => {
    const p = bySlug.get(s);
    if (!p) throw new Error(`workGroups: "${s}" is filed in ${group.slug} but missing from projects.ts`);
    return p;
  });
}

/* Drift guard: runs when the module is imported (build / first dev request).
   A project filed nowhere, or filed twice, fails the build instead of quietly
   shortening a folder. */
const filed = new Set<string>(WORK_GROUPS.flatMap((g) => g.sheets));
const unfiled = projects.filter((p) => !filed.has(p.slug)).map((p) => p.slug);
if (unfiled.length) throw new Error(`workGroups: not filed in any folder: ${unfiled.join(", ")}`);
const all = WORK_GROUPS.flatMap((g) => g.sheets);
const dupes = all.filter((s, i) => all.indexOf(s) !== i);
if (dupes.length) {
  const unique = dupes.filter((s, i) => dupes.indexOf(s) === i);
  throw new Error(`workGroups: a sheet is filed twice: ${unique.join(", ")}`);
}
