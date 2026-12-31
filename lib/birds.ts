export const birdSlugs = [
  "robin",
  "blue-tit",
  "great-tit",
  "coal-tit",
  "long-tailed-tit",
  "blackbird",
  "house-sparrow",
  "goldfinch",
  "greenfinch",
  "chaffinch",
  "starling",
  "wren",
  "dunnock",
  "wood-pigeon",
  "great-spotted-woodpecker",
  "song-thrush",
  "nuthatch",
  "bullfinch",
  "siskin",
  "redwing",
  "fieldfare",
  "brambling",
  "blackcap",
  "collared-dove",
  "magpie",
  "jay",
  "jackdaw",
  "pied-wagtail",
  "goldcrest",
  "treecreeper",
  "mistle-thrush",
  "green-woodpecker",
  "tree-sparrow",
  "ring-necked-parakeet",
  "sparrowhawk",
  "house-martin",
  "chiffchaff",
  "willow-warbler",
  "rook",
  "carrion-crow",
] as const;

export type BirdSlug = (typeof birdSlugs)[number];

export type Bird = {
  slug: BirdSlug;
  name: string;
  summary: string;
  recognise: string;
  food: string;
  nesting: string;
  /** Feeder food is part of the page, so a shop link is relevant. */
  feeder: boolean;
  /** Short, practical notes on food, cover and nest sites, drawn from the same sources as the diet and nesting text. */
  attract: string;
  sources: { label: string; href: string }[];
  related: BirdSlug[];
  faqs: { q: string; a: string }[];
  /** Short answer shown in a box at the top of the species page. */
  quickAnswer?: string;
  /** ISO date shown as "Last reviewed", and used as dateModified. */
  lastReviewed?: string;
  /** Extra sourced sections, such as winter song or territory. */
  sections?: { heading: string; paragraphs: string[] }[];
};

