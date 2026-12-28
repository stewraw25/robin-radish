/**
 * Simple UK vegetable rotation groups for the rotation planner preview.
 * Families match the crop-rotation guide. This is a sketch, not a soil test.
 */

export type RotationGroupId =
  | "potatoes"
  | "legumes"
  | "brassicas"
  | "roots-alliums"
  | "cucurbits"
  | "salads";

export type RotationGroup = {
  id: RotationGroupId;
  label: string;
  examples: string;
  next: RotationGroupId;
  note: string;
};

export const ROTATION_GROUPS: RotationGroup[] = [
  {
    id: "potatoes",
    label: "Potatoes, tomatoes and chillies",
    examples: "Early and maincrop potatoes, tomatoes, chillies.",
    next: "legumes",
    note: "Do not follow potatoes with tomatoes. They are the same family.",
  },
  {
    id: "legumes",
    label: "Peas and beans",
    examples: "Broad beans, peas, French beans, runner beans.",
    next: "brassicas",
    note: "Legumes are a useful crop to put where a hungry brassica will go next.",
  },
  {
    id: "brassicas",
    label: "Cabbages and other brassicas",
    examples: "Kale, cabbage, sprouts, calabrese, sprouting broccoli, turnips, swede, radishes.",
    next: "roots-alliums",
    note: "Clubroot stays in the soil. Move this family even on a small plot.",
  },
  {
    id: "roots-alliums",
    label: "Roots, onions and garlic",
    examples: "Carrots, parsnips, beetroot, onions, leeks, garlic, shallots.",
    next: "potatoes",
    note: "Keep carrots and parsnips off ground that has just had fresh manure.",
  },
  {
    id: "cucurbits",
    label: "Courgettes and cucumbers",
    examples: "Courgettes and cucumbers.",
    next: "legumes",
    note: "These sit outside the four-bed plan. Still avoid the same spot two years running if you can.",
  },
  {
    id: "salads",
    label: "Salads, chard and sweetcorn",
    examples: "Lettuce, rocket, spinach, chard, sweetcorn.",
    next: "roots-alliums",
    note: "These are useful fillers. They do not replace moving brassicas, alliums, or potatoes.",
  },
];

export function rotationGroup(id: RotationGroupId): RotationGroup {
  const group = ROTATION_GROUPS.find((item) => item.id === id);
  if (!group) throw new Error(`Unknown rotation group: ${id}`);
  return group;
}

export function nextRotationGroup(id: RotationGroupId): RotationGroup {
  return rotationGroup(rotationGroup(id).next);
}

/** Suggested groups for a 2, 3 or 4 bed plot, starting from last year's first bed. */
export function suggestedBeds(bedCount: 2 | 3 | 4, lastYear: RotationGroupId[]): RotationGroup[] {
  const fallback: RotationGroupId[] =
    bedCount === 2
      ? ["potatoes", "brassicas"]
      : bedCount === 3
        ? ["potatoes", "legumes", "brassicas"]
        : ["potatoes", "legumes", "brassicas", "roots-alliums"];

  return Array.from({ length: bedCount }, (_, index) => {
    const previous = lastYear[index] ?? fallback[index]!;
    return nextRotationGroup(previous);
  });
}
