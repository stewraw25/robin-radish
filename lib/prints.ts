/**
 * First-party print products sold on the RobinRadishPrints Etsy shop.
 * Buy links use the live listing URLs below.
 */

export const ETSY_SHOP_URL = "https://www.etsy.com/uk/shop/RobinRadishPrints";
export const ETSY_CALENDAR_URL =
  "https://www.etsy.com/uk/listing/4627843571/2027-uk-vegetable-sowing-calendar-a3";
export const ETSY_CHART_URL =
  "https://www.etsy.com/uk/listing/4628101657/uk-vegetable-sowing-chart-a3-allotment";

export type PrintId = "calendar" | "chart";

export type PrintImage = {
  file: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type PrintProduct = {
  id: PrintId;
  name: string;
  shortName: string;
  path: string;
  etsyUrl: string;
  priceGbp: string;
  priceLabel: string;
  postage: string;
  sku: string;
  ogImage: string;
  cardImage: PrintImage;
  images: PrintImage[];
  description: string;
  summary: string;
  facts: string[];
};

export function withEtsyUtm(url: string, campaign: string): string {
  try {
    const parsed = new URL(url);
    parsed.searchParams.set("utm_source", "robinandradish");
    parsed.searchParams.set("utm_medium", "site");
    parsed.searchParams.set("utm_campaign", campaign);
    return parsed.toString();
  } catch {
    return url;
  }
}

export const ETSY_CUT_FLOWER_URL = "https://www.etsy.com/listing/4646615481";
export const ETSY_PERPETUAL_URL = "https://www.etsy.com/listing/4646616795";
export const ETSY_GROWING_PLANNER_URL = "https://www.etsy.com/listing/4646600350";

/**
 * A print or printable sold on our Etsy shop that does not have its own page on this site.
 * These were shown as "Coming soon" until 27 Dec 2026; all are now listed on Etsy.
 */
export type ShopListing = {
  id: string;
  name: string;
  kind: string;
  etsyUrl: string;
  priceGbp: string;
  priceLabel: string;
  postage: string;
  summary: string;
  highlights: string[];
  image: PrintImage;
  videoId?: "cut-flower-calendar" | "perpetual-calendar" | "growing-planner";
};

const KITCHEN_MOCKUP_NOTE = "Artwork and mockup: Robin & Radish. A mockup, not a photograph.";

/** The other two printed £24 wall calendars, alongside the 2027 vegetable sowing calendar. */
export const moreWallCalendars: ShopListing[] = [
  {
    id: "cut-flower-calendar-2027",
    name: "2027 UK Cut Flower & Flower Garden Sowing Calendar",
    kind: "A3 wall calendar",
    etsyUrl: ETSY_CUT_FLOWER_URL,
    priceGbp: "24.00",
    priceLabel: "£24",
    postage: "Free UK postage",
    summary:
      "Month-by-month UK flower sowing, hardening off, pinching and cutting notes for borders, cutting patches and allotments.",
    highlights: [
      "Written for UK frost dates and seasons",
      "Matches the botanical style of our vegetable calendar",
    ],
    image: {
      file: "shop/cut-flower-calendar-cover.webp",
      alt: "Mockup of the Robin & Radish 2027 UK Cut Flower Calendar hanging on a kitchen wall. A mockup, not a photograph.",
      width: 1200,
      height: 900,
      caption: KITCHEN_MOCKUP_NOTE,
    },
    videoId: "cut-flower-calendar",
  },
  {
    id: "seasonal-fruit-veg-kitchen-calendar",
    name: "Dateless UK Seasonal Fruit & Veg Kitchen Calendar",
    kind: "Perpetual wall calendar",
    etsyUrl: ETSY_PERPETUAL_URL,
    priceGbp: "24.00",
    priceLabel: "£24",
    postage: "Free UK postage",
    summary:
      "A reusable, undated month-by-month guide to what British fruit and vegetables are in season across the year, built to hang in the kitchen every year.",
    highlights: [
      "No year printed on the pages, so you can reuse it every season",
      "UK-grown seasonal produce month by month",
    ],
    image: {
      file: "shop/perpetual-calendar-cover.webp",
      alt: "Mockup of the Robin & Radish UK Seasonal Fruit & Veg perpetual kitchen calendar hanging on a wall. A mockup, not a photograph.",
      width: 1200,
      height: 900,
      caption: KITCHEN_MOCKUP_NOTE,
    },
    videoId: "perpetual-calendar",
  },
];

export type DigitalProduct = {
  id: string;
  name: string;
  etsyUrl: string;
  priceLabel: string;
  note?: string;
};

/**
 * Printable planners and guides (instant PDF downloads on Etsy), at the prices approved on 27 Dec 2026.
 * Bundle "save" notes compare with buying the same packs separately at those prices.
 */
export const digitalProducts: DigitalProduct[] = [
  {
    id: "growing-planner",
    name: "UK Growing Planner Pack",
    etsyUrl: ETSY_GROWING_PLANNER_URL,
    priceLabel: "£6.00",
  },
  {
    id: "beginners-allotment-guide",
    name: "Beginner's First-Year Allotment Guide",
    etsyUrl: "https://www.etsy.com/listing/4646617542",
    priceLabel: "£3.99",
  },
  {
    id: "winter-jobs-planner",
    name: "Winter & Early Spring Jobs Planner",
    etsyUrl: "https://www.etsy.com/listing/4649038306",
    priceLabel: "£3.99",
  },
  {
    id: "companion-planting-guide",
    name: "Companion Planting & Natural Pest Guide",
    etsyUrl: "https://www.etsy.com/listing/4646620145",
    priceLabel: "£3.99",
  },
  {
    id: "three-pack-bundle",
    name: "3-Pack Bundle",
    etsyUrl: "https://www.etsy.com/listing/4646599564",
    priceLabel: "£9.99",
    note: "Growing Planner, Companion Planting and Kitchen Herb guides. £13.98 bought separately, so it saves £3.99.",
  },
  {
    id: "six-pack-bundle",
    name: "6-Pack Guides Bundle",
    etsyUrl: "https://www.etsy.com/listing/4646599064",
    priceLabel: "£12.99",
    note: "Six guides. £23.94 bought separately, so it saves £10.95.",
  },
  {
    id: "mega-bundle",
    name: "Mega Bundle (7 packs)",
    etsyUrl: "https://www.etsy.com/listing/4646606471",
    priceLabel: "£16.99",
    note: "Seven packs. £28.94 bought separately, so it saves £11.95.",
  },
];

export const growingPlannerListing: ShopListing = {
  id: "uk-growing-planner-pack",
  name: "UK Growing Planner Pack",
  kind: "Printable planner · instant PDF download",
  etsyUrl: ETSY_GROWING_PLANNER_URL,
  priceGbp: "6.00",
  priceLabel: "£6.00",
  postage: "Instant download",
  summary:
    "Non-dated planning sheets for allotment and kitchen-garden plots: bed layouts, seed inventory, sowing logs and harvest notes you can start in any month.",
  highlights: [
    "Undated layout so no pages are wasted",
    "Built for UK crop rotation and succession sowing",
    "Print at home in botanical colour or an ink-friendly edition",
  ],
  image: {
    file: "shop/growing-planner-cover.webp",
    alt: "Mockup of the Robin & Radish UK Growing Planner Pack pages laid out on a wooden table. A mockup, not a photograph.",
    width: 1200,
    height: 900,
  },
  videoId: "growing-planner",
};

export function isLiveEtsyUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" && (parsed.hostname === "www.etsy.com" || parsed.hostname === "etsy.com");
  } catch {
    return false;
  }
}

