import type { BirdSlug } from "@/lib/birds";

export type CompareSubject =
  | { kind: "site"; slug: BirdSlug }
  | { kind: "external"; name: string; href: string };

export type ComparePair = {
  slug: string;
  title: string;
  description: string;
  intro: string;
  subjects: CompareSubject[];
  rows: { feature: string; cells: string[] }[];
  notes: string[];
  faqs: { q: string; a: string }[];
  sources: { label: string; href: string }[];
};

function rspb(slug: string, label?: string) {
  return { label: label ?? "RSPB", href: `https://www.rspb.org.uk/birds-and-wildlife/${slug}` };
}

export const comparePairs: ComparePair[] = [
  {
    slug: "dunnock-or-house-sparrow",
    title: "Dunnock or house sparrow",
    description: "How to tell a dunnock from a house sparrow in a UK garden: bill shape, grey head, and how they feed on the ground.",
    intro:
      "These two small brown birds often feed under the same hedge, and they are easy to mix up at a glance. The RSPB field marks are the bill, the head, and the way the bird moves.",
    subjects: [{ kind: "site", slug: "dunnock" }, { kind: "site", slug: "house-sparrow" }],
    rows: [
      { feature: "Bill", cells: ["Thin, pointed, for picking insects and small seeds.", "Thicker, conical, for cracking seed."] },
      { feature: "Head and breast", cells: ["Slate-grey head and breast, with a brown, streaked back. The sexes look alike.", "The male has a grey cap, a black bib and a chestnut nape. The female is plainer sandy brown, without the bib."] },
      { feature: "How it feeds", cells: ["Usually shuffles on the ground under a hedge or a feeder, taking what other birds drop.", "Feeds on hanging feeders as well as on the ground, often in a noisy group."] },
      { feature: "Voice", cells: ["A thin, high song and a sharp tick, often from inside the hedge.", "A familiar, repeated chirp."] },
    ],
    notes: [
      "A dunnock is not a sparrow, despite the old name 'hedge sparrow'. The thin bill is the quickest check if the bird is close enough.",
      "Tree sparrows are a third bird, more often in farmland and villages, with a chestnut cap and a black cheek spot. See the house sparrow or tree sparrow page.",
    ],
    faqs: [
      { q: "Is a dunnock just a female house sparrow?", a: "No. A female house sparrow is sandy brown with a thicker bill, and she does not have the dunnock's neat grey head and breast. A dunnock also stays lower, usually on the ground under cover." },
      { q: "Will both use the same feeder?", a: "House sparrows readily use a hanging feeder. Dunnocks take spilled seed and insects on the ground, and they are less likely to cling to a tube." },
    ],
    sources: [rspb("dunnock"), rspb("house-sparrow")],
  },
  {
    slug: "house-sparrow-or-tree-sparrow",
    title: "House sparrow or tree sparrow",
    description: "How to tell a house sparrow from a tree sparrow: grey cap or chestnut cap, and the black cheek spot.",
    intro:
      "Both are small, seed-eating sparrows. The RSPB's clearest marks are the cap and the cheek. Tree sparrows are more a farmland and village bird than a bird of a dense city terrace.",
    subjects: [{ kind: "site", slug: "house-sparrow" }, { kind: "site", slug: "tree-sparrow" }],
    rows: [
      { feature: "Cap", cells: ["The male has a grey cap. The female has no chestnut cap.", "A rich chestnut cap on both sexes."] },
      { feature: "Cheek", cells: ["No black spot on the white cheek. The male has a large black bib.", "A neat black spot on a white cheek. The sexes look alike."] },
      { feature: "Where you are likely to see one", cells: ["Towns, villages and many gardens, often in groups around eaves and feeders.", "Farmland, the edges of villages, and quieter rural gardens, sometimes in small colonies."] },
    ],
    notes: [
      "If you only see a plain brown sparrow, it is usually a female house sparrow, not a tree sparrow. The tree sparrow's chestnut cap and cheek spot show on both sexes.",
    ],
    faqs: [
      { q: "Do tree sparrows and house sparrows use the same nest box?", a: "Both are hole-nesters. A hole-fronted box of the sort sold for sparrows is the usual offer. House sparrows often prefer a row of boxes or a terrace under the eaves. Tree sparrows may use a quieter rural box." },
      { q: "Are tree sparrows rarer?", a: "They are on the UK Red List, according to the RSPB, and they are much less often seen in city gardens than house sparrows. This page does not publish a population figure." },
    ],
    sources: [rspb("house-sparrow"), rspb("tree-sparrow")],
  },
  {
    slug: "song-thrush-or-mistle-thrush",
    title: "Song thrush or mistle thrush",
    description: "How to tell a song thrush from a mistle thrush: size, the shape of the spots, and whether the bird sits high in a tree.",
    intro:
      "These two spotted thrushes both feed on lawns and in berry trees. The RSPB marks are size, the spots, the underwing, and where the bird likes to sit.",
    subjects: [{ kind: "site", slug: "song-thrush" }, { kind: "site", slug: "mistle-thrush" }],
    rows: [
      { feature: "Size and colour", cells: ["Smaller and warmer brown, usually seen lower down, on a lawn or in a hedge.", "Larger, paler and greyer, often standing upright on a lawn or sitting in the top of a tall tree."] },
      { feature: "Spots", cells: ["Arrow-shaped or streaky spots on a warm buff breast.", "Rounder spots on a paler breast."] },
      { feature: "In flight", cells: ["A warmer brown bird, usually flying low into cover.", "A white underwing is obvious. The flight call is a dry rattle."] },
      { feature: "Winter berries", cells: ["Takes fallen fruit and berries, but does not usually hold a whole tree.", "Often defends a holly, rowan or other berry tree against other birds."] },
    ],
    notes: [
      "Redwings and fieldfares are winter visitors with their own marks: a redwing has a creamy stripe over the eye and rusty flanks; a fieldfare has a grey head and rump. They are on separate pages.",
    ],
    faqs: [
      { q: "Which one sings from a rooftop?", a: "A mistle thrush often sings from a high perch, including a rooftop or the top of a tall tree. A song thrush more often sings from a tree or a shrub, and repeats short phrases." },
      { q: "Why is one bird chasing others off a holly?", a: "That is typical mistle thrush behaviour in winter, as the RSPB describes. Leave the berries; the tree still feeds more than one species over the season." },
    ],
    sources: [rspb("song-thrush"), rspb("mistle-thrush")],
  },
  {
    slug: "coal-tit-or-great-tit",
    title: "Coal tit or great tit",
    description: "How to tell a coal tit from a great tit, and from a blue tit: the white nape patch, the yellow belly, and size.",
    intro:
      "All three are regular hanging-feeder birds. The RSPB's quick marks are the cap, the back of the neck, and whether the underparts are yellow.",
    subjects: [{ kind: "site", slug: "coal-tit" }, { kind: "site", slug: "great-tit" }, { kind: "site", slug: "blue-tit" }],
    rows: [
      { feature: "Head", cells: ["Black head, white cheeks, and a clear white patch on the nape.", "Black head and a white cheek, with no white nape patch.", "A blue cap, a white face, and a dark line through the eye."] },
      { feature: "Underparts", cells: ["Buff-grey, not a bright yellow belly.", "Yellow, with a black stripe down the centre.", "Yellow underparts, without that bold black belly stripe."] },
      { feature: "Size and manner", cells: ["The smallest of the three. Often snatches a seed and caches it.", "Larger and more assertive at a feeder, and will displace a blue tit.", "Small and acrobatic, often hanging upside down."] },
      { feature: "Nest-box hole", cells: ["About 25 mm, the same as a blue tit.", "About 28 mm. Blue tits can still use a hole that size.", "About 25 mm, which keeps larger birds out."] },
    ],
    notes: [
      "A long-tailed tit is a fourth, very different bird: a tiny ball with a long tail, often in a winter flock on a suet cage, and it does not use a standard hole-fronted tit box.",
    ],
    faqs: [
      { q: "I only saw a yellow belly and a black head. Which tit is it?", a: "That is a great tit, or possibly a blue tit if the cap was blue rather than black. A coal tit does not have a bright yellow belly, and it shows a white patch on the back of the neck." },
      { q: "Will they use the same nest box?", a: "A 25 mm hole favours blue tits and coal tits. A 28 mm hole lets great tits in, and blue tits can still use it. Put up more than one box if you want to offer both sizes." },
    ],
    sources: [rspb("coal-tit"), rspb("great-tit"), rspb("blue-tit")],
  },
  {
    slug: "chiffchaff-or-willow-warbler",
    title: "Chiffchaff or willow warbler",
    description: "How to tell a chiffchaff from a willow warbler: the song, the legs, and the eye stripe.",
    intro:
      "These two small leaf warblers are easily confused in trees and shrubs. The RSPB's usual marks are the song, the legs, and the eye stripe. Neither uses a seed feeder. Song is the most reliable check when you cannot see the legs clearly.",
    subjects: [{ kind: "site", slug: "chiffchaff" }, { kind: "site", slug: "willow-warbler" }],
    rows: [
      { feature: "Song", cells: ["A short, repeated 'chiff-chaff' phrase. The RSPB notes that no other UK warbler makes that tune, and that March song is an early sign of spring.", "A waterfall of notes that starts high and descends, with a final flourish, as the RSPB describes it. The BTO notes that the song can be heard from mid-April."] },
      { feature: "Legs and eye stripe", cells: ["Usually, though not always, dark legs, and a paler, less distinct eye stripe.", "Paler legs, and a longer, more distinct yellow eye stripe."] },
      { feature: "When you are likely to see one", cells: ["Most are summer visitors, but increasing numbers stay in the UK through the winter. A late-autumn or winter leaf warbler is much more likely to be this species.", "A summer visitor. By late September most have left for their wintering grounds in Africa, according to the RSPB."] },
    ],
    notes: [
      "In poor light, or when the bird is silent, the legs and eye stripe can still mislead you. Wait for a song if you can.",
      "They take insects from trees and shrubs. A hanging seed feeder is not a useful identification aid for either bird.",
    ],
    faqs: [
      { q: "The bird is silent and I cannot see the legs. Can I still tell them apart?", a: "Not always. The RSPB treats song as the surest check. A pale, less distinct eye stripe leans towards a chiffchaff, and a longer yellow stripe towards a willow warbler, but those marks can fail in shade. If it is late autumn or winter, a chiffchaff is much more likely." },
      { q: "Will either bird use a seed feeder?", a: "No. They hunt among foliage. The useful offer is insect-rich trees and shrubs, not mixed seed." },
    ],
    sources: [
      rspb("chiffchaff"),
      rspb("willow-warbler"),
      { label: "RSPB: Sounds of Woodlands", href: "https://www.rspb.org.uk/birds-and-wildlife/sounds-of-spring/sounds-of-woodlands" },
      { label: "BTO: willow warbler", href: "https://www.bto.org/understanding-birds/birdfacts/willow-warbler" },
      { label: "BTO: chiffchaff", href: "https://www.bto.org/understanding-birds/birdfacts/chiffchaff" },
    ],
  },
  {
    slug: "jackdaw-rook-or-crow",
    title: "Jackdaw, rook or crow",
    description: "How to tell a jackdaw from a rook or a carrion crow: size, the pale eye and grey nape, and whether the face is bare.",
    intro:
      "These three black crows are commonly mixed up in gardens, fields and on roofs. Each now has a page on this site. The field marks below follow the RSPB: size, the face and bill, and whether the bird is usually in a flock or alone.",
    subjects: [
      { kind: "site", slug: "jackdaw" },
      { kind: "site", slug: "rook" },
      { kind: "site", slug: "carrion-crow" },
    ],
    rows: [
      { feature: "Size and shape", cells: ["The smallest of the three, with a short bill.", "A large crow, slightly slimmer-billed than a carrion crow, often with a peaked crown.", "A large, heavy-billed crow."] },
      { feature: "Head and face", cells: ["A pale eye and a grey nape and back of the head. The rest looks black.", "An adult has bare, pale grey skin at the base of the bill. Young rooks can still have a feathered face, which is why a single bird can be tricky.", "An all-black, feathered face, with no pale bare patch."] },
      { feature: "Company", cells: ["Often in pairs or small groups, on roofs, chimneys and lawns.", "Usually in flocks, in fields and rookeries, less often a lone garden bird.", "Typically alone or in a pair, not in a large feeding flock."] },
    ],
    notes: [
      "In Ireland, the Isle of Man, and northern and western Scotland, the hooded crow is the usual crow: a grey body with a black head and wings. The RSPB treats it as a separate species from the carrion crow.",
      "Magpies are also crows, but they are pied, with a long tail, and have their own page.",
    ],
    faqs: [
      { q: "The bird on my chimney has a pale eye. What is it?", a: "That pale eye, with a grey nape, is the usual mark of a jackdaw. Rooks and carrion crows have dark eyes." },
      { q: "Can I tell a young rook from a carrion crow?", a: "Not always at a glance. A young rook can still have a feathered face. The RSPB notes that adults show the bare pale face; a lone bird in mixed light is the one most often misidentified. Company, bill shape and call all help, and a close, clear view of the face is the useful check." },
    ],
    sources: [rspb("jackdaw"), rspb("rook", "RSPB: rook"), rspb("carrion-crow", "RSPB: carrion crow")],
  },
  {
    slug: "green-or-great-spotted-woodpecker",
    title: "Green or great spotted woodpecker",
    description: "How to tell a green woodpecker from a great spotted woodpecker: a green bird on the lawn, or a black-and-white bird on a trunk or feeder.",
    intro:
      "Both are UK woodpeckers that visit gardens, but they feed in different places. The RSPB marks are colour, the call, and whether the bird is on the grass or on a tree.",
    subjects: [{ kind: "site", slug: "green-woodpecker" }, { kind: "site", slug: "great-spotted-woodpecker" }],
    rows: [
      { feature: "Colour", cells: ["Green upper parts, a yellowish rump in flight, and a red crown.", "Black and white, with red under the tail. The male also has a red patch on the back of the head."] },
      { feature: "Where it feeds", cells: ["Often on a lawn, hunting ants. It is not a regular seed or peanut feeder bird.", "On tree trunks, and in gardens on a suet cage or a peanut mesh feeder."] },
      { feature: "Call", cells: ["A ringing, laughing call, often called a yaffle.", "A sharp 'kick' call, and drumming on a tree in spring."] },
    ],
    notes: [
      "A green woodpecker on the grass is looking for ants, not for seed you have spilled. A great spotted woodpecker is the one more likely to come to a feeder.",
    ],
    faqs: [
      { q: "I heard a laughing call from the trees. Which woodpecker is it?", a: "That laugh is the usual call of a green woodpecker. A great spotted woodpecker's common call is a short, sharp note, and it drums in spring." },
      { q: "Will a green woodpecker use my peanut feeder?", a: "Rarely. Peanuts and suet are much more likely to attract a great spotted woodpecker. The green woodpecker's main food is ants." },
    ],
    sources: [rspb("green-woodpecker"), rspb("great-spotted-woodpecker")],
  },
  {
    slug: "goldcrest-or-wren",
    title: "Goldcrest or wren",
    description: "How to tell a goldcrest from a wren: Britain's smallest bird, with a yellow crown stripe, versus a dumpy brown bird with a cocked tail.",
    intro:
      "Both are tiny birds of shrubs and cover, and both can be missed until they move. The RSPB marks are colour, the tail, and where the bird hunts.",
    subjects: [{ kind: "site", slug: "goldcrest" }, { kind: "site", slug: "wren" }],
    rows: [
      { feature: "Colour", cells: ["Olive-green, with a black-bordered yellow crown stripe that is orange in the centre on males.", "Warm brown, barred on the wings and tail, with a pale stripe over the eye and no yellow crown."] },
      { feature: "Shape", cells: ["Tiny, even smaller than a wren, with a fine bill. It often hovers briefly at the tip of a twig.", "Dumpy, with a short tail often cocked up, and a surprisingly loud song."] },
      { feature: "Where it feeds", cells: ["Works through conifers and evergreen shrubs for insects and spiders. It rarely uses a seed feeder.", "Hunts insects and spiders in hedges, log piles and leaf litter. It also rarely uses a seed feeder."] },
    ],
    notes: [
      "If a tiny bird is on a suet cage, it is more often a long-tailed tit or a coal tit than a goldcrest or a wren.",
    ],
    faqs: [
      { q: "Which one is Britain's smallest bird?", a: "The goldcrest, according to the RSPB. A wren is also tiny, but not quite as small, and it looks dumpier." },
      { q: "I only heard a very loud song from a tiny brown bird. What was it?", a: "That is the usual description of a wren. A goldcrest's call is a very high, thin note, and it is much quieter at a distance." },
    ],
    sources: [rspb("goldcrest"), rspb("wren")],
  },
  {
    slug: "chaffinch-or-brambling",
    title: "Chaffinch or brambling",
    description: "How to tell a chaffinch from a wintering brambling: the white wing bars of a chaffinch, or the orange breast and white rump of a brambling.",
    intro:
      "Bramblings are winter visitors and often feed with chaffinches, under a feeder or on beech mast. The RSPB marks are the rump, the breast, and the wing pattern.",
    subjects: [{ kind: "site", slug: "chaffinch" }, { kind: "site", slug: "brambling" }],
    rows: [
      { feature: "Male", cells: ["A pink-buff breast, a blue-grey cap that is brightest in spring, and bold white flashes in the wings and tail.", "An orange breast and shoulder, a mottled dark head, and a white rump that shows in flight."] },
      { feature: "Female", cells: ["A paler, browner chaffinch, still with clear white wing bars.", "A duller orange-buff brambling, but still with a white rump."] },
      { feature: "When you see them", cells: ["A resident bird, in gardens all year.", "A winter visitor. They breed in northern forests, not in a UK garden nest box."] },
    ],
    notes: [
      "The white rump of a brambling is the mark to look for as the bird flies down to spilled seed. A chaffinch shows white in the wings and tail, but not that clear white rump.",
    ],
    faqs: [
      { q: "Is a brambling just a poorly marked chaffinch?", a: "No. It is a different finch, here in winter. The orange breast and white rump are the usual checks, and the two often feed side by side." },
      { q: "Will bramblings nest in my garden?", a: "No. They breed in northern forests. A winter flock is not a reason to put up a box for them." },
    ],
    sources: [rspb("chaffinch"), rspb("brambling")],
  },
];

const slugs = new Set<string>();
for (const pair of comparePairs) {
  if (slugs.has(pair.slug)) throw new Error(`Duplicate compare slug: ${pair.slug}`);
  slugs.add(pair.slug);
  if (pair.subjects.length < 2) throw new Error(`${pair.slug} needs two subjects`);
  for (const row of pair.rows) {
    if (row.cells.length !== pair.subjects.length) {
      throw new Error(`${pair.slug} row "${row.feature}" does not match the number of subjects`);
    }
  }
  if (pair.faqs.length < 2) throw new Error(`${pair.slug} needs two questions`);
}

export function getComparePair(slug: string): ComparePair | undefined {
  return comparePairs.find((pair) => pair.slug === slug);
}

export function comparesForBird(slug: BirdSlug): ComparePair[] {
  return comparePairs.filter((pair) =>
    pair.subjects.some((subject) => subject.kind === "site" && subject.slug === slug),
  );
}
