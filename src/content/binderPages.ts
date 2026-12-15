import type { Project } from "./projects";
import { WORK_GROUPS, groupProjects } from "./workGroups";

/** Only what a printed sheet on the binder needs, so the client payload stays
    free of descriptions/tools. */
type BinderPrint = Pick<Project, "slug" | "title" | "cover" | "year"> & {
  /** The artwork's own width/height, so a mat never letterboxes. */
  ratio: string;
};

export type BinderPage = { prints: BinderPrint[] };

/** null = nothing on that side. Left null on the first spread is the cover
    interior, not a blank page. */
export type BinderSpread = { left: number | null; right: number | null };

const PER_PAGE = 3;

/* Artwork ratios measured from the source files. Everything is 4:5 or 3:2
   (that is what `aspect` on the project says) except this story-format
   twibbon (2160x3840) and the 17:12 certificate mockup (1224x864). Anything
   not listed falls back to the project aspect. */
const TRUE_RATIO: Record<string, string> = {
  "twibbon-hut-ri-80": "9 / 16",
  "certificate-pkl-brin": "17 / 12",
};

/** The artwork's own ratio — what a frame must use so the print is never
    cropped or letterboxed. */
export function artRatio(p: Project): string {
  return TRUE_RATIO[p.slug] ?? (p.aspect === "3/2" ? "3 / 2" : "4 / 5");
}

/** Balanced split: 7 → 3,2,2 rather than 3,3,1, so no page is left with a
    single lonely print. */
function split(prints: BinderPrint[], size: number): BinderPrint[][] {
  const count = Math.ceil(prints.length / size);
  const base = Math.floor(prints.length / count);
  const extra = prints.length % count;
  const out: BinderPrint[][] = [];
  let at = 0;
  for (let i = 0; i < count; i++) {
    const take = base + (i < extra ? 1 : 0);
    out.push(prints.slice(at, at + take));
    at += take;
  }
  return out;
}

/**
 * One page never holds more than three prints, and clients stay inside their
 * own pages. A binder spread is two pages, so an even page count would leave
 * the final spread half empty; when that happens two thin pages that fit
 * together are merged (the two single-sheet clients land on one page).
 */
function buildPages(groups: BinderPrint[][]): BinderPage[] {
  const pages = groups.flatMap((g) => split(g, PER_PAGE));

  if (pages.length % 2 === 0) {
    let best: { i: number; j: number; sum: number } | null = null;
    for (let i = 0; i < pages.length; i++) {
      for (let j = i + 1; j < pages.length; j++) {
        const sum = pages[i].length + pages[j].length;
        if (sum > PER_PAGE) continue;
        // Ties go to the latest pair: the merge is housekeeping for the end of
        // the book, so it must not swallow the first page (the newest folder)
        // into a later one — that is how the lead sheet lost its place.
        if (!best || sum < best.sum || (sum === best.sum && i > best.i)) best = { i, j, sum };
      }
    }
    if (best) {
      // Keep the later page's position: reading order stays client by client.
      pages[best.j] = [...pages[best.i], ...pages[best.j]];
      pages.splice(best.i, 1);
    }
  }

  return pages.map((prints) => ({ prints }));
}

export function buildSpreads(pageCount: number): BinderSpread[] {
  const spreads: BinderSpread[] = [{ left: null, right: 0 }];
  for (let i = 1; ; i++) {
    const left = i * 2 - 1;
    if (left >= pageCount) break;
    spreads.push({ left, right: i * 2 < pageCount ? i * 2 : null });
  }
  return spreads;
}

const printsOf = (g: (typeof WORK_GROUPS)[number]): BinderPrint[] =>
  groupProjects(g).map((p) => ({
    slug: p.slug,
    title: p.title,
    cover: p.cover,
    year: p.year,
    ratio: artRatio(p),
  }));

/** Every sheet in folder order, split across an odd number of pages so the
    last spread ends on a right-hand page. */
export const BINDER_PAGES: BinderPage[] = buildPages(WORK_GROUPS.map(printsOf));
const BINDER_SPREADS: BinderSpread[] = buildSpreads(BINDER_PAGES.length);

/* Drift guard (build-time, same idea as workGroups.ts): every sheet prints
   exactly once, no blank page, no page over three, and the last spread ends
   on a right-hand page. */
const printed = BINDER_PAGES.flatMap((p) => p.prints.map((x) => x.slug));
const sheets = WORK_GROUPS.flatMap((g) => g.sheets) as readonly string[];
if (printed.length !== sheets.length) {
  throw new Error(`binderPages: ${printed.length} prints for ${sheets.length} sheets`);
}
if (new Set(printed).size !== printed.length) throw new Error("binderPages: a sheet is printed twice");
if (BINDER_PAGES.some((p) => p.prints.length === 0 || p.prints.length > PER_PAGE)) {
  throw new Error("binderPages: a page holds 0 or more than 3 prints");
}
if (BINDER_SPREADS[BINDER_SPREADS.length - 1].right === null) {
  throw new Error("binderPages: last spread is half empty");
}
