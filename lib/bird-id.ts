import { birdSlugs, type BirdSlug } from "@/lib/birds";

export const birdSizes = ["tiny", "small", "medium", "large"] as const;
export type BirdSize = (typeof birdSizes)[number];

export const birdColours = [
  "orange-red",
  "yellow-green",
  "blue",
  "pied",
  "brown-streaky",
  "black",
  "grey",
  "pink-buff",
] as const;
export type BirdColour = (typeof birdColours)[number];

export const birdBehaviours = [
  "hanging-feeder",
  "ground",
  "tree-trunk",
  "hedge",
  "roof-path",
  "air",
  "hunting-birds",
] as const;
export type BirdBehaviour = (typeof birdBehaviours)[number];

export const SIZE_OPTIONS: { id: BirdSize; label: string; hint: string }[] = [
  { id: "tiny", label: "Tiny", hint: "Wren-sized or smaller, including most tits." },
  { id: "small", label: "Small", hint: "About sparrow or robin size." },
  { id: "medium", label: "Medium", hint: "About blackbird, thrush or jackdaw size." },
  { id: "large", label: "Large", hint: "Wood pigeon, magpie, or a hawk." },
];

export const COLOUR_OPTIONS: { id: BirdColour; label: string; hint: string }[] = [
  { id: "orange-red", label: "Orange or red", hint: "A rusty or red face, breast or flank." },
  { id: "yellow-green", label: "Yellow or green", hint: "A yellow belly, green back, or a yellow crown." },
  { id: "blue", label: "Blue on the head or wing", hint: "A blue cap, blue-grey back, or a blue wing patch." },
  { id: "pied", label: "Black and white", hint: "Clear pied patches, not just a dark bird." },
  { id: "brown-streaky", label: "Brown and streaky", hint: "Warm brown, or streaked brown, without a bright cap." },
  { id: "black", label: "Mostly black", hint: "Looks black at a glance, including a male blackbird or a crow." },
  { id: "grey", label: "Grey", hint: "A grey back, nape or body." },
  { id: "pink-buff", label: "Pink or buff", hint: "A pink-brown body or a warm buff breast." },
];

export const BEHAVIOUR_OPTIONS: { id: BirdBehaviour; label: string; hint: string }[] = [
  { id: "hanging-feeder", label: "On a hanging feeder", hint: "Clinging or perching on a tube, cage or mesh." },
  { id: "ground", label: "On the ground or lawn", hint: "Hopping, walking or probing the grass." },
  { id: "tree-trunk", label: "Climbing a tree trunk", hint: "Working up or down the bark." },
  { id: "hedge", label: "In a hedge or shrub", hint: "Staying in cover, or singing from it." },
  { id: "roof-path", label: "On a roof, path or puddle", hint: "Around buildings, gutters or pavements." },
  { id: "air", label: "Flying around the house", hint: "Catching insects in the air, or screaming past the eaves." },
  { id: "hunting-birds", label: "Hunting other birds", hint: "A sudden dash at a feeder or a long-tailed hawk." },
];

export type BirdIdProfile = {
  slug: BirdSlug;
  sizes: BirdSize[];
  colours: BirdColour[];
  behaviours: BirdBehaviour[];
};

/**
 * Tags are taken from the species pages and from RSPB field marks already used there.
 * A bird can have more than one size, colour or behaviour.
 */