const MOCKUP_NOTE = "Artwork and mockup: Robin & Radish. A mockup, not a photograph.";

export const printProducts: PrintProduct[] = [
  {
    id: "calendar",
    name: "2027 UK Vegetable Sowing Calendar",
    shortName: "2027 sowing calendar",
    path: "/sowing-calendar-2027",
    etsyUrl: ETSY_CALENDAR_URL,
    priceGbp: "24.00",
    priceLabel: "£24",
    postage: "Free UK postage",
    sku: "rr-calendar-2027-a3",
    ogImage: "shop/og-calendar.jpg",
    cardImage: {
      file: "shop/calendar-cover-flat.webp",
      alt: "Mockup of the Robin & Radish 2027 UK vegetable sowing calendar, A3, showing the cover, stacked pages and a drawn wire binding. A mockup, not a photograph.",
      width: 1600,
      height: 1200,
    },
    images: [
      {
        file: "shop/calendar-cover-flat.webp",
        alt: "Mockup of the 2027 UK vegetable sowing calendar cover, with stacked sheets and a drawn wire binding. A mockup, not a photograph.",
        width: 1600,
        height: 1200,
        caption: `${MOCKUP_NOTE} The real wire colour may differ.`,
      },
      {
        file: "shop/calendar-hanging.webp",
        alt: "Mockup of the 2027 calendar hanging on a wall, open at January. A mockup, not a photograph.",
        width: 1600,
        height: 1200,
        caption: MOCKUP_NOTE,
      },
      {
        file: "shop/calendar-pages.webp",
        alt: "Mockup showing the calendar cover with the March and October month pages. A mockup, not a photograph.",
        width: 1600,
        height: 1200,
        caption: MOCKUP_NOTE,
      },
      {
        file: "shop/calendar-detail.webp",
        alt: "Close-up mockup of a month page, with sowing dates, arrows and moon notes written in the date squares. A mockup, not a photograph.",
        width: 1600,
        height: 1200,
        caption: MOCKUP_NOTE,
      },
    ],
    description:
      "An A3 wire-bound 2027 UK vegetable sowing calendar for allotments and kitchen gardens, with botanical drawings, moon phases and garden jobs in the date squares.",
    summary:
      "A3 portrait, wire-bound with a hanging hook, printed on 250gsm silk. A cover and one page for each month (13 pages), plus a blank back page. Unframed, and made to order.",
    facts: [
      "A3 portrait (297 × 420 mm), wire-bound along the top with a hanging hook, on 250gsm silk paper.",
      "A cover and one page for each month (13 pages), with a blank back page. Unframed.",
      "Sowing dates, moon phases, solstices, clock-change days, typical frost notes, garden jobs, selected 2027 show dates and England and Wales bank holidays are written in the date squares.",
      "Month notes follow a south list and a north list. Dates are typical for a UK year, not a forecast for one garden.",
      "The plates are drawings made for this calendar. They are not photographs.",
      "Made to order by a print partner after you place the order, then posted to you. Allow a few working days to print and post. Sold for UK delivery at launch.",
    ],
  },
  {
    id: "chart",
    name: "UK Vegetable Sowing and Growing Wall Chart",
    shortName: "Sowing wall chart",
    path: "/sowing-chart",
    etsyUrl: ETSY_CHART_URL,
    priceGbp: "18.99",
    priceLabel: "£18.99",
    postage: "Free UK postage",
    sku: "rr-chart-evergreen-a3",
    ogImage: "shop/og-chart.jpg",
    cardImage: {
      file: "shop/chart-flat.webp",
      alt: "Mockup of the Robin & Radish UK vegetable sowing and growing wall chart, A3 landscape, laid flat. A mockup, not a photograph.",
      width: 1600,
      height: 1200,
    },
    images: [
      {
        file: "shop/chart-flat.webp",
        alt: "Mockup of the UK vegetable sowing wall chart laid flat, showing crop rows and month columns. A mockup, not a photograph.",
        width: 1600,
        height: 1200,
        caption: MOCKUP_NOTE,
      },
      {
        file: "shop/chart-wall.webp",
        alt: "Mockup of the wall chart in a frame on a wall. The frame is not included. A mockup, not a photograph.",
        width: 1600,
        height: 1200,
        caption: "Artwork and mockup: Robin & Radish. A mockup, not a photograph. The frame is for illustration only and is not included.",
      },
      {
        file: "shop/chart-rows.webp",
        alt: "Close-up mockup of the chart rows for roots, brassicas, legumes, salads and alliums. A mockup, not a photograph.",
        width: 1600,
        height: 1200,
        caption: MOCKUP_NOTE,
      },
    ],
    description:
      "An A3 landscape UK vegetable sowing and growing wall chart for allotments and kitchen gardens, with 41 crops, half-month bars and a frost strip.",
    summary:
      "One unframed A3 landscape print on 170gsm matte, uncoated paper. No year on the sheet, so it can be used in any season. Made to order. No frame is included.",
    facts: [
      "A3 landscape (420 × 297 mm), one unframed sheet on 170gsm matte, uncoated paper.",
      "41 vegetables and herbs in eight groups, with a column for your own notes.",
      "Each month is split into its first and second half. Colour bars mark sow under cover, sow outside, plant out and harvest.",
      "Filled bars follow the south list (southern England, the Midlands and much of Wales). An outline marks a month on the north list only (northern England and Scotland).",
      "A frost strip shows typical last frost (early to mid May) and first frost (mid to late October) for inland North Wales and the Midlands. Typical dates, not a guarantee.",
      "The sheet has no year, so it can be used in any season. The plates are drawings, not photographs.",
      "Made to order by a print partner after you place the order, then posted to you. Allow a few working days to print and post. Sold for UK delivery at launch. No frame is included.",
    ],
  },
];

export function getPrintProduct(id: PrintId): PrintProduct {
  const product = printProducts.find((item) => item.id === id);
  if (!product) throw new Error(`Unknown print product: ${id}`);
  return product;
}
