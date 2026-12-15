/**
 * Case notes: what a recruiter needs to judge the work, not claims about the
 * work. No metrics — none were measured, so none are stated. Each reason is
 * tied to something visible in the artwork (a typeface's role, a colour's job,
 * where the eye is sent), which is the part a caption cannot show.
 */
type CaseStudy = {
  /** What the piece had to do, and who it had to do it for. */
  goal: string;
  /** What it had to carry: content, channel, and the hard limits. */
  brief: string;
  /** The job each typeface is doing. */
  typography: string;
  /** Why this palette, and what it leaves alone. */
  colour: string;
  /** How the sheet is composed and where the eye goes. */
  layout: string;
  /** The sizes or versions actually delivered. */
  formats: string;
  /** Own contribution, and what was supplied by others. */
  contribution: string;
};

export type Project = {
  slug: string;
  title: string;
  type: "Event publication" | "Educational content" | "Informational material" | "Promotional material";
  context: string;
  role: string;
  year: number | null;
  tools: string[];
  cover: string;
  description: string;
  /** Extra sheets from the same series, in reading order, shown under the
      cover. The alt text is derived from the title. */
  gallery?: string[];
  caseStudy?: CaseStudy;
  /** Image fit inside its frame. Default "cover". "contain" only when the
      source ratio differs from the frame (e.g. 9:16 story in a 4:5 frame)
      so no artwork is cropped. */
  fit?: "cover" | "contain";
  /** Frame aspect ratio. Default "4/5" — matches the 2160×2700 posters.
      Landscape artwork (3:2) sets "3/2" so the frame hugs the image
      instead of letterboxing it. */
  aspect?: "4/5" | "3/2";
};

