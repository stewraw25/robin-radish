import {
  crops,
  formatMonthList,
  getCrop,
  type Crop,
  type SeasonWindow,
} from "@/lib/crops";

export type CropCare = {
  position: string;
  spacing: string;
  care: string;
  /** Optional extra section, used when a crop needs a direct "how often to water" answer. */
  watering?: string[];
  problems: string[];
  quickAnswer?: string;
  lastReviewed?: string;
  sections?: { heading: string; paragraphs: string[] }[];
  sources?: { label: string; href: string }[];
};

const care: Record<string, CropCare> = {
  "broad-beans": {
    position: "An open spot in sun. Tall plants appreciate a bit of shelter from the strongest wind.",
    spacing: "About 20 cm apart in a double row. Leave roughly 60 cm between one double row and the next so you can get between them.",
    care: "Sow about 5 cm deep. Put canes and string in before tall plants flop. Pinch out the soft tips once the first pods have set. That also makes blackfly less interested.",
    problems: [
      "Blackfly gather on the soft tips.",
      "Chocolate spot shows as brown marks on the leaves in a damp spell.",
      "Mice take ungerminated seed, and a hard frost can blacken an autumn sowing in a cold garden.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Sow broad beans indoors in February to March, and sow them outdoors in February to April, October to November in the south, and March to May, October in the north. The harvest window is June to August in the south, and July to September in the north. Hardy types can be sown in autumn in milder gardens, or in pots under cover. In the north, spring sowing is the more reliable outdoor crop. South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than these ranges.",
    sources: [
      { label: "RHS: How to grow broad beans", href: "https://www.rhs.org.uk/vegetables/broad-beans/grow-your-own" },
    ],
  },
  peas: {
    position: "Sun, and soil that is not waterlogged. Most types need something to climb.",
    spacing: "About 5 cm apart along a shallow drill, or in a double row with netting between the rows.",
    care: "Sow about 4 cm deep. Keep the soil damp once the plants flower, and pick pods before the peas turn floury.",
    problems: [
      "Mice and pigeons take seed and seedlings.",
      "Pea moth maggots turn up inside summer pods.",
      "Mildew is common late in the season if the plants are dry.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Sow peas indoors in February to March, and sow them outdoors in March to June, October to November in the south, and April to June in the north. The harvest window is May to September in the south, and June to September in the north. Autumn sowing is for hardy types in a mild garden, ideally under a cloche. Give them something to climb. South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than these ranges.",
    sources: [
      { label: "RHS: How to grow peas", href: "https://www.rhs.org.uk/vegetables/peas/grow-your-own" },
    ],
  },
  "french-beans": {
    position: "Full sun and shelter. Frost kills them.",
    spacing: "Dwarf plants about 15 cm apart, in rows about 45 cm apart. Climbing plants need a cane each, set before you sow.",
    care: "Sow about 4 cm deep once the soil is warm, or start them in pots. Water in a dry spell once they flower, and pick often so they keep cropping.",
    problems: [
      "A late frost cuts them down.",
      "Slugs graze young plants.",
      "Halo blight and other leaf spots spread in wet weather. Do not save seed from plants with spotted leaves.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Sow french beans indoors in April to May, and sow them outdoors in May to July in the south, and June to July in the north, and plant in May to June in the south, and June in the north. The harvest window is July to September in the south, and August to September in the north. Frost tender. Wait until the nights have warmed before sowing or planting outside. South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than these ranges.",
    sources: [
      { label: "RHS: How to grow French beans", href: "https://www.rhs.org.uk/vegetables/french-beans/grow-your-own" },
    ],
  },
  "runner-beans": {
    position: "Sun, rich moist soil, and the supports in place before you sow or plant.",
    spacing: "About 15 cm apart along a double row of canes, or several seeds to a wigwam.",
    care: "Sow about 5 cm deep, after the last frost outdoors. Water the roots in dry weather, and especially once flowering starts, or the flowers drop without setting pods. Pick pods at about 20 to 25 cm, every two or three days, before they turn stringy.",
    watering: [
      "Runner beans need moist soil at the roots, especially once they are in flower. Dry roots are a common reason flowers drop without setting pods.",
      "There is no single interval. Feel the soil. If it is still damp, leave it. If it has started to dry out, water the root zone thoroughly. A mulch helps hold moisture in a dry spell.",
    ],
    problems: [
      "Flowers fail to set in hot, dry weather.",
      "Blackfly colonise the tips.",
      "Frost kills spring plants that go out too early, and slugs take them while they are small.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Runner beans are frost-tender. In this list, sow indoors in April or May, or outdoors in May and June in the south and in June in the north, once the soil has warmed. Put the canes up first. Water the roots in dry weather, especially once they flower, and pick pods at about 20 to 25 cm every two or three days, from mid-summer into early autumn, or the plants stop producing.",
    sections: [
      {
        heading: "After the last frost, with the supports already up",
        paragraphs: [
          "The RHS treats runner beans as a tender crop. Sow indoors from mid-April, and only sow or plant outdoors once the soil has warmed, often mid-May in a milder garden and early June further north. This site's month table follows that pattern: indoor sowing in April and May in both regions, outdoor sowing and planting in May and June in the south, and in June in the north. Put the wigwam or double row of canes in before you sow or plant, about 15 cm between plants, and sow about 5 cm deep.",
          "A late frost will blacken young plants. Harden indoor-raised plants off, and wait rather than gambling on a warm April week.",
        ],
      },
      {
        heading: "Water at flowering, and keep picking",
        paragraphs: [
          "The RHS says to water regularly, especially once the plants are flowering, so the flowers set rather than drop. In a hot, dry spell that is the usual cause of a row full of blossom and no pods. Blackfly on the tips is the other common check.",
          "Pick often. Pods are at their best at about 20 to 25 cm, and the RHS advice is to harvest every two or three days. If pods are left to swell and turn stringy, the plant stops making new ones. In this list the harvest runs from July to October in the south, and from August to October in the north, which matches a mid-summer to early-autumn crop.",
        ],
      },
    ],
    sources: [
      { label: "RHS: How to grow runner beans", href: "https://www.rhs.org.uk/vegetables/runner-beans/grow-your-own" },
    ],
  },
  carrots: {
    position: "Open sun and a fine soil without fresh manure, so the roots can grow straight.",
    spacing: "Sow thinly and thin to about 5 to 8 cm. Rows about 20 to 30 cm apart.",
    care: "Keep the seedbed damp until they germinate. Cover the row with insect mesh. Thin in the evening, when carrot fly is less active, and take the thinnings away.",
    problems: [
      "Carrot fly maggots tunnel the roots.",
      "Stones and fresh manure make roots fork.",
      "A drought followed by heavy rain makes roots split.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Sow carrots outdoors in March to July in the south, and April to June in the north. The harvest window is June to October in the south, and July to October in the north. Sow thinly in fine soil and thin the seedlings. Cover the row to keep carrot fly off. South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than these ranges.",
    sources: [
      { label: "RHS: How to grow carrots", href: "https://www.rhs.org.uk/vegetables/carrots/grow-your-own" },
    ],
  },
  beetroot: {
    position: "Sun, in soil that holds some moisture.",
    spacing: "Thin to about 10 cm. One seed cluster often gives several seedlings. Rows about 30 cm apart.",
    care: "Sow about 2 cm deep. Water in dry spells so the roots stay tender. Pull them from about golf-ball size up to a tennis ball.",
    problems: [
      "They bolt if a cold early sowing is followed by dry weather.",
      "Roots turn woody if they are left too long or kept short of water.",
      "Leaf miner leaves pale tunnels in the foliage.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Sow beetroot outdoors in March to July in the south, and April to July in the north. The harvest window is June to October in the south, and July to October in the north. Each seed cluster can give several seedlings. Thin them if you want full-sized roots. South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than these ranges.",
    sources: [
      { label: "RHS: How to grow beetroot", href: "https://www.rhs.org.uk/vegetables/beetroot/grow-your-own" },
    ],
  },
  parsnips: {
    position: "Sun and deep soil. Do not sow into freshly manured ground.",
    spacing: "Thin to about 15 cm, in rows about 30 cm apart.",
    care: "Use fresh seed and sow about 1 to 2 cm deep. Old seed germinates poorly, and they are slow. Mark the row. Leave the roots in the ground and lift them as you need them.",
    problems: [
      "Old seed fails to come up.",
      "Canker shows as orange-brown rot on the shoulder, worse on damaged roots.",
      "Stony ground makes the roots fork.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Sow parsnips outdoors in March to May in the south, and April to May in the north. The harvest window is October to February. Sow fresh seed. Roots can stay in the ground and are often sweeter after a frost. Mark the row before the tops die back. South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than these ranges.",
    sources: [
      { label: "RHS: How to grow parsnips", href: "https://www.rhs.org.uk/vegetables/parsnips/grow-your-own" },
    ],
  },
  radishes: {
    position: "Sun or light shade, in soil that does not dry out.",
    spacing: "About 2 to 3 cm apart, in rows about 15 cm apart.",
    care: "Sow a short row every couple of weeks rather than one long row. Salad types are often ready in about four weeks, at around 2.5 cm. Pull them while they are still small, and keep the moisture steady so the roots stay mild. Winter types are a later, slower sowing.",
    watering: [
      "Keep the moisture steady. Dry soil, or a drought followed by a soaking, is a common reason salad radishes turn woody and very hot.",
      "There is no single interval. Feel the soil. If it is still damp, leave it. If it has started to dry out, water the root zone thoroughly. Newly sown seed should stay just moist until it germinates.",
    ],
    problems: [
      "Roots turn woody and very hot if they are left, or grown dry.",
      "Flea beetle makes small holes in the leaves.",
      "Slugs graze the seedlings.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Salad radishes are a quick crop, often ready in about four weeks at around 2.5 cm. Sow a short row every couple of weeks, in soil that stays evenly moist. In this list, sow outdoors from March to September in the south, and from April to August in the north. Avoid the hottest, driest mid-summer weeks if you can, or the roots turn woody and hot. Winter radishes are a later, slower type, usually sown in July or August.",
    sections: [
      {
        heading: "Short rows, often, and even moisture",
        paragraphs: [
          "The RHS treats salad radishes as a fast crop: many are ready in about four weeks, at roughly 2.5 cm across. Sow a short row every couple of weeks rather than one long row, about 2 to 3 cm apart, in rows about 15 cm apart. In this list, outdoor sowing runs from March to September in the south and from April to August in the north. The official advice is to sow in spring and early summer, and again in late summer, and to avoid the hottest, driest mid-summer stretch if you can, because heat and drought make the roots woody and very hot.",
          "Keep the moisture steady from sowing onwards. There is no single watering interval: feel the soil, and water the root zone if it has started to dry out. Flea beetle makes small holes in the leaves; a cover of fine mesh from sowing helps. Pull the roots while they are still small, rather than leaving them to stand.",
        ],
      },
      {
        heading: "Winter radishes are a different sowing",
        paragraphs: [
          "Winter, or storage, radishes are larger and slower than the salad types. The RHS sows them in July and August for a later crop. They are not a four-week catch crop, and they need more space. If the packet says winter or Chinese radish, treat it as that later sowing, not as a March salad row.",
        ],
      },
    ],
    sources: [
      { label: "RHS: How to grow radishes", href: "https://www.rhs.org.uk/vegetables/radishes/grow-your-own" },
    ],
  },
  lettuce: {
    position: "Sun, with some shade in high summer so the plants are less inclined to bolt.",
    spacing: "About 20 to 30 cm for hearting types. Loose-leaf plants can sit closer if you pick leaves rather than a whole head.",
    care: "Sow little and often, and barely cover the seed. In hot weather they run to seed, so give summer sowings some shade and keep the moisture steady. Pick in the cool of the morning.",
    watering: [
      "There is no single interval that suits every lettuce plant in the UK. How often you water depends on the weather, the soil, and whether the plant is in a bed or a pot.",
      "Feel the soil a finger's depth down, not just the surface. If it is damp, leave it. If it is dry, water thoroughly so the root zone is wet, then let the extra drain. A light daily sprinkle that wets only the surface is less use, and wet leaves in the evening can sit damp overnight.",
      "In a cool, dull week, lettuce in a mulched bed that was soaked by rain may need no extra water. In a hot, dry spell, or in a pot, grow-bag or window box, check every day. A pot on a sunny patio in July often needs water once a day, and sometimes more. The same variety in open ground after rain may need none for several days.",
      "Newly sown seed should stay just moist until it germinates. Do not let the surface crust and crack, and do not leave the tray standing in a puddle.",
      "Uneven watering, bone dry then a sudden flood, is a common cause of tip burn on the leaf edges. Try to keep the moisture steady rather than making up for a missed week with a soaking.",
    ],
    problems: [
      "Slugs and snails shred seedlings.",
      "Bolting is the usual summer failure.",
      "Tip burn follows uneven watering, and downy mildew shows in a cool, damp spell.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Sow lettuce little and often, barely covering the seed. In this list, sow outdoors from March to August in the south, and from April to July in the north, and start earlier indoors from February. Give summer sowings some shade and keep the moisture steady, or the plants bolt. Loose-leaf types can be picked a few leaves at a time; hearting types need about 20 to 30 cm. Harvest in the cool of the morning.",
    sections: [
      {
        heading: "Little and often, not one big sowing",
        paragraphs: [
          "The RHS advice is to sow a short row regularly rather than a long row once, so you have leaves over a long season instead of a glut that all bolts together. In this list, outdoor sowing runs from March to August in the south and from April to July in the north. Indoor sowing in February, March and September covers an early start and a late batch. Barely cover the seed, and keep the surface just moist until it germinates.",
          "Loose-leaf varieties can sit closer and be picked a few leaves at a time. Hearting types need about 20 to 30 cm, and you cut the whole head. Both need slug protection as seedlings.",
        ],
      },
      {
        heading: "Shade, water and a morning harvest in hot weather",
        paragraphs: [
          "Heat and dry soil are the usual reasons lettuce runs to seed. The RHS advice is to give summer plants some shade and to keep watering even. There is no single interval: feel the soil, and water the root zone thoroughly if it is dry. A pot in July may need checking every day; a mulched bed after rain may need nothing for several days. Swings from bone dry to sodden are a common cause of tip burn on the leaf edges.",
          "Pick in the cool of the morning, when the leaves are still crisp. In this list the harvest runs from May to October in the south, and from June to September in the north.",
        ],
      },
    ],
    sources: [
      { label: "RHS: How to grow lettuce", href: "https://www.rhs.org.uk/vegetables/lettuce/grow-your-own" },
    ],
  },
  spinach: {
    position: "Sun or light shade, with enough moisture that the plants do not stall.",
    spacing: "Thin to about 10 to 15 cm.",
    care: "The useful sowings are spring and late summer. It bolts in hot, dry weather. Pick outer leaves and leave the centre.",
    problems: [
      "Bolting in a heatwave.",
      "Downy mildew on crowded, damp leaves.",
      "Slugs on the seedlings.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Sow spinach outdoors in March to May, August to September in the south, and April to May, August in the north. The harvest window is May to July, September to November in the south, and June to July, September to October in the north. Spring and late-summer sowings are the usual windows. It bolts if it is hot and dry. South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than these ranges.",
    sources: [
      { label: "RHS: How to grow spinach", href: "https://www.rhs.org.uk/vegetables/spinach/grow-your-own" },
    ],
  },
  kale: {
    position: "Sun or light shade, in firm soil.",
    spacing: "About 45 cm each way once they are planted out.",
    care: "Sow in a row and transplant sturdy plants. Net them against pigeons. Pick leaves a few at a time and leave the growing point.",
    problems: [
      "Pigeons strip the leaves.",
      "Cabbage white caterpillars and whitefly use the undersides.",
      "Clubroot builds up if brassicas stay in the same soil for years.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Sow kale outdoors in April to June in the south, and April to May in the north, and plant in June to July. The harvest window is September to March in the south, and October to March in the north. Pick leaves a few at a time. Net the plants if pigeons are stripping them. South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than these ranges.",
    sources: [
      { label: "RHS: How to grow kale", href: "https://www.rhs.org.uk/vegetables/kale/grow-your-own" },
    ],
  },
  "summer-cabbage": {
    position: "Sun and firm soil.",
    spacing: "About 30 to 45 cm each way, wider if you want a large heart.",
    care: "Transplant and firm the soil around the stem. Water until the plants are established. Net them against pigeons and caterpillars.",
    problems: [
      "Clubroot and cabbage root fly affect the roots.",
      "Caterpillars and pigeons eat the leaves.",
      "Hearts split if a dry spell is followed by heavy rain.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Sow summer cabbage indoors in February to April in the south, and March to April in the north, and sow them outdoors in March to April in the south, and April in the north, and plant in April to June in the south, and May to June in the north. The harvest window is June to October in the south, and July to October in the north. This row is for summer and autumn cabbage, not the spring hearts sown the previous summer. Firm the soil when you plant. South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than these ranges.",
    sources: [
      { label: "RHS: How to grow cabbages", href: "https://www.rhs.org.uk/vegetables/cabbages/grow-your-own" },
    ],
  },
  "brussels-sprouts": {
    position: "Sun and firm, well-drained ground. They occupy the space from early summer until winter.",
    spacing: "About 60 cm each way.",
    care: "Transplant deeply and firm the plants well. Loose soil gives loose, open sprouts. Pick from the bottom of the stem upwards, and net against pigeons.",
    watering: [
      "Water young plants regularly, and do not let the soil dry out while they establish. Once they are growing strongly, they mainly need water in dry weather or on very free-draining soil.",
      "There is no single interval. Feel the soil. If it is still damp, leave it. If it has started to dry out, water the root zone thoroughly. A mulch of well-rotted compost or manure around the plants helps hold moisture.",
    ],
    problems: [
      "Blown, loose sprouts on soft growth or loose soil.",
      "Pigeons and caterpillars.",
      "Clubroot, and aphids in the growing points.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Brussels sprouts need a long season and firm ground. In this list, sow indoors in March, or outdoors in March and April in the south and in April in the north, then plant in May or June, about 60 cm each way. Water young plants regularly; once they are established, water mainly in dry weather. Harvest from October to February, picking from the bottom of the stem upwards, and net against pigeons.",
    sections: [
      {
        heading: "A long-season crop on firm ground",
        paragraphs: [
          "The RHS grows Brussels sprouts as a crop that stands into winter, and this list follows that long season: plants go in during late spring and occupy the bed until the last sprouts are picked in February. Firm the soil and the roots at planting. Loose, recently dug ground is a common reason sprouts stay open and leafy rather than tight.",
          "A plant can grow tall. Stake it if the site is exposed, and net against pigeons and caterpillars from the start, not after the first holes appear. Clubroot is a risk because this is a brassica: rotate it, and do not plant into ground that has already grown a sick cabbage family crop.",
        ],
      },
      {
        heading: "Harvest from the bottom up",
        paragraphs: [
          "Pick the lowest, firm sprouts first and work up the stem, so the plant keeps producing higher up. In this list the harvest window is October to February in both regions. Leave blown, loose sprouts, and keep picking regularly once they reach a usable size rather than waiting for the whole stem to finish at once.",
        ],
      },
    ],
    sources: [
      { label: "RHS: How to grow Brussels sprouts", href: "https://www.rhs.org.uk/vegetables/brussels-sprouts/grow-your-own" },
    ],
  },
  leeks: {
    position: "Sun, in soil with organic matter that is not waterlogged.",
    spacing: "About 15 cm apart, in rows about 30 cm apart.",
    care: "Transplant when the seedlings are about pencil thick. Make a hole, drop the leek in, and water it in rather than firming the soil hard around the stem.",
    problems: [
      "Leek moth caterpillars mine the leaves and the stem.",
      "Rust shows as orange pustules. It looks worse than it usually is.",
      "White rot can persist in soil that has already grown sick alliums.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Sow leeks indoors in January to March in the south, and February to March in the north, and sow them outdoors in March to April, and plant in May to July in the south, and June to July in the north. The harvest window is September to March. Transplant when the seedlings are about pencil thickness, into holes watered in rather than firmed hard. South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than these ranges.",
    sources: [
      { label: "RHS: How to grow leeks", href: "https://www.rhs.org.uk/vegetables/leeks/grow-your-own" },
    ],
  },
  onions: {
    position: "Sun and firm, well-drained soil.",
    spacing: "About 10 cm apart, in rows about 25 cm apart.",
    care: "An early sowing needs a bright place or the seedlings stretch. Harden the plants off before they go outside. Ease off watering once the tops fall, and dry the bulbs before you store them.",
    problems: [
      "White rot, a fluffy rot at the base, stays in the soil for years.",
      "Downy mildew in a cool, damp summer.",
      "Neck rot in store if the bulbs were damp when they were dried.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Sow onions from seed indoors in January to March in the south, and February to March in the north, and plant in April in the south, and April to May in the north. The harvest window is August. Early indoor sowing needs a bright place or the seedlings stretch. Harvest when the tops fall over and the skins have dried. South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than these ranges.",
    sources: [
      { label: "RHS: How to grow onions", href: "https://www.rhs.org.uk/vegetables/onions/grow-your-own" },
    ],
  },
  "onion-sets": {
    position: "Sun, in the same sort of firm, drained soil you would use for onions from seed. The RHS wants a warm, sunny, free-draining site, and says onions also grow in a large container, at least 45 cm wide and deep, if the ground is too damp.",
    spacing: "About 10 cm apart, in rows about 25 cm apart, with the tip just showing. The RHS range is 10 to 15 cm in the row, 20 to 30 cm between rows; wider spacing gives larger bulbs.",
    care: "Plant sets sold for planting, with the pointed tip just showing, about 2 cm deep, and water them in. Net the bed, or use biodegradable fleece, until the sets have rooted, or birds tug them out. Overwintering or Japanese sets are the autumn planting, and they suit milder, well-drained gardens. Heat-treated sets, sold for spring, greatly reduce the risk of bolting. Keep the row weeded by hand so you do not nick the bulbs. If a flower stem appears, pinch it out; a bolted bulb will not store well.",
    watering: [
      "The RHS says to water in a long dry spell, especially early on while the roots are forming, and to stop once the bulbs have swollen in mid-summer. Watering a spring-planted crop after mid-summer can mean the bulbs store less well. Try not to wet the leaves, which can encourage fungal disease.",
    ],
    problems: [
      "Birds pull newly planted sets.",
      "White rot and downy mildew, as with onions from seed, especially in damp ground or poor store conditions.",
      "Bolting, especially after a check to growth or a cold spell in spring. Heat-treated sets reduce the risk.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Plant spring onion sets in March or April. In milder southern gardens, overwintering or Japanese sets go in during September and October, for an earlier crop in June or July. Push each set in so the tip just shows, about 10 cm apart, and net the bed until they root. Avoid autumn planting on heavy, wet soil, or the sets can rot. Northern planting in this list is spring only.",
    sections: [
      {
        heading: "Autumn or spring?",
        paragraphs: [
          "The RHS grows onions from sets in spring, and sometimes in autumn. The autumn planting is a limited range, usually sold as overwintering or Japanese onions, for an earlier crop. In this site's list, those sets go in during September and October in milder gardens in the south. Northern planting is spring only: March and April, the same window as spring sets in the south.",
          "The RHS says to avoid autumn planting if the soil is heavy and stays wet in winter, because the sets are likely to rot. In that case you can start sets in modules in a cool, bright place and plant them out in spring, which still gives them a head start. A large container, at least 45 cm wide and deep, in a sunny spot, is another option on damp ground.",
        ],
      },
      {
        heading: "Harvest and storage",
        paragraphs: [
          "The RHS says autumn-planted sets are ready in June and July, and spring-planted sets from July to October. Yellowing, toppling foliage is the sign they are maturing. Harvest before the leaves die down completely, and lift carefully so the bulbs are not bruised. The RHS no longer recommends bending the tops over or lifting the bulbs to break the roots.",
          "Dry them for about two weeks in sun on a rack, or in a greenhouse or shed if the weather is damp, until the skins are papery. Store in a single layer in trays or nets, or plaited and hung, in a light, cool, dry, airy place — not in the dark, which encourages sprouting. The RHS says autumn-planted onions will keep until early winter; spring-planted or seed-raised onions can last until well into the following spring.",
        ],
      },
    ],
    sources: [
      { label: "RHS: How to grow onions", href: "https://www.rhs.org.uk/vegetables/onions/grow-your-own" },
    ],
  },
  garlic: {
    position: "Sun and well-drained soil. Wet winter ground rots the cloves and can bring disease. If the ground stays heavy and wet, the RHS says to start cloves in modules in autumn and plant them out in spring, or to grow them in a pot at least 25 cm deep.",
    spacing: "About 15 cm apart, in rows about 30 cm apart. Cover the clove with about 2.5 cm of soil, point upwards, flat end down.",
    care: "Plant cloves sold for planting, not bulbs from a food shop, which the RHS says may be a poor type for the UK climate or carry disease. Most varieties need a cold spell of about one to two months at 0–10°C to form a good bulb, which is why autumn is the usual start. Split the bulb into cloves only when you are ready to plant. Net the row if birds pull the cloves. Keep the bed weeded by hand, water in a dry spell in spring and early summer, and snip off any flower stem. Lift when the leaves yellow, and dry the bulbs.",
    watering: [
      "The RHS says to water in dry spells in spring and early summer to help the bulbs size up, and to stop once the bulbs are large and well formed, because extra water then can lead to rotting. Yellowing leaves are the sign they have reached that stage. Try not to wet the foliage.",
    ],
    problems: [
      "White rot and rust.",
      "Cloves rotting in wet soil, especially after an autumn planting on heavy ground.",
      "Small bulbs, or bulbs that do not divide into cloves, if they missed a proper cold spell or went in late.",
      "Split bulbs if they are lifted late, and green cloves if they were planted too shallow.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Autumn is the usual time to plant garlic in the UK, from October, using cloves sold for planting, point up, in workable, well-drained soil. Planting can continue through winter where the ground is not frozen or waterlogged. In the north, January is not in this list; February and March still work if autumn passed you by. Lift when the leaves turn yellow, and dry the bulbs before you store them.",
    sections: [
      {
        heading: "Hardneck or softneck, and supermarket bulbs",
        paragraphs: [
          "The RHS describes two main types. Hardneck varieties have fewer, larger cloves and a stronger flavour, store for about four to six months, and are more likely to send up a flower stem. Softneck varieties have smaller, tighter cloves, store for longer, and are less likely to bolt except in poor conditions. The RHS says an autumn-planted softneck can keep well into the following winter, and a spring-planted one until the middle of the following spring.",
          "Use named cloves sold for planting. The RHS does not recommend planting garlic from a supermarket, because it may be a poor match for the British climate and can introduce disease. Elephant garlic is often sold with garlic, but the RHS says it is more closely related to leeks, with a milder flavour, and is best planted in October.",
        ],
      },
      {
        heading: "Harvest and storage",
        paragraphs: [
          "The RHS says to lift garlic when the leaves have turned yellow, and not to delay, because late-lifted bulbs tend to open and store for less time. Autumn-planted garlic is ready from late spring to early summer; spring-planted garlic from mid-summer to early autumn. Ease the bulbs out with a fork and handle them gently.",
          "Dry them in a single layer in the sun, or in a well-ventilated greenhouse or shed, for two to four weeks, until the foliage is dry and rustling. Then store in a cool, dry place. The RHS says garlic can usually be stored for several months: hardneck types for about four to six months, softneck types for longer, sometimes up to a year.",
        ],
      },
    ],
    sources: [
      { label: "RHS: How to grow garlic", href: "https://www.rhs.org.uk/vegetables/garlic/grow-your-own" },
    ],
  },
  shallots: {
    position: "Sun and well-drained soil. Wet winter ground rots the sets.",
    spacing: "About 15 to 20 cm apart, in rows about 30 cm apart, with the tip just showing. They need more room than onion sets, because each one splits into a cluster.",
    care: "Plant sets sold for planting, not shallots from a food shop, with the tip just showing. Autumn and winter planting is only for well-drained soil; wet ground rots the sets. In the north, February or March is the usual start. Firm the soil around each set, and net the bed until they have rooted, or birds tug them out. Keep the bed weeded. Lift when the leaves yellow, and dry the clusters as you would onions.",
    problems: [
      "Birds pull newly planted sets.",
      "White rot, and rotting in wet or poorly drained soil.",
      "Bolting after a check to growth, and small clusters if the plants were crowded or planted very late.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Plant shallots in November to March in the south, and February to March in the north. The harvest window is July to August. Plant sets, not seed, with the tip just showing, only where the soil crumbles. December and January are for milder, well-drained ground. In the north, wait until February or March. South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than these ranges.",
    sources: [
      { label: "RHS: How to grow shallots", href: "https://www.rhs.org.uk/vegetables/shallots/grow-your-own" },
    ],
  },
  "early-potatoes": {
    position: "Sun, in soil you can draw up around the stems. Earthing up protects early shoots from frost and keeps developing tubers in the dark, so they do not turn green.",
    spacing: "About 30 cm apart, in rows about 60 cm apart, in a trench about 15 cm deep.",
    care: "Buy tubers sold as seed potatoes, not a leftover bag from the kitchen. Stand them in a light, frost-free place to chit before planting. The RHS says chitting is worthwhile with early varieties, to get an earlier crop, and takes four to six weeks. Cover young shoots if a frost is forecast, and earth up the stems as they grow. Lift once the plants flower if you want small new potatoes.",
    problems: [
      "Frost blackens the shoots.",
      "Slugs hole the tubers.",
      "Blight is less often a problem than on maincrops, because earlies are usually up before it spreads, but a wet early summer can still bring it.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Plant early potatoes in March or April in the UK, later in the north, after chitting the tubers in a light, frost-free place. In this list the south window is March and April; the north starts in April. The RHS says chitting is worthwhile for earlies and takes four to six weeks. Earth up the stems, cover shoots if frost is forecast, and lift when the plants flower if you want small new potatoes.",
    sections: [
      {
        heading: "Chitting and when to plant",
        paragraphs: [
          "Earlies are divided into first and second earlies, which are the new-potato types, as opposed to maincrops. The chitting potatoes guide follows the RHS: start first and second earlies in late January in milder areas, and up to early March in colder spots, then plant into workable ground. In this site's list, early potatoes go in during March and April in the south, and in April in the north. Wait if the soil is still frozen or sodden.",
          "Chitting is not compulsory, but the RHS says it is worthwhile for earlies. Stand seed potatoes rose-end up in a light, frost-free place until the sprouts are about two to three centimetres long. The same guide explains why there is no real advantage to chitting maincrops.",
        ],
      },
      {
        heading: "Harvest",
        paragraphs: [
          "In this list the harvest window is June and July in the south, and July and August in the north. Lift once the plants flower if you want small new potatoes, taking a few from the side of the ridge if you want the plant to keep growing. Cover any tubers that have worked to the surface, because light turns them green.",
        ],
      },
    ],
    sources: [
      { label: "RHS: How to grow potatoes", href: "https://www.rhs.org.uk/vegetables/potatoes/grow-your-own" },
    ],
  },
  "maincrop-potatoes": {
    position: "Sun, with room to earth up.",
    spacing: "About 40 cm apart, in rows about 75 cm apart.",
    care: "Earth up the stems as they grow. In a long dry spell, water if you can. Once the tops have died back, lift the crop on a dry day and store the tubers cool and dark.",
    problems: [
      "Blight collapses the tops in warm, wet weather and can rot the tubers.",
      "Slugs, and scab on dry, alkaline soil.",
      "Tubers turn green if light reaches them. Do not eat green potatoes.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Plant maincrop potatoes in April. The harvest window is August to October. Earth up the stems as they grow. Lift for storage once the tops have died back, on a dry day if you can. South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than these ranges.",
    sources: [
      { label: "RHS: How to grow potatoes", href: "https://www.rhs.org.uk/vegetables/potatoes/grow-your-own" },
    ],
  },
  tomatoes: {
    position: "The warmest, most sheltered spot you have. A greenhouse or a sunny wall is easier than an exposed bed.",
    spacing: "About 45 cm apart. Cordon plants need a cane or a string.",
    care: "Sow indoors and do not plant into the open garden until after the last frost. Water steadily. Pinch the side shoots out of cordon types. A dark, sunken patch on the base of a fruit is blossom end rot, linked with uneven watering.",
    problems: [
      "Blight on outdoor plants in a wet late summer.",
      "Blossom end rot when watering swings from dry to flooded.",
      "Cold nights stopping the fruit from setting, and a closed greenhouse overheating on a sunny day.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Sow tomatoes indoors in February to April in the south, and March to April in the north, and plant in May to June in the south, and June in the north. The harvest window is July to October in the south, and August to October in the north. Sow indoors and plant out only after the last frost. Outdoor plants need a warm, sheltered spot. Greenhouse plants can go out earlier into the house, not the garden. South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than these ranges.",
    sources: [
      { label: "RHS: How to grow tomatoes", href: "https://www.rhs.org.uk/vegetables/tomatoes/grow-your-own" },
    ],
  },
  courgettes: {
    position: "Sun, rich soil, and more room than the seedling suggests.",
    spacing: "About 90 cm each way. Two plants are enough for most households.",
    care: "Sow in pots. Seed rots in cold, wet soil. Plant out after the last frost, water the soil rather than the crown, and pick fruits while they are still small. A fruit with a withered end was not pollinated.",
    problems: [
      "Slugs on young plants.",
      "Powdery mildew on the leaves later in the season.",
      "Poor pollination in cold or wet weather, and stem rot if water sits against the crown.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Sow courgettes indoors in April to May, and sow them outdoors in May to June in the south, and June in the north, and plant in May to June in the south, and June in the north. The harvest window is July to October in the south, and August to October in the north. Two plants feed most households. They need sun, rich soil and regular water once they are cropping. South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than these ranges.",
    sources: [
      { label: "RHS: How to grow courgettes", href: "https://www.rhs.org.uk/vegetables/courgettes/grow-your-own" },
    ],
  },
  cucumbers: {
    position: "Warmth. A greenhouse or a cold frame is the usual place. Outdoor varieties still need shelter.",
    spacing: "About 45 cm, with a support if the variety climbs.",
    care: "Sow in pots indoors and do not move plants into a cold house. Keep the compost moist and pick often. Some greenhouse types turn bitter if a bee pollinates the flowers, so follow the note on the packet.",
    problems: [
      "Cold nights.",
      "Powdery mildew.",
      "Red spider mite in a hot, dry greenhouse, and bitter fruit on a stressed plant.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Sow cucumbers indoors in March to May in the south, and April to May in the north, and plant in May to June in the south, and June in the north. The harvest window is July to September. A greenhouse or cold frame is the usual home. Outdoor varieties still need a warm, sheltered spot. South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than these ranges.",
    sources: [
      { label: "RHS: How to grow cucumbers", href: "https://www.rhs.org.uk/vegetables/cucumbers/grow-your-own" },
    ],
  },
  sweetcorn: {
    position: "Full sun. It wants a warm summer.",
    spacing: "About 35 to 45 cm apart in a block, not one long row, so pollen can blow from plant to plant.",
    care: "Sow in deep pots. The roots dislike being disturbed. Plant out after the last frost and water once the cobs are forming. A kernel pierced with a fingernail should leak a milky sap when the cob is ready.",
    problems: [
      "Gaps on the cob if the plants were grown in a single line, or the summer was cold.",
      "Mice taking seed and young cobs.",
      "Frost on plants put out too early.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Sow sweetcorn indoors in April to May, and plant in May to June in the south, and June in the north. The harvest window is August to September. Plant in a block rather than one long row so the wind can pollinate it. It wants a warm summer. South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than these ranges.",
    sources: [
      { label: "RHS: How to grow sweetcorn", href: "https://www.rhs.org.uk/vegetables/sweetcorn/grow-your-own" },
    ],
  },
  chard: {
    position: "Sun or light shade, in soil that does not dry out completely.",
    spacing: "About 30 cm apart.",
    care: "Sow direct and thin. Cut the outer leaves and leave the centre to grow on. Plants often stand into autumn, and longer in a mild garden.",
    problems: [
      "Slugs.",
      "Leaf miner tunnels.",
      "Bolting if the bed is very dry.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Sow chard outdoors in April to July in the south, and May to July in the north. The harvest window is July to November in the south, and August to October in the north. Cut outer leaves and leave the centre to grow on. It often stands into autumn. South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than these ranges.",
    sources: [
      { label: "RHS: How to grow chard", href: "https://www.rhs.org.uk/vegetables/chard/grow-your-own" },
    ],
  },
  "spring-onions": {
    position: "Sun and ordinary vegetable soil.",
    spacing: "Sow thinly, about 1 cm apart, in rows about 15 cm apart. They are not transplanted.",
    care: "Sow a short row every few weeks. Pull them when the stems are about pencil thick.",
    problems: [
      "Onion fly.",
      "White rot if that disease is already in the soil.",
      "Bolting after a cold spell followed by warmth.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Sow spring onions outdoors in March to July in the south, and April to July in the north. The harvest window is May to October in the south, and June to September in the north. Sow little and often. They do not need transplanting. South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than these ranges.",
    sources: [
      { label: "RHS: How to grow salad onions", href: "https://www.rhs.org.uk/vegetables/salad-onions/grow-your-own" },
    ],
  },
  parsley: {
    position: "Sun or light shade, with moisture.",
    spacing: "About 15 to 20 cm apart.",
    care: "Seed is slow and must not dry out. A pot by the door is easy to pick, and a cloche keeps leaves going later into the winter. It is a biennial, so it flowers in its second year.",
    problems: [
      "Slow or failed germination.",
      "Celery leaf miner in the leaves.",
      "Flowering in the second year, which is how the plant grows, not a mistake.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Sow parsley indoors in February to April, and sow them outdoors in March to July in the south, and April to June in the north, and plant in May to June in the south, and June in the north. The harvest window is June to November in the south, and June to October in the north. Seed can be slow to germinate. A cloche or a pot by the door keeps a winter picking going longer. South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than these ranges.",
    sources: [
      { label: "RHS: How to grow parsley", href: "https://www.rhs.org.uk/herbs/parsley/grow-your-own" },
    ],
  },
  coriander: {
    position: "Sun or light shade. Hot, dry weather makes it run to seed.",
    spacing: "Thin to about 5 to 10 cm if you want leaves rather than a thicket.",
    care: "Sow a small patch more than once, including a late-summer sowing for autumn leaves. If it flowers, the green seed is edible too.",
    problems: [
      "Bolting in hot weather.",
      "Aphids on the flower stems.",
      "Poor germination from old seed, or from seed buried too deep.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Sow coriander outdoors in March to June, August to September in the south, and April to June, August in the north. The harvest window is May to October in the south, and June to September in the north. It runs to seed in hot, dry weather. Sow a small patch more than once. South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than these ranges.",
    sources: [
      { label: "RHS: How to grow coriander", href: "https://www.rhs.org.uk/herbs/coriander/grow-your-own" },
    ],
  },
  basil: {
    position: "Warmth and sun. A windowsill or a greenhouse is more reliable in a cool UK summer than an exposed bed.",
    spacing: "About 20 cm apart, or several plants in one pot.",
    care: "Sow indoors and do not plant out until June. Pinch the tips so the plant bushes out. Water the compost, and do not leave the pot standing in a saucer of water.",
    problems: [
      "Cold, including one chilly night after planting out.",
      "Damping off of crowded, wet seedlings.",
      "Grey mould when the leaves stay wet.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Sow basil indoors in March to June, and plant in June. The harvest window is June to September in the south, and July to September in the north. Tender. A pot on a sunny windowsill is often more reliable than the open garden. Do not plant out until June. South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than these ranges.",
    sources: [
      { label: "RHS: How to grow basil", href: "https://www.rhs.org.uk/herbs/basil/grow-your-own" },
    ],
  },
  chives: {
    position: "Sun or light shade. A clump comes back each year.",
    spacing: "About 20 cm between clumps, or a single pot.",
    care: "Sow a pot, or divide a clump in spring or autumn. Cut leaves as you need them and leave some to feed the plant. The flowers are edible. The leaves die back in winter and return in spring.",
    problems: [
      "Rust on the leaves.",
      "A clump rotting in waterlogged soil.",
      "Winter die-back, which is normal.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Sow chives indoors in March to April, and sow them outdoors in March to May, and plant in April to May. The harvest window is May to October. A clump comes back each year. Cut leaves as you need them and leave some to feed the plant. South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than these ranges.",
    sources: [
      { label: "RHS: How to grow chives", href: "https://www.rhs.org.uk/herbs/chives/grow-your-own" },
    ],
  },
  mint: {
    position: "Sun or light shade, with moisture. Keep it in a pot.",
    spacing: "One pot is enough. In open soil it spreads further than the space you gave it.",
    care: "Plant it in a container, or a container sunk in the ground. Water it. If the stems get long and tired, cut them back and it will shoot again.",
    problems: [
      "Rust.",
      "Runners escaping a cracked pot or a pot that is not really containing them.",
      "A pot drying out in summer.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Plant mint in March to May, September to October in the south, and April to May, September in the north. The harvest window is May to October. Plant it in a pot, or a pot sunk in the ground. In open soil it spreads further than you wanted. South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than these ranges.",
    sources: [
      { label: "RHS: How to grow mint", href: "https://www.rhs.org.uk/herbs/mint/grow-your-own" },
    ],
  },
  rosemary: {
    position: "Sun and sharp drainage. Wet winter soil is what usually kills it.",
    spacing: "Allow about 60 cm once it is a shrub, or grow it clipped in a pot.",
    care: "A small plant or a cutting is the usual start. Seed is slow. Plant from spring into early summer so the roots are established before winter, and pick lightly.",
    problems: [
      "Rotting in cold, wet clay.",
      "Rosemary beetle: metallic green beetles and grey grubs on the shoots.",
      "A pot against a hot wall drying out in summer.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Sow rosemary indoors in February to April, and plant in April to June. The harvest window is May to October. A small plant is the usual start. Seed is slow. It hates sitting in wet winter soil. Once established, pick lightly, including in winter. South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than these ranges.",
    sources: [
      { label: "RHS: How to grow rosemary", href: "https://www.rhs.org.uk/herbs/rosemary/grow-your-own" },
    ],
  },
  calabrese: {
    position: "Sun, and soil that holds moisture. Firm ground, as for other brassicas.",
    spacing: "About 45 cm between plants.",
    care: "Sow under cover from late winter in the south, a little later in the north, or sow outdoors from April. Plant out once the plants are sturdy and the risk of a hard frost has passed. Water in dry spells as the head is forming, and cut the main head before the buds open. Side shoots often follow.",
    problems: [
      "Pigeons stripping the leaves. Net the row.",
      "Cabbage white caterpillars. Check the undersides of the leaves.",
      "The head opening and flowering in hot, dry weather.",
      "Clubroot, which stays in the soil. Do not follow it with another brassica in the same patch.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Sow calabrese indoors in February to May in the south, and March to May in the north, and sow them outdoors in April to June, and plant in April to July in the south, and May to July in the north. The harvest window is July to October. This is the green summer broccoli with one main head, not purple sprouting. Sow a short row more than once if you want heads over several weeks. Dry weather as the head forms makes it open and flower early. South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than these ranges.",
    sources: [
      { label: "RHS: How to grow calabrese", href: "https://www.rhs.org.uk/vegetables/calabrese/grow-your-own" },
    ],
  },
  "purple-sprouting-broccoli": {
    position: "Sun, and firm soil that will not rock the tall plants in winter.",
    spacing: "About 60 cm between plants. They are large by autumn.",
    care: "Sow in late spring and plant out in early summer so the plants are well grown before winter. Firm the soil, give them some shelter, and stake them if the site is exposed. Leave them standing. The spears come the following spring. Pick the central spears first, then the sides, before the flower buds open.",
    watering: [
      "Water regularly while the plants are establishing after planting. Once they are growing strongly, they mainly need water in a drought.",
      "There is no single interval. Feel the soil. If it is still damp, leave it. If it has started to dry out, water the root zone thoroughly.",
    ],
    problems: [
      "Pigeons, especially in winter when other greens are scarce.",
      "Cabbage white caterpillars in summer.",
      "A plant that falls over in a wet, windy winter because the soil was loose.",
      "Clubroot. Treat it as a brassica when you rotate.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Purple sprouting broccoli is a long-season winter and spring crop, not the same as a summer calabrese heading broccoli. In this list, sow in late spring, plant in June or July, and harvest the spears the following February to April in the south, or March to May in the north. Firm and, if needed, stake the tall plants, net against pigeons and caterpillars, and pick the spears before the buds open, starting in the centre, then the sides.",
    sections: [
      {
        heading: "Sprouting broccoli, not calabrese",
        paragraphs: [
          "The RHS distinguishes sprouting broccoli, which produces many small spears, from calabrese, the familiar heading broccoli. Purple sprouting is the traditional winter and spring form of sprouting broccoli: a large plant, sown in late spring, planted in summer, and left to stand through winter so the spears appear the following spring. This site's month table follows that long season. The RHS also lists faster summer sprouting types; those are not the crop in this list.",
          "Give them sun, firm ground, and about 60 cm between plants. They are large by autumn. Water them well while they establish, then mainly in a drought. Net against pigeons, especially once other greens are scarce, and against cabbage-white caterpillars in summer. Clubroot is a risk because this is a brassica.",
        ],
      },
      {
        heading: "Pick the centre first, then the sides",
        paragraphs: [
          "Harvest starts when the first spears are ready, before the flower buds open. Pick the central spears first, then keep picking the sides so the plant produces more, rather than waiting for one big cut. In this list the harvest is February, March and April in the south, and March, April and May in the north.",
        ],
      },
    ],
    sources: [
      { label: "RHS: How to grow broccoli", href: "https://www.rhs.org.uk/vegetables/broccoli/grow-your-own" },
    ],
  },
  turnips: {
    position: "Sun or light shade, in soil that does not dry out.",
    spacing: "About 10 cm for small roots, a little wider if you are leaving them to size up. Rows about 25 cm apart.",
    care: "Sow where they will grow. They transplant badly. Water in a dry spell, or the roots turn woody, split, or the plants bolt. Pull early sowings while they are still small, about golf-ball to tennis-ball size. Later sowings can stay in the ground a little longer. The young leaves are edible too.",
    watering: [
      "Water in a dry spell so the roots stay tender. A drought followed by a soaking is a common reason roots turn woody, split, or the plants run to seed.",
      "There is no single interval. Feel the soil. If it is still damp, leave it. If it has started to dry out, water the root zone thoroughly.",
    ],
    problems: [
      "Flea beetle: small holes in the young leaves. A cover of fine mesh from sowing helps.",
      "Woody, hot roots after a dry spell.",
      "Clubroot, because a turnip is a brassica even though you eat the root.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Sow turnips where they will grow; they dislike being transplanted. In this list, sow outdoors from March to August in the south, and from April to July in the north. Early sowings are often ready in about six weeks; later, maincrop sowings take longer, around ten weeks. Harvest while the roots are still small, about golf-ball to tennis-ball size, and water in a dry spell or they turn woody. The young leaves are edible. They are a brassica, even though you eat the root.",
    sections: [
      {
        heading: "Early sowings and later sowings",
        paragraphs: [
          "The RHS splits turnips into an early sowing, typically from March to June, ready in about six weeks, and a maincrop sowing in July into mid-August, ready in around ten weeks. This site's month table covers that spread without inventing extra months: outdoor sowing from March to August in the south, and from April to July in the north. Sow them where they will grow. They transplant badly.",
          "Pull early roots while they are still small, about golf-ball to tennis-ball size. Later sowings can stay in the ground a little longer, but turnips are not fully hardy, so do not leave a late crop to sit through a hard frost. The young leaves can be eaten as greens. Cover the row with fine mesh from sowing if flea beetle has been a problem.",
        ],
      },
    ],
    sources: [
      { label: "RHS: How to grow turnips", href: "https://www.rhs.org.uk/vegetables/turnips/grow-your-own" },
    ],
  },
  swede: {
    position: "An open spot, in soil that stays moist. They dislike fresh manure, which makes the roots fork.",
    spacing: "About 20 cm between plants, in rows about 40 cm apart.",
    care: "Sow in May or June where the crop will stand. Thin the seedlings rather than moving them. Water if the soil is drying out. Lift from autumn onwards, and leave the rest in the ground.",
    problems: [
      "Woody roots in a dry summer.",
      "Forked roots where the soil was stony or recently manured.",
      "Flea beetle on the seedlings.",
      "Clubroot. Rotate them with the other brassicas.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Sow swede outdoors in May to June. The harvest window is October to February in the south, and October to January in the north. Also a brassica. Sow where it will crop. It wants a long, moist season or the root turns woody. Leave it in the ground and lift it as you need it. A hard frost improves the flavour for many people, but a very hard spell can damage the shoulder. South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than these ranges.",
    sources: [
      { label: "RHS: How to grow swede", href: "https://www.rhs.org.uk/vegetables/swede/grow-your-own" },
    ],
  },
  rocket: {
    position: "Sun in spring and autumn. A little shade in high summer stops it running to seed so quickly.",
    spacing: "Sow thinly in a row, or scatter in a pot. You do not need a measured gap if you are cutting young leaves.",
    care: "Sow a short row every few weeks. Water in hot weather. Cut leaves and leave the stump to regrow, or pull plants that have started to flower. A late sowing under cover carries on when the outdoor row has finished.",
    problems: [
      "Flea beetle peppering the leaves.",
      "Bolting in heat and drought.",
      "Slugs on young leaves in a damp spring.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Sow rocket indoors in February to March, September in the south, and March, September in the north, and sow them outdoors in March to September in the south, and April to August in the north. The harvest window is April to October in the south, and May to October in the north. A quick salad leaf. Sow a short row every few weeks rather than one long row. It runs to seed in hot, dry weather, so a summer sowing wants water and a little shade. Late sowings under cover keep leaves coming when outdoor plants have finished. South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than these ranges.",
    sources: [
      { label: "RHS: How to grow rocket", href: "https://www.rhs.org.uk/vegetables/rocket/grow-your-own" },
    ],
  },
  chillies: {
    position: "A bright windowsill to start, then a greenhouse, porch or a very sheltered sunny spot.",
    spacing: "One plant to a pot of about 20 cm, or about 45 cm apart if they go in the ground.",
    care: "Sow early under cover. They are slow. Pot on before the roots fill the first pot. Do not put them outside until the nights are warm, and harden them off first. Water steadily. A plant that dries out and then floods drops its flowers.",
    problems: [
      "A late sowing that flowers and never ripens.",
      "Aphids on the soft tips.",
      "Blossom end rot on the fruit after uneven watering.",
      "Cold nights, which stop the fruit setting.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Sow chillies indoors in January to March in the south, and February to April in the north, and plant in May to June in the south, and June in the north. The harvest window is August to October. Most seed-packet chillies are Capsicum annuum and need a long warm season. Sow on a bright windowsill. A pot in a greenhouse, porch or sunny room is the usual place they fruit. Outdoors, wait until the nights are warm and choose a sheltered spot. South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than these ranges.",
    sources: [
      { label: "RHS: How to grow chilli peppers", href: "https://www.rhs.org.uk/vegetables/chilli-pepper/grow-your-own" },
    ],
  },
  thyme: {
    position: "Sun and drainage. A pot of gritty compost suits it.",
    spacing: "About 20 to 30 cm apart.",
    care: "Sow indoors or start with a small plant. Keep wet mulch off the stem. Pick through the growing season. An established plant is evergreen, so a light winter pick is fine. Trim after flowering so the centre does not turn to bare wood.",
    problems: [
      "Rotting in winter wet.",
      "A woody, bare plant that was never trimmed.",
      "Nothing worse than bees on the flowers, which is a reason to leave some of them.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Sow thyme indoors in February to April, and plant in May to June. The harvest window is May to October. Needs sun and drainage. Pick sprigs through the growing season. An established plant is evergreen, so a light winter pick is fine. South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than these ranges.",
    sources: [
      { label: "RHS: How to grow thyme", href: "https://www.rhs.org.uk/herbs/thyme/grow-your-own" },
    ],
  },
  rhubarb: {
    position: "Sun or light shade, in soil that holds moisture but is not waterlogged. Leave room; a crown sits for years.",
    spacing: "About 75 to 90 cm apart, with the tip of the crown just above the soil.",
    care: "Plant bare-root crowns from November to March if the ground is workable, not frozen or sodden. Firm the soil, water in, and mulch, keeping the mulch off the crown itself. Do not harvest in the first year. In later years, pull stems rather than cutting them, stop in midsummer, and always leave some stems on the plant.",
    problems: [
      "Rotting if the crown sits in wet, compacted soil, or if it is planted too deep.",
      "A weak plant the following year if you harvest in the first season, or if you strip every stem.",
      "Slugs grazing young leaves in a damp spring.",
    ],
    lastReviewed: "2026-11-30",
    quickAnswer:
      "Plant rhubarb in November to March. The harvest window is April to July. Plant bare-root crowns from November to March, with the tip just above the soil, only where the ground is workable. Do not harvest in the first year. In later years, pick stems from spring into early summer and leave some on the plant. South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than these ranges.",
    sources: [
      { label: "RHS: How to grow rhubarb", href: "https://www.rhs.org.uk/vegetables/rhubarb/grow-your-own" },
    ],
  },
};

for (const crop of crops) {
  if (!care[crop.slug]) throw new Error(`Missing care notes for ${crop.slug}`);
}

export function getCropCare(slug: string): CropCare {
  const notes = care[slug];
  if (!notes) throw new Error(`Missing care notes for ${slug}`);
  return notes;
}

const GROUPS: string[][] = [
  ["broad-beans", "peas", "french-beans", "runner-beans"],
  ["carrots", "beetroot", "parsnips", "radishes"],
  ["lettuce", "spinach", "chard", "rocket", "kale"],
  ["kale", "summer-cabbage", "brussels-sprouts", "calabrese", "purple-sprouting-broccoli", "turnips", "swede"],
  ["leeks", "onions", "onion-sets", "garlic", "shallots", "spring-onions"],
  ["rhubarb"],
  ["early-potatoes", "maincrop-potatoes"],
  ["tomatoes", "courgettes", "cucumbers", "sweetcorn", "chillies"],
  ["parsley", "coriander", "basil", "chives", "mint", "rosemary", "thyme"],
];

const grouped = new Set(GROUPS.flat());
for (const crop of crops) {
  if (!grouped.has(crop.slug)) throw new Error(`${crop.slug} is not in a related-crop group`);
}

export function relatedCrops(slug: string): Crop[] {
  const slugs = new Set<string>();
  for (const group of GROUPS) {
    if (!group.includes(slug)) continue;
    for (const item of group) slugs.add(item);
  }
  slugs.delete(slug);
  return [...slugs]
    .slice(0, 5)
    .map((item) => getCrop(item))
    .filter((crop): crop is Crop => Boolean(crop));
}

function listed(window: SeasonWindow): string | null {
  const south = formatMonthList(window.south);
  const north = formatMonthList(window.north);
  if (south === "Not in this list" && north === "Not in this list") return null;
  if (south === north) return south;
  return `${south} in the south, and ${north} in the north`;
}

/** Direct answer to "when to sow/plant this in the UK", using the month table. */
export function whenToSowLead(crop: Crop): string {
  const name = crop.name.toLowerCase();
  const indoors = listed(crop.sowIndoors);
  const outdoors = listed(crop.sowOutdoors);
  const plant = listed(crop.plant);
  const harvest = listed(crop.harvest);
  const clauses: string[] = [];
  if (indoors) clauses.push(`sow ${name} indoors in ${indoors}`);
  if (outdoors) clauses.push(indoors ? `sow them outdoors in ${outdoors}` : `sow ${name} outdoors in ${outdoors}`);
  if (plant) clauses.push(clauses.length > 0 ? `plant in ${plant}` : `plant ${name} in ${plant}`);
  const opener =
    clauses.length > 0
      ? `${clauses.join(", and ").replace(/^./, (letter) => letter.toUpperCase())}.`
      : `${crop.name} is not given a sowing or planting window in this list.`;
  const harvestLine = harvest ? ` The harvest window is ${harvest}.` : "";
  return `${opener}${harvestLine} ${crop.note} ${UK_REGION_NOTE}`;
}

/** Month answer for a grow guide, without repeating the south and north note. */
export function whenToSowMonths(crop: Crop): string {
  const lead = whenToSowLead(crop);
  const suffix = ` ${crop.note} ${UK_REGION_NOTE}`;
  return lead.endsWith(suffix) ? lead.slice(0, -suffix.length) : lead;
}

export const UK_REGION_NOTE =
  "South means southern England, the Midlands and much of Wales. North means northern England and Scotland. Frost and a cold spring can move a garden later than these ranges.";

export function cropSearchTitle(crop: Crop): string {
  switch (crop.slug) {
    case "onion-sets":
      return "When to plant onion sets in the UK";
    case "garlic":
      return "When to plant garlic in the UK";
    case "brussels-sprouts":
      return "When to sow Brussels sprouts";
    case "lettuce":
      return "When to sow lettuce in the UK";
    case "radishes":
      return "When to plant radishes in the UK";
    case "peas":
      return "When to plant peas in the UK";
    default: {
      const sows =
        crop.sowIndoors.south.length +
        crop.sowIndoors.north.length +
        crop.sowOutdoors.south.length +
        crop.sowOutdoors.north.length;
      return `When to ${sows > 0 ? "sow" : "plant"} ${crop.name.toLowerCase()}`;
    }
  }
}

export function cropSearchDescription(crop: Crop): string {
  switch (crop.slug) {
    case "onion-sets":
      return "When to plant onion sets in the UK: spring sets in March or April, and autumn overwintering sets in September or October in milder southern gardens.";
    case "garlic":
      return "When to plant garlic in the UK. Autumn is the usual time, from October. Cloves can still go in through winter where the soil is workable.";
    case "brussels-sprouts":
      return "Sow Brussels sprouts in the UK on firm ground in sun. Water young plants regularly; once established, water mainly in dry weather.";
    case "lettuce":
      return "Sow lettuce in the UK, and how often to water it. There is no single interval: feel the soil and keep moisture steady to avoid bolting and tip burn.";
    case "radishes":
      return "When to plant or sow radishes in the UK. Sow a short row every couple of weeks. They are a quick crop and need soil that does not dry out.";
    case "peas":
      return "When to sow or plant peas in the UK, including hardy autumn types in a mild garden. They need something to climb, and damp soil once they flower.";
    case "early-potatoes":
      return "Plant early potatoes in March or April in the UK, later in the north, after chitting the tubers in a light, frost-free place.";
    default:
      return `When to sow, plant and harvest ${crop.name.toLowerCase()} in the UK, plus spacing, position and common problems. General guidance for home gardens.`;
  }
}

const CONTAINER_CROPS = new Set([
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
  "early-potatoes",
  "beetroot",
  "carrots",
  "parsley",
  "coriander",
  "basil",
  "chives",
  "mint",
  "rosemary",
  "thyme",
]);

const SEED_CROPS = new Set([
  "broad-beans",
  "peas",
  "french-beans",
  "runner-beans",
  "tomatoes",
  "lettuce",
]);

const CROP_GROW_GUIDES: Record<string, string> = {
  tomatoes: "growing-tomatoes-uk",
  courgettes: "growing-courgettes-uk",
  "runner-beans": "growing-runner-beans-uk",
  carrots: "growing-carrots-uk",
  lettuce: "growing-lettuce-uk",
  radishes: "growing-radishes-uk",
  "early-potatoes": "growing-potatoes-uk",
  "maincrop-potatoes": "growing-potatoes-uk",
  peas: "growing-peas-uk",
  beetroot: "growing-beetroot-uk",
  kale: "growing-kale-uk",
  "onion-sets": "growing-onion-sets-uk",
  garlic: "growing-garlic-uk",
  "french-beans": "growing-french-beans-uk",
  basil: "growing-basil-uk",
  spinach: "growing-spinach-uk",
  "broad-beans": "growing-broad-beans-uk",
};

export function cropGrowGuideSlug(cropSlug: string): string | undefined {
  return CROP_GROW_GUIDES[cropSlug];
}

/** Crops whose UK months belong at the top of a grow guide. */
export function cropsForGrowGuide(guideSlug: string): Crop[] {
  const cropsForGuide = crops.filter((crop) => CROP_GROW_GUIDES[crop.slug] === guideSlug);
  if (guideSlug === "growing-chillies-from-seed") {
    const chillies = getCrop("chillies");
    return chillies ? [chillies] : [];
  }
  return cropsForGuide;
}

export function guidesForCrop(crop: Crop): string[] {
  const slugs: string[] = [];
  if (crop.sowIndoors.south.length > 0 || crop.sowIndoors.north.length > 0) {
    slugs.push("sowing-under-cover");
    slugs.push("hardening-off");
  }
  if (["carrots", "parsnips"].includes(crop.slug)) slugs.unshift("carrot-fly");
  if (["early-potatoes", "maincrop-potatoes"].includes(crop.slug)) slugs.unshift("chitting-potatoes");
  if (["tomatoes", "early-potatoes", "maincrop-potatoes"].includes(crop.slug)) slugs.unshift("blight-potatoes-tomatoes");
  if (["tomatoes", "courgettes", "cucumbers", "sweetcorn", "chillies", "basil", "french-beans", "runner-beans"].includes(crop.slug)) {
    slugs.unshift("first-frost-dates");
  }
  if (["lettuce", "rocket", "radishes", "spinach", "coriander", "spring-onions", "turnips", "calabrese"].includes(crop.slug)) {
    slugs.unshift("successional-sowing");
  }
  if (["broad-beans", "chillies", "runner-beans", "french-beans"].includes(crop.slug)) slugs.unshift("aphids-without-sprays");
  if (["garlic", "shallots", "broad-beans"].includes(crop.slug)) slugs.unshift("garlic-and-broad-beans-over-winter");
  if (crop.slug === "rhubarb") slugs.unshift("what-to-sow-in-winter");
  if (["leeks"].includes(crop.slug)) slugs.unshift("seed-starting-calendar");
  if (["garlic", "shallots", "broad-beans", "onion-sets", "peas", "rhubarb"].includes(crop.slug)) {
    slugs.unshift("winter-sowing");
  }
  if (crop.sowIndoors.south.length > 0 || crop.sowIndoors.north.length > 0) {
    slugs.push("seed-starting-calendar");
  }
  if (crop.kind === "vegetable") slugs.push("planning-a-veg-plot-2027");
  if (CONTAINER_CROPS.has(crop.slug)) slugs.push("growing-in-containers");
  if (SEED_CROPS.has(crop.slug)) slugs.push("saving-seed");
  const winter = [crop.sowOutdoors, crop.plant, crop.harvest].some((window) =>
    [...window.south, ...window.north].some((month) => month >= 11 || month <= 2),
  );
  if (winter) slugs.push("what-to-sow-in-winter");
  if (crop.kind === "herb") slugs.unshift("herbs-small-space");
  if (["lettuce", "spinach", "courgettes", "french-beans", "runner-beans", "basil", "summer-cabbage"].includes(crop.slug)) {
    slugs.unshift("slugs-without-pellets");
  }
  if (["kale", "leeks", "chard", "spinach", "lettuce"].includes(crop.slug)) slugs.unshift("hungry-gap");
  if (["kale", "summer-cabbage", "brussels-sprouts", "calabrese", "purple-sprouting-broccoli"].includes(crop.slug)) {
    slugs.unshift("netting-soft-fruit");
  }
  if (crop.kind === "vegetable") slugs.push("no-dig-beds");
  slugs.push("starting-a-veg-patch");
  const cropGuide = cropGrowGuideSlug(crop.slug);
  if (cropGuide) slugs.unshift(cropGuide);
  if (crop.kind === "vegetable") slugs.unshift("first-year-uk-vegetables");
  if (cropGuide) slugs.unshift(cropGuide);
  return [...new Set(slugs)].slice(0, 5);
}

function jobSentence(label: string, window: SeasonWindow): string {
  const south = formatMonthList(window.south);
  const north = formatMonthList(window.north);
  if (south === "Not in this list" && north === "Not in this list") {
    return `${label} is not in this list for the south or the north.`;
  }
  if (south === north) return `${label} is ${south} in both the south and the north.`;
  return `${label} is ${south} in the south, and ${north} in the north.`;
}

export function scheduleSentences(crop: Crop): string[] {
  return [
    jobSentence("Sow indoors", crop.sowIndoors),
    jobSentence("Sow outdoors", crop.sowOutdoors),
    jobSentence("Planting", crop.plant),
    jobSentence("Harvest", crop.harvest),
  ];
}

export function cropFaqs(crop: Crop): { q: string; a: string }[] {
  const name = crop.name.toLowerCase();
  const notes = getCropCare(crop.slug);
  const sows = crop.sowIndoors.south.length + crop.sowIndoors.north.length + crop.sowOutdoors.south.length + crop.sowOutdoors.north.length;
  const diffs = scheduleSentences(crop).filter((line) => line.includes("in the south, and"));
  const regionAnswer =
    diffs.length === 0
      ? `In this list the south and north months for ${name} are the same. A cold spring can still hold a northern garden back. Treat the months as a range.`
      : `${diffs.join(" ")} A cold, wet spring can move either region later.`;

  const faqs = [
    {
      q: `When do I ${sows > 0 ? "sow" : "plant"} ${name} in the UK?`,
      a: whenToSowLead(crop),
    },
    {
      q: `Do northern gardens grow ${name} on the same timetable?`,
      a: regionAnswer,
    },
    {
      q: `How far apart should ${name} be, and what often goes wrong?`,
      a: `${notes.spacing} ${notes.problems.join(" ")}`,
    },
  ];
  if (crop.slug === "lettuce" && notes.watering) {
    faqs.unshift({
      q: "How often should I water lettuce in the UK?",
      a: "There is no single interval. Feel the soil a finger's depth down. If it is damp, leave it. If it is dry, water the root zone thoroughly. A pot or grow-bag in a hot, dry spell often needs checking every day. A mulched bed after rain may need no extra water for several days. Keep the moisture steady: swings from bone dry to sodden are a common cause of tip burn.",
    });
  }
  if (crop.slug === "brussels-sprouts") {
    faqs.unshift({
      q: "How often should I water Brussels sprouts in the UK?",
      a: "Water young plants regularly so the soil does not dry out. Once they are established, they mainly need water in dry weather or on very free-draining soil. There is no single interval: feel the soil, and water the root zone thoroughly if it has started to dry out. A mulch helps hold moisture.",
    });
    faqs.splice(1, 0, {
      q: "What soil do Brussels sprouts need?",
      a: "Sun and firm, well-drained ground. Loose soil gives loose, open sprouts. Transplant deeply and firm the plants well, about 60 cm each way. They occupy the space from early summer until winter.",
    });
  }
  if (crop.slug === "onion-sets") {
    faqs.unshift({
      q: "When should I plant onion sets in autumn in the UK?",
      a: "In milder gardens in the south, overwintering or Japanese sets go in during September and October, for an earlier crop in June or July. That autumn planting is left out of the northern months in this list. If the autumn window has passed, or the soil is heavy and wet, wait and plant spring sets from March. Use sets sold for planting, with the tip just showing, and net the bed until they have rooted, or birds tug them out.",
    });
    faqs.push({
      q: "What is the difference between autumn and spring onion sets?",
      a: "Autumn, or overwintering, sets are a limited range, often sold as Japanese onions, and they give an earlier harvest in June and July. The RHS says they store only until early winter. Spring sets go in during March or April and are ready from July to October; those bulbs can last until well into the following spring if they are dried and stored in a light, airy place.",
    });
    faqs.push({
      q: "Should I buy heat-treated onion sets?",
      a: "Sets are more prone to bolting than onions from seed. The RHS says using heat-treated sets, which are sold for spring planting, greatly reduces that risk. If a flower stem still appears, pinch it out so the plant's energy stays in the bulb.",
    });
    faqs.push({
      q: "When do I harvest onion sets, and how do I store them?",
      a: "The RHS says to lift when the foliage yellows and starts to topple, before it dies down completely, and no longer recommends bending the tops over. Dry the bulbs for about two weeks, then store them in a single layer in a light, cool, dry place, not in the dark.",
    });
  }
  if (crop.slug === "garlic") {
    faqs.unshift({
      q: "When is the best time to plant garlic in the UK?",
      a: "Autumn is the usual start: October and November in both regions. In the south, planting can continue through December, January and February if the soil is workable. In the north, January is not in this list; February and March still work if autumn passed you by. Use cloves sold for planting, point up, and do not plant into frozen or waterlogged ground.",
    });
    faqs.push({
      q: "Can I plant supermarket garlic?",
      a: "The RHS does not recommend it. Cloves from a food shop may be a poor type for the UK climate and can introduce disease. Use named cloves sold for planting.",
    });
    faqs.push({
      q: "When do I harvest garlic, and how do I store it?",
      a: "Lift when the leaves have turned yellow. The RHS says autumn-planted garlic is ready from late spring to early summer, and spring-planted garlic from mid-summer to early autumn. Dry the bulbs for two to four weeks, then store them in a cool, dry place. Hardneck types keep for about four to six months; softneck types can keep longer.",
    });
    faqs.push({
      q: "What if my soil is heavy and wet in winter?",
      a: "Do not plant cloves into waterlogged ground. The RHS says to start them in modules in autumn, keep them somewhere cool and sheltered, and plant them out in spring, or to grow them in a pot at least 25 cm deep.",
    });
  }
  if (crop.slug === "shallots") {
    faqs.unshift({
      q: "Can I plant shallot sets in autumn in the UK?",
      a: "Yes, on well-drained soil, especially in milder southern gardens, from November. Wet winter ground rots the sets. In the north, wait until February or March in this list. Plant sets sold for planting, with the tip just showing, about 15 to 20 cm apart, in rows about 30 cm apart, and net the bed until they have rooted.",
    });
  }
  if (crop.slug === "leeks") {
    faqs.unshift({
      q: "When do I sow and transplant leeks in the UK?",
      a: "Sow indoors from January in the south, or February in the north, or outdoors in March and April in both regions. Transplant from May, or June in the north, when the seedlings are about pencil thick, into holes watered in rather than firmed hard. Harvest from September through to March.",
    });
  }
  if (crop.slug === "broad-beans") {
    faqs.unshift({
      q: "When should I sow broad beans in autumn in the UK?",
      a: "In the south, October and November, using a hardy type, if the soil is workable. In the north, October is the autumn outdoor month in this list; November is not. If the ground is sodden, wait for the spring window rather than sowing into mud. The garlic and broad beans over winter guide sets out the same months.",
    });
  }
  if (crop.slug === "early-potatoes") {
    faqs.unshift({
      q: "When should I plant early potatoes in the UK?",
      a: "In this list, March or April in the south, and April in the north, once the ground is workable. Chit the tubers first in a light, frost-free place. The RHS says chitting is worthwhile for earlies and takes four to six weeks. Cover the shoots if a late frost is forecast.",
    });
    faqs.push({
      q: "Do I have to chit early potatoes?",
      a: "It is not compulsory, but the RHS says it is worthwhile with early varieties, to get an earlier crop, and that there is no real advantage to chitting maincrops. The method is in the chitting potatoes guide.",
    });
    faqs.push({
      q: "When can I lift new potatoes?",
      a: "Lift once the plants flower if you want small new potatoes. In this list the harvest window is June and July in the south, and July and August in the north.",
    });
  }
  if (crop.slug === "rhubarb") {
    faqs.unshift({
      q: "When can I harvest rhubarb I have just planted?",
      a: "Not in the first year. Leave the stems so the plant can establish. The RHS says to pick just a few in the second year and harvest normally from the third, taking up to a third of the stalks at any one time. Plant bare-root crowns from November to March, with the tip just above the soil, 75 to 90 cm apart, only where the ground is workable.",
    });
    faqs.push({
      q: "When should I stop picking rhubarb?",
      a: "Most varieties can be picked from April or May. The RHS advice is to stop in late June or early July, or take only a few stalks from an established clump after that, so the plant is not weakened. Pull and twist each stalk at the base rather than cutting it. The leaves are not eaten.",
    });
    faqs.push({
      q: "What do I do with rhubarb in autumn and winter?",
      a: "Let the leaves die back naturally in autumn, then clear them away so the crown is exposed to winter cold, which the RHS says is needed to trigger new growth in spring. Rhubarb is hardy and needs no winter protection. An established crown can be covered with a forcing jar or a bucket in late winter for earlier, paler stems, usually ready four to eight weeks after covering. After that first flush, take the cover off and let later stems grow normally, and the RHS advises against forcing the same plant in consecutive years.",
    });
  }
  if (crop.slug === "brussels-sprouts") {
    // watering and soil questions are added earlier
    faqs.push({
      q: "When do I harvest Brussels sprouts, and which ones do I pick first?",
      a: "In this list the harvest window is October to February in both regions. Pick the lowest, firm sprouts first and work up the stem, so the plant keeps producing higher up. Leave blown, loose sprouts, and keep picking once they reach a usable size rather than waiting for the whole stem to finish at once.",
    });
    faqs.push({
      q: "Why are my Brussels sprouts loose and open?",
      a: "Loose, open sprouts usually follow soft growth or loose soil. The RHS-style advice on this page is to transplant deeply and firm the plants well, about 60 cm each way, on firm, well-drained ground, and to occupy the bed from early summer until winter. Stake a tall plant if the site is exposed, and net against pigeons.",
    });
  }
  if (crop.slug === "runner-beans") {
    faqs.unshift({
      q: "When can I sow runner beans outdoors in the UK?",
      a: "After the last frost, once the soil has warmed. In this list that is May and June in the south, and June in the north. Sow indoors in April or May, and only plant those out once the risk of frost has passed. The RHS treats runner beans as frost-tender. Put the canes up first, and sow about 5 cm deep.",
    });
    faqs.push({
      q: "Why do runner bean flowers drop without making pods?",
      a: "Usually because the roots are dry, especially in hot weather. The RHS says to water regularly once the plants are flowering. Feel the soil, and water the root zone thoroughly if it has started to dry out. A mulch helps. Blackfly on the tips is the other common check.",
    });
    faqs.push({
      q: "How often should I pick runner beans?",
      a: "Every two or three days, once they are at about 20 to 25 cm, and before they turn stringy. The RHS says that if pods are left to swell, the plant stops producing new ones. In this list the harvest runs from July to October in the south, and from August to October in the north.",
    });
  }
  if (crop.slug === "lettuce") {
    // watering question is added earlier
    faqs.push({
      q: "Why does lettuce bolt in summer?",
      a: "Heat and dry, uneven moisture are the usual reasons. The RHS advice is to sow little and often, give summer sowings some shade, and keep the moisture steady. Pick in the cool of the morning. Loose-leaf types can be picked a few leaves at a time, which is often easier in a hot spell than waiting for a whole heart.",
    });
    faqs.push({
      q: "Should I sow loose-leaf or hearting lettuce?",
      a: "Both work in a UK garden. Loose-leaf varieties can sit closer and be picked a few leaves at a time over a longer stretch. Hearting types need about 20 to 30 cm, and you cut the whole head. Sow a short row regularly rather than one long row, so you are not left with a glut that all bolts together.",
    });
  }
  if (crop.slug === "turnips") {
    faqs.unshift({
      q: "When should I sow turnips in the UK?",
      a: "Sow them where they will grow, because they dislike being transplanted. In this list, sow outdoors from March to August in the south, and from April to July in the north. The RHS treats early sowings, typically from March to June, as a crop ready in about six weeks, and later, maincrop sowings in July into mid-August as a slower crop, around ten weeks.",
    });
    faqs.push({
      q: "How small should I harvest turnips?",
      a: "Pull early sowings while the roots are still small, about golf-ball to tennis-ball size. Later sowings can stay in the ground a little longer, but turnips are not fully hardy, so do not leave a late crop to sit through a hard frost. Water in a dry spell, or the roots turn woody, split, or the plants bolt. The young leaves are edible too.",
    });
  }
  if (crop.slug === "radishes") {
    faqs.unshift({
      q: "How long do radishes take to grow in the UK?",
      a: "Salad types are often ready in about four weeks, at around 2.5 cm. Sow a short row every couple of weeks, from March to September in the south and from April to August in the north in this list. Keep the moisture steady, and pull them while they are still small, or they turn woody and very hot. Avoid the hottest, driest mid-summer weeks if you can.",
    });
    faqs.push({
      q: "When do I sow winter radishes?",
      a: "The RHS sows winter, or storage, radishes in July and August. They are larger and slower than the salad types, and they need more space. If the packet says winter or Chinese radish, treat it as that later sowing, not as a March salad row.",
    });
    faqs.push({
      q: "Why are my radishes woody or very hot?",
      a: "Usually because they were left too long, or grown dry, especially in hot weather. Keep the moisture steady from sowing onwards, feel the soil rather than following a fixed interval, and harvest salad types at about 2.5 cm.",
    });
  }
  if (crop.slug === "purple-sprouting-broccoli") {
    faqs.unshift({
      q: "Is purple sprouting broccoli the same as calabrese?",
      a: "No. The RHS distinguishes sprouting broccoli, which produces many small spears, from calabrese, the familiar heading broccoli. Purple sprouting is the traditional winter and spring form: sown in late spring, planted in summer, and harvested the following spring. Faster summer sprouting types exist, but they are not the crop in this list.",
    });
    faqs.push({
      q: "When do I harvest purple sprouting broccoli?",
      a: "The spears come the spring after sowing. In this list that is February, March and April in the south, and March, April and May in the north. Pick the central spears first, then the sides, before the flower buds open, so the plant keeps producing.",
    });
    faqs.push({
      q: "Do I need to stake or net purple sprouting broccoli?",
      a: "Yes if the site is exposed, or if pigeons and caterpillars visit. Firm the soil at planting, give the plants some shelter, and stake a tall plant so it does not rock through winter. Net against pigeons, especially when other greens are scarce, and against cabbage-white caterpillars in summer. They need about 60 cm between plants.",
    });
  }
  return faqs;
}

