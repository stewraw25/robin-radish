import { getCropCare } from "@/lib/crop-care";
import { crops, type Crop } from "@/lib/crops";

/**
 * Crop library filters built only from data already on this site:
 * harvest months in lib/crops.ts, position notes in lib/crop-care.ts,
 * the first-year crop list, the beginner planning guide, and the container
 * and raised-bed guides.
 */

export type SeasonId = "spring" | "summer" | "autumn" | "winter";
export type SunId = "sun" | "sun-or-light-shade";
export type SpaceId = "containers" | "raised-beds" | "allotment";
export type DifficultyId = "beginner-friendly" | "first-year" | "more-attention";

export const SEASON_OPTIONS: { id: SeasonId; label: string }[] = [
  { id: "spring", label: "Spring harvest" },
  { id: "summer", label: "Summer harvest" },
  { id: "autumn", label: "Autumn harvest" },
  { id: "winter", label: "Winter harvest" },
];

export const SUN_OPTIONS: { id: SunId; label: string }[] = [
  { id: "sun", label: "Sun" },
  { id: "sun-or-light-shade", label: "Sun or light shade" },
];

export const SPACE_OPTIONS: { id: SpaceId; label: string }[] = [
  { id: "containers", label: "Containers" },
  { id: "raised-beds", label: "Raised beds" },
  { id: "allotment", label: "Allotment or open bed" },
];

export const DIFFICULTY_OPTIONS: { id: DifficultyId; label: string }[] = [
  { id: "beginner-friendly", label: "Beginner-friendly" },
  { id: "first-year", label: "First-year crops" },
  { id: "more-attention", label: "Needs more attention" },
];

const SEASON_MONTHS: Record<SeasonId, number[]> = {
  spring: [3, 4, 5],
  summer: [6, 7, 8],
  autumn: [9, 10, 11],
  winter: [12, 1, 2],
};

/**
 * Forgiving crops named in the beginner planning guide.
 * Potatoes covers both potato crops already on this site.
 */
const BEGINNER_FRIENDLY = new Set([
  "courgettes",
  "lettuce",
  "french-beans",
  "radishes",
  "chard",
  "early-potatoes",
  "maincrop-potatoes",
]);

/** Crops named on the first-year vegetable guide. */
const FIRST_YEAR = new Set([
  "lettuce",
  "radishes",
  "early-potatoes",
  "courgettes",
  "runner-beans",
  "french-beans",
  "carrots",
  "peas",
  "broad-beans",
  "beetroot",
  "onion-sets",
  "spinach",
  "kale",
  "garlic",
  "tomatoes",
]);

/**
 * Crops the beginner planning guide says need more attention or space.
 * Radishes stay off this list because that guide also names them as forgiving.
 */
const MORE_ATTENTION = new Set([
  "tomatoes",
  "sweetcorn",
  "carrots",
  "kale",
  "summer-cabbage",
  "brussels-sprouts",
  "calabrese",
  "purple-sprouting-broccoli",
  "turnips",
  "swede",
]);

/**
 * Crops already named as container crops in the container guides or crop notes.
 * Mint is included because the crop note says to plant it in a pot.
 */
const CONTAINER = new Set([
  "lettuce",
  "radishes",
  "tomatoes",
  "courgettes",
  "cucumbers",
  "spring-onions",
  "chard",
  "spinach",
  "rocket",
  "chillies",
  "french-beans",
  "runner-beans",
  "peas",
  "early-potatoes",
  "beetroot",
  "carrots",
  "kale",
  "garlic",
  "onions",
  "onion-sets",
  "parsley",
  "coriander",
  "basil",
  "chives",
  "mint",
  "rosemary",
  "thyme",
]);

/** Raised-bed guide: almost anything in the planner, except mint, which belongs in a pot. */
const RAISED_BED_EXCLUDE = new Set(["mint"]);

/**
 * Crops the site says are more reliable under cover or on a windowsill
 * than in an exposed allotment bed.
 */
const ALLOTMENT_EXCLUDE = new Set(["basil", "chillies", "cucumbers"]);

function harvestMonths(crop: Crop): number[] {
  return [...new Set([...crop.harvest.south, ...crop.harvest.north])];
}

export function cropSeasons(crop: Crop): SeasonId[] {
  const months = harvestMonths(crop);
  return (Object.keys(SEASON_MONTHS) as SeasonId[]).filter((season) =>
    SEASON_MONTHS[season].some((month) => months.includes(month)),
  );
}

export function cropSun(crop: Crop): SunId | "open" {
  const position = getCropCare(crop.slug).position.toLowerCase();
  if (
    position.includes("light shade") ||
    position.includes("part shade") ||
    position.includes("a little shade") ||
    position.includes("some shade")
  ) {
    return "sun-or-light-shade";
  }
  if (
    position.includes("sun") ||
    position.includes("sunny") ||
    position.includes("warmth") ||
    position.includes("windowsill") ||
    position.includes("open spot")
  ) {
    return "sun";
  }
  return "open";
}

export function cropSpaces(crop: Crop): SpaceId[] {
  const spaces: SpaceId[] = [];
  if (CONTAINER.has(crop.slug)) spaces.push("containers");
  if (!RAISED_BED_EXCLUDE.has(crop.slug)) spaces.push("raised-beds");
  if (!ALLOTMENT_EXCLUDE.has(crop.slug)) spaces.push("allotment");
  return spaces;
}

export function cropDifficulties(crop: Crop): DifficultyId[] {
  const difficulties: DifficultyId[] = [];
  if (BEGINNER_FRIENDLY.has(crop.slug)) difficulties.push("beginner-friendly");
  if (FIRST_YEAR.has(crop.slug)) difficulties.push("first-year");
  if (MORE_ATTENTION.has(crop.slug)) difficulties.push("more-attention");
  return difficulties;
}

export type CropBrowseItem = {
  slug: string;
  name: string;
  kind: Crop["kind"];
  note: string;
  seasons: SeasonId[];
  sun: SunId | "open";
  spaces: SpaceId[];
  difficulties: DifficultyId[];
};

export function cropBrowseItems(): CropBrowseItem[] {
  return crops.map((crop) => ({
    slug: crop.slug,
    name: crop.name,
    kind: crop.kind,
    note: crop.note,
    seasons: cropSeasons(crop),
    sun: cropSun(crop),
    spaces: cropSpaces(crop),
    difficulties: cropDifficulties(crop),
  }));
}