export const birds: Bird[] = [
  {
    slug: "robin",
    name: "Robin",
    summary: "A small, upright bird with an orange-red breast that feeds on the ground. In a UK garden, mealworms in a hanging feeder are the food robins take most readily. They hold a territory through the winter and keep singing when many other birds have gone quiet.",
    recognise:
      "Smaller than a blackbird, with an orange-red face and breast, brown upper parts and a pale belly. The beak is thin. It hops, stops, and often flicks its wings. The RSPB says males and females look identical. Young birds have no red breast: they are mottled or spotted with golden brown, which is why a spotted brown youngster on the lawn is often a robin, not a different species. A robin defends a patch of garden and will chase another robin off. The UK conservation status is Green, as listed by the RSPB and the BTO.",
    food: "The RSPB says robins eat insects, worms, spiders and other small invertebrates, as well as berries and fruit, and will visit gardens for mealworms and suet. In a UK garden, soaked mealworms are the food they take most readily. Offer them in a hanging feeder. The RSPB's current 'Feed Seasonally, Feed Safely' advice, dated 30 October 2026, is not to use bird tables or other flat feeders, because disease spreads more easily on a flat surface. A small amount of mealworms scattered on the ground, cleared away by dusk, is the one ground food that guidance allows. Sunflower hearts can be added from 1 November to 30 April, and suet can be offered all year in small amounts. From 1 May to 31 October, pause seeds and peanuts and keep to small amounts of mealworms, fat balls or suet. The RSPB also lists fruit such as raisins or pieces of apple without the pips. Robins will follow a gardener and take worms and grubs from freshly turned soil, and they turn leaf litter for beetles and worms. Leave some cover and a messy corner; that natural food matters as much as the feeder.",
    nesting:
      "The RSPB says robins usually start nesting in March, though breeding can begin earlier in mild weather, and that they nest in sheltered places close to the ground: holes, sheds, banks, dense vegetation and nest boxes. They do not use a standard hole box. An open-fronted box, with the front cut away rather than a small entrance hole, should sit low and hidden in a shrub or in ivy. The nest is a cup of leaves and moss. The RSPB says they lay around four or five eggs and can raise two or three broods through spring and summer; the BTO's typical figure is two broods, sometimes three, with a clutch of four or five eggs. Nests also turn up in plant pots and other odd, sheltered spots around a shed or yard. Put a box up in autumn or winter, face it out of the wettest wind, and then leave it alone once a bird is using it. The nest-box guide has the same open-front advice.",
    feeder: true,
    attract: "Offer soaked mealworms in a hanging feeder, or a small amount on the ground cleared away by dusk, not on a bird table. Sunflower hearts can be added from 1 November to 30 April, and suet can be offered all year in small amounts; from 1 May to 31 October keep to small amounts of mealworms or suet. Leave leaf litter, a bit of cover, and an uncut shrub. An open-fronted nest box, low and hidden, can go up in autumn or winter. You will usually have one robin, or a pair in the breeding season, because they defend a territory. The attracting robins guide sets out the same offers.",
    sources: [
      { label: "RSPB: Robin", href: "https://www.rspb.org.uk/birds-and-wildlife/robin" },
      { label: "BTO: Robin", href: "https://www.bto.org/understanding-birds/birdfacts/robin" },
      { label: "RSPB: Feed Seasonally, Feed Safely", href: "https://www.rspb.org.uk/whats-happening/news/how-to-help-garden-birds" },
      { label: "RSPB: common garden birds, including what robins sound like in winter", href: "https://www.rspb.org.uk/whats-happening/big-garden-birdwatch/most-common-garden-birds-uk" },
    ],
    related: ["blackbird", "dunnock", "wren"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Mealworms are the food robins take most readily in a UK garden. Soak dried ones and offer them in a hanging feeder, not on a bird table; a small amount may be scattered on the ground if it is cleared by dusk. They also eat insects, worms, spiders, berries and fruit. Robins hold a territory through the winter and keep singing then, often first in the morning and last at night, to keep rivals away. Nesting usually starts in March, in a low, sheltered spot or an open-fronted box.",
    sections: [
      {
        heading: "Song in winter",
        paragraphs: [
          "The RSPB lists the robin as one of only a few UK birds that sing throughout the year. The song is a tuneful, high-pitched mix of short phrases, twitters and trills, with pauses between them. They often sing from a perch: a fence post, a branch, or a tool handle in a border.",
          "In winter you will often hear a robin first in the morning and last at night. They defend a territory through the winter, and the song is how they warn rivals off. The alarm call is a sharp, urgent ticking. There is a quieter spell in July and August, when they are moulting after the breeding season.",
          "Robins also sing at night, especially near street lights. If you hear a single bird in a lit garden or a street tree after dark in winter, a robin is a likely source. That night singing is in the RSPB's robin notes, not a sign that the bird is lost or in trouble.",
        ],
      },
      {
        heading: "Territorial behaviour",
        paragraphs: [
          "A robin looks friendly when it hops after a spade, but it is sharply territorial. The RSPB says they are quick to drive intruders away, and that this is more obvious around the breeding season. Male robins in particular will defend a patch hard. In a small garden you usually see one bird, or a pair once nesting has started, not a flock at the feeder.",
          "If 'your' robin vanishes, another bird may have moved it on, or it may be keeping out of sight while it moults. The BTO notes that most UK robins stay all year, and that some birds from northern and eastern Europe also arrive for the winter, so a new face in autumn is not unusual. In very cold weather the BTO has recorded several robins at the same food source, still trying to defend it. Follow current RSPB feeder advice anyway: use a hanging feeder, not a table, and do not put out more food than will be eaten.",
        ],
      },
      {
        heading: "Do UK robins stay all year?",
        paragraphs: [
          "Most UK robins are resident and do not migrate. The RSPB and the BTO both say that extra robins from continental Europe may arrive in autumn and winter and leave again in spring. Robins are common and widespread, from gardens and parks to woodland, and are listed as Green. This page does not quote population counts, which go out of date.",
        ],
      },
    ],
    faqs: [
      {
        q: "What do robins eat in the UK?",
        a: "The RSPB says insects, worms, spiders and other small invertebrates, plus berries and fruit. At a feeder they take mealworms most readily, and they will also take suet. Soak dried mealworms and offer them in a hanging feeder rather than on a flat bird table. Sunflower hearts can be added from 1 November to 30 April. From 1 May to 31 October, pause seeds and peanuts and keep to small amounts of mealworms, fat balls or suet. Raisins or apple pieces without pips are also listed by the RSPB as garden food.",
      },
      {
        q: "Are robins ground feeders, and do they use bird feeders?",
        a: "Both. Robins hop on the ground and turn leaves for food, and they will use a hanging mealworm or suet feeder. They are less likely to cling to a tube of seed the way a tit does. The RSPB's current advice is not to use bird tables or other flat feeders, because disease spreads more easily on a flat surface. A small amount of mealworms on the ground is allowed if anything left is cleared by dusk.",
      },
      {
        q: "What do robins sound like in winter?",
        a: "They keep singing. The RSPB says a robin is often the first bird you hear in the morning and the last at night in winter. The song is a tuneful, high-pitched run of short phrases. They use it to hold a winter territory. The alarm call is a sharp ticking sound.",
      },
      {
        q: "Do robins sing at night?",
        a: "Yes. The RSPB says they will sing at night next to street lights, and that artificial light has made this more common. A single clear song from a lit tree or garden after dark in winter is often a robin.",
      },
      {
        q: "Why do robins chase each other?",
        a: "They are defending a territory. The RSPB describes them as aggressively territorial and quick to drive intruders away, especially in the breeding season. In a small garden that is why you usually see one robin, not a group.",
      },
      {
        q: "When do robins nest in the UK?",
        a: "The RSPB says they usually start in March, earlier if the weather is mild, and can raise two or three broods through spring and summer. They nest low, in a sheltered hole, shed, bank, dense shrub or an open-fronted box, not a tit box with a small hole.",
      },
      {
        q: "Do UK robins migrate?",
        a: "Most stay all year. Some robins from northern and eastern Europe visit the UK in autumn and winter and leave in spring. The RSPB and the BTO both describe that pattern. A new bird in your garden in November may be a winter visitor, or a neighbour that has taken the territory.",
      },
      {
        q: "Why has the robin in my garden disappeared?",
        a: "Robins hide while they moult, especially in July and August when they also sing less, and they move around a territory. A second robin may have driven the first one off. Check that the feeder is clean, that the food is fresh, and that a cat is not sitting under it.",
      },
      {
        q: "Will a robin use a nest box with a small hole?",
        a: "That box is aimed at tits. The RSPB says robins use an open-fronted box, sited low and tucked into cover. Many boxes are never used. Shrubs and ivy are nest sites with no box at all.",
      },
      {
        q: "What does a young robin look like?",
        a: "The RSPB says young birds have no red breast and are spotted with golden brown. They can be mistaken for a different species until the orange-red face and breast come through.",
      },
    ],
  },
  {
    slug: "blue-tit",
    name: "Blue tit",
    summary: "A tiny, acrobatic tit with a blue cap and yellow underparts.",
    recognise:
      "Smaller than a sparrow. Blue cap, white face with a dark line through the eye, yellow underparts and blue-grey wings. It hangs upside down on feeders and on the ends of twigs. The similar great tit is larger, with a black head and a black stripe down a yellow belly.",
    food: "Sunflower hearts in a hanging feeder, and suet in cold weather. Peanuts belong in a rigid mesh feeder so the bird chips pieces off, rather than loose where a whole nut can be carried to a nest. They also take insects and caterpillars from leaves, which is most of the diet once spring arrives.",
    nesting:
      "A hole nester. A nest box with a hole about 25 mm across suits blue tits and keeps larger birds out. Site it around two metres up, facing somewhere between north and east if you can, and out of full sun. Clean the box out in autumn, not while birds are using it. They line the nest with moss, grass and feathers.",
    feeder: true,
    attract: "Put sunflower hearts in a hanging feeder, and suet in cold weather. Peanuts belong in a rigid mesh feeder. A nest box with a hole about 25 mm, sited around two metres up and facing between north and east if you can, suits them.",
    sources: [
      { label: "RSPB", href: "https://www.rspb.org.uk/birds-and-wildlife/blue-tit" },
      { label: "BTO: Blue tit", href: "https://www.bto.org/understanding-birds/birdfacts/blue-tit" },
    ],
    related: ["great-tit", "coal-tit", "long-tailed-tit"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Blue tits take sunflower hearts in a hanging feeder, and suet in cold weather. Put peanuts in a rigid mesh feeder, not loose. They nest in a hole, and a nest box with a hole about 25 mm, sited around two metres up, suits them.",
    faqs: [
      {
        q: "What size of nest-box hole suits a blue tit?",
        a: "About 25 mm. A larger hole lets house sparrows and great tits in more easily. The box still may not be used. Put it up before the breeding season and leave it undisturbed.",
      },
      {
        q: "Do blue tits need food in summer?",
        a: "They find a lot of insects once the leaves are out. From 1 May to 31 October the RSPB asks you to pause seeds and peanuts. You can still offer small amounts of mealworms, fat balls or suet in a hanging feeder, or you can pause. Peanuts belong in a mesh feeder from 1 November to 30 April only.",
      },
    ],
  },
  {
    slug: "great-tit",
    name: "Great tit",
    summary: "The largest common tit, with a black head, white cheeks and a stripe down the belly.",
    recognise:
      "Bigger and longer-tailed than a blue tit, still smaller than a blackbird. Glossy black head, large white cheeks, yellow belly with a black stripe down the middle. The stripe is often wider on males. The song is a repeated two-note phrase, sometimes written as teacher-teacher.",
    food: "Sunflower hearts and suet in a hanging feeder. They also take peanuts from a mesh feeder. In the breeding season they hunt caterpillars in trees. They are assertive at a feeder and will displace blue tits.",
    nesting:
      "A hole or a nest box. A hole around 28 mm lets great tits in. Blue tits can still use a box that size, so if you want to favour blue tits, use the smaller hole on a second box. The nest is moss and hair. They usually raise one brood, sometimes two.",
    feeder: true,
    attract: "Offer sunflower hearts and suet on a hanging feeder, and peanuts in a mesh feeder. A nest box with a hole around 28 mm lets great tits in.",
    sources: [
      { label: "RSPB", href: "https://www.rspb.org.uk/birds-and-wildlife/great-tit" },
      { label: "BTO: Great tit", href: "https://www.bto.org/understanding-birds/birdfacts/great-tit" },
    ],
    related: ["blue-tit", "coal-tit", "starling"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Great tits take sunflower hearts and suet in a hanging feeder, and peanuts from a mesh feeder. In the breeding season they hunt caterpillars in trees. A nest box with a hole around 28 mm suits them; they usually raise one brood, sometimes two.",
    faqs: [
      {
        q: "How do I tell a great tit from a blue tit?",
        a: "The great tit has a black head and white cheeks, and a dark line down the yellow belly. The blue tit has a blue cap and a white face with a dark eye stripe, and no full black bib.",
      },
      {
        q: "Will a great tit empty the peanut feeder?",
        a: "It will take a steady share. Offer mesh-feeder peanuts as well as sunflower hearts, and put out what will be eaten while it is fresh rather than a feeder that sits full for a week.",
      },
    ],
  },
  {
    slug: "coal-tit",
    name: "Coal tit",
    summary: "A small, grey-buff tit with a white patch on the back of the neck.",
    recognise:
      "Smaller than a great tit and about the size of a blue tit, without the blue tit’s yellow belly. Black cap and bib, white cheeks, and a white stripe on the nape that shows from behind. The back is grey and the underparts are buff. It often snatches a seed and flies off to hide it.",
    food: "Sunflower hearts and suet. It is a regular on hanging feeders, especially where there are conifers nearby, and it caches food in bark and in the ground. Peanuts in a mesh feeder are taken too.",
    nesting:
      "A hole nester, often low, including holes in banks and stumps as well as nest boxes. A 25 mm hole is suitable. The nest is moss and hair. Leave established ivy and dead wood if you want those natural sites.",
    feeder: true,
    attract: "Hang sunflower hearts and suet, especially if you have conifers nearby. A 25 mm nest-box hole is suitable, and they also use low holes in banks and stumps.",
    sources: [
      { label: "RSPB", href: "https://www.rspb.org.uk/birds-and-wildlife/coal-tit" },
      { label: "BTO: Coal tit", href: "https://www.bto.org/understanding-birds/birdfacts/coal-tit" },
    ],
    related: ["blue-tit", "great-tit", "long-tailed-tit"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Coal tits take sunflower hearts and suet from hanging feeders, and often cache food in bark and in the ground. They nest in a hole, often low, including banks, stumps and nest boxes. A 25 mm hole is suitable.",
    faqs: [
      {
        q: "Why does a coal tit take one seed and leave?",
        a: "It stores food. A seed hidden in bark or in the ground is how it deals with a busy feeder. That is ordinary behaviour, not a sign that the food is wrong.",
      },
      {
        q: "Is a coal tit a sign of a particular garden?",
        a: "They are widespread in the UK and are especially at home where there are conifers, but they also use ordinary broadleaf gardens and feeders.",
      },
    ],
  },
  {
    slug: "long-tailed-tit",
    name: "Long-tailed tit",
    summary: "A tiny pink, black and white bird with a tail longer than its body.",
    recognise:
      "A small round body and a very long, narrow tail. Black and white, with a pinkish wash on the flanks. They travel in parties and call constantly, a thin high note. They are not shaped like a blue tit. The tail is the feature you see first.",
    food: "Insects in summer. In winter they come to suet, fat balls and sometimes sunflower hearts, often as a group that arrives and leaves together. A suet cage is the feeder they use. They rarely sit and eat a pile of mixed seed.",
    nesting:
      "A remarkable domed nest of moss, lichen and spider silk, usually in a fork of a shrub such as gorse, bramble or a garden bush. They do not use a standard hole-fronted tit box. Leave dense shrubs uncut through spring. Parties in winter often include young birds from more than one nest, and birds roost huddled together.",
    feeder: true,
    attract: "In winter, offer suet or fat balls in a cage; they often arrive as a group. They do not use a standard hole-fronted tit box. Leave dense shrubs uncut through spring so they can build their moss and lichen nest.",
    sources: [
      { label: "RSPB", href: "https://www.rspb.org.uk/birds-and-wildlife/long-tailed-tit" },
      { label: "BTO: Long-tailed tit", href: "https://www.bto.org/understanding-birds/birdfacts/long-tailed-tit" },
    ],
    related: ["blue-tit", "coal-tit", "goldfinch"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Long-tailed tits eat insects in summer, and in winter they come to suet, fat balls and sometimes sunflower hearts, often as a passing group. They build a domed nest of moss, lichen and spider silk in a shrub, and they do not use a standard hole-fronted tit box.",
    faqs: [
      {
        q: "Will long-tailed tits use a nest box?",
        a: "Not a typical tit box. They build their own domed nest in a shrub. The useful thing in a garden is dense cover that is not trimmed in the nesting season.",
      },
      {
        q: "What should I put out when a flock arrives?",
        a: "Suet, in a cage, is the food they come for in cold weather. They may ignore a feeder of mixed grain. The flock often stays only a few minutes.",
      },
    ],
  },
  {
    slug: "blackbird",
    name: "Blackbird",
    summary: "A familiar thrush. Males are black with a yellow beak. Females are brown. They feed on the ground for worms, insects, berries and fruit, and most UK birds stay all year.",
    recognise:
      "The RSPB says the male is black with a bright orange-yellow beak and a yellow eye-ring, and that the female is brown, often with spots and streaks on the breast, and a beak that varies from brown to yellow. Young birds are brown and speckled. They hop and run on lawns, and the song is a leisurely, fluty phrase from a roof or a high branch. The alarm is a harsh, repeated clucking. A song thrush is smaller, with a neatly spotted breast. The UK conservation status is Green.",
    food: "The RSPB says blackbirds are almost exclusively ground feeders, eating worms, insects, berries and fruit. In a garden they take soaked mealworms from a hanging mealworm feeder, or a small amount scattered on the ground and cleared away by dusk, which is the one ground food the RSPB's current guidance allows. Windfall apples left where they fall under a fruit tree are a natural autumn and winter food. Do not put out cooked or salted food, and clear fruit that rots. The current advice is not to use bird tables or other flat feeders, because disease spreads more easily on a flat surface.",
    nesting:
      "The RSPB says they usually nest from March to August, in bushes, hedges, trees and climbing plants, often close to the ground, and occasionally on the ground itself. The nest is a sturdy cup of twigs and grass bound with mud, built almost entirely by the female. The RSPB says she lays roughly three or four eggs and may have several broods through spring and summer, often building a new nest for each clutch. Leave hedges uncut while birds are nesting. The male often sings from a high, regular perch, especially from March to June, at dawn and again in the evening.",
    feeder: true,
    attract: "Soaked mealworms in a hanging mealworm feeder, or a small handful on the ground cleared by dusk, and windfalls left under a fruit tree are the usual garden foods. An undisturbed lawn for worms, and a hedge or a dense shrub for the cup nest, will do more than mixed seed.",
    sources: [
      { label: "RSPB: Blackbird", href: "https://www.rspb.org.uk/birds-and-wildlife/blackbird" },
      { label: "BTO: Blackbird", href: "https://www.bto.org/understanding-birds/birdfacts/blackbird" },
      { label: "RSPB: Feed Seasonally, Feed Safely", href: "https://www.rspb.org.uk/whats-happening/news/how-to-help-garden-birds" },
    ],
    related: ["robin", "dunnock", "mistle-thrush", "song-thrush"],
    lastReviewed: "2026-12-28",
    quickAnswer:
      "Blackbirds feed on the ground, on worms, insects, berries and fruit. In a garden they take soaked mealworms in a hanging feeder, or a small amount on the ground cleared by dusk, and windfall apples left under a tree. They usually nest from March to August in a hedge, shrub or climber, often low down, and can raise several broods. Most UK blackbirds stay all year; more arrive from northern Europe in autumn.",
    sections: [
      {
        heading: "What do blackbirds eat?",
        paragraphs: [
          "Blackbirds are almost exclusively ground feeders. The RSPB says they eat earthworms, insects, berries and fruit. Through the year, the diet changes with what is available: earthworms and soil insects dominate in spring and summer, while berries such as hawthorn, elder, holly and ivy become important in autumn. In winter, windfall apples and pears under a fruit tree are a natural food, and blackbirds may visit repeatedly to feed on the same fallen fruit.",
          "They turn leaf litter and probe the lawn for worms, often running a few paces and then stopping to listen. The characteristic tilt of the head is not curiosity: they are listening and watching for movement in the soil.",
        ],
      },
      {
        heading: "How to feed blackbirds in your garden",
        paragraphs: [
          "Because blackbirds are ground feeders, a hanging tube feeder of mixed seed is not what they use. The RSPB's current 'Feed Seasonally, Feed Safely' guidance, dated 30 October 2026, advises against bird tables and flat trays, because disease spreads more easily on a flat surface. The advice is to use hanging feeders, or, as a limited exception for ground-feeding birds such as blackbirds, to scatter a small amount of soaked mealworms on the ground and clear anything left by dusk.",
          "Good foods to offer: soaked dried mealworms, sultanas or raisins that have been soaked in water for a few hours, halved apples or pears, suet pellets, and plain porridge oats (uncooked). Windfalls left where they fall under a tree are a natural winter food. Clear any fruit that rots.",
          "Foods to avoid: bread as a main food (it fills birds up without much nutrition), desiccated coconut (it can swell inside a bird), anything salted or cooked, and milk. Do not put out more food than will be eaten in a day, and clean any feeding area regularly.",
          "Note for dog owners: sultanas and raisins can be toxic to dogs. If dogs have access to the garden, use mealworms or apples instead, or place food where dogs cannot reach it.",
          "Fresh water in a shallow dish is as important as food, especially when natural water is frozen. Break ice in the morning if needed, and change the water daily.",
        ],
      },
      {
        heading: "Song, and winter visitors",
        paragraphs: [
          "The RSPB lists the blackbird as a favourite garden songbird. The song is heard all year, but most regularly in the breeding season, from March to June, at dawn and often again at dusk, from a high perch. In winter the alarm is a sharp rattle of calls if a cat or another threat appears.",
          "Most UK blackbirds stay all year, though some northern birds move south in winter. The RSPB says the UK population increases each autumn as large numbers from northern Europe spend the milder winter here. A new face on the lawn in November may be a winter visitor, not a replacement for a bird that has left for good.",
        ],
      },
    ],
    faqs: [
      {
        q: "Are blackbirds ground feeders?",
        a: "Yes. The RSPB says blackbirds are almost exclusively ground feeders. They hop and run on the lawn, turning leaf litter and probing the soil for earthworms and insects. A hanging tube feeder of mixed seed is not what they use. The RSPB's current advice allows a small amount of mealworms on the ground, cleared by dusk, as the exception for ground-feeding birds.",
      },
      {
        q: "What can I feed blackbirds in winter?",
        a: "Soaked mealworms, soaked sultanas or raisins, halved apples or pears, suet pellets, and plain porridge oats. Windfall apples left under a tree are a natural winter food. The RSPB's current advice is not to use a bird table: use a hanging feeder, or scatter a small amount of food on the ground and clear it by dusk. Fresh water is also important when natural water is frozen. Note that raisins and sultanas can be toxic to dogs.",
      },
      {
        q: "Do blackbirds use bird feeders?",
        a: "Not in the usual sense. Blackbirds are ground feeders and rarely cling to a hanging seed tube. They do take mealworms from a hanging mealworm feeder, and they feed on the ground or from low dishes. The RSPB's current 'Feed Seasonally, Feed Safely' advice is not to use bird tables or flat trays, because disease spreads more easily there.",
      },
      {
        q: "Will blackbirds eat mealworms?",
        a: "Yes. Soaked dried mealworms are one of the foods blackbirds take most readily in a garden. The RSPB lists mealworms as a suitable food. Offer them in a hanging mealworm feeder, or scatter a small amount on the ground and clear anything left by dusk, following current RSPB guidance.",
      },
      {
        q: "What is the difference between a male and female blackbird?",
        a: "The male is jet black with a bright orange-yellow beak and a yellow eye-ring. The female is mainly dark brown, often with some spots and streaks on the breast, and a duller beak that varies from brown to yellow. Young blackbirds are also brown and mottled. A brown bird following a black one in the garden is usually a female, not a different species.",
      },
      {
        q: "Will blackbirds eat apples?",
        a: "Yes. Windfalls left where they fall under a tree are a natural winter food. You can also put out halved apples. The RSPB's current guidance advises against scattering foods other than small amounts of mealworms on the ground, so leave windfalls rather than adding a pile of fruit, and clear any that rot. Do not put out cooked or salted food.",
      },
      {
        q: "When do blackbirds nest?",
        a: "The RSPB says they usually nest from March to August and can raise several broods each year, often in a bush, hedge, tree or climber close to the ground. The female builds the cup nest of twigs and grass, bound with mud, and lays roughly three or four eggs.",
      },
      {
        q: "Do UK blackbirds migrate?",
        a: "Most stay all year. The RSPB says some northern birds move south in winter, and that large numbers from northern Europe arrive in autumn to spend the milder UK winter here.",
      },
    ],
  },
  {
    slug: "house-sparrow",
    name: "House sparrow",
    summary: "A stocky, sociable brown bird with a thick beak, often in a noisy group. It is still a familiar garden bird, and it is listed as Red by the RSPB and the BTO.",
    recognise:
      "The RSPB says they are about the size of a chaffinch, with a short, chunky beak, and that males and females look very different. The male has a grey cap, chestnut-brown on the back and sides of the head, pale grey underparts, grey cheeks and a black bib. The female and the young birds are plainer brown, with a pale stripe behind the eye and no bib. They chirp, they hop, and they usually arrive as a group. A dunnock is slimmer, with a fine bill, and it shuffles alone under the feeder. The UK conservation status is Red. They remain common and widespread, but the official lists mark a serious long-term decline. This page does not quote population counts, which go out of date.",
    food: "The RSPB says house sparrows eat seeds, grains, insects and food scraps, and that in gardens they commonly take bird seed, especially millet and sunflower seeds. They particularly take sunflower hearts and fat balls or suet. Offer those in a hanging feeder, and they will also pick up spilled seed on the ground. From 1 November to 30 April, seeds fit the RSPB's current seasonal feeding advice; from 1 May to 31 October, pause seeds and peanuts and keep to small amounts of mealworms, fat balls or suet. They also take insects while they are raising young.",
    nesting:
      "The RSPB says they usually nest in cavities around buildings — roof spaces, eaves, wall gaps and nest boxes — and may also nest in dense vegetation such as ivy or a hedge. They nest in loose colonies, so a row of boxes, or a terrace of sparrow boxes with a hole about 32 mm, is sometimes used where a single box is ignored. They can breed from spring through to late summer, and often raise up to three broods when conditions are favourable. The nest is an untidy mass of grass and feathers. Leave ivy on a wall if sparrows are using it. Most UK birds stay all year, with only short local movements.",
    feeder: true,
    attract: "Offer sunflower hearts, or a mixed seed that contains sunflower and millet, in a hanging feeder from 1 November to 30 April, and suet or fat balls in small amounts all year. A hole-fronted nest box, or a row of boxes under the eaves, and a dense climber such as ivy, give them somewhere to nest in loose colonies. They are not strong fliers, so cover close to the feeder helps.",
    sources: [
      { label: "RSPB: House sparrow", href: "https://www.rspb.org.uk/birds-and-wildlife/house-sparrow" },
      { label: "BTO: House sparrow", href: "https://www.bto.org/understanding-birds/birdfacts/house-sparrow" },
      { label: "RSPB: Feed Seasonally, Feed Safely", href: "https://www.rspb.org.uk/whats-happening/news/how-to-help-garden-birds" },
    ],
    related: ["dunnock", "starling", "tree-sparrow"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "House sparrows eat seeds, grains and insects, and in a UK garden they take sunflower hearts, millet and suet or fat balls in a hanging feeder. They nest in holes around buildings, in ivy, or in a 32 mm nest box, often in a loose colony, from spring to late summer. They can raise up to three broods. They stay in the UK all year. The species is listed as Red; they are still common, but official sources mark a serious decline.",
    sections: [
      {
        heading: "A Red-listed bird that is still a familiar visitor",
        paragraphs: [
          "The RSPB says house sparrows remain common and widespread, and that they have taken the top spot in the Big Garden Birdwatch for many years, but they are on the Red List of Birds of Conservation Concern because of a long-term decline, including in towns. This page does not quote headcounts. A hanging feeder, cover to dash into, and nest sites in a roof, eaves or a row of boxes are the practical help.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I tell a house sparrow from a dunnock?",
        a: "The sparrow has a thick seed-eater's beak and, in the male, a black bib, and it is usually in a flock. The dunnock is slimmer and greyer, with a thin bill, and it creeps on the ground rather than chirping from the gutter.",
      },
      {
        q: "What should I feed house sparrows?",
        a: "The RSPB says they commonly take millet and sunflower seeds in gardens, and that they particularly like sunflower hearts and fat balls. Offer those in a hanging feeder. From 1 May to 31 October, pause seeds and peanuts and keep to small amounts of mealworms or suet.",
      },
      {
        q: "What nest box suits house sparrows?",
        a: "The RSPB says they usually nest in cavities around buildings, including nest boxes, and may also nest in dense vegetation. A hole about 32 mm, or a dedicated sparrow terrace with several compartments, suits a loose colony. Fix boxes under the eaves, out of the strong sun, before spring.",
      },
      {
        q: "When do house sparrows nest?",
        a: "The RSPB says they can breed from spring through to late summer, and often produce up to three broods when conditions are favourable.",
      },
      {
        q: "Are house sparrows rare in the UK?",
        a: "The RSPB says no: they remain common and widespread, but their numbers have declined significantly in some areas, particularly in towns, and they are listed as Red. This page does not quote population counts.",
      },
    ],
  },
  {
    slug: "goldfinch",
    name: "Goldfinch",
    summary: "A small finch with a red, white and black face and a yellow bar on the wing.",
    recognise:
      "Smaller than a sparrow. Red face with black and white markings, a brown back, and a broad yellow band on a black wing. The beak is fine and pointed. The tail is slightly forked. They often feed in a small group and twitter as they fly. A greenfinch is larger, greener, and has a heavy beak.",
    food: "Nyjer seed in a feeder with very small holes, and sunflower hearts in an ordinary seed feeder. They also feed on teasels, thistles and other seed heads. If you can leave some of those standing, the birds will use them. Nyjer poured into a normal feeder spills straight through.",
    nesting:
      "A neat cup of grass, moss and lichen, often towards the end of a branch or in a garden tree or shrub. They nest later than tits, commonly from late spring, and may have two broods. Leave hedges until the nesting season is over.",
    feeder: true,
    attract: "Nyjer in a feeder with very small holes, and sunflower hearts in an ordinary hanging feeder, are the foods they take most readily. Leave teasels, thistles and other seed heads standing if you can.",
    sources: [
      { label: "RSPB", href: "https://www.rspb.org.uk/birds-and-wildlife/goldfinch" },
      { label: "BTO: Goldfinch", href: "https://www.bto.org/understanding-birds/birdfacts/goldfinch" },
    ],
    related: ["greenfinch", "chaffinch", "blue-tit"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Goldfinches take nyjer seed in a feeder with very small holes, and sunflower hearts in an ordinary seed feeder. They also feed on teasels, thistles and other seed heads left standing. They nest later than tits, commonly from late spring, in a cup towards the end of a branch or in a garden shrub, and may have two broods.",
    faqs: [
      {
        q: "Why is the nyjer feeder ignored?",
        a: "Goldfinches can take a while to find a new feeder. Hang it near a feeder they already use, keep the seed dry, and give it a couple of weeks. Nyjer that has gone damp is refused.",
      },
      {
        q: "Do goldfinches eat sunflower hearts?",
        a: "Yes. Hearts in a normal hanging feeder are taken as well as nyjer. You do not have to offer both, but a garden that already has finches will often use both.",
      },
    ],
  },
  {
    slug: "greenfinch",
    name: "Greenfinch",
    summary: "A stocky olive-green finch with a heavy beak and yellow in the wing.",
    recognise:
      "Sparrow-sized or a little larger, with a forked tail and a pale, conical beak. Males are olive green with yellow on the wing and the side of the tail. Females are duller and more streaked. In dull light they can look plain grey-green. The call is a wheezy note.",
    food: "Sunflower hearts are the straightforward food. They also take sunflower seed in the shell from a hanging feeder. They are less interested in nyjer than goldfinches are. Keep the feeder clean. Finches are the birds that suffer first when dirty feeders are left up.",
    nesting:
      "A cup of twigs, grass and moss in a dense shrub or a conifer. They often nest in loose groups. Leave evergreen cover untrimmed through spring and summer. The cleaning guide explains when to take feeders down if birds look fluffed and listless.",
    feeder: true,
    attract: "Sunflower hearts in a hanging feeder are the straightforward offer. Leave a dense shrub or a conifer uncut through spring for the nest.",
    sources: [
      { label: "RSPB", href: "https://www.rspb.org.uk/birds-and-wildlife/greenfinch" },
      { label: "BTO: Greenfinch", href: "https://www.bto.org/understanding-birds/birdfacts/greenfinch" },
    ],
    related: ["goldfinch", "chaffinch", "house-sparrow"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Greenfinches take sunflower hearts, and sunflower seed in the shell, from a hanging feeder, and they are less interested in nyjer than goldfinches are. Keep the feeder clean. They nest in a cup in a dense shrub or a conifer, often in loose groups.",
    faqs: [
      {
        q: "Greenfinches at the feeder look fluffed and sleepy. What should I do?",
        a: "Take the feeders and the bird bath down, clean them, rake up spilled seed, and pause feeding for a couple of weeks. That is the usual step when several finches look unwell. It is general garden practice, not a diagnosis. The feeder hygiene guide sets out the cleaning.",
      },
      {
        q: "Will greenfinches use a nyjer feeder?",
        a: "Sometimes, but sunflower hearts are the food to offer first. Nyjer is aimed at goldfinches and siskins, which have finer beaks.",
      },
    ],
  },
  {
    slug: "chaffinch",
    name: "Chaffinch",
    summary: "A sparrow-sized finch. Males are pink and blue-grey, with white wing bars.",
    recognise:
      "Both sexes have two clear white bars on the wing and white outer tail feathers, easiest to see when they fly. The male has a blue-grey cap, a chestnut back and a pink breast. The female is brown and olive, with the same wing pattern. They often feed on the ground under a feeder rather than on it.",
    food: "Sunflower hearts and mixed seed. They will use a hanging feeder, but a lot of their feeding is under it, on what other birds drop. The RSPB's current advice is not to scatter seed on the ground or use a tray, so the hanging feeder is the offer and the spill under it is enough. In the wider countryside they eat weed seeds and insects.",
    nesting:
      "A neat cup of moss and lichen in a fork of a tree or a shrub. They are territorial in the breeding season, so you may see one pair rather than a flock. Winter flocks, sometimes with other finches, use fields and larger gardens.",
    feeder: true,
    attract: "A hanging seed feeder suits them, and they pick up the seed other birds drop under it. A fork in a tree or a shrub is the usual nest site; they do not need a hole-fronted box.",
    sources: [
      { label: "RSPB", href: "https://www.rspb.org.uk/birds-and-wildlife/chaffinch" },
      { label: "BTO: Chaffinch", href: "https://www.bto.org/understanding-birds/birdfacts/chaffinch" },
    ],
    related: ["goldfinch", "greenfinch", "dunnock"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Chaffinches take sunflower hearts and mixed seed from a hanging feeder, and a lot of their feeding is under it, on what other birds drop. They nest in a neat cup of moss and lichen in a fork of a tree or a shrub.",
    faqs: [
      {
        q: "Why do chaffinches stay on the ground?",
        a: "That is how they usually feed, picking up what falls from a hanging feeder. The RSPB's current advice is not to use trays or scatter seed on the ground, so keep the feeder, clean and move it weekly, and clear the debris underneath.",
      },
      {
        q: "The brown birds have the same wing bars as the colourful one. Are they the same species?",
        a: "Yes. Female chaffinches are brown, with the white wing bars of the male. A female house sparrow lacks those bold white bars.",
      },
    ],
  },
  {
    slug: "starling",
    name: "Starling",
    summary: "A noisy, short-tailed bird that looks black, and spotted in winter. It is still a common garden visitor, and it is listed as Red by the RSPB and the BTO.",
    recognise:
      "The RSPB says they are smaller than a blackbird, with a short tail, a pointed head, triangular wings and a pointed beak that is yellow in the breeding season and dark in winter. At a distance they look black. Close to, the feathers have a glossy purple and green sheen, and in winter they are more brown and densely spotted with white. They walk and run rather than hop, and they fly fast and direct. Flocks are loud, and they are impressive mimics. Young birds start plain grey-brown and gain the spots as they moult. The UK conservation status is Red. They remain widespread, but official sources mark a serious decline. This page does not quote population counts.",
    food: "The RSPB says they eat a variety of foods, but that their favourite is cranefly larvae and worms in short grass, and that they will readily come to feeders, especially for suet pellets and fat balls. They also take sunflower hearts and mealworms, often as a group that arrives together. In autumn and winter they feed on soft fruit. A suet cage disappears quickly if a flock has found it. Put out what you are willing to see gone in one visit. From 1 November to 30 April, seeds can be offered as well; from 1 May to 31 October, pause seeds and peanuts and keep to small amounts of mealworms or suet.",
    nesting:
      "The RSPB says they nest between April and June, with one or two broods, in cavities in trees, rocks, and often in the eaves or roof of a house. The nest is made of grasses and leaves, and both adults incubate and feed the chicks. A nest box with a hole about 45 mm is the usual garden offer. They are colonial and noisy around the nest. Leave the box alone once birds are going in and out. Most UK birds stay all year; numbers swell in winter when birds arrive from northern and central Europe, and those visitors leave again in spring.",
    feeder: true,
    attract: "Suet or fat balls are the feeder food they clear first, often as a noisy group. A short lawn for leatherjackets and worms, and soft fruit in autumn, matter as well. A nest box with a hole about 45 mm, or a hole in a building, is the nest site they use.",
    sources: [
      { label: "RSPB: Starling", href: "https://www.rspb.org.uk/birds-and-wildlife/starling" },
      { label: "BTO: Starling", href: "https://www.bto.org/understanding-birds/birdfacts/starling" },
      { label: "RSPB: Feed Seasonally, Feed Safely", href: "https://www.rspb.org.uk/whats-happening/news/how-to-help-garden-birds" },
    ],
    related: ["house-sparrow", "blackbird", "great-spotted-woodpecker"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Starlings favour cranefly larvae and worms in short grass, and at a feeder they take suet and fat balls first, often as a flock. They nest from April to June in a hole in a building, a tree, or a box with a 45 mm entrance, and can raise one or two broods. Most UK birds stay all year; more arrive from Europe for the winter. The species is listed as Red; they are still widespread, but official sources mark a serious decline.",
    sections: [
      {
        heading: "Winter flocks and murmurations",
        paragraphs: [
          "From November to February, the RSPB describes large winter flocks gathering at dusk to roost, sometimes in reedbeds, on piers or on coastal marshes, in the aerial displays known as murmurations. A garden flock clearing a suet feeder is the same sociable habit on a smaller scale. Extra birds from Scandinavia and the rest of northern Europe swell numbers in winter and leave in spring.",
          "They are listed as Red, and the RSPB notes that they remain a regular garden visitor even so. This page does not quote headcounts, which go out of date. Offering suet in an amount you can accept disappearing in one visit, and leaving short grass for soil larvae, is the practical help.",
        ],
      },
    ],
    faqs: [
      {
        q: "Starlings empty the suet in a morning. Should I stop?",
        a: "Only if you do not want to feed them. The RSPB says they will readily come to feeders, especially for suet pellets and fat balls, and that they often arrive as a flock. Offer a smaller piece, or accept that suet is a starling food as well as a tit food. They also eat a lot of lawn grubs.",
      },
      {
        q: "What do starlings eat?",
        a: "The RSPB says their favourite food is cranefly larvae and worms in short grass, and that they also take suet, fat balls, and soft fruit in autumn and winter. Sunflower hearts and mealworms are taken too. From 1 May to 31 October, pause seeds and peanuts.",
      },
      {
        q: "Are the brown birds young starlings?",
        a: "The RSPB says juveniles start with grey-brown plumage and then develop the spotted winter plumage. Plain brown, short-tailed birds with a pointed beak, following the glossy adults in summer, are young starlings.",
      },
      {
        q: "When do starlings nest?",
        a: "The RSPB says they nest between April and June, with one or two broods, in a cavity in a tree, a rock or a building, or in a nest box. Both adults incubate and feed the chicks. A hole about 45 mm suits a box.",
      },
      {
        q: "Are starlings rare in the UK?",
        a: "The RSPB says no, but the population is in decline and they are Red-listed. They remain widespread in towns, farmland and woodland. This page does not quote population counts.",
      },
    ],
  },
  {
    slug: "wren",
    name: "Wren",
    summary: "A tiny brown bird with a cocked tail and a very loud song. It lives on insects in hedges and leaf litter, and it is easy to hear long before you see it.",
    recognise:
      "One of the smallest birds in a UK garden, though the RSPB notes that a goldcrest is slimmer and even smaller. A wren is almost round, warm brown, with paler underparts, faintly barred darker wings, a fine pointed bill, quite long legs, very short round wings, a pale eyebrow stripe, and a short tail often held upright. Males and females look the same. It creeps through hedges, woodpiles and low cover like a mouse. The song is a remarkably loud run of high-pitched whistles ending in a trill; the call is a sharp tic-tic-tic. It is not a treecreeper, which is longer-billed and works up a trunk, and it is not a dunnock, which is sparrow-sized with a grey head. The UK conservation status is Amber, as listed by the RSPB, which also notes that numbers can fall after long, severe winters.",
    food: "The RSPB says wrens mainly eat insects and spiders, including beetles, caterpillars and flies. A messy corner of leaf litter, a log pile and a dense hedge feed them. In winter, when insects are harder to find, the RSPB says they also eat seeds and berries, and may take crumbs that have fallen from a feeder. That is still not a reason to buy a particular seed mix, and they are unlikely to cling to a hanging tube the way a tit does. If they take anything you put out, it is usually a few soaked mealworms on the ground in hard weather, cleared away by dusk. Do not expect them to become regular feeder birds.",
    nesting:
      "The RSPB says wrens nest in dense vegetation, holes, banks, sheds and nest boxes, often in a sheltered spot, usually from April to July, and that they can raise more than one brood. The male may build several nests in nooks in trees, climbers, walls and banks. The female inspects them, chooses one and lines it, including with feathers. The RSPB says she usually lays five or six eggs. A box used on its side and well hidden can be used; a tit box on a pole is a poor fit. Leave piles of brush, a dead hedge or thick climbers through the spring.",
    feeder: false,
    attract: "A messy corner of leaf litter, a log pile, a dead hedge and dense shrubs feed them, because their diet is mainly insects and spiders. In winter they may also take seeds, berries and fallen crumbs. They rarely become feeder birds. A domed nest may go in ivy, a hollow, a bank, or a nest box used on its side.",
    sources: [
      { label: "RSPB: Wren", href: "https://www.rspb.org.uk/birds-and-wildlife/wren" },
      { label: "BTO: Wren", href: "https://www.bto.org/understanding-birds/birdfacts/wren" },
    ],
    related: ["robin", "dunnock", "goldcrest"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Wrens mainly eat insects and spiders in hedges, leaf litter and log piles. In winter they also take seeds and berries, and may pick up crumbs under a feeder, but they are not a reason to buy a special mix. The song is very loud for such a small bird: a run of high-pitched whistles ending in a trill. They usually nest from April to July. The male may build several nests; the female chooses one and lines it.",
    sections: [
      {
        heading: "Song and how to find one",
        paragraphs: [
          "You will often hear a wren before you see it. The RSPB describes the song as a succession of high-pitched whistles ending with a trill, and the call as a loud tic-tic-tic. They can be heard all year, from dawn to dusk, and are most obvious in the breeding season, from March to May, when a bird sings from a slightly raised perch. The rest of the time they stay low in cover.",
          "If you are trying to tell a wren from a dunnock, the wren is much smaller, with a cocked tail and that carrying song. The goldcrest-or-wren comparison covers the other tiny bird that is often confused with it.",
        ],
      },
      {
        heading: "Cold winters",
        paragraphs: [
          "The RSPB says wrens are common and widespread, from gardens and farmland to woodland, and that most UK birds stay all year, though some from colder parts of Europe move south in winter. They are listed as Amber, and the species can decline after a long, severe winter. A messy, sheltered garden — leaf litter, a woodpile, a dense hedge — gives them more of a chance than a bare, tidy one. This page does not quote population counts, which go out of date.",
        ],
      },
    ],
    faqs: [
      {
        q: "What do wrens eat?",
        a: "The RSPB says they mainly eat insects and spiders, including beetles, caterpillars and flies. In winter they also eat seeds and berries, and may take crumbs that have fallen from a feeder. A hedge and a messy corner of leaf litter are more useful than a bought seed mix.",
      },
      {
        q: "What food brings wrens to a feeder?",
        a: "Usually none, or only leftovers. They hunt in cover. In a hard freeze they may take a few soaked mealworms scattered on the ground, cleared away by dusk, or crumbs under a hanging feeder. Do not expect them to become regular feeder birds.",
      },
      {
        q: "What should I feed wrens in winter?",
        a: "Keep the insect habitat: hedges, leaf litter and log piles. The RSPB says they also eat seeds and berries in winter when insects are scarce, and may take fallen crumbs. Soaked mealworms on the ground, cleared by dusk, are the one food worth offering in a hard freeze.",
      },
      {
        q: "Something tiny is singing very loudly in the hedge. Is it a wren?",
        a: "Very likely. The song is a long, loud run of high-pitched whistles ending in a trill, surprising for a bird that is barely the size of a ping-pong ball, and the tail is cocked when it pops out.",
      },
      {
        q: "When do wrens nest?",
        a: "The RSPB says usually from April to July, and that they can raise more than one brood. The male may build several nests; the female chooses one and lines it. They nest in dense vegetation, holes, banks, sheds or a well-hidden box, not a tit box on a pole.",
      },
    ],
  },
  {
    slug: "dunnock",
    name: "Dunnock",
    summary: "A quiet, sparrow-like bird with a fine bill that shuffles under the feeder. People sometimes call it a hedge sparrow; it is an accentor, not a sparrow, and it is listed as Amber.",
    recognise:
      "The RSPB says dunnocks are about the size of a house sparrow, with males and females looking the same. They have a grey head and chest, a brown crown, a streaky brown back, pinkish legs, and a thinner, more pointed beak than a sparrow. They creep and shuffle, often flicking their wings, usually alone or in a pair at the edge of a border or under a bush, not chirping from the roof in a flock. People sometimes call it a hedge sparrow. The RSPB says it is the only UK member of the accentor family, not a sparrow. Juveniles are less grey than the adults. The UK conservation status is Amber; they remain common and widespread.",
    food: "The RSPB says they feed primarily on insects such as beetles, snails, spiders and worms, and that they also eat berries, seed and spilled grain. They prefer to feed on the ground under shrubs, so they are not particularly active at hanging feeders. Under a feeder they take what tits drop, including broken sunflower hearts. A few soaked mealworms on the ground, cleared by dusk, suit them better than a hanging tube they will not cling to. The RSPB's current advice is not to use a ground tray.",
    nesting:
      "The RSPB says they nest between April and July and can have two or three broods. The female builds a cup of leaves, grasses and stems, lined with soft material such as moss, low to the ground in dense shrubs. Dunnocks have a complicated breeding life, with more than one male or female sometimes involved at one nest. For the gardener the practical point is the same as for robins: do not cut the hedge in spring, and keep a bit of cover near the ground. Most UK birds stay all year; the RSPB says some from northern Europe arrive in autumn to winter here.",
    feeder: true,
    attract: "They feed on the ground, taking insects and small seeds, including broken sunflower hearts and crumbs under a hanging feeder. A low, dense hedge or shrub is the nest site. A hanging tube is a poor fit for them.",
    sources: [
      { label: "RSPB: Dunnock", href: "https://www.rspb.org.uk/birds-and-wildlife/dunnock" },
      { label: "BTO: Dunnock", href: "https://www.bto.org/understanding-birds/birdfacts/dunnock" },
      { label: "RSPB: Feed Seasonally, Feed Safely", href: "https://www.rspb.org.uk/whats-happening/news/how-to-help-garden-birds" },
    ],
    related: ["robin", "house-sparrow", "wren"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Dunnocks, also called hedge sparrows, are not sparrows. They eat insects, and also berries, seed and spilled grain, almost always on the ground under a shrub or a hanging feeder. A few soaked mealworms, cleared by dusk, suit them better than a tube feeder. They nest low in a dense hedge from April to July, and can raise two or three broods. The species is listed as Amber, but remains common.",
    sections: [
      {
        heading: "Hedge sparrow, not a sparrow",
        paragraphs: [
          "The RSPB is clear that the nickname hedge sparrow is misleading: a dunnock is the only UK accentor, not a sparrow. It is usually alone or in a pair, and it stays low, while house sparrows arrive in a noisy group. The dunnock-or-house-sparrow comparison shows the marks side by side.",
          "The song is a loud, squeaky warble, heard mainly from March to May, and the call is a sharp peep. The RSPB says you can still hear a high, thin trill in winter, when males warn others off a patch.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is a dunnock a female sparrow?",
        a: "No. A female house sparrow has a thicker beak and a pale stripe behind the eye, and she is usually with other sparrows. A dunnock has a fine bill and a grey throat, and it shuffles on the ground.",
      },
      {
        q: "Is it a dunnock or a wren?",
        a: "A wren is much smaller, warm brown with a cocked tail and a very loud song, and it creeps through hedges like a mouse. A dunnock is about sparrow-sized, with a grey head and breast, a streaked brown back and a fine bill. It shuffles on the ground, often under a feeder.",
      },
      {
        q: "Do dunnocks eat mealworms?",
        a: "Yes. A few soaked mealworms on the ground, cleared by dusk, suit them better than a hanging tube they will not cling to. They also take insects and small seeds, including broken sunflower hearts under a feeder. The RSPB's current advice is not to use a ground tray.",
      },
      {
        q: "What do hedge sparrows eat?",
        a: "Hedge sparrow is another name people use for the dunnock. It is not a sparrow. It eats insects and small seeds on the ground, and may take soaked mealworms or broken sunflower hearts under a feeder.",
      },
      {
        q: "Where should I put food for dunnocks?",
        a: "The RSPB says they prefer to feed on the ground under shrubs, so they are not particularly active at hanging feeders. Put a few soaked mealworms, or leave spilled seed, on the ground near cover, but not so hidden that a cat can sit in it, and clear leftovers by dusk. The current advice is not to use a ground tray.",
      },
      {
        q: "When do dunnocks nest?",
        a: "The RSPB says they nest between April and July and can have two or three broods. The female builds a cup nest low in a dense shrub. Leave hedges uncut while they are nesting.",
      },
      {
        q: "Are dunnocks rare in the UK?",
        a: "The RSPB says they remain common and widespread, but they are listed as Amber because of a decline. This page does not quote population counts.",
      },
    ],
  },
  {
    slug: "wood-pigeon",
    name: "Wood pigeon",
    summary: "A large grey pigeon with a white neck patch and a white bar on the wing.",
    recognise:
      "Much larger than a blackbird. Plump and grey, with a small head, a white patch on each side of the neck, and a white bar across the wing that shows in flight. The tail has a dark band at the end. They clap their wings as they take off. A collared dove is smaller, paler, and has a thin black half-collar rather than a white neck patch.",
    food: "Seed, buds, leaves and spilled grain. They eat brassicas in a vegetable plot and clear spilled mixed seed. They are not a bird most people are trying to attract. If pigeons empty the feeder, nyjer is less useful to them because their beaks do not suit the small holes, and a caged feeder lets small birds in while keeping pigeons out. Net the cabbage and the kale.",
    nesting:
      "A thin platform of sticks in a tree or a tall shrub, used from spring well into autumn. You may find the nest surprisingly flimsy. The eggs are white. In a garden the practical response to damaged brassicas is to net the crop.",
    feeder: false,
    attract: "They find a lot of their own food on lawns and in vegetable plots. If they empty a feeder, a caged feeder lets smaller birds in, and netting protects brassicas. They are not a bird most people are trying to attract.",
    sources: [
      { label: "RSPB", href: "https://www.rspb.org.uk/birds-and-wildlife/wood-pigeon" },
      { label: "BTO: Wood pigeon", href: "https://www.bto.org/understanding-birds/birdfacts/woodpigeon" },
    ],
    related: ["collared-dove", "blackbird", "chaffinch"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Wood pigeons eat seed, buds, leaves and spilled grain, and they will eat brassicas in a vegetable plot. They nest on a thin platform of sticks in a tree or a tall shrub, from spring well into autumn.",
    faqs: [
      {
        q: "Wood pigeons are eating the kale. What helps?",
        a: "Net the bed, pegged down so birds cannot walk underneath. A feeder full of wheat and maize will also draw them in, so a mix that is mostly sunflower, or a cage around the feeder, gives them less of a reason to camp in the vegetable plot.",
      },
      {
        q: "Should I put out food specially for wood pigeons?",
        a: "No. They find spilled seed and garden plants without help. This site’s feeder notes are about the smaller birds. Pigeons are mentioned so you can tell them apart and keep them off the brassicas.",
      },
    ],
  },
  {
    slug: "great-spotted-woodpecker",
    name: "Great spotted woodpecker",
    summary: "A black-and-white woodpecker, starling-sized, that clings upright to trunks and feeders.",
    recognise:
      "Bold black and white, with a red patch under the tail. The male has a red patch on the back of the head. Females lack that nape patch. Young birds have a red crown. It is about the size of a starling, with a stiff tail that it braces against bark, and a straight, chisel-shaped beak. Flight is undulating. The smaller lesser spotted woodpecker is sparrow-sized and much less often seen in gardens.",
    food: "Insects under bark, and in gardens suet and peanuts in a mesh feeder. They also take sunflower hearts. A suet cake hung against a trunk, or a feeder they can cling to, is the usual setup. They can dominate a feeder for a few minutes and then leave. In spring they drum on dead wood. That is a display, not them drilling the house for food.",
    nesting:
      "They excavate a hole in a tree, often a dead trunk or a soft deciduous tree, and do not use a standard nest box. If you have a dead tree that is safe to leave, it is more useful than a box. They usually raise one brood. Starlings sometimes take over a woodpecker hole.",
    feeder: true,
    attract: "Suet, and peanuts in a mesh feeder they can cling to, are the usual garden foods. They excavate a nest hole in a tree and do not use a standard nest box. Leave a dead or soft trunk if it is safe.",
    sources: [
      { label: "RSPB", href: "https://www.rspb.org.uk/birds-and-wildlife/great-spotted-woodpecker" },
      { label: "BTO: Great spotted woodpecker", href: "https://www.bto.org/understanding-birds/birdfacts/great-spotted-woodpecker" },
    ],
    related: ["green-woodpecker", "great-tit", "blue-tit"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Great spotted woodpeckers take insects under bark, and in gardens they take suet and peanuts in a mesh feeder, and sometimes sunflower hearts. They excavate a hole in a tree and do not use a standard nest box.",
    faqs: [
      {
        q: "Something is drumming on the tree in spring. Is it feeding?",
        a: "A short, rapid drum in spring is a great spotted woodpecker declaring a territory. Feeding sounds are slower taps while the bird works along a branch. Drumming on a metal vent or a television aerial is the same display.",
      },
      {
        q: "Will a woodpecker use a nest box?",
        a: "Not the boxes sold for tits. They dig their own hole in wood. Leaving a standing dead trunk, where it cannot fall on anything, is the practical help.",
      },
    ],
  },
  {
    slug: "song-thrush",
    name: "Song thrush",
    summary: "A spotted thrush, smaller than a blackbird, that hunts on the lawn and smashes snail shells.",
    recognise:
      "Warm brown above, and a cream breast densely marked with arrow-shaped spots. It stands more upright than a blackbird and is smaller. The song is loud and repeats short phrases. A mistle thrush is larger, greyer, and has rounder spots. Young blackbirds are mottled, but they have a dark bill and a less neatly spotted breast.",
    food: "Worms, insects and snails from the lawn and the beds. They also take fallen fruit and berries. They take soaked mealworms scattered in small amounts on the ground, cleared by dusk, and windfalls left under a fruit tree. They are not seed-feeder birds, and a tube of sunflower will not bring them in. A song thrush using a stone as an anvil, with broken snail shells around it, is feeding, not vandalising the path.",
    nesting:
      "A cup nest in a hedge, shrub or climber, lined with a smooth mud cup. They often raise more than one brood. Leave dense cover, and do not tidy the ivy off a wall in the nesting season. A standard hole-fronted nest box is not what they use.",
    feeder: true,
    attract: "An undisturbed lawn and beds for worms, snails and insects, plus fallen fruit, are the useful offers. They are not seed-feeder birds. Leave a dense hedge or climber for the mud-lined cup nest.",
    sources: [
      { label: "RSPB", href: "https://www.rspb.org.uk/birds-and-wildlife/song-thrush" },
      { label: "BTO: Song thrush", href: "https://www.bto.org/understanding-birds/birdfacts/song-thrush" },
    ],
    related: ["blackbird", "robin", "mistle-thrush"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Song thrushes eat worms, insects and snails from the lawn and the beds, and they also take fallen fruit and berries. They nest in a cup in a hedge, shrub or climber, lined with a smooth mud cup.",
    faqs: [
      {
        q: "What should I feed a song thrush?",
        a: "Soaked mealworms, a small amount on the ground and cleared by dusk, and windfalls left where they fall. The RSPB's current advice is not to use a bird table. They hunt snails and worms themselves if the lawn is not treated and the soil is not paved over. Seed mixes are for the finches and tits, not for thrushes.",
      },
      {
        q: "Something is smashing snail shells on the path. What is it?",
        a: "A song thrush. It carries snails to a favourite stone and breaks the shell. Broken shells in one spot are the sign. It is useful in a garden, and it is not a reason to put down slug pellets.",
      },
    ],
  },
  {
    slug: "nuthatch",
    name: "Nuthatch",
    summary: "A blue-grey bird with a black eye-stripe that runs head-first down a tree trunk.",
    recognise:
      "Blue-grey above, warm buff underneath, with a black stripe through the eye and a stout pointed bill. It is about sparrow-sized, with a very short tail. It climbs up and down trunks. No other common garden bird walks down a tree head first. The call is a loud, ringing “twit”.",
    food: "Insects from bark, and in gardens sunflower hearts and peanuts in a mesh feeder. They wedge nuts in bark and hammer them. A suet cake on a trunk suits them. They are assertive and will chase tits off a feeder for a minute. In warm weather, do not put out suet that is soft.",
    nesting:
      "A hole in a tree. They plaster mud around the entrance until it fits them, which keeps larger birds out. They do not use an open-fronted box. A hole-fronted box is sometimes taken if the hole is the right size, and they may mud it. Leaving old trees with holes is the more reliable help.",
    feeder: true,
    attract: "Sunflower hearts and peanuts in a mesh feeder, or a suet cake on a trunk, suit them. They nest in a tree hole and plaster mud around the entrance; they do not use a standard tit box.",
    sources: [
      { label: "RSPB", href: "https://www.rspb.org.uk/birds-and-wildlife/nuthatch" },
      { label: "BTO: Nuthatch", href: "https://www.bto.org/understanding-birds/birdfacts/nuthatch" },
    ],
    related: ["great-tit", "great-spotted-woodpecker", "treecreeper"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Nuthatches take insects from bark, and in gardens they take sunflower hearts and peanuts in a mesh feeder, often wedging nuts in bark to hammer them. They nest in a hole in a tree.",
    faqs: [
      {
        q: "What should I feed a nuthatch?",
        a: "Sunflower hearts, and peanuts in a mesh feeder they can cling to. They also take suet when it is firm. They do not need a tray. A feeder hung where they can fly straight to a nearby trunk is the usual setup.",
      },
      {
        q: "Will a nuthatch use a nest box?",
        a: "Sometimes, if it is a hole-fronted box and the bird can plaster the hole with mud. A tree with a natural hole is what they look for first. Do not widen the hole for them.",
      },
    ],
  },
  {
    slug: "bullfinch",
    name: "Bullfinch",
    summary: "A plump, shy finch with a black cap and a short, heavy bill. The male has a rose-pink breast. In a garden they take sunflower hearts, and in spring they also eat fruit-tree buds.",
    recognise:
      "The RSPB says they are about the size of a house sparrow, with a large head, a thick neck and a short, heavy black bill. Both sexes have a black cap, black wings and tail, and a bright white rump that flashes in flight. The male's breast and cheeks are rose-pink, with a grey back. The female is pinkish-grey below. Juveniles look like the female but browner, and they lack the black cap. The first sign is often the white rump or a soft, piping, slightly mournful call, because they are shy and sit in cover. A chaffinch is a similar size but the male has a blue-grey head and a longer bill, not a black cap. The UK conservation status is Amber, as listed by the RSPB.",
    food: "The RSPB says they mainly eat seeds, fruits and buds, and that they feed insects to their young. In gardens they take sunflower hearts in a hanging feeder. They are not nyjer specialists in the way a goldfinch or a siskin is. From 1 November to 30 April, sunflower hearts fit the RSPB's current seasonal feeding advice; from 1 May to 31 October, pause seeds and peanuts. In spring they feed heavily on the buds of trees, including fruit trees. That is normal feeding, and they were once treated as a pest of fruit crops. Netting a small tree is the practical answer if you need the fruit. Peg the net so birds cannot get under it, and check it. The netting soft fruit guide covers the same method.",
    nesting:
      "The RSPB says they typically nest one to two metres up in a bush or shrub, often at a woodland edge, and also in gardens and hedgerows, from April to July. They can have two or three broods, and some breeding continues into September. The nest is a twig cup in dense cover, not a hole-fronted nest box. Keep a thick hedge, and do not cut it in the nesting season.",
    feeder: true,
    attract: "Sunflower hearts in a hanging feeder, from 1 November to 30 April, and a dense hedge or shrub, are the usual offers. They are shy and easily spooked, so a quiet, covered corner helps more than an open lawn. A hole-fronted nest box is not their nest. In spring they may eat flower buds on fruit trees; netting is the usual protection if that is a problem.",
    sources: [
      { label: "RSPB: Bullfinch", href: "https://www.rspb.org.uk/birds-and-wildlife/bullfinch" },
      { label: "BTO: Bullfinch", href: "https://www.bto.org/understanding-birds/birdfacts/bullfinch" },
      { label: "RSPB: Feed Seasonally, Feed Safely", href: "https://www.rspb.org.uk/whats-happening/news/how-to-help-garden-birds" },
    ],
    related: ["chaffinch", "goldfinch", "greenfinch"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Bullfinches mainly eat seeds, fruits and buds, and they feed insects to their young. In a UK garden, sunflower hearts in a hanging feeder are the usual offer from 1 November to 30 April. In spring they eat flower buds on fruit trees; that is normal feeding, and netting is the practical protection if you need the crop. They nest one to two metres up in a dense bush or hedge, not in a hole box, from April to July.",
    sections: [
      {
        heading: "Buds on fruit trees",
        paragraphs: [
          "The RSPB says bullfinches feed heavily on the buds of various trees in spring and were once considered a pest of fruit crops. If you need the fruit, net the tree while the buds are swelling, peg the net so a bird cannot crawl under it, and take the net off once the fruit has set if you can. Check it for trapped birds. Do not use a loose net that sags onto the branches.",
          "Putting sunflower hearts out does not stop them taking buds. The two foods are part of the same diet. A feeder may only make the pair easier to see.",
        ],
      },
      {
        heading: "Are bullfinches rare?",
        paragraphs: [
          "The RSPB says they are not rare: they are widespread in Britain and Ireland, though not in the north of Scotland. They are listed as Amber, and the RSPB notes that the population is under pressure from loss of habitat and natural food. This page does not quote headcounts, which go out of date. Most UK birds stay all year; the RSPB says only small numbers from Fennoscandia turn up on the Northern Isles in spring and autumn.",
        ],
      },
    ],
    faqs: [
      {
        q: "What do bullfinches eat?",
        a: "The RSPB says they mainly eat seeds, fruits and buds, and that they feed insects to their young. In a garden, sunflower hearts in a hanging feeder are the usual offer from 1 November to 30 April. Nyjer is optional. They will still take buds on a fruit tree in spring whether or not you feed them.",
      },
      {
        q: "What should I feed a bullfinch?",
        a: "Sunflower hearts in a hanging feeder, in the months when seeds are part of the RSPB's current advice, from 1 November to 30 April. They may also pick up seed under the feeder. From 1 May to 31 October, pause seeds and peanuts.",
      },
      {
        q: "Bullfinches are eating the buds on my fruit tree. What helps?",
        a: "Net the tree while the buds are swelling, and take the net off once the fruit has set if you can, so it is not there for the whole summer. Check the net for trapped birds. Do not use a loose net that sags onto the branches. This is normal spring feeding, not a reason to trap them.",
      },
      {
        q: "Do bullfinches use a nest box?",
        a: "A standard hole box is not their nest. The RSPB says they typically nest one to two metres up in a bush or shrub, including in gardens and hedgerows, from April to July.",
      },
      {
        q: "How do I know a bullfinch is in the garden if I cannot see it?",
        a: "The RSPB says the white rump in flight and a soft, piping, slightly mournful call are usually the first signs. They are shy and often stay in cover, often in a pair.",
      },
    ],
  },
  {
    slug: "siskin",
    name: "Siskin",
    summary: "A small, streaky yellow-green finch that hangs on nyjer and alder cones, often in winter.",
    recognise:
      "Smaller than a greenfinch, with a fine pointed bill and a forked tail. The male has a black crown and a yellow-green body with dark streaks. The female is greyer and more streaked, with less black on the head. They often arrive in a small flock and feed upside down. A greenfinch is bulkier and has a heavier bill.",
    food: "Seeds, especially from alder and birch, and in gardens nyjer and sunflower hearts. A nyjer feeder is the usual way people see them. They also take the finer seed that goldfinches spill. They are often winter visitors to a garden and may be absent in summer. Do not assume an empty feeder in July means the food is wrong.",
    nesting:
      "High in a conifer, not in a garden nest box. Most gardens will not host a nest. Feeding them in winter does not mean they should be nesting in the hedge. Leave the nest boxes for the tits and sparrows.",
    feeder: true,
    attract: "Nyjer and sunflower hearts in a hanging feeder are the usual way people see them, especially in winter. They nest high in a conifer, not in a garden nest box.",
    sources: [
      { label: "RSPB", href: "https://www.rspb.org.uk/birds-and-wildlife/siskin" },
      { label: "BTO: Siskin", href: "https://www.bto.org/understanding-birds/birdfacts/siskin" },
    ],
    related: ["goldfinch", "greenfinch", "chaffinch"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Siskins eat seeds, especially from alder and birch, and in gardens they take nyjer and sunflower hearts. A nyjer feeder is the usual way people see them. They nest high in a conifer, not in a garden nest box.",
    faqs: [
      {
        q: "What should I feed a siskin?",
        a: "Nyjer in a fine-mesh feeder, or sunflower hearts. They are small and they cling. A feeder with perches that only fit a larger bird will not suit them as well. Keep the feeder clean. Finches share diseases when the ports are clogged.",
      },
      {
        q: "Siskins came all winter and then vanished. Did I do something wrong?",
        a: "Often, no. Many gardens only see them from autumn to spring, when they move looking for seed. They may be feeding on alder and birch instead. Keep the nyjer fresh and dry. Damp nyjer goes stale and they ignore it.",
      },
    ],
  },
  {
    slug: "redwing",
    name: "Redwing",
    summary: "A small thrush with a cream stripe over the eye and a rusty patch under the wing, mostly seen in winter.",
    recognise:
      "Smaller than a blackbird and a little smaller than a song thrush. Brown above, with a pale stripe above the eye and a rusty orange patch along the flank, under the wing. The breast is streaked rather than covered in the song thrush’s neat spots. They often arrive in a flock and feed on berries or on a lawn with fieldfares. The rusty patch shows when the wing is lifted.",
    food: "Berries, including hawthorn and holly, and invertebrates from soft ground. In a garden the useful offer is berries left on the shrubs and windfalls left where they fall under a fruit tree, not a hanging seed feeder. The RSPB's current guidance advises against scattering foods other than small amounts of mealworms on the ground. Do not put out salted or cooked food. When the ground freezes they rely more on fruit that is still on the shrubs.",
    nesting:
      "Most redwings in a UK garden are winter visitors. They arrive in autumn and leave in spring. A few nest in the north of Scotland. A garden in England, Wales or most of Scotland is a feeding place, not a nest site, and they do not use a nest box. Leave berry shrubs uncut until the fruit has been taken.",
    feeder: false,
    attract: "Berries left on hawthorn or holly, and windfalls left under a fruit tree, are the garden foods they use. Most birds in a UK garden are winter visitors and will not use a nest box.",
    sources: [
      { label: "RSPB", href: "https://www.rspb.org.uk/birds-and-wildlife/redwing" },
      { label: "BTO: Redwing", href: "https://www.bto.org/understanding-birds/birdfacts/redwing" },
    ],
    related: ["fieldfare", "song-thrush", "blackbird"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Most redwings in a UK garden are winter visitors. They eat berries, including hawthorn and holly, and invertebrates from soft ground. In a garden, leave berries on the shrubs and windfalls under a fruit tree rather than offering a hanging seed feeder.",
    faqs: [
      {
        q: "Why have redwings appeared and then gone?",
        a: "They move on when the berries in one hedge are finished, and a cold snap can push a flock into gardens for a few days. An empty lawn the next week is ordinary. Keep any apples you put out fresh, and take them away when they rot.",
      },
      {
        q: "Will redwings eat from a seed feeder?",
        a: "Usually no. They are thrushes, not finches. Windfalls and berries on the shrub are the foods they come for. A tube of sunflower seed is for the tits.",
      },
    ],
  },
  {
    slug: "fieldfare",
    name: "Fieldfare",
    summary: "A large, noisy winter thrush with a grey head, chestnut back and a dark tail.",
    recognise:
      "About the size of a blackbird, often looking bigger because of the way it sits upright. Grey head and rump, chestnut-brown back, black tail, and a spotted breast with a yellow-buff wash. The call is a harsh chak-chak, often from a flock. A redwing is smaller, with a pale eye stripe and a rusty flank. A mistle thrush is also large, but it is paler and more evenly spotted, and it lacks the fieldfare’s grey head and black tail.",
    food: "Berries and fallen fruit, and worms and other invertebrates when the ground is soft. Windfalls left under a fruit tree are the garden food they use. They often feed with redwings. They are not seed-feeder birds. Leave some hawthorn and holly until the fruit has gone, and do not put out cooked or salted scraps.",
    nesting:
      "Fieldfares are winter visitors in almost every UK garden. They very rarely nest in Britain, and a bird eating apples in December is not choosing a nest site. They do not use a nest box. The useful thing is fruit and an undisturbed lawn while the flock is there.",
    feeder: false,
    attract: "Berries, and windfalls left where they fall, are the useful offer, often alongside redwings. They are winter visitors in almost every UK garden and very rarely nest here.",
    sources: [
      { label: "RSPB", href: "https://www.rspb.org.uk/birds-and-wildlife/fieldfare" },
      { label: "BTO: Fieldfare", href: "https://www.bto.org/understanding-birds/birdfacts/fieldfare" },
    ],
    related: ["redwing", "blackbird", "song-thrush"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Fieldfares are winter visitors in almost every UK garden. They eat berries and fallen fruit, and worms and other invertebrates when the ground is soft. Windfalls left under a fruit tree are the garden food they use.",
    faqs: [
      {
        q: "Fieldfares are guarding the holly. Is that normal?",
        a: "Yes. A flock, or sometimes one bird, will try to keep other birds off a berry tree. It lasts while the fruit lasts. You do not need to intervene.",
      },
      {
        q: "What should I put out for fieldfares in a frost?",
        a: "Windfalls left where they fall, and berries left on the shrubs. The RSPB's current guidance advises against scattering other foods on the ground. Change water daily if you offer it. Seed and suet are for other species. Remove fruit that has gone mouldy.",
      },
    ],
  },
  {
    slug: "brambling",
    name: "Brambling",
    summary: "A winter finch, often with chaffinches, with an orange shoulder and a white rump.",
    recognise:
      "About the size of a chaffinch, and often in the same flock on the ground. In winter the male has a mottled dark head, an orange breast and shoulders, and a white rump that shows as he flies. The female is duller, with the same orange shoulder and white rump, and less black on the head. A chaffinch has no orange shoulder of that kind, and the male chaffinch has a pink breast and a blue-grey cap. The bill is yellowish in winter.",
    food: "Beech mast is the main wild food. In gardens they take sunflower hearts and mixed seed from the ground under a feeder, often beside chaffinches. A hanging feeder is used less often than the spilled seed. Keep that seed fresh. A carpet of old, wet seed is a reason to sweep and put out less, not to add more.",
    nesting:
      "Bramblings breed in northern forests, not in a UK garden. A winter flock does not mean you should put up a box for them. Leave the nest boxes for tits and sparrows. Most birds leave in spring.",
    feeder: true,
    attract: "Seed spilled under a hanging feeder, often beside chaffinches, is what they take in a garden. They breed in northern forests, not in a UK nest box.",
    sources: [
      { label: "RSPB", href: "https://www.rspb.org.uk/birds-and-wildlife/brambling" },
      { label: "BTO: Brambling", href: "https://www.bto.org/understanding-birds/birdfacts/brambling" },
    ],
    related: ["chaffinch", "goldfinch", "siskin"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Bramblings breed in northern forests, not in a UK garden. Beech mast is the main wild food; in gardens they take sunflower hearts and mixed seed from the ground under a feeder, often beside chaffinches.",
    faqs: [
      {
        q: "How do I tell a brambling from a chaffinch?",
        a: "Look for the orange shoulder and, in flight, the white rump. A chaffinch has white shoulder patches and a green rump, and the male is pink and blue-grey rather than orange and dark-headed.",
      },
      {
        q: "Bramblings came one winter and not the next. Why?",
        a: "They follow beech mast. A winter with little mast can bring more of them into gardens, and a heavy mast year can keep them in the woods. An empty garden is not a fault in the seed.",
      },
    ],
  },
  {
    slug: "blackcap",
    name: "Blackcap",
    summary: "A grey warbler. The male has a black cap, the female a brown one. Some spend winter in gardens.",
    recognise:
      "Smaller than a sparrow, grey-brown, with a thin bill. The male’s cap is glossy black and does not extend onto the cheeks as a bib. The female and young birds have a chestnut-brown cap. It is not a tit: the bill is fine, and there is no blue or yellow plumage. In winter a blackcap on the bird table is often assertive, flicking its wings at other birds.",
    food: "In summer, insects. In winter, garden birds take soft fruit and windfalls, and suet or fat from a hanging cage. They may also take soaked mealworms. They are not a reason to put out bread as the main food. If a mild spell makes suet soft enough to smear, take it down. A blackcap that visits in December is usually a winter visitor from continental Europe. The blackcaps that nest in Britain mostly leave in autumn. One winter bird does not prove that the same bird nested in the hedge.",
    nesting:
      "A cup low in a shrub, built by the birds that breed here in spring and summer. They do not use a hole-fronted nest box. Leave dense shrubs uncut while birds are nesting. A wintering blackcap is feeding, not building.",
    feeder: true,
    attract: "In winter, suet or fat in a hanging cage, and windfalls left under a fruit tree, are the garden foods they take. Leave dense shrubs uncut for the birds that nest here in summer. They do not use a hole-fronted box.",
    sources: [
      { label: "RSPB", href: "https://www.rspb.org.uk/birds-and-wildlife/blackcap" },
      { label: "BTO: Blackcap", href: "https://www.bto.org/understanding-birds/birdfacts/blackcap" },
    ],
    related: ["chiffchaff", "willow-warbler", "blackbird"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Blackcaps eat insects in summer. In winter, garden birds take soft fruit and windfalls, and suet or fat from a hanging cage. The birds that breed here nest in a cup low in a shrub in spring and summer.",
    faqs: [
      {
        q: "A warbler is eating apples in December. What is it?",
        a: "If it is grey with a neat black or brown cap, it is a blackcap. Other warblers have usually left by then. Offer fruit and suet, and fresh water with the ice broken.",
      },
      {
        q: "Should I put out food for blackcaps all year?",
        a: "Winter is when the fruit and suet are useful. In summer they hunt insects. You can leave a clean feeder up for the tits, but a blackcap does not need a special summer mix.",
      },
    ],
  },
  {
    slug: "collared-dove",
    name: "Collared dove",
    summary: "A slim, pale dove with a thin black half-collar, common in gardens all year.",
    recognise:
      "Smaller and slimmer than a wood pigeon, with a longer-looking tail. Pale buff-grey all over, with a narrow black half-collar on the back of the neck, edged white. The tail has white corners that show when it is spread. There is no white neck patch and no broad white bar across the wing, which is how a wood pigeon looks. The song is a repeated three-note coo.",
    food: "Seed and grain, mostly from the ground. They take spilled sunflower hearts and mixed seed under a feeder. A hanging tube with short perches is a poor fit for them. If they are clearing the ground, put out less at a time so it is eaten while it is fresh. They also take buds and shoots. Net brassicas if pigeons of either kind are stripping them. Do not offer salted or dry-roasted nuts.",
    nesting:
      "A thin platform of twigs in a tree, a climber or on a ledge, used from spring into autumn and sometimes more than once. The nest can look unfinished. They do not use a tit box. A dove on the lawn in December is feeding, not nesting.",
    feeder: true,
    attract: "They pick up seed spilled under a hanging feeder; the RSPB's current advice is not to use a bird table or scatter seed on the ground for them. They nest on a thin platform of twigs in a tree, a climber or on a ledge.",
    sources: [
      { label: "RSPB", href: "https://www.rspb.org.uk/birds-and-wildlife/collared-dove" },
      { label: "BTO: Collared dove", href: "https://www.bto.org/understanding-birds/birdfacts/collared-dove" },
    ],
    related: ["wood-pigeon", "chaffinch", "house-sparrow"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Collared doves eat seed and grain, mostly from the ground, including spilled sunflower hearts and mixed seed under a feeder. They nest on a thin platform of twigs in a tree, a climber or on a ledge, from spring into autumn, and sometimes more than once.",
    faqs: [
      {
        q: "How do I tell a collared dove from a wood pigeon?",
        a: "The collared dove is smaller, paler and slimmer, with a thin black half-collar. The wood pigeon is bulky and grey, with a white patch on the neck and a white bar on the wing.",
      },
      {
        q: "Collared doves have eaten all the seed. What should I change?",
        a: "Offer a smaller amount, more often, and use a caged feeder if you want the seed kept for tits and finches. Sweep up what is left at the end of the day. Nyjer is less useful to doves because the holes are too small for their bills.",
      },
    ],
  },
  {
    slug: "magpie",
    name: "Magpie",
    summary: "A bold black-and-white crow with a long tail, common in UK gardens and often seen on lawns and roofs.",
    recognise:
      "Black head, breast and back, with a white belly and white patches on the wings. The tail is long and often shows a green or purple sheen in good light. It walks or hops on the ground, and the flight is a mix of flaps and glides. It is larger than a jackdaw and more pied than a carrion crow.",
    food: "Offer a small amount of ordinary bird food, such as a few mealworms or some suet in a hanging feeder, rather than kitchen scraps. Magpies are opportunistic and mostly feed themselves. Put out only what will be eaten, clear leftovers, and do not use a bird table. If you do not want to feed them, that is fine too: there is no need to stop feeding the other garden birds.",
    nesting: "They build a large, domed nest of sticks, often high in a tree or a tall hedge. The RSPB gives March to June as the nesting season and notes that some magpies may start building in midwinter. They nest at woodland edges, in scrub, orchards and tall hedgerows. They do not use a tit box.",
    feeder: true,
    attract: "A mixed garden with lawn, shrubs and a tree already suits them; they find a lot of their own food. They may take scraps or fat at a feeder. Cover such as a hedge gives smaller birds a way out if a magpie is hunting nearby.",
    sources: [
      { label: "RSPB: Magpie", href: "https://www.rspb.org.uk/birds-and-wildlife/magpie" },
      { label: "BTO BirdFacts", href: "https://www.bto.org/understanding-birds/birdfacts/magpie" },
      { label: "RSPB: Ask an RSPB Expert, all about bird feeding", href: "https://www.rspb.org.uk/birds-and-wildlife/ask-an-rspb-expert/all-about-bird-feeding" },
    ],
    related: ["jackdaw", "rook", "carrion-crow"],
    lastReviewed: "2026-12-31",
    quickAnswer:
      "If you want to feed a magpie in a UK garden, offer a small amount of ordinary bird food, such as a few mealworms cleared away by dusk or suet in a hanging feeder. Avoid bread as a staple, and leave out salted or cooked leftovers. Magpies mostly feed themselves on insects, earthworms, seeds, berries and carrion.",
    sections: [
      {
        heading: "What do magpies eat in the wild?",
        paragraphs: [
          "The RSPB describes magpies as opportunistic feeders. Their natural diet includes insects and earthworms, small vertebrates such as mice, seeds and berries, as well as waste and carrion. They also eat eggs and young birds.",
          "UK magpies are resident: the RSPB says they do not migrate, so they are here through the winter. Outside the nesting season, non-breeding birds can gather in flocks.",
        ],
      },
      {
        heading: "What to feed magpies in winter and summer",
        paragraphs: [
          "You do not need to feed magpies to keep them in the garden, because they find a wide range of food for themselves. If you want to put something out, use a small amount of ordinary bird food rather than kitchen leftovers. The RSPB allows a small amount of mealworms scattered on the ground, provided they are eaten or cleared away by dusk the same day. This helps stop hedgehogs eating leftover mealworms.",
          "From 1 November to 30 April, the RSPB allows seeds and peanuts, as well as mealworms and suet. Suet products belong in a hanging feeder. From 1 May to 31 October, pause seeds and peanuts; small amounts of mealworms, fat balls or suet can still be offered. Give only what will be eaten: seeds and peanuts should be gone within one to two days.",
          "A magpie is a large bird, similar in size to a woodpigeon according to the RSPB. Watch what it actually takes before buying more food. If it ignores a small hanging feeder, adding a table or a pile of scraps is not the answer.",
        ],
      },
      {
        heading: "What not to feed magpies",
        paragraphs: [
          "Do not leave out cooked, salted or seasoned food, milk, salted or dry-roasted nuts, or anything mouldy. Bread should not be a staple when the garden can offer insects, berries and fresh water.",
          "The RSPB does not recommend scattering foods other than a small amount of mealworms on the ground, because leftovers can attract rodents. Do not use a bird table or another flat feeder, where disease spreads more easily. Clear up debris beneath hanging feeders, and clean and move the feeders every week.",
        ],
      },
      {
        heading: "How to help smaller birds when magpies visit",
        paragraphs: [
          "There is no need to stop feeding the other birds because a magpie arrives. Keep offering smaller amounts, and clear leftovers away so food does not build up. Dense shrubs and hedges give smaller birds somewhere to shelter.",
          "Fresh water that is changed daily helps all visiting birds. A leaf-litter pile and berry-bearing plants such as holly and ivy also provide natural food without adding more scraps to the garden.",
        ],
      },
    ],
    faqs: [
      {
        q: "What do magpies eat in winter in the UK?",
        a: "Magpies stay in the UK all winter and continue to take a mixed diet. The RSPB lists insects, earthworms, seeds, berries, waste and carrion among their foods. If you add anything, put out a small amount that will be eaten quickly and provide fresh water.",
      },
      {
        q: "Can magpies eat bread?",
        a: "Bread should not be a regular food for magpies or other garden birds. It is not one of the foods on the RSPB's current feeding guidance. A small amount of ordinary bird food is a better choice if you want to feed them.",
      },
      {
        q: "Can magpies have mealworms?",
        a: "Magpies eat insects and earthworms naturally, and mealworms are one of the bird foods the RSPB allows all year in small amounts. Put out only a few, and clear any leftovers on the ground by dusk so that hedgehogs do not eat them.",
      },
      {
        q: "Can I put food out for magpies on the lawn?",
        a: "Only a small amount of mealworms, cleared by dusk, fits the RSPB's current advice for feeding on the ground. The RSPB does not recommend scattering other foods there, and it advises against bird tables and flat feeders.",
      },
      {
        q: "Will a magpie use a bird feeder?",
        a: "A magpie may try a feeder or pick up what falls beneath it. Keep using a clean hanging feeder rather than switching to a bird table, and clear spilled food from underneath.",
      },
      {
        q: "Do magpies kill all the songbirds in a garden?",
        a: "The RSPB notes that magpies take eggs and nestlings as part of a mixed diet. They are one of several nest predators, alongside cats and other birds. A garden with dense shrubs and hedges gives small birds more cover. Taking other food down does not stop a magpie using the garden.",
      },
      {
        q: "Do magpies stay in the UK in winter?",
        a: "Yes. The RSPB says magpies do not migrate. Outside the nesting season they can gather in flocks, while during the breeding season they can be very territorial.",
      },
    ],
  },
  {
    slug: "jay",
    name: "Jay",
    summary: "A colourful crow of woodland and large gardens, with a pink-brown body and a bright blue patch on the wing.",
    recognise:
      "Pinkish-brown body, a black moustache, a white throat, and a bright blue and black barred patch on the wing. In flight a white rump is obvious. It is about the size of a jackdaw, and shyer than a magpie. The call is a loud, harsh screech.",
    food: "Acorns are the famous wild food; jays collect and bury them in autumn. In gardens the RSPB notes that they take peanuts, and they may also take scraps and other seeds from a feeder. They also eat invertebrates and, at times, eggs or nestlings. Offer peanuts in a rigid mesh feeder from 1 November to 30 April, then pause seeds and peanuts until 1 November.",
    nesting:
      "A hidden cup of twigs in a tree or a tall shrub, used in spring and early summer. They do not use a hole-fronted nest box. A jay burying acorns in autumn is storing food, not nesting.",
    feeder: true,
    attract: "If you have an oak nearby, jays may already be using the garden to cache acorns. Peanuts in a mesh feeder, offered from 1 November to 30 April, are the food they are most likely to take in a garden.",
    sources: [
      { label: "RSPB", href: "https://www.rspb.org.uk/birds-and-wildlife/jay" },
      { label: "BTO BirdFacts", href: "https://www.bto.org/understanding-birds/birdfacts/jay" },
    ],
    related: ["magpie", "jackdaw", "nuthatch"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Acorns are the famous wild food; jays collect and bury them in autumn. In gardens the RSPB notes that they take peanuts, and they may also take scraps and other seeds from a feeder. They nest in a hidden cup of twigs in a tree or a tall shrub, in spring and early summer.",
    faqs: [
      {
        q: "Why does a jay bury acorns in the lawn?",
        a: "It is storing food for winter. Some acorns are never recovered and may grow. The RSPB treats this caching as a normal part of the diet, not a sign that the bird is nesting.",
      },
      {
        q: "Will jays come to a bird feeder?",
        a: "They can, especially for peanuts in a mesh feeder, though they are often shy and may visit early or late in the day. They are less regular than a tit or a sparrow.",
      },
    ],
  },
  {
    slug: "jackdaw",
    name: "Jackdaw",
    summary: "A small, sociable crow with a grey nape and a pale eye, often in pairs or small groups around roofs and chimneys.",
    recognise:
      "Smaller than a carrion crow, with a short bill, a pale grey eye, and a grey nape and back of the head. The rest of the plumage is black. They walk on lawns and roofs, and they often call with a short, sharp sound. Pairs stay close.",
    food: "Invertebrates, grain, fruit and scraps. The RSPB notes that they visit garden feeders, often only briefly. They may take fat or seed spilled under a hanging feeder. A hanging feeder of sunflower hearts still suits smaller birds. Follow the same seasonal rule as for other seed-eaters: seeds and peanuts from 1 November to 30 April.",
    nesting:
      "They nest in cavities: chimneys, holes in trees, and large nest boxes. A small tit box is the wrong size. If you want to offer a box, it needs to be a large cavity box, and only if you are content to have a noisy family on the building. They nest in spring and early summer.",
    feeder: true,
    attract: "They already use roofs, chimneys and lawns in many towns. A large cavity, or a chimney they can enter, is a nest site; a hanging feeder is only an occasional stop. Leave tall trees and old holes if you have them.",
    sources: [
      { label: "RSPB", href: "https://www.rspb.org.uk/birds-and-wildlife/jackdaw" },
      { label: "BTO BirdFacts", href: "https://www.bto.org/understanding-birds/birdfacts/jackdaw" },
    ],
    related: ["magpie", "rook", "carrion-crow"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Jackdaws eat invertebrates, grain, fruit and scraps, and the RSPB notes that they visit garden feeders, often only briefly. They nest in cavities: chimneys, holes in trees, and large nest boxes.",
    faqs: [
      {
        q: "Why are jackdaws in my chimney?",
        a: "A chimney is a cavity, which is their natural nest site. A cap or a bird guard on an unused pot is the usual way to stop them if you do not want a nest there, fitted outside the nesting season.",
      },
      {
        q: "Do jackdaws use ordinary bird feeders?",
        a: "They may drop in for fat, often in a pair, and they usually do not stay long. They are more often on the lawn or the roof than clinging to a seed tube.",
      },
    ],
  },
  {
    slug: "pied-wagtail",
    name: "Pied wagtail",
    summary: "A black-and-white bird with a long tail that wags constantly, often on pavements, roofs and the edges of puddles.",
    recognise:
      "The usual UK bird is the pied wagtail, with a black back in the breeding male (greyer in females and in winter), a white face, a black bib, and a long, narrow black-and-white tail that wags up and down. It runs in short bursts, then pauses. It is slimmer than a sparrow and spends most of its time on the ground or a roof, not in a tree.",
    food: "Insects and other small invertebrates are the main diet, taken from the ground, from roofs, and from the edges of water. In winter the RSPB notes that they also take seeds and scraps. In a garden they may take a few soaked mealworms on the ground, cleared by dusk, rather than food from a hanging tube.",
    nesting:
      "A cup in a cavity, a hole in a wall, a bank, or under a roof, used from April to July. They can raise more than one brood. They do not use a small tit box in the usual way, though a hole or an open crevice in a building may be used. Leave gaps in walls and outbuildings if you can.",
    feeder: true,
    attract: "Open ground, a shallow puddle or a dripping gutter, and a few insects will do more than a seed feeder. In winter, a few soaked mealworms on the ground, cleared by dusk, are a more useful offer than mixed seed. The RSPB's current advice is not to use trays or tables.",
    sources: [
      { label: "RSPB", href: "https://www.rspb.org.uk/birds-and-wildlife/pied-wagtail" },
    ],
    related: ["dunnock", "robin", "wren"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Pied wagtails eat insects and other small invertebrates from the ground, from roofs, and from the edges of water. In winter the RSPB notes that they also take seeds and scraps. They nest in a cup in a cavity, a hole in a wall, a bank, or under a roof, from April to July.",
    faqs: [
      {
        q: "Why does it wag its tail?",
        a: "The constant up-and-down wag is normal for the bird and one of the easiest ways to recognise it. It is not a sign of distress.",
      },
      {
        q: "Will a pied wagtail come to a bird feeder?",
        a: "Rarely. In winter a few may take soaked mealworms from the ground, but most of their food is insects they find themselves on roofs, car parks and lawns. The RSPB's current advice is not to use a bird table.",
      },
      {
        q: "Why are there lots of pied wagtails in a town centre at dusk?",
        a: "They are gathering to roost. The RSPB notes that pied wagtails can be seen at dusk forming large roosts in city centres. It is ordinary behaviour for the species, not a sign that something is wrong.",
      },
    ],
  },
  {
    slug: "goldcrest",
    name: "Goldcrest",
    summary: "Britain's smallest bird: a tiny, restless insect-eater with a yellow or orange stripe on the crown.",
    recognise:
      "Tiny, even smaller than a wren, with olive-green upper parts, a pale belly, two pale wing bars, and a black-bordered yellow crown stripe that is orange in the centre on males. It flits through conifers and shrubs, often hovering briefly at the end of a twig. The call is a very high, thin note.",
    food: "The RSPB describes the diet as invertebrates: insects, spiders and their eggs, taken from foliage and twigs. They do not routinely use a seed feeder. A garden with conifers, ivy and dense shrubs gives them more of the insects they need than a bag of seed does.",
    nesting:
      "A hammock-like nest of moss, lichen and spider silk, usually hung in a conifer or a dense shrub, used in spring and summer. They do not use a hole-fronted nest box. Leave conifers and dense evergreen cover uncut while they are nesting. Some goldcrests stay all year; others arrive for winter.",
    feeder: false,
    attract: "Plant or keep conifers, ivy and dense shrubs, and leave leaf litter and spiders alone as much as you can. Do not expect them at a sunflower feeder. A quiet corner with evergreens is the useful offer.",
    sources: [
      { label: "RSPB", href: "https://www.rspb.org.uk/birds-and-wildlife/goldcrest" },
      { label: "BTO BirdFacts", href: "https://www.bto.org/understanding-birds/birdfacts/goldcrest" },
    ],
    related: ["wren", "long-tailed-tit", "treecreeper"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "The RSPB describes the diet as invertebrates: insects, spiders and their eggs, taken from foliage and twigs. Goldcrests do not routinely use a seed feeder. They build a hammock-like nest of moss, lichen and spider silk, usually hung in a conifer or a dense shrub, in spring and summer.",
    faqs: [
      {
        q: "Will a goldcrest use a bird feeder?",
        a: "Almost never for seed. The RSPB diet is invertebrates. If you see a tiny bird on suet it is more often a long-tailed tit or a coal tit; a goldcrest is usually in the foliage.",
      },
      {
        q: "How do I tell a goldcrest from a wren?",
        a: "A wren is dumpy, brown, with a short cocked tail and a loud song. A goldcrest is tinier, olive-green, with a yellow crown stripe, and it works through the needles of a conifer.",
      },
    ],
  },
  {
    slug: "treecreeper",
    name: "Treecreeper",
    summary: "A small, mouse-like bird that climbs tree trunks in short spirals, picking insects from the bark.",
    recognise:
      "Brown, streaked upper parts, a white belly, a white stripe over the eye, a thin down-curved bill, and a stiff tail that it uses as a prop against the trunk. It climbs up a trunk or a large branch, then flies to the base of the next tree. It is slimmer than a nuthatch, which can also come down a trunk head first.",
    food: "Insects and spiders, taken from bark. The RSPB does not list seed or peanuts as a regular food. They rarely visit a bird feeder. Old trees with rough bark, and a few dead branches left in place, are more use than a bag of food.",
    nesting:
      "Behind loose bark, in a crevice, or in a crack in a trunk or a wall, in spring and summer. They do not use a standard tit box. Leave peeling bark and standing dead wood if it is safe to do so.",
    feeder: false,
    attract: "Keep mature trees, leave loose bark and a little dead wood, and avoid stripping ivy from every trunk. A feeder will not usually bring one in.",
    sources: [
      { label: "RSPB", href: "https://www.rspb.org.uk/birds-and-wildlife/treecreeper" },
      { label: "BTO BirdFacts", href: "https://www.bto.org/understanding-birds/birdfacts/treecreeper" },
    ],
    related: ["nuthatch", "goldcrest", "great-spotted-woodpecker"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Treecreepers eat insects and spiders, taken from bark. The RSPB does not list seed or peanuts as a regular food. They nest behind loose bark, in a crevice, or in a crack in a trunk or a wall, in spring and summer.",
    faqs: [
      {
        q: "Is a treecreeper the same as a nuthatch?",
        a: "No. A nuthatch is stockier, blue-grey above and orange-buff below, and it can hop down a trunk head first. A treecreeper is brown and streaked, with a curved bill, and it typically climbs up, then flies down to the next tree.",
      },
      {
        q: "Will it come to peanuts?",
        a: "Not as a regular habit. Its food is insects and spiders in bark. Peanuts in a mesh feeder are for tits, nuthatches and woodpeckers.",
      },
    ],
  },
  {
    slug: "mistle-thrush",
    name: "Mistle thrush",
    summary: "A large, upright thrush, paler and greyer than a song thrush, often seen high in a tree and fiercely defensive of a berry tree in winter.",
    recognise:
      "Larger and paler than a song thrush, with a grey-brown back, a pale breast covered in round spots, and a white underwing that shows in flight. It stands upright on a lawn or a rooftop, and it often sits in the top of a tall tree. The flight call is a dry rattle. A song thrush is warmer brown, with arrow-shaped spots, and usually stays lower.",
    food: "Worms and insects on the ground in the breeding season, and berries in autumn and winter. The RSPB notes that a mistle thrush will defend a holly, rowan or other berry tree against other birds. In gardens they may take fallen fruit or berries; they are less likely to cling to a seed feeder.",
    nesting:
      "A cup of grass, moss and earth, usually high in a tree, used from early spring, sometimes with more than one brood. They do not use a nest box. Leave tall trees and do not strip every berry bush. The mistle thrush has been on the UK Red List since 2015, according to the RSPB, which is a reason to keep berry trees standing.",
    feeder: true,
    attract: "A tall tree, a holly, rowan or hawthorn with berries left on, and an undisturbed lawn for worms, will do more than a feeder. In winter, windfalls can be left where they fall under a fruit tree.",
    sources: [
      { label: "RSPB", href: "https://www.rspb.org.uk/birds-and-wildlife/mistle-thrush" },
      { label: "BTO BirdFacts", href: "https://www.bto.org/understanding-birds/birdfacts/mistle-thrush" },
    ],
    related: ["song-thrush", "blackbird", "fieldfare"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Mistle thrushes eat worms and insects on the ground in the breeding season, and berries in autumn and winter. The RSPB notes that a mistle thrush will defend a holly, rowan or other berry tree. They nest in a cup, usually high in a tree, from early spring, sometimes with more than one brood.",
    faqs: [
      {
        q: "How do I tell a mistle thrush from a song thrush?",
        a: "A mistle thrush is larger, paler and greyer, with rounder spots and a white underwing in flight. It often sits high in a tree. A song thrush is smaller and warmer brown, with arrow-shaped spots, and it more often feeds low or on the lawn.",
      },
      {
        q: "Why is it chasing other birds off a holly tree?",
        a: "It is defending a winter food supply. The RSPB describes this behaviour as typical. Leave the berries; that tree is feeding more than one species over the winter even if one bird tries to keep it.",
      },
    ],
  },
  {
    slug: "green-woodpecker",
    name: "Green woodpecker",
    summary: "A large green woodpecker, more often on a lawn than on a tree trunk, hunting ants and giving a loud, laughing call.",
    recognise:
      "Green upper parts, a yellowish rump that is obvious in flight, a red crown, and a dark moustache: the male has a red centre to that moustache, the female does not. It is larger than a great spotted woodpecker, and it does not have the great spotted's black-and-white wings and red under the tail. The flight is deeply undulating. The call is a ringing laugh, often called a yaffle.",
    food: "Ants and their larvae are the main food, taken on lawns and in short grass with a long tongue. The RSPB does not treat this species as a regular visitor to a seed or peanut feeder. A short, untreated lawn, or a patch of grass you do not dose with ant killer, is the useful habitat.",
    nesting:
      "A hole excavated in a tree, used in spring. They do not use a standard nest box. Leave a mature tree with soft or decaying wood if it is safe. A green woodpecker on the lawn in autumn is feeding, not nesting.",
    feeder: false,
    attract: "Let a patch of lawn hold ants, and leave those ants alone if you can. They are not a bird you stock a feeder for. A great spotted woodpecker is the one more likely to use a suet cage or a peanut mesh.",
    sources: [
      { label: "RSPB", href: "https://www.rspb.org.uk/birds-and-wildlife/green-woodpecker" },
      { label: "BTO BirdFacts", href: "https://www.bto.org/understanding-birds/birdfacts/green-woodpecker" },
    ],
    related: ["great-spotted-woodpecker", "starling", "blackbird"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Ants and their larvae are the main food, taken on lawns and in short grass. The RSPB does not treat green woodpeckers as regular visitors to a seed or peanut feeder. They excavate a nest hole in a tree, used in spring.",
    faqs: [
      {
        q: "Why is a green woodpecker on my lawn, not on a tree?",
        a: "It is looking for ants. The RSPB describes ants as the main food. The bird often feeds on the ground, then flies up into a tree if it is disturbed.",
      },
      {
        q: "Will it use a peanut feeder?",
        a: "Rarely. Peanuts and suet are much more likely to attract a great spotted woodpecker. A green woodpecker is an ant-eater first.",
      },
    ],
  },
  {
    slug: "tree-sparrow",
    name: "Tree sparrow",
    summary: "A countryside sparrow with a chestnut cap and a black spot on a white cheek; males and females look alike.",
    recognise:
      "Smaller than a house sparrow, with a rich chestnut cap, a white cheek with a neat black spot, a black bib, and a brown, streaked back. Both sexes look the same, which is the quick difference from the house sparrow, where only the male has a grey cap and a large black bib, and the female is plainer brown. Tree sparrows are more often in farmland and the edges of villages than in the middle of a city.",
    food: "Seeds and grain, and insects in the breeding season, especially for the young. In rural gardens they will use a hanging feeder of sunflower hearts or mixed seed, and pick up what falls under it, in the RSPB's 1 November to 30 April window. From 1 May to 31 October, pause seeds and peanuts and keep to small amounts of mealworms or suet if you offer anything.",
    nesting:
      "A hole nester: a tree hole, a farm building, or a hole-fronted nest box in a quiet rural garden. They sometimes nest in small colonies. They can raise more than one brood in spring and summer. The tree sparrow is on the UK Red List, according to the RSPB, so a box and a nearby hedge are worth leaving in place. A hole-fronted box of the sort sold for sparrows is the usual offer.",
    feeder: true,
    attract: "In a rural or village garden, a hanging seed feeder in winter, a hole-fronted nest box, and a hedge or a thick shrub are the usual offers. They are less likely in a dense city terrace than house sparrows are.",
    sources: [
      { label: "RSPB", href: "https://www.rspb.org.uk/birds-and-wildlife/tree-sparrow" },
      { label: "BTO BirdFacts", href: "https://www.bto.org/understanding-birds/birdfacts/tree-sparrow" },
    ],
    related: ["house-sparrow", "dunnock", "chaffinch"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Tree sparrows eat seeds and grain, and insects in the breeding season, especially for the young. In rural gardens they will use a hanging feeder of sunflower hearts or mixed seed in the RSPB's 1 November to 30 April window. They nest in a tree hole, a farm building, or a hole-fronted nest box.",
    faqs: [
      {
        q: "How do I tell a tree sparrow from a house sparrow?",
        a: "Look at the cap and the cheek. A tree sparrow has a chestnut cap and a black spot on a white cheek, and the sexes look alike. A male house sparrow has a grey cap and no cheek spot; a female house sparrow is plainer, without the chestnut cap.",
      },
      {
        q: "Will tree sparrows use a nest box?",
        a: "Yes, a hole-fronted box in a quiet garden, especially in farmland or a village, can be used. Put it up in autumn or winter and then leave it alone in the breeding season. Clean it out in autumn.",
      },
    ],
  },
  {
    slug: "ring-necked-parakeet",
    name: "Ring-necked parakeet",
    summary: "A bright green parrot with a long tail, now a regular garden bird in parts of England, especially in and around London and the south-east.",
    recognise:
      "Vivid green, with a long, pointed tail, a red bill, and a narrow rose-pink and black ring on the neck that is clearer on adult males. The flight is fast and direct, and the call is a loud, shrill screech, often the first clue. It is far brighter than any native UK garden bird of a similar size, and there is no similar native species to confuse it with.",
    food: "Seeds, nuts, fruit and fat cakes, according to the BTO. They visit garden feeders, with numbers often highest in November and December. Sunflower hearts, peanuts in a mesh feeder, and suet can be taken. Follow the same seasonal rule as for other seed-eaters: seeds and peanuts from 1 November to 30 April; from 1 May to 31 October pause those foods and keep only to small amounts of suet if you offer anything. They can empty a feeder quickly; put out less at a time.",
    nesting:
      "A hole in a tree, often an old woodpecker hole or a cavity in a park or garden tree, used in spring. They do not use a small tit box. They are an introduced species now established in parts of the UK. A bird at the feeder in winter is feeding, not choosing a nest in that moment.",
    feeder: true,
    attract: "If you already live in an area they use, a hanging feeder of sunflower hearts or peanuts, in the winter months, will often bring them in. You do not need a special food. In much of the north and west they are still scarce or absent, and a feeder will not create a flock that is not in the area.",
    sources: [
      { label: "RSPB", href: "https://www.rspb.org.uk/birds-and-wildlife/ring-necked-parakeet" },
      { label: "BTO BirdFacts", href: "https://www.bto.org/understanding-birds/birdfacts/ring-necked-parakeet" },
    ],
    related: ["starling", "jackdaw", "wood-pigeon"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "According to the BTO, ring-necked parakeets eat seeds, nuts, fruit and fat cakes, and they visit garden feeders, with numbers often highest in November and December. They nest in a hole in a tree, often an old woodpecker hole, in spring.",
    faqs: [
      {
        q: "Are ring-necked parakeets native to the UK?",
        a: "No. They are an introduced species that has become established, especially in the south-east of England. The BTO and the RSPB both treat them as a regular garden visitor in those areas.",
      },
      {
        q: "Will they drive other birds off the feeder?",
        a: "They can dominate a feeder while they are on it, because they are large and noisy, then leave. Putting out less food at a time, in more than one hanging feeder, gives smaller birds a chance to feed as well.",
      },
    ],
  },
  {
    slug: "sparrowhawk",
    name: "Sparrowhawk",
    summary: "A small, fast hawk that hunts birds in gardens, often noticed when it makes a sudden dash at a feeder.",
    recognise:
      "Short, rounded wings, a long tail, and a yellow eye. The male is smaller, blue-grey above, with a rusty-barred chest, and typically takes smaller birds such as finches and sparrows. The female is larger, browner above, and can take starlings, blackbirds and pigeons. Both have barred underparts. It is not a buzzard, which soars on long wings, and not a kestrel, which hovers over open ground.",
    food: "Small birds, caught in flight or snatched from cover or from the area around a feeder. The RSPB treats sparrowhawks as natural predators in a garden. Males take finches and sparrows; females can take larger birds such as starlings, blackbirds and pigeons. They do not eat seed or peanuts.",
    nesting:
      "A nest of sticks in a tree, often in woodland or a large garden, used in spring and summer. They do not use a nest box. A sparrowhawk at a feeder in winter is hunting, not nesting.",
    feeder: false,
    attract: "You do not put food out for a sparrowhawk. If one hunts in your garden, it is because prey birds already come there. Dense shrubs, a hedge, and some space between a feeder and a window give small birds cover and a safer flight line. The RSPB does not ask you to take feeders down because a hawk has visited.",
    sources: [
      { label: "RSPB", href: "https://www.rspb.org.uk/birds-and-wildlife/sparrowhawk" },
      { label: "BTO BirdFacts", href: "https://www.bto.org/understanding-birds/birdfacts/sparrowhawk" },
    ],
    related: ["house-sparrow", "starling", "wood-pigeon"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Sparrowhawks eat small birds, caught in flight or snatched from cover or from the area around a feeder. The RSPB treats them as natural predators in a garden. They nest on a platform of sticks in a tree, often in woodland or a large garden, in spring and summer.",
    faqs: [
      {
        q: "Should I take my feeders down if a sparrowhawk is hunting in the garden?",
        a: "The RSPB treats sparrowhawks as a natural part of a garden's wildlife. Cover, such as a hedge or a shrub, helps prey birds escape. Taking the feeder down is not the usual advice, and it does not remove the hawk from the area.",
      },
      {
        q: "Why is there a pile of feathers under the feeder?",
        a: "That can be the remains of a kill, often by a sparrowhawk or a cat. It is how these predators live. If cats are the problem, a high feeder and denser planting under it are the usual steps; a hawk is using the same hunting opportunity.",
      },
    ],
  },
  {
    slug: "house-martin",
    name: "House martin",
    summary: "A summer visitor that catches insects in the air and builds a mud cup under the eaves of houses.",
    recognise:
      "Blue-black upper parts, a bright white rump, white underparts, short legs with white feathers, and a shallowly forked tail. It is smaller than a swallow. A swallow has long tail streamers, a red throat and no white rump; a swift is larger and all dark, with long, scythe-shaped wings, and it does not perch on wires the way swallows and martins do. House martins often fly in small groups around roofs.",
    food: "Flying insects, taken on the wing. They do not use a bird feeder. A garden that avoids insecticides, and that has some damp mud nearby in late spring, is more use than any bag of seed.",
    nesting:
      "A cup of mud pellets, stuck under the eaves or on a similar overhang, built from May, with birds arriving in April and leaving in September or October. The RSPB notes that old nests are often reused, and that the cups cause no damage to the building. They can raise more than one brood. It is illegal to intentionally damage or destroy the nest of a wild bird while it is in use or being built. The house martin is on the UK Red List, according to the RSPB, so an old cup left in place is worth more than a tidy fascia.",
    feeder: false,
    attract: "Leave old mud cups in place, avoid blocking the eaves they use, and avoid insecticides on summer evenings if you can. A shallow patch of wet mud in a dry spring can help them build. Seed feeders will not bring them in. Some people fix an artificial nest cup under the eaves; it is an offer, not a guarantee, and it does not replace an old mud cup that is already there.",
    sources: [
      { label: "RSPB", href: "https://www.rspb.org.uk/birds-and-wildlife/house-martin" },
      { label: "BTO BirdFacts", href: "https://www.bto.org/understanding-birds/birdfacts/house-martin" },
    ],
    related: ["house-sparrow", "starling", "pied-wagtail"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "House martins eat flying insects, taken on the wing, and they do not use a bird feeder. They build a cup of mud pellets under the eaves or on a similar overhang, from May, arriving in April and leaving in September or October.",
    faqs: [
      {
        q: "When do house martins arrive and leave the UK?",
        a: "They typically arrive in April and leave in September or October, according to the RSPB. They feed on flying insects, so a cold, insect-poor spell can make them scarce even after they have arrived.",
      },
      {
        q: "Can I take the mud nest off my wall?",
        a: "Not while it is in use: it is illegal to intentionally damage or destroy the nest of a wild bird while it is in use or being built. The RSPB says the cups cause no damage and are often reused the next year. Leaving the nest in place is the better default. If you are sure it is abandoned, wait until winter, when the birds have left the country, before you think about removal.",
      },
    ],
  },
  {
    slug: "chiffchaff",
    name: "Chiffchaff",
    summary: "A small, olive-brown warbler that flits through trees and shrubs, named for the two-note song it repeats in spring.",
    recognise:
      "A small olive-brown warbler, about the size of a blue tit, which flits through trees and shrubs and often wags its tail. It usually, though not always, has dark legs and a pale eye stripe. The willow warbler is the bird it is most often confused with: that species has pale legs and a more distinct yellow eye stripe. The surest check is the song. The chiffchaff repeats a short 'chiff-chaff' phrase; no other UK warbler makes that tune, according to the RSPB.",
    food: "The RSPB describes the diet as insects, including flies, aphids and caterpillars, picked from trees or snapped up in flight. They do not use a seed feeder. A garden with trees or large shrubs, and insects in the foliage, is the useful offer, not a bag of mix.",
    nesting:
      "They nest low down, often in bushes and shrubs as well as on the ground, in woods and in thick undergrowth, from April to July, according to the RSPB. They do not use a hole-fronted nest box. Leave low cover uncut while they are nesting. Most chiffchaffs are summer visitors, but increasing numbers now stay in the UK through the winter. A bird singing 'chiff-chaff' in March is an early sign of spring.",
    feeder: false,
    attract: "Trees, large shrubs and insect-rich foliage will do more than a feeder. They do not take sunflower hearts. Leave low cover uncut from April, and listen for the two-note song from March.",
    sources: [
      { label: "RSPB", href: "https://www.rspb.org.uk/birds-and-wildlife/chiffchaff" },
      { label: "BTO BirdFacts", href: "https://www.bto.org/understanding-birds/birdfacts/chiffchaff" },
    ],
    related: ["willow-warbler", "blackcap", "goldcrest"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "The RSPB describes the diet as insects, including flies, aphids and caterpillars, picked from trees or snapped up in flight. They do not use a seed feeder. They nest low down, often in bushes and shrubs as well as on the ground, from April to July.",
    faqs: [
      {
        q: "How do I tell a chiffchaff from a willow warbler?",
        a: "The RSPB's usual marks are the song, the legs and the eye stripe. A chiffchaff repeats 'chiff-chaff', usually has darker legs, and has a paler, less distinct eye stripe. A willow warbler has paler legs, a more distinct yellow eye stripe, and a different, descending song. The two also have a side-by-side comparison on this site.",
      },
      {
        q: "Will a chiffchaff use a bird feeder?",
        a: "No. The RSPB diet is insects, taken from trees or in flight. A seed feeder will not bring one in.",
      },
    ],
  },
  {
    slug: "willow-warbler",
    name: "Willow warbler",
    summary: "A small, grey-green summer warbler, very like a chiffchaff, told apart mainly by its descending song and paler legs.",
    recognise:
      "A small warbler with a grey-green back, pale underparts, a yellow tinge to the chest and throat, and a pale stripe above the eye, according to the RSPB. It is easily confused with the chiffchaff. The RSPB notes paler legs and a longer, more yellow eye stripe, and, most reliably, a different song: a waterfall of notes that starts high and descends, rather than a repeated 'chiff-chaff'. The willow warbler is on the UK Amber List, according to the RSPB.",
    food: "They feed among trees and shrubs and do not use a seed feeder. This page does not add a prey list beyond what the RSPB currently publishes on the species page; the useful offer is insect-rich cover, not mixed seed.",
    nesting:
      "They are summer visitors and breed in the UK in spring and summer. The BTO notes that the song can be heard from mid-April. They do not use a hole-fronted nest box. Leave low cover and undergrowth uncut while warblers are nesting. By late September most have left for their wintering grounds, according to the RSPB, so a late-autumn leaf warbler is much more likely to be a chiffchaff.",
    feeder: false,
    attract: "You cannot stock a feeder for them. Trees, shrubs and uncut low cover in spring and summer are the useful offer. Listen from mid-April for the descending song.",
    sources: [
      { label: "RSPB", href: "https://www.rspb.org.uk/birds-and-wildlife/willow-warbler" },
      { label: "RSPB: Sounds of Woodlands", href: "https://www.rspb.org.uk/birds-and-wildlife/sounds-of-spring/sounds-of-woodlands" },
      { label: "BTO BirdFacts", href: "https://www.bto.org/understanding-birds/birdfacts/willow-warbler" },
      { label: "RSPB: migration special", href: "https://www.rspb.org.uk/birds-and-wildlife/the-year-in-nature/the-year-in-nature-migration-special" },
    ],
    related: ["chiffchaff", "blackcap", "goldcrest"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Willow warblers are summer visitors that breed in the UK in spring and summer. They feed among trees and shrubs and do not use a seed feeder. They do not use a hole-fronted nest box; leave low cover uncut while they are nesting. By late September most have left, according to the RSPB.",
    faqs: [
      {
        q: "If I only hear the bird, how do I tell it from a chiffchaff?",
        a: "The RSPB describes the willow warbler's song as a waterfall of notes that starts high and descends, with a final flourish. A chiffchaff repeats a short 'chiff-chaff' phrase. Song is the most reliable check when you cannot see the legs or the eye stripe.",
      },
      {
        q: "When do willow warblers arrive and leave?",
        a: "They are summer visitors. The BTO notes that the song can be heard from mid-April. The RSPB notes that by late September most have left for their wintering grounds in Africa, so a leaf warbler later than that is much more likely to be a chiffchaff.",
      },
    ],
  },
  {
    slug: "rook",
    name: "Rook",
    summary: "A sociable countryside crow with a bare, pale face at the base of the bill, usually seen in flocks rather than alone.",
    recognise:
      "A large, black crow. The RSPB's marks for an adult are a pale greyish-white face and bill base, a thinner, pointier bill than a carrion crow, a peaked head, and a slightly dishevelled look, with feathered 'pantaloons' on the legs. In bright light the plumage can show a purple sheen, and the tail can look slightly wedge-shaped in flight. Young rooks have an all-black bill and can look more like crows. You are not likely to see one on its own: they feed, roost and nest in flocks, often with jackdaws in winter.",
    food: "The RSPB describes rooks as opportunistic, with a broad diet including insects, seeds, small birds and eggs, and small mammals. They also bury food and return to it later. They are most common in the countryside, around farmland and rural villages, though they will come into towns if the habitat suits them. They are less a hanging-feeder bird than a bird of fields and lawns.",
    nesting:
      "They nest communally in the tops of mature trees. These rookeries can be used for years, and the messy nests are often visible in bare branches in winter. The RSPB notes that they are early nesters, and that from February they can be seen carrying sticks back to repair the nests. A small tit box is the wrong size. The rook is on the UK Amber List, according to the RSPB and the BTO.",
    feeder: false,
    attract: "A rook is a bird of fields, mature trees and, sometimes, a large lawn or a village green, more than of a hanging feeder. If they already use the area, they will find their own food. Leave a rookery in a tall tree alone.",
    sources: [
      { label: "RSPB", href: "https://www.rspb.org.uk/birds-and-wildlife/rook" },
      { label: "BTO BirdFacts", href: "https://www.bto.org/understanding-birds/birdfacts/rook" },
    ],
    related: ["carrion-crow", "jackdaw", "magpie"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "The RSPB describes rooks as opportunistic, with a broad diet including insects, seeds, small birds and eggs, and small mammals, and they also bury food. They nest communally in the tops of mature trees, and they are early nesters, often carrying sticks from February. The species is on the UK Amber List, according to the RSPB and the BTO.",
    faqs: [
      {
        q: "How do I tell a rook from a carrion crow?",
        a: "An adult rook has a bare, pale grey face at the base of the bill, a thinner pointier bill, and is usually in a flock. A carrion crow has an all-black, feathered face, a heavier blunt bill, and is typically alone or in a pair. Young rooks can still have a feathered face, which is why a single bird can be tricky. There is a side-by-side page with the jackdaw as well.",
      },
      {
        q: "Why are there so many messy nests in that clump of trees?",
        a: "That is a rookery. The RSPB notes that rooks nest communally in the tops of mature trees, and that a rookery can be used for years. The nests are often obvious in winter, when the branches are bare.",
      },
    ],
  },
  {
    slug: "carrion-crow",
    name: "Carrion crow",
    summary: "A large, all-black crow, usually seen alone or in a pair, that will visit gardens for food once it has decided the place is safe.",
    recognise:
      "A big, heavy, all-black crow with a large, blunt black bill and glossy plumage. Males, females and juveniles look similar. The RSPB's usual contrast with a rook is the feathered face, with no pale bare patch at the base of the bill, and the habit of being alone or in a pair rather than in a large feeding flock. Jackdaws are smaller, with a pale eye and a grey nape. In Ireland, the Isle of Man, and northern and western Scotland, the hooded crow is the usual crow: a grey body with a black head and wings.",
    food: "The RSPB describes a broad, opportunistic diet: scraps, seeds and fruit, carrion, and eggs and young birds. They will visit garden feeders, often nervously at first, then repeatedly once they have learned it is safe. They pick up food under a feeder more readily than they cling to a small hanging tube. The RSPB's current advice is not to use bird tables or put scraps on the ground. Follow the same seasonal rule as for other seed-eaters if you offer seed: from 1 November to 30 April.",
    nesting:
      "They build a stick nest in a variety of places, including trees, buildings, cliffs and pylons, and they tend to be more secretive about the nest than rooks or magpies, according to the RSPB. They do not use a small tit box. A crow on the lawn in winter is feeding, not nesting.",
    feeder: true,
    attract: "If they already use the area, a garden feeder can bring them in, though they are often cautious at first. Do not put leftovers out for them; the RSPB advises against scattering food other than small amounts of mealworms on the ground. They are not a reason to stop feeding smaller birds; a hanging feeder still suits tits and finches. In much of Scotland and in Ireland you are more likely to see a hooded crow.",
    sources: [
      { label: "RSPB", href: "https://www.rspb.org.uk/birds-and-wildlife/carrion-crow" },
      { label: "BTO BirdFacts", href: "https://www.bto.org/understanding-birds/birdfacts/carrion-crow" },
    ],
    related: ["rook", "jackdaw", "magpie"],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "The RSPB describes a broad, opportunistic diet: scraps, seeds and fruit, carrion, and eggs and young birds. They will visit garden feeders, and they pick up food under a feeder more readily than they cling to a small hanging tube. They build a stick nest in a tree, on a building, or in a similar site, and they tend to be more secretive about the nest than rooks or magpies.",
    faqs: [
      {
        q: "Will a carrion crow use a bird feeder?",
        a: "Yes, according to the RSPB. They may be cautious at first, then return once they have learned it is safe. They usually pick up what falls rather than use the feeder itself. A hanging tube still suits smaller birds, and the RSPB now advises against bird tables.",
      },
      {
        q: "Is the grey-and-black crow in Scotland or Ireland a carrion crow?",
        a: "Usually not. The RSPB treats the hooded crow as a separate species: a grey body with a black head and wings, and the usual crow in Ireland, the Isle of Man, and northern and western Scotland. The two sometimes interbreed where their ranges meet.",
      },
    ],
  },

];

const seen = new Set<string>();
for (const bird of birds) {
  if (seen.has(bird.slug)) throw new Error(`Duplicate bird: ${bird.slug}`);
  seen.add(bird.slug);
  if (bird.faqs.length < 2) throw new Error(`${bird.slug} needs two questions`);
  for (const related of bird.related) {
    if (related === bird.slug) throw new Error(`${bird.slug} lists itself as related`);
  }
}
for (const slug of birdSlugs) {
  if (!seen.has(slug)) throw new Error(`Missing bird page for ${slug}`);
}
if (birds.length !== birdSlugs.length) {
  throw new Error(`Expected ${birdSlugs.length} birds, found ${birds.length}`);
}

export function getBird(slug: string): Bird | undefined {
  return birds.find((bird) => bird.slug === slug);
}

export function relatedBirds(bird: Bird): Bird[] {
  return bird.related
    .map((slug) => getBird(slug))
    .filter((item): item is Bird => Boolean(item));
}

/** Search title, kept short so it still fits the layout suffix. */
export function birdSearchTitle(bird: Bird): string {
  switch (bird.slug) {
    case "robin":
      return "What do robins eat in the UK";
    case "bullfinch":
      return "What do bullfinches eat in the UK";
    case "wren":
      return "What do wrens eat in the UK";
    case "dunnock":
      return "What do dunnocks eat in the UK";
    case "song-thrush":
      return "What do song thrushes eat";
    case "blackbird":
      return "What do blackbirds eat in the UK";
    case "magpie":
      return "What to feed magpies in the UK";
    case "siskin":
      return "What do siskins eat in the UK";
    case "house-sparrow":
      return "What do house sparrows eat";
    default:
      return `What to feed a ${bird.name.toLowerCase()}`;
  }
}

export function birdSearchDescription(bird: Bird): string {
  switch (bird.slug) {
    case "robin":
      return "Robins in a UK garden take mealworms most readily, offered in a hanging feeder. How to recognise one, whether they use feeders, and where they nest.";
    case "bullfinch":
      return "Bullfinches in a UK garden take sunflower hearts, seeds, buds and fruit stones. How to recognise one, what to feed, and what to do if they eat fruit buds.";
    case "wren":
      return "Wrens in a UK garden live on insects and spiders in hedges and leaf litter, including in winter. They rarely use a seed feeder. How to recognise one.";
    case "dunnock":
      return "Dunnocks, also called hedge sparrows, take insects, small seeds and a few soaked mealworms on the ground. How to tell one from a wren or a house sparrow.";
    case "house-sparrow":
      return "House sparrows in a UK garden take sunflower hearts and mixed seed, in hanging feeders. How to recognise one and where it nests.";
    case "blackbird":
      return "Blackbirds are ground feeders that eat worms, insects, berries and fruit. How to feed them in a UK garden in winter: mealworms, apples and what to avoid.";
    case "magpie":
      return "What to feed magpies in a UK garden: small amounts of mealworms or suet, foods to avoid such as bread, and what magpies eat in winter.";
    default:
      return `What to feed a ${bird.name.toLowerCase()} in a UK garden, plus how to recognise one and where it nests.`;
  }
}
