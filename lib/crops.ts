/**
 * General UK sowing and harvest months for a home garden.
 * South: southern England, the Midlands and much of Wales.
 * North: northern England and Scotland.
 * These are ranges, not a forecast. Frost, soil and a cold spring move them.
 */

export type Region = "south" | "north";

export type SeasonWindow = {
  south: number[];
  north: number[];
};

export type Crop = {
  slug: string;
  name: string;
  kind: "vegetable" | "herb";
  sowIndoors: SeasonWindow;
  sowOutdoors: SeasonWindow;
  plant: SeasonWindow;
  harvest: SeasonWindow;
  note: string;
};

export type Job = "sow-indoors" | "sow-outdoors" | "plant" | "harvest";

export const JOB_LABELS: Record<Job, string> = {
  "sow-indoors": "Sow indoors",
  "sow-outdoors": "Sow outdoors",
  plant: "Plant out or plant",
  harvest: "Harvest",
};

export const MONTHS = [
  { value: 1, slug: "january", label: "January" },
  { value: 2, slug: "february", label: "February" },
  { value: 3, slug: "march", label: "March" },
  { value: 4, slug: "april", label: "April" },
  { value: 5, slug: "may", label: "May" },
  { value: 6, slug: "june", label: "June" },
  { value: 7, slug: "july", label: "July" },
  { value: 8, slug: "august", label: "August" },
  { value: 9, slug: "september", label: "September" },
  { value: 10, slug: "october", label: "October" },
  { value: 11, slug: "november", label: "November" },
  { value: 12, slug: "december", label: "December" },
] as const;

export type MonthSlug = (typeof MONTHS)[number]["slug"];

/** South: southern England, the Midlands and much of Wales. North: northern England and Scotland. */
export const REGION_NOTE =
  "South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost, soil and a cold spring move the dates. These are ranges, not a forecast for one garden.";

const none: SeasonWindow = { south: [], north: [] };

function same(...months: number[]): SeasonWindow {
  return { south: months, north: [...months] };
}

function win(south: number[], north: number[]): SeasonWindow {
  return { south, north };
}

