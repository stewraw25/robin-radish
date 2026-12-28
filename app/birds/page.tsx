import Link from "@/components/app-link";
import { PageBanner } from "@/components/page-banner";
import { BirdPhoto, BirdPhotoCredit } from "@/components/bird-photo";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { QuickAnswer, LastReviewed } from "@/components/quick-answer";
import { birds, getBird, type Bird, type BirdSlug } from "@/lib/birds";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "UK garden birds and what they eat",
  description:
    "UK garden birds, including robins, wrens and dunnocks, and what they eat. Start with the identifier if you have seen a brown garden bird, then use the species notes. No scores or product claims.",
  path: "/birds",
});

const BIRD_GROUPS: { title: string; intro: string; slugs: BirdSlug[] }[] = [
  {
    title: "Tits",
    intro: "Hole-nesters that use hanging feeders for sunflower hearts and suet, especially in winter.",
    slugs: ["blue-tit", "great-tit", "coal-tit", "long-tailed-tit"],
  },
  {
    title: "Finches",
    intro: "Seed-eaters, including winter visitors such as the brambling. Nyjer and sunflower hearts are the usual feeder foods.",
    slugs: ["goldfinch", "greenfinch", "chaffinch", "bullfinch", "siskin", "brambling"],
  },
  {
    title: "Thrushes and chats",
    intro: "Lawn and berry birds, including the robin. Blackbirds are ground feeders that take mealworms and windfall apples in winter. Redwings and fieldfares are mainly winter visitors.",
    slugs: ["robin", "blackbird", "song-thrush", "mistle-thrush", "redwing", "fieldfare"],
  },
  {
    title: "Sparrows, dunnocks and starlings",
    intro: "Familiar birds of hedges, roofs and feeders. Tree sparrows are more a farmland and village bird than a city one.",
    slugs: ["house-sparrow", "tree-sparrow", "dunnock", "starling"],
  },
  {
    title: "Pigeons and doves",
    intro: "Ground feeders that take spilled seed and, in a vegetable plot, brassicas.",
    slugs: ["wood-pigeon", "collared-dove"],
  },
  {
    title: "Woodpeckers and tree climbers",
    intro: "Birds of trunks and lawns. Great spotted woodpeckers and nuthatches use suet and peanuts; green woodpeckers hunt ants; treecreepers pick insects from bark.",
    slugs: ["great-spotted-woodpecker", "green-woodpecker", "nuthatch", "treecreeper"],
  },
  {
    title: "Insect-eaters",
    intro: "Birds that live mainly on insects and spiders. House martins and willow warblers are summer visitors; some chiffchaffs now stay through the winter, and goldcrests may stay or arrive for winter.",
    slugs: ["wren", "goldcrest", "pied-wagtail", "house-martin", "blackcap", "chiffchaff", "willow-warbler"],
  },
  {
    title: "Crows",
    intro: "Magpies, jays and jackdaws are regular in many UK gardens. Carrion crows also visit gardens for food; rooks are more a bird of fields and rookeries.",
    slugs: ["magpie", "jay", "jackdaw", "rook", "carrion-crow"],
  },
  {
    title: "Birds of prey",
    intro: "Sparrowhawks hunt small birds in gardens. They are a natural predator, not a reason to take feeders down.",
    slugs: ["sparrowhawk"],
  },
  {
    title: "Introduced",
    intro: "Ring-necked parakeets are established in parts of England, especially the south-east, and visit garden feeders.",
    slugs: ["ring-necked-parakeet"],
  },
];

const grouped = new Set(BIRD_GROUPS.flatMap((group) => group.slugs));
for (const bird of birds) {
  if (!grouped.has(bird.slug)) {
    throw new Error(`${bird.slug} is missing from the birds hub groups`);
  }
}

function birdsIn(slugs: BirdSlug[]): Bird[] {
  return slugs.map((slug) => {
    const bird = getBird(slug);
    if (!bird) throw new Error(`Missing bird ${slug}`);
    return bird;
  });
}