export const birdIdProfiles: Record<BirdSlug, BirdIdProfile> = {
  robin: { slug: "robin", sizes: ["small"], colours: ["orange-red", "brown-streaky"], behaviours: ["ground", "hanging-feeder", "hedge"] },
  "blue-tit": { slug: "blue-tit", sizes: ["tiny"], colours: ["yellow-green", "blue"], behaviours: ["hanging-feeder", "hedge"] },
  "great-tit": { slug: "great-tit", sizes: ["tiny", "small"], colours: ["yellow-green", "pied"], behaviours: ["hanging-feeder", "hedge"] },
  "coal-tit": { slug: "coal-tit", sizes: ["tiny"], colours: ["pied", "brown-streaky"], behaviours: ["hanging-feeder", "hedge"] },
  "long-tailed-tit": { slug: "long-tailed-tit", sizes: ["tiny"], colours: ["pink-buff", "pied"], behaviours: ["hanging-feeder", "hedge"] },
  blackbird: { slug: "blackbird", sizes: ["medium"], colours: ["black", "brown-streaky"], behaviours: ["ground", "hedge"] },
  "house-sparrow": { slug: "house-sparrow", sizes: ["small"], colours: ["brown-streaky", "grey"], behaviours: ["hanging-feeder", "ground", "roof-path"] },
  goldfinch: { slug: "goldfinch", sizes: ["small"], colours: ["yellow-green", "orange-red", "pied"], behaviours: ["hanging-feeder"] },
  greenfinch: { slug: "greenfinch", sizes: ["small"], colours: ["yellow-green"], behaviours: ["hanging-feeder", "hedge"] },
  chaffinch: { slug: "chaffinch", sizes: ["small"], colours: ["orange-red", "pink-buff", "grey"], behaviours: ["ground", "hanging-feeder"] },
  starling: { slug: "starling", sizes: ["small", "medium"], colours: ["black"], behaviours: ["hanging-feeder", "ground", "roof-path"] },
  wren: { slug: "wren", sizes: ["tiny"], colours: ["brown-streaky"], behaviours: ["hedge", "ground"] },
  dunnock: { slug: "dunnock", sizes: ["small"], colours: ["grey", "brown-streaky"], behaviours: ["ground", "hedge"] },
  "wood-pigeon": { slug: "wood-pigeon", sizes: ["large"], colours: ["grey"], behaviours: ["ground", "hedge"] },
  "great-spotted-woodpecker": { slug: "great-spotted-woodpecker", sizes: ["medium"], colours: ["pied", "orange-red"], behaviours: ["tree-trunk", "hanging-feeder"] },
  "song-thrush": { slug: "song-thrush", sizes: ["medium"], colours: ["brown-streaky"], behaviours: ["ground", "hedge"] },
  nuthatch: { slug: "nuthatch", sizes: ["small"], colours: ["blue", "pink-buff"], behaviours: ["tree-trunk", "hanging-feeder"] },
  bullfinch: { slug: "bullfinch", sizes: ["small"], colours: ["orange-red", "grey", "pied"], behaviours: ["hedge", "hanging-feeder"] },
  siskin: { slug: "siskin", sizes: ["tiny", "small"], colours: ["yellow-green"], behaviours: ["hanging-feeder"] },
  redwing: { slug: "redwing", sizes: ["small", "medium"], colours: ["orange-red", "brown-streaky"], behaviours: ["ground"] },
  fieldfare: { slug: "fieldfare", sizes: ["medium"], colours: ["grey", "brown-streaky"], behaviours: ["ground"] },
  brambling: { slug: "brambling", sizes: ["small"], colours: ["orange-red", "pied"], behaviours: ["ground", "hanging-feeder"] },
  blackcap: { slug: "blackcap", sizes: ["small"], colours: ["grey", "pied"], behaviours: ["hedge", "hanging-feeder"] },
  "collared-dove": { slug: "collared-dove", sizes: ["medium"], colours: ["grey", "pink-buff"], behaviours: ["ground", "roof-path"] },
  magpie: { slug: "magpie", sizes: ["large"], colours: ["pied"], behaviours: ["ground", "roof-path"] },
  jay: { slug: "jay", sizes: ["medium"], colours: ["pink-buff", "blue"], behaviours: ["ground", "hedge", "hanging-feeder"] },
  jackdaw: { slug: "jackdaw", sizes: ["medium"], colours: ["black", "grey"], behaviours: ["ground", "roof-path", "hanging-feeder"] },
  "pied-wagtail": { slug: "pied-wagtail", sizes: ["small"], colours: ["pied"], behaviours: ["ground", "roof-path"] },
  goldcrest: { slug: "goldcrest", sizes: ["tiny"], colours: ["yellow-green"], behaviours: ["hedge"] },
  treecreeper: { slug: "treecreeper", sizes: ["tiny", "small"], colours: ["brown-streaky"], behaviours: ["tree-trunk"] },
  "mistle-thrush": { slug: "mistle-thrush", sizes: ["medium"], colours: ["grey", "brown-streaky"], behaviours: ["ground", "hedge"] },
  "green-woodpecker": { slug: "green-woodpecker", sizes: ["medium"], colours: ["yellow-green", "orange-red"], behaviours: ["ground"] },
  "tree-sparrow": { slug: "tree-sparrow", sizes: ["small"], colours: ["brown-streaky", "orange-red"], behaviours: ["hanging-feeder", "ground"] },
  "ring-necked-parakeet": { slug: "ring-necked-parakeet", sizes: ["medium"], colours: ["yellow-green"], behaviours: ["hanging-feeder", "hedge"] },
  sparrowhawk: { slug: "sparrowhawk", sizes: ["medium", "large"], colours: ["grey", "brown-streaky"], behaviours: ["hunting-birds"] },
  "house-martin": { slug: "house-martin", sizes: ["small"], colours: ["pied"], behaviours: ["air", "roof-path"] },
  "chiffchaff": { slug: "chiffchaff", sizes: ["tiny", "small"], colours: ["yellow-green"], behaviours: ["hedge"] },
  "willow-warbler": { slug: "willow-warbler", sizes: ["tiny", "small"], colours: ["yellow-green"], behaviours: ["hedge"] },
  "rook": { slug: "rook", sizes: ["large"], colours: ["black"], behaviours: ["ground"] },
  "carrion-crow": { slug: "carrion-crow", sizes: ["large"], colours: ["black"], behaviours: ["ground", "roof-path"] },
};

const seen = new Set<string>(Object.keys(birdIdProfiles));
for (const slug of birdSlugs) {
  if (!seen.has(slug)) throw new Error(`Missing bird ID profile for ${slug}`);
}
if (seen.size !== birdSlugs.length) {
  throw new Error("Unexpected extra bird ID profiles");
}

export type BirdIdFilters = {
  size: BirdSize | null;
  colour: BirdColour | null;
  behaviour: BirdBehaviour | null;
};

export function matchBirds(filters: BirdIdFilters): BirdSlug[] {
  return birdSlugs.filter((slug) => {
    const profile = birdIdProfiles[slug];
    if (filters.size && !profile.sizes.includes(filters.size)) return false;
    if (filters.colour && !profile.colours.includes(filters.colour)) return false;
    if (filters.behaviour && !profile.behaviours.includes(filters.behaviour)) return false;
    return true;
  });
}

export function filtersAreEmpty(filters: BirdIdFilters): boolean {
  return !filters.size && !filters.colour && !filters.behaviour;
}