export const crops: Crop[] = [
  {
    slug: "broad-beans",
    name: "Broad beans",
    kind: "vegetable",
    sowIndoors: same(2, 3),
    sowOutdoors: win([2, 3, 4, 10, 11], [3, 4, 5, 10]),
    plant: none,
    harvest: win([6, 7, 8], [7, 8, 9]),
    note: "Hardy types can be sown in autumn in milder gardens, or in pots under cover. In the north, spring sowing is the more reliable outdoor crop.",
  },
  {
    slug: "peas",
    name: "Peas",
    kind: "vegetable",
    sowIndoors: same(2, 3),
    sowOutdoors: win([3, 4, 5, 6, 10, 11], [4, 5, 6]),
    plant: none,
    harvest: win([5, 6, 7, 8, 9], [6, 7, 8, 9]),
    note: "Autumn sowing is for hardy types in a mild garden, ideally under a cloche. Give them something to climb.",
  },
  {
    slug: "french-beans",
    name: "French beans",
    kind: "vegetable",
    sowIndoors: same(4, 5),
    sowOutdoors: win([5, 6, 7], [6, 7]),
    plant: win([5, 6], [6]),
    harvest: win([7, 8, 9], [8, 9]),
    note: "Frost tender. Wait until the nights have warmed before sowing or planting outside.",
  },
  {
    slug: "runner-beans",
    name: "Runner beans",
    kind: "vegetable",
    sowIndoors: same(4, 5),
    sowOutdoors: win([5, 6], [6]),
    plant: win([5, 6], [6]),
    harvest: win([7, 8, 9, 10], [8, 9, 10]),
    note: "Put the supports in before you sow or plant. Flowers set more reliably if the roots are not dry.",
  },
  {
    slug: "carrots",
    name: "Carrots",
    kind: "vegetable",
    sowIndoors: none,
    sowOutdoors: win([3, 4, 5, 6, 7], [4, 5, 6]),
    plant: none,
    harvest: win([6, 7, 8, 9, 10], [7, 8, 9, 10]),
    note: "Sow thinly in fine soil and thin the seedlings. Cover the row to keep carrot fly off.",
  },
  {
    slug: "beetroot",
    name: "Beetroot",
    kind: "vegetable",
    sowIndoors: none,
    sowOutdoors: win([3, 4, 5, 6, 7], [4, 5, 6, 7]),
    plant: none,
    harvest: win([6, 7, 8, 9, 10], [7, 8, 9, 10]),
    note: "Each seed cluster can give several seedlings. Thin them if you want full-sized roots.",
  },
  {
    slug: "parsnips",
    name: "Parsnips",
    kind: "vegetable",
    sowIndoors: none,
    sowOutdoors: win([3, 4, 5], [4, 5]),
    plant: none,
    harvest: same(10, 11, 12, 1, 2),
    note: "Sow fresh seed. Roots can stay in the ground and are often sweeter after a frost. Mark the row before the tops die back.",
  },
  {
    slug: "radishes",
    name: "Radishes",
    kind: "vegetable",
    sowIndoors: none,
    sowOutdoors: win([3, 4, 5, 6, 7, 8, 9], [4, 5, 6, 7, 8]),
    plant: none,
    harvest: win([4, 5, 6, 7, 8, 9, 10], [5, 6, 7, 8, 9]),
    note: "A quick crop. Sow a short row every couple of weeks rather than one long row.",
  },
  {
    slug: "lettuce",
    name: "Lettuce",
    kind: "vegetable",
    sowIndoors: same(2, 3, 9),
    sowOutdoors: win([3, 4, 5, 6, 7, 8], [4, 5, 6, 7]),
    plant: win([4, 5, 6], [5, 6]),
    harvest: win([5, 6, 7, 8, 9, 10], [6, 7, 8, 9]),
    note: "Sow little and often. In hot weather it bolts, so give summer sowings some shade and water.",
  },
  {
    slug: "spinach",
    name: "Spinach",
    kind: "vegetable",
    sowIndoors: none,
    sowOutdoors: win([3, 4, 5, 8, 9], [4, 5, 8]),
    plant: none,
    harvest: win([5, 6, 7, 9, 10, 11], [6, 7, 9, 10]),
    note: "Spring and late-summer sowings are the usual windows. It bolts if it is hot and dry.",
  },
  {
    slug: "kale",
    name: "Kale",
    kind: "vegetable",
    sowIndoors: none,
    sowOutdoors: win([4, 5, 6], [4, 5]),
    plant: same(6, 7),
    harvest: win([9, 10, 11, 12, 1, 2, 3], [10, 11, 12, 1, 2, 3]),
    note: "Pick leaves a few at a time. Net the plants if pigeons are stripping them.",
  },
  {
    slug: "summer-cabbage",
    name: "Summer cabbage",
    kind: "vegetable",
    sowIndoors: win([2, 3, 4], [3, 4]),
    sowOutdoors: win([3, 4], [4]),
    plant: win([4, 5, 6], [5, 6]),
    harvest: win([6, 7, 8, 9, 10], [7, 8, 9, 10]),
    note: "This row is for summer and autumn cabbage, not the spring hearts sown the previous summer. Firm the soil when you plant.",
  },
  {
    slug: "calabrese",
    name: "Calabrese",
    kind: "vegetable",
    sowIndoors: win([2, 3, 4, 5], [3, 4, 5]),
    sowOutdoors: win([4, 5, 6], [4, 5, 6]),
    plant: win([4, 5, 6, 7], [5, 6, 7]),
    harvest: win([7, 8, 9, 10], [7, 8, 9, 10]),
    note: "This is the green summer broccoli with one main head, not purple sprouting. Sow a short row more than once if you want heads over several weeks. Dry weather as the head forms makes it open and flower early.",
  },
  {
    slug: "purple-sprouting-broccoli",
    name: "Purple sprouting broccoli",
    kind: "vegetable",
    sowIndoors: win([4, 5, 6], [4, 5]),
    sowOutdoors: win([4, 5, 6], [5, 6]),
    plant: win([6, 7], [6, 7]),
    harvest: win([2, 3, 4], [3, 4, 5]),
    note: "Sown in late spring and planted out in summer, it stands through winter and sprouts the following spring. It needs a long season. Pick the spears before the flowers open, and leave the plant to produce more.",
  },
  {
    slug: "turnips",
    name: "Turnips",
    kind: "vegetable",
    sowIndoors: none,
    sowOutdoors: win([3, 4, 5, 6, 7, 8], [4, 5, 6, 7]),
    plant: none,
    harvest: win([5, 6, 7, 8, 9, 10], [6, 7, 8, 9, 10]),
    note: "A brassica, for rotation, even though you eat the root. Early sowings are for small roots. Later sowings can size up. Dry soil makes them woody. They dislike being transplanted, so sow them where they will grow.",
  },
  {
    slug: "swede",
    name: "Swede",
    kind: "vegetable",
    sowIndoors: none,
    sowOutdoors: same(5, 6),
    plant: none,
    harvest: win([10, 11, 12, 1, 2], [10, 11, 12, 1]),
    note: "Also a brassica. Sow where it will crop. It wants a long, moist season or the root turns woody. Leave it in the ground and lift it as you need it. A hard frost improves the flavour for many people, but a very hard spell can damage the shoulder.",
  },
  {
    slug: "brussels-sprouts",
    name: "Brussels sprouts",
    kind: "vegetable",
    sowIndoors: same(3),
    sowOutdoors: win([3, 4], [4]),
    plant: same(5, 6),
    harvest: same(10, 11, 12, 1, 2),
    note: "They need a long season and firm ground. Water young plants regularly; once established, water mainly in dry weather. Pick sprouts from the bottom of the stem upwards.",
  },
  {
    slug: "leeks",
    name: "Leeks",
    kind: "vegetable",
    sowIndoors: win([1, 2, 3], [2, 3]),
    sowOutdoors: same(3, 4),
    plant: win([5, 6, 7], [6, 7]),
    harvest: same(9, 10, 11, 12, 1, 2, 3),
    note: "Transplant when the seedlings are about pencil thickness, into holes watered in rather than firmed hard.",
  },
  {
    slug: "onions",
    name: "Onions from seed",
    kind: "vegetable",
    sowIndoors: win([1, 2, 3], [2, 3]),
    sowOutdoors: none,
    plant: win([4], [4, 5]),
    harvest: same(8),
    note: "Early indoor sowing needs a bright place or the seedlings stretch. Harvest when the tops fall over and the skins have dried.",
  },
  {
    slug: "onion-sets",
    name: "Onion sets",
    kind: "vegetable",
    sowIndoors: none,
    sowOutdoors: none,
    plant: win([3, 4, 9, 10], [3, 4]),
    harvest: win([6, 7, 8], [7, 8]),
    note: "Plant spring onion sets in March or April. In milder gardens in the south, overwintering sets go in during September and October. Northern planting in this list is spring only.",
  },
  {
    slug: "garlic",
    name: "Garlic",
    kind: "vegetable",
    sowIndoors: none,
    sowOutdoors: none,
    plant: win([10, 11, 12, 1, 2], [10, 11, 2, 3]),
    harvest: same(6, 7, 8),
    note: "Autumn is the usual time to plant garlic in the UK. Set cloves sold for planting, point up, in workable soil. Planting can continue through winter where the ground is not frozen or waterlogged.",
  },
  {
    slug: "shallots",
    name: "Shallots",
    kind: "vegetable",
    sowIndoors: none,
    sowOutdoors: none,
    plant: win([11, 12, 1, 2, 3], [2, 3]),
    harvest: same(7, 8),
    note: "Plant sets, not seed, with the tip just showing, only where the soil crumbles. December and January are for milder, well-drained ground. In the north, wait until February or March.",
  },
  {
    slug: "early-potatoes",
    name: "Early potatoes",
    kind: "vegetable",
    sowIndoors: none,
    sowOutdoors: none,
    plant: win([3, 4], [4]),
    harvest: win([6, 7], [7, 8]),
    note: "Stand the tubers in a light, frost-free place to chit before planting. Cover the shoots if a late frost is forecast.",
  },
  {
    slug: "maincrop-potatoes",
    name: "Maincrop potatoes",
    kind: "vegetable",
    sowIndoors: none,
    sowOutdoors: none,
    plant: same(4),
    harvest: same(8, 9, 10),
    note: "Earth up the stems as they grow. Lift for storage once the tops have died back, on a dry day if you can.",
  },
  {
    slug: "tomatoes",
    name: "Tomatoes",
    kind: "vegetable",
    sowIndoors: win([2, 3, 4], [3, 4]),
    sowOutdoors: none,
    plant: win([5, 6], [6]),
    harvest: win([7, 8, 9, 10], [8, 9, 10]),
    note: "Sow indoors and plant out only after the last frost. Outdoor plants need a warm, sheltered spot. Greenhouse plants can go out earlier into the house, not the garden.",
  },
  {
    slug: "courgettes",
    name: "Courgettes",
    kind: "vegetable",
    sowIndoors: same(4, 5),
    sowOutdoors: win([5, 6], [6]),
    plant: win([5, 6], [6]),
    harvest: win([7, 8, 9, 10], [8, 9, 10]),
    note: "Two plants feed most households. They need sun, rich soil and regular water once they are cropping.",
  },
  {
    slug: "cucumbers",
    name: "Cucumbers",
    kind: "vegetable",
    sowIndoors: win([3, 4, 5], [4, 5]),
    sowOutdoors: none,
    plant: win([5, 6], [6]),
    harvest: same(7, 8, 9),
    note: "A greenhouse or cold frame is the usual home. Outdoor varieties still need a warm, sheltered spot.",
  },
  {
    slug: "sweetcorn",
    name: "Sweetcorn",
    kind: "vegetable",
    sowIndoors: same(4, 5),
    sowOutdoors: none,
    plant: win([5, 6], [6]),
    harvest: same(8, 9),
    note: "Plant in a block rather than one long row so the wind can pollinate it. It wants a warm summer.",
  },
  {
    slug: "chillies",
    name: "Chillies",
    kind: "vegetable",
    sowIndoors: win([1, 2, 3], [2, 3, 4]),
    sowOutdoors: none,
    plant: win([5, 6], [6]),
    harvest: same(8, 9, 10),
    note: "Most seed-packet chillies are Capsicum annuum and need a long warm season. Sow on a bright windowsill. A pot in a greenhouse, porch or sunny room is the usual place they fruit. Outdoors, wait until the nights are warm and choose a sheltered spot.",
  },
  {
    slug: "chard",
    name: "Chard",
    kind: "vegetable",
    sowIndoors: none,
    sowOutdoors: win([4, 5, 6, 7], [5, 6, 7]),
    plant: none,
    harvest: win([7, 8, 9, 10, 11], [8, 9, 10]),
    note: "Cut outer leaves and leave the centre to grow on. It often stands into autumn.",
  },
  {
    slug: "rocket",
    name: "Rocket",
    kind: "vegetable",
    sowIndoors: win([2, 3, 9], [3, 9]),
    sowOutdoors: win([3, 4, 5, 6, 7, 8, 9], [4, 5, 6, 7, 8]),
    plant: none,
    harvest: win([4, 5, 6, 7, 8, 9, 10], [5, 6, 7, 8, 9, 10]),
    note: "A quick salad leaf. Sow a short row every few weeks rather than one long row. It runs to seed in hot, dry weather, so a summer sowing wants water and a little shade. Late sowings under cover keep leaves coming when outdoor plants have finished.",
  },
  {
    slug: "spring-onions",
    name: "Spring onions",
    kind: "vegetable",
    sowIndoors: none,
    sowOutdoors: win([3, 4, 5, 6, 7], [4, 5, 6, 7]),
    plant: none,
    harvest: win([5, 6, 7, 8, 9, 10], [6, 7, 8, 9]),
    note: "Sow little and often. They do not need transplanting.",
  },
  {
    slug: "parsley",
    name: "Parsley",
    kind: "herb",
    sowIndoors: same(2, 3, 4),
    sowOutdoors: win([3, 4, 5, 6, 7], [4, 5, 6]),
    plant: win([5, 6], [6]),
    harvest: win([6, 7, 8, 9, 10, 11], [6, 7, 8, 9, 10]),
    note: "Seed can be slow to germinate. A cloche or a pot by the door keeps a winter picking going longer.",
  },
  {
    slug: "coriander",
    name: "Coriander",
    kind: "herb",
    sowIndoors: none,
    sowOutdoors: win([3, 4, 5, 6, 8, 9], [4, 5, 6, 8]),
    plant: none,
    harvest: win([5, 6, 7, 8, 9, 10], [6, 7, 8, 9]),
    note: "It runs to seed in hot, dry weather. Sow a small patch more than once.",
  },
  {
    slug: "basil",
    name: "Basil",
    kind: "herb",
    sowIndoors: same(3, 4, 5, 6),
    sowOutdoors: none,
    plant: same(6),
    harvest: win([6, 7, 8, 9], [7, 8, 9]),
    note: "Tender. A pot on a sunny windowsill is often more reliable than the open garden. Do not plant out until June.",
  },
  {
    slug: "chives",
    name: "Chives",
    kind: "herb",
    sowIndoors: same(3, 4),
    sowOutdoors: same(3, 4, 5),
    plant: same(4, 5),
    harvest: same(5, 6, 7, 8, 9, 10),
    note: "A clump comes back each year. Cut leaves as you need them and leave some to feed the plant.",
  },
  {
    slug: "mint",
    name: "Mint",
    kind: "herb",
    sowIndoors: none,
    sowOutdoors: none,
    plant: win([3, 4, 5, 9, 10], [4, 5, 9]),
    harvest: same(5, 6, 7, 8, 9, 10),
    note: "Plant it in a pot, or a pot sunk in the ground. In open soil it spreads further than you wanted.",
  },
  {
    slug: "rosemary",
    name: "Rosemary",
    kind: "herb",
    sowIndoors: same(2, 3, 4),
    sowOutdoors: none,
    plant: same(4, 5, 6),
    harvest: same(5, 6, 7, 8, 9, 10),
    note: "A small plant is the usual start. Seed is slow. It hates sitting in wet winter soil. Once established, pick lightly, including in winter.",
  },
  {
    slug: "thyme",
    name: "Thyme",
    kind: "herb",
    sowIndoors: same(2, 3, 4),
    sowOutdoors: none,
    plant: same(5, 6),
    harvest: same(5, 6, 7, 8, 9, 10),
    note: "Needs sun and drainage. Pick sprigs through the growing season. An established plant is evergreen, so a light winter pick is fine.",
  },
  {
    slug: "rhubarb",
    name: "Rhubarb",
    kind: "vegetable",
    sowIndoors: none,
    sowOutdoors: none,
    plant: same(11, 12, 1, 2, 3),
    harvest: same(4, 5, 6, 7),
    note: "Plant bare-root crowns from November to March, with the tip just above the soil, only where the ground is workable. Do not harvest in the first year. In later years, pick stems from spring into early summer and leave some on the plant.",
  },
];