export default function BirdsIndex() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Garden birds", path: "/birds" }]} />
      <header className="max-w-3xl">
        <p className="text-sm font-semibold text-robin">Garden birds</p>
        <h1 className="mt-2 font-heading text-4xl">UK garden birds and what they eat</h1>
        <p className="mt-3 text-lg text-muted-foreground">
          {birds.length} species that turn up at feeders, on lawns, or in hedges, including robins and winter thrushes. Each page covers how to recognise the bird, what it eats, where it nests, and how to attract one, with no scores and no product claims.
        </p>
        <LastReviewed date="2026-11-30" />
        <QuickAnswer>
          <p>
            If you have seen a small brown bird in a UK garden and are not sure which it is, start with the{" "}
            <Link href="/birds/identify" className="font-medium underline decoration-soil/60 underline-offset-2">
              identifier
            </Link>
            . The usual lookalikes are the{" "}
            <Link href="/birds/wren" className="font-medium underline decoration-soil/60 underline-offset-2">
              wren
            </Link>{" "}
            (tiny, cocked tail, a very loud song), the{" "}
            <Link href="/birds/dunnock" className="font-medium underline decoration-soil/60 underline-offset-2">
              dunnock
            </Link>{" "}
            (sparrow-sized, grey head, shuffles on the ground; people also call it a hedge sparrow), and a female or young{" "}
            <Link href="/birds/house-sparrow" className="font-medium underline decoration-soil/60 underline-offset-2">
              house sparrow
            </Link>{" "}
            (thicker beak, often in a flock). A{" "}
            <Link href="/birds/robin" className="font-medium underline decoration-soil/60 underline-offset-2">
              robin
            </Link>{" "}
            is brown above with an orange-red face and breast; a young robin is mottled brown and has no red breast yet.
          </p>
        </QuickAnswer>
        <p className="mt-3 text-sm">
          <Link href="/birds/identify" className="font-medium underline decoration-soil/60 underline-offset-2">
            What bird is in my garden?
          </Link>
          <span className="text-muted-foreground"> · </span>
          <Link href="/guides/feeding-garden-birds" className="font-medium underline decoration-soil/60 underline-offset-2">
            Feeding garden birds
          </Link>
          <span className="text-muted-foreground"> · </span>
          <Link href="/guides/garden-birds-in-winter" className="font-medium underline decoration-soil/60 underline-offset-2">
            Garden birds in winter
          </Link>
          <span className="text-muted-foreground"> · </span>
          <Link href="/guides/attracting-robins" className="font-medium underline decoration-soil/60 underline-offset-2">
            Attracting robins
          </Link>
          <span className="text-muted-foreground"> · </span>
          <Link href="/guides/bird-food-for-winter" className="font-medium underline decoration-soil/60 underline-offset-2">
            Winter bird food
          </Link>
          <span className="text-muted-foreground"> · </span>
          <Link href="/guides/feeding-birds-spring-summer" className="font-medium underline decoration-soil/60 underline-offset-2">
            Spring and summer feeding
          </Link>
          <span className="text-muted-foreground"> · </span>
          <Link href="/guides/nest-boxes" className="font-medium underline decoration-soil/60 underline-offset-2">
            Nest boxes
          </Link>
        </p>
      </header>
      <PageBanner kind="robin-blossom" />
      {BIRD_GROUPS.map((group) => (
        <section key={group.title} className="mt-10">
          <h2 className="font-heading text-2xl">{group.title}</h2>
          <p className="mt-1 max-w-3xl text-sm text-muted-foreground">{group.intro}</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {birdsIn(group.slugs).map((bird) => (
              <li key={bird.slug}>
                <div className="h-full rounded-xl border border-border bg-card p-3 hover:border-primary">
                  <Link href={`/birds/${bird.slug}`} className="flex items-start gap-3">
                    <BirdPhoto slug={bird.slug} imageOnly className="aspect-[4/3] w-28 shrink-0" />
                    <span className="min-w-0">
                      <span className="block font-heading text-xl">{bird.name}</span>
                      <span className="mt-1 block text-sm text-muted-foreground">{bird.summary}</span>
                    </span>
                  </Link>
                  <BirdPhotoCredit slug={bird.slug} className="mt-2" />
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className="mt-8 text-sm">
        <Link href="/birds/identify" className="font-medium underline decoration-soil/60 underline-offset-2">
          What bird is in my garden?
        </Link>
        <span className="text-muted-foreground"> · </span>
        <Link href="/quiz" className="font-medium underline decoration-soil/60 underline-offset-2">
          Bird food quiz
        </Link>
        <span className="text-muted-foreground"> · </span>
        <Link href="/what-to-sow" className="font-medium underline decoration-soil/60 underline-offset-2">
          What to sow this month
        </Link>
        <span className="text-muted-foreground"> · </span>
        <Link href="/guides/feeder-hygiene" className="font-medium underline decoration-soil/60 underline-offset-2">
          Cleaning feeders
        </Link>
        <span className="text-muted-foreground"> · </span>
        <Link href="/guides/water-for-garden-birds" className="font-medium underline decoration-soil/60 underline-offset-2">
          Water for garden birds
        </Link>
      </p>
    </div>
  );
}