export const projects: Project[] = [
  {
    slug: "cerave-skin-campaign",
    title: "CeraVe Social Campaign",
    type: "Promotional material",
    // A dummy brief I set myself: the brand is real, the campaign is not a
    // commission. Stated here so the page never implies client work.
    context: "Spec project (dummy brief)",
    role: "Designer",
    year: 2026,
    // Figma (owner, 2026-11-01).
    tools: ["Figma"],
    cover: "/images/work/cerave-skin-campaign.webp",
    gallery: [
      "/images/work/cerave-skin-campaign-2.webp",
      "/images/work/cerave-skin-campaign-3.webp",
      "/images/work/cerave-skin-campaign-4.webp",
    ],
    description:
      "Four-post Instagram campaign for a moisturiser range: a routine sheet, a Sunday sale, an absorption sheet and a giveaway, built on one template.",
    caseStudy: {
      goal: "A four-sheet Instagram campaign for a moisturiser range, read by someone already scrolling a skincare feed. Each post carries one message (the daily routine, a Sunday sale, the absorption claim, a giveaway), and the product group is the only constant across all four.",
      brief: "Dummy brief, written by me: the four sheets had to work as standalone stills (no swipe needed to get the message), keep the brand's blue and the packaging labels legible, stay in 4:5, and stay one campaign rather than four unrelated posts. Product renders were supplied material; the composition is mine.",
      typography: "One high-contrast serif carries every headline: Daily moisture. Barrier support., SUNDAY SALE!, THIRSTY SKIN? SAY LESS!, Giveaway. Four messages, one editorial voice, instead of four retail shouts. The qualifying line (FOR NORMAL TO DRY SKIN) is letterspaced caps and the body is a light sans, which keeps skin-type information separate from campaign wording. Sale mechanics such as the date and Up to 30% off are set in sans too: a price and a date are information, not voice.",
      colour: "A single light-blue field, the brand's own blue tinted up so white type holds contrast, with white planes for the products to stand on. Nothing else is coloured: the packaging is the only saturated object on every sheet, which is what makes the range readable across four different compositions.",
      layout: "One template on all four: headline in the upper third, product group on a white plane in the lower two-thirds. What changes is the plane. A stepped shelf, a wall-calendar grid for the sale, stacked geometric blocks, plinths for the giveaway. The sale sheet is the only one that tilts the frame, and the only one with a diagonal, so the offer reads as the exception it is.",
      formats: "Four 4:5 feed images (2160 × 2700 source).",
      contribution: "Spec project: I set the brief and designed all four sheets, including the template, the type, the white-plane compositions and the product composites. CeraVe is a real brand; this is portfolio practice, not a commissioned campaign.",
    },
  },
  {
    slug: "hut-ri-81-feed",
    title: "Dirgahayu RI 81 Poster",
    type: "Event publication",
    context: "Karang Taruna Sub Unit 1302",
    role: "Designer",
    // RI 81 is the 2026 anniversary (1945 + 81). The artwork says "Ke-81";
    // pairing it with 2025 was a copy error, not a different piece.
    year: 2026,
    tools: ["Canva", "Figma"],
    cover: "/images/work/hut-ri-81-feed.jpg",
    description:
      "Independence Day (Dirgahayu RI 81) greeting poster for Karang Taruna's social media publication.",
    caseStudy: {
      goal: "A Dirgahayu RI 81 greeting for the sub-unit's Instagram feed: it has to read as the organisation's own Independence Day post in the first frame of a scroll, and land the 81st anniversary without a caption.",
      brief: "One 4:5 feed image with no event details to announce, so the whole message is the greeting, the year and the unit's mark. Content and logos came from the committee; there is no second slide to explain anything.",
      typography: "A heavy grotesque carries REPUBLIK INDONESIA so the country's name survives thumbnail size, with Dirgahayu set in a high-contrast serif italic above it: one formal, ceremonial voice over one block. Ke-81 repeats the anniversary in the serif, small, under the name.",
      colour: "Red and white only, the flag's pair, on a deep red field: the palette is the message, so no third colour competes. The photographs are desaturated so the ribbon and the type keep all of the saturation.",
      layout: "INDONESIA crosses the sheet and the ribbon weaves through its counters, tying the type into the photograph instead of stacking them. Archive photos sit left, the Garuda relief right, so the eye travels name → symbol → year.",
      formats: "One 4:5 feed image (1280 × 1600 source).",
      contribution: "Solo design: composition, type setting and the layered composite. The unit's logo and the archive photographs were supplied material.",
    },
  },
  {
    slug: "semarak-hutri-lomba",
    title: "Semarak HUT RI 81 Competition Poster",
    type: "Event publication",
    context: "Karang Taruna Sub Unit 1302",
    role: "Designer",
    // Same anniversary as the greeting poster, so the same year.
    year: 2026,
    tools: ["Canva", "Figma"],
    cover: "/images/work/semarak-hutri-lomba.jpg",
    description:
      "Event poster listing competition categories, time, place, and dress code for Semarak HUT RI at Taman Jagakarsa.",
    caseStudy: {
      goal: "Announce the RT 013 / RW 002 Independence Day competitions so a resident can find their own category, the time and the dress code from one image, read on a phone.",
      brief: "Five competition lists (children 3–6, children 7 and up, mothers, general, group) plus time, place and dress code: a lot of short text that has to stay legible at feed size. The committee supplied the categories and the schedule.",
      typography: "A fat, wide display face makes the event name recognisable while scrolling; the lists are a plain geometric sans at a size that survives compression. This is a poster people read, so the reading type gets the contrast and the display type gets the weight.",
      colour: "Red ground, white cards. The flag's red keeps it in the national-day family, while the white cards do the reading work: each list becomes a separate sheet of paper on the red, so five categories never run together.",
      layout: "Two columns of cards, each with its category label cut into the top edge, ordered by audience age from left to right. The event name breaks the grid at the top, so the hierarchy is obvious before a word of the lists is read.",
      formats: "One 4:5 feed image, sized to be readable on a phone without zooming.",
      contribution: "Solo: layout, type and colour. The competition categories, times and location came from the committee; I set the hierarchy and built the card system.",
    },
  },
  {
    slug: "maulid-nabi-2025",
    title: "Maulid Nabi Muhammad SAW Commemoration Poster",
    type: "Event publication",
    context: "Mushola Baiturrahman, Lenteng Agung",
    role: "Designer",
    year: 2025,
    tools: ["Canva", "Figma"],
    cover: "/images/work/maulid-nabi-2025.jpg",
    description:
      "Maulid Nabi prayer event poster: event theme, schedule, and location at Mushola Baiturrahman.",
    caseStudy: {
      goal: "Announce the Maulid Nabi commemoration at Mushola Baiturrahman (date, time, place and the speakers), so residents know when to come and who is speaking.",
      brief: "Six speaker portraits, the event theme as a quote, the date and time, the address and two logos, all in one 4:5 image. The portraits arrived as separate cut-outs on different backgrounds and had to be made to sit in one scene.",
      typography: "A script serif for Peringatan over a serif caps line for the event name: the script sets the ceremonial tone and the caps make the event unmissable. The theme quote is a light serif so it reads as a sentence rather than as a second headline.",
      colour: "Green throughout, the colour of the mosque interior behind the sheet and the usual language for this kind of event, with white type and a single white-ruled box for the practical details.",
      layout: "The mosque interior is the ground; the portraits sit in two rows with the central figure raised above the others, and the details are boxed at the foot. The announcement ends up as one block instead of a scatter of labels.",
      formats: "One 4:5 feed image (1280 × 1600 source).",
      contribution: "Solo design: composition, type, and cutting the portraits into the green ground. Portraits, mosque photograph and logos were committee-supplied.",
    },
  },
  {
    slug: "menu-kuliner-usk",
    title: "USK Culinary Menu Poster",
    type: "Informational material",
    context: "SMK Islam Wijaya Kusuma",
    role: "Designer",
    year: 2025,
    tools: ["Canva", "Figma"],
    cover: "/images/work/menu-kuliner-usk.jpg",
    description:
      "Culinary menu poster for the school's USK activity: chocolate cake, soft rolls, salad mix, cream chicken soup, and fish dori dabu-dabu.",
    caseStudy: {
      goal: "A menu sheet for the school's USK culinary activity: show the five dishes on offer so visitors know what is being served before they queue.",
      brief: "Five dish photographs, their names in English, and the school's name. The dishes were photographed separately and had to be arranged as one table setting.",
      typography: "A script Menu over a bold grotesque Kuliner USK: the script makes the sheet read as a menu card rather than a poster, and the grotesque does the naming. Dish labels are a bold sans on blue tabs. They are captions, so they are set to be found, not to be admired.",
      colour: "Blue curtain, wooden table, blue labels. The blue repeats between the background and the captions, which ties the labels to the scene and leaves the warm food as the only warm element on the sheet.",
      layout: "The table is shot at an angle and the five dishes are placed along it in reading order, each label sitting under its plate. The title takes the empty curtain above, so no type covers the food.",
      formats: "One 4:5 feed image (1280 × 1600 source).",
      contribution: "Solo: composition, type and photo retouching.",
    },
  },
  {
    slug: "tren-desain-2025-fed",
    title: "2025 Graphic Design Trends Carousel",
    type: "Educational content",
    context: "PT Feducation",
    role: "Designer",
    year: 2025,
    tools: ["Canva", "Figma"],
    cover: "/images/work/tren-desain-2025-fed.webp",
    description:
      "Educational carousel about 2025 graphic design trends, made during my internship at PT Feducation.",
    caseStudy: {
      goal: "An educational carousel introducing the graphic design trends of 2025, aimed at students and followers deciding whether to study design. The cover has to earn the swipe on its own.",
      brief: "Carousel format: the cover has to work as a still, the trend examples have to stay credited to the designers who made them, and the sheet has to carry the FEDUCATION.ID handle and the #BISADIGITAL tag.",
      typography: "A tight, heavy grotesque for Trend Graphic Design 2025, set as a text box with selection handles and a cursor: the cover borrows the language of a design tool, which is the audience's own vocabulary. The year is repeated faintly and oversized behind, so the number is read twice.",
      colour: "Off-white and a soft pink ground with black type, letting the examples carry the colour. A trends post that wears its own palette would fight the work it is showing.",
      layout: "The cover is a crop of a nine-panel mosaic: the examples are already on the first slide, half-visible, so the layout promises the swipe instead of leaving the Swipe Left label to do it alone.",
      formats: "A 4:5 carousel; the cover is the sheet shown here.",
      contribution: "Internship project at PT Feducation: cover and layout system. The trend examples are other designers' work and stay credited in the carousel.",
    },
  },
  {
    slug: "dirgahayu-ri-80-anak",
    title: "Dirgahayu RI 80 Poster",
    type: "Event publication",
    context: "Karang Taruna",
    role: "Designer",
    year: 2025,
    tools: ["Canva", "Figma"],
    cover: "/images/work/dirgahayu-ri-80-anak.webp",
    description:
      "Independence Day (Dirgahayu RI 80) greeting poster for Karang Taruna's social media publication.",
    caseStudy: {
      goal: "The 80th Independence Day greeting for the sub-unit's feed, built around a child raising the flag rather than a state symbol. It is the neighbourhood-facing version of the greeting.",
      brief: "One 4:5 image: a photograph, the national tagline of the year, and the unit's logo. Photo-led, so the type could not take the space a poster would normally give it.",
      typography: "Condensed heavy italics make Dirgahayu Republik Indonesia an object in the lower third; the tagline is small letterspaced caps, so it reads as a caption to the photograph. Display type carries the feeling, small caps carry the official wording.",
      colour: "Red type on a warm paper texture, with the photograph's greens and blues left alone. The paper and the red keep the sheet in the same family as the other greetings without tinting the photo.",
      layout: "A tall photo panel sits above the greeting, and the ribbon and the Rafflesia cut-out bridge the two. The greeting is bottom-weighted, so the sheet reads photo first and words second.",
      formats: "One 4:5 feed image (1080 × 1350 source).",
      contribution: "Solo: composition, type and the layered cut-outs. The logo and the flag photograph were supplied.",
    },
  },
  {
    slug: "ui-vs-ux-fed",
    title: "UI vs UX Educational Content",
    type: "Educational content",
    context: "PT Feducation",
    role: "Designer",
    year: 2025,
    tools: ["Canva", "Figma"],
    cover: "/images/work/ui-vs-ux-fed.webp",
    description:
      "Educational content explaining the difference between UI and UX, made during my internship at PT Feducation.",
    caseStudy: {
      goal: "Explain the difference between UI and UX to Feducation's audience (students and career-switchers), so the question is answered in the feed rather than in the caption.",
      brief: "The cover had to state the question, show the subject with real interface work, and carry the brand: the FEDUCATION.ID ribbon, the logo and the #BISADIGITAL tag.",
      typography: "A heavy red UI vs UX is the whole headline, and the actual question, Apa sih perbedaannya, sits inside a search field with a magnifier. The second line is set as the thing you would type, which puts the audience's own question on the sheet; the pair of eyes above does the look-here job.",
      colour: "Red on white for the type, with the screen content left in its own colours: the two terms are the brand's red, everything else is evidence.",
      layout: "Headline top left, the laptop mockup tilted across the lower two-thirds, the brand ribbon cutting both top and bottom corners. The diagonal is what keeps a text-plus-device slide from reading as a template.",
      formats: "A 4:5 carousel; the cover is the sheet shown here.",
      contribution: "Internship project at PT Feducation: cover design, type and the laptop composite.",
    },
  },
  {
    slug: "twibbon-hut-ri-80",
    title: "HUT RI 80 Twibbon Frame",
    type: "Event publication",
    context: "Karang Taruna",
    role: "Designer",
    year: 2025,
    tools: ["Canva", "Figma"],
    cover: "/images/work/twibbon-hut-ri-80.jpg",
    description:
      "Gebyar Kemerdekaan HUT RI 80 twibbon frame for social media participation.",
    caseStudy: {
      goal: "A twibbon frame residents can drop their own photo into and post for the 80th Independence Day, so it has to leave the middle empty and still say HUT RI 80 at the edges.",
      brief: "Story format with a clear central area for a face, and the year, the event name and the unit's logo all readable once a personal photo sits behind them.",
      typography: "HUT RI 80 sits in a heavy italic on a red plate so it reads over any photo; 2025 is oversized and white with no plate, set behind the ribbon. Year and event name are therefore two layers rather than one line, which keeps the frame from reading as a single sticker.",
      colour: "Red and white only, with the frame mostly empty white. The white is the space the user's photo occupies, so the palette has to stay out of the middle.",
      layout: "Type and ribbon are pushed to the top and bottom edges, leaving the middle third clear, and the Garuda relief anchors the bottom-left corner. The frame gets weight without needing a border.",
      formats: "A 9:16 story frame; the sheet shown is the exported artwork.",
      contribution: "Solo: frame layout, type and the ribbon composite.",
    },
    // 9:16 in a 4:5 project frame: contain, so the frame is never cropped.
    fit: "contain",
  },
  {
    slug: "sumpah-pemuda",
    title: "Sumpah Pemuda Poster",
    type: "Event publication",
    context: "Karang Taruna",
    role: "Designer",
    year: 2025,
    tools: ["Canva", "Figma"],
    cover: "/images/work/sumpah-pemuda.jpg",
    description:
      "Sumpah Pemuda day greeting poster for Karang Taruna's social media publication.",
    caseStudy: {
      goal: "A Sumpah Pemuda greeting that feels historical rather than decorative: the 1928 pledge, not a generic happy-day card.",
      brief: "One 4:5 image with no event to announce, so the sheet carries the day itself. The raw material was archive photography, a fist image and the unit's logo.",
      typography: "Script Selamat Hari over a heavy grotesque Sumpah Pemuda, the same pairing as the other greeting sheets, so the feed reads as one series. Here the grotesque is black rather than red, because the photograph is already monochrome and a coloured headline would break the archive.",
      colour: "Black and white on cool grey paper. Removing colour is the design decision: it puts the sheet in the archive's own register and leaves the red logo as the only colour on the piece.",
      layout: "Two framed archive photographs stack at an angle on the left, the raised-fist halftone fills the right, and envelopes and a handwritten draft lie along the bottom. The sheet is arranged like a desk of 1928 material, so the greeting sits inside a scene.",
      formats: "One 4:5 feed image (1280 × 1600 source).",
      contribution: "Solo: composition, the halftone treatment and the type. The archive photographs are supplied material.",
    },
  },
  {
    slug: "puasa-ramadan",
    title: "Ramadan Greeting Poster",
    type: "Event publication",
    context: "Karang Taruna Sub Unit 1302",
    role: "Designer",
    year: 2025,
    tools: ["Canva", "Figma"],
    cover: "/images/work/puasa-ramadan.jpg",
    description:
      "Greeting poster for the start of Ramadan fasting, for social media publication.",
    caseStudy: {
      goal: "A Ramadan greeting for the sub-unit's feed at the start of the fast: a single image, no schedule, because the point is the greeting and the shared month.",
      brief: "One 4:5 image carrying a calligraphic motif, the Indonesian greeting and the logo. With no event details, the type and the photograph have to do all the work.",
      typography: "A white calligraphic flourish spreads across the sky, with Selamat Menunaikan Ibadah Puasa in a lighter italic beneath it: the calligraphy is the image and the italic is the sentence that explains it. Both are set in white so they read as part of the sky, not as a label on it.",
      colour: "Blue sky and gold dome, the photograph's own colours, with white type only. The sheet is a photograph with words on it rather than a coloured poster.",
      layout: "The dome fills the lower right and the type takes the open sky at the upper left, so the dome's diagonal and the light rays point at the words. Birds and palm fronds frame the corners, which keeps the composition from floating.",
      formats: "One 4:5 feed image (1280 × 1600 source).",
      contribution: "Solo: composition, type and the sky-and-dome composite.",
    },
  },
  {
    slug: "id-card-lanyard",
    title: "ID Card & Lanyard for Karang Taruna",
    type: "Informational material",
    context: "Karang Taruna Sub Unit 1302",
    role: "Designer",
    year: 2025,
    tools: ["Canva", "Figma"],
    cover: "/images/work/id-card-lanyard.webp",
    description:
      "Member ID card (front and back) and printed lanyard for Karang Taruna Sub Unit 1302, period 2025–2030.",
    caseStudy: {
      goal: "Give Karang Taruna Sub Unit 1302 a member ID that works for five years: worn at events, recognisable across a room, and readable for the name and the role.",
      brief: "Front, back and lanyard, printed. The card area is fixed, so the name, role, unit number, logo and photo all had to fit, with the back carrying the logo and the period instead of repeating the member's details.",
      typography: "The member's name is the largest thing on the card, in white caps; the unit name runs vertically on a white strip so it reads while the card hangs, and PDD sits small under the name because the role is secondary to the person. The back holds only the logo, the unit name and PERIODE 2025–2030.",
      colour: "Deep teal taken from the sub-unit's logo, over a lighter teal gradient, with one white strip. The strip is the same paper as the print, separates the card from the lanyard pattern, and gives the vertical unit name a ground.",
      layout: "Photo centre, name below it, unit strip on the right edge: a vertical split that reads top-down when worn, and an edge that catches the eye against a shirt. The lanyard repeats the wordmark and the unit number so both pieces read as one set.",
      formats: "ID card front and back, plus the printed lanyard; the sheet shown is the 3:2 mockup.",
      contribution: "Solo: card design front and back, and the lanyard pattern. The unit's logo is supplied.",
    },
    // 3:2 landscape mockup: the frame follows the artwork ratio (no
    // letterbox bands top/bottom), and "contain" guards against any crop.
    aspect: "3/2",
    fit: "contain",
  },
  {
    slug: "certificate-pkl-brin",
    title: "PKL Completion Certificate",
    type: "Informational material",
    context: "BRIN - Biro Komunikasi Publik, Umum, dan Kesekretariatan",
    role: "Designer",
    year: 2026,
    // Not recorded yet: leave empty rather than guess. Not rendered anywhere.
    tools: [],
    cover: "/images/work/certificate-pkl-brin.jpg",
    description:
      "Certificate of Achievement for completing the Praktek Kerja Lapangan (field work practice) at BRIN, presented in March 2026, shown as a framed mockup.",
    // Source is a 1224x864 (17:12) mockup; "contain" keeps the frame edge
    // uncropped in the 3:2 frame.
    aspect: "3/2",
    fit: "contain",
    caseStudy: {
      goal: "A completion certificate for BRIN's Praktek Kerja Lapangan, presented in March 2026: an official document that has to look issued by the institution rather than made as a souvenir.",
      brief: "One landscape certificate with the bureau's name, the recipient, the placement dates, the date and place of issue, the signatory and the organising unit. Institutional type and a restrained layout. The piece is shown in a frame mockup.",
      typography: "A blackletter CERTIFICATE OF ACHIEVEMENT sets the document's formality; the recipient's name is a serif at the largest size on the sheet, and the body is a small serif. Everything is set to read as a document, not as a poster.",
      colour: "Cream paper and one red BRIN panel. The red is the institution's, kept to a single vertical block so the certificate stays quiet, with black type everywhere else.",
      layout: "The red panel and logo own the left fifth; the text block is centred in the width that remains, with the name and the date as the two anchors. Rules under the name and above the signature do the aligning that a border would otherwise do.",
      formats: "One landscape certificate (17:12), shown as a framed mockup.",
      contribution: "Solo: layout, type and composition. The BRIN, bureau and unit logos are supplied.",
    },
  },
];

/**
 * The sheets the Work page opens with: a campaign, a print identity, an
 * educational carousel, a promo sheet and an event poster. Chosen for range,
 * not as a ranking — a gallery read from the top otherwise looks like a poster
 * feed from one organisation. The newest work leads.
 */
const FEATURED_SLUGS = [
  "cerave-skin-campaign",
  "id-card-lanyard",
  "tren-desain-2025-fed",
  "menu-kuliner-usk",
  "semarak-hutri-lomba",
] as const;

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function featuredProjects(): Project[] {
  return FEATURED_SLUGS.map((slug) => {
    const project = getProject(slug);
    if (!project) throw new Error(`projects: featured slug "${slug}" does not exist`);
    return project;
  });
}

/** The pre-cut 720px thumb of a cover — see WorkBinder for why the site never
    routes these through /_next/image. */
export const thumbOf = (cover: string) =>
  cover.replace("/images/work/", "/images/work/thumbs/").replace(/\.\w+$/, ".webp");