function assertWindow(name: string, window: SeasonWindow) {
  for (const region of ["south", "north"] as const) {
    for (const month of window[region]) {
      if (!Number.isInteger(month) || month < 1 || month > 12) {
        throw new Error(`${name} has an invalid month for ${region}: ${month}`);
      }
    }
  }
}

const slugs = new Set<string>();
for (const crop of crops) {
  if (slugs.has(crop.slug)) throw new Error(`Duplicate crop slug: ${crop.slug}`);
  slugs.add(crop.slug);
  assertWindow(crop.slug, crop.sowIndoors);
  assertWindow(crop.slug, crop.sowOutdoors);
  assertWindow(crop.slug, crop.plant);
  assertWindow(crop.slug, crop.harvest);
}

if (crops.length < 30) {
  throw new Error(`Expected at least 30 crops, found ${crops.length}`);
}

export function jobsInMonth(crop: Crop, month: number, region: Region): Job[] {
  const jobs: Job[] = [];
  if (crop.sowIndoors[region].includes(month)) jobs.push("sow-indoors");
  if (crop.sowOutdoors[region].includes(month)) jobs.push("sow-outdoors");
  if (crop.plant[region].includes(month)) jobs.push("plant");
  if (crop.harvest[region].includes(month)) jobs.push("harvest");
  return jobs;
}

export function monthLabel(month: number): string {
  return MONTHS.find((item) => item.value === month)?.label ?? String(month);
}

export function monthSlug(month: number): string {
  return MONTHS.find((item) => item.value === month)?.slug ?? String(month);
}

export function monthBySlug(slug: string) {
  return MONTHS.find((item) => item.slug === slug);
}

export function getCrop(slug: string): Crop | undefined {
  return crops.find((crop) => crop.slug === slug);
}

export function cropsInJob(month: number, region: Region, job: Job): Crop[] {
  return crops.filter((crop) => jobsInMonth(crop, month, region).includes(job));
}

/** Months when a crop has any job, in either region. */
export function activeMonths(crop: Crop): number[] {
  const months = new Set<number>();
  for (const window of [crop.sowIndoors, crop.sowOutdoors, crop.plant, crop.harvest]) {
    for (const month of [...window.south, ...window.north]) months.add(month);
  }
  return [...months].sort((a, b) => a - b);
}

/** "March to May", including ranges that wrap the year, such as October to February. */
export function formatMonthList(months: number[]): string {
  if (months.length === 0) return "Not in this list";
  const set = [...new Set(months)].sort((a, b) => a - b);
  const groups: number[][] = [];
  for (const month of set) {
    const last = groups[groups.length - 1];
    if (last && month === last[last.length - 1]! + 1) last.push(month);
    else groups.push([month]);
  }
  if (groups.length > 1 && groups[0]![0] === 1 && groups[groups.length - 1]!.at(-1) === 12) {
    const head = groups.shift()!;
    const tail = groups.pop()!;
    groups.unshift([...tail, ...head]);
  }
  return groups
    .map((group) => {
      const first = monthLabel(group[0]!);
      const last = monthLabel(group[group.length - 1]!);
      return group.length === 1 ? first : `${first} to ${last}`;
    })
    .join(", ");
}
