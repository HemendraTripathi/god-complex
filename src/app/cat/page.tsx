import type { Metadata } from "next";
import Link from "next/link";
import CatMeowButton from "@/components/CatMeowButton";
import JsonLd from "@/components/JsonLd";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import { PageHero } from "@/components/ui";
import {
  breadcrumbJsonLd,
  CAT_SHARE_IMAGE,
  jsonLdGraph,
  OPEN_GRAPH_SITE,
} from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

const CAT_PATH = "/cat";
const CAT_URL = `${SITE_URL}${CAT_PATH}`;

export const metadata: Metadata = {
  title: "The Arcade Cat",
  description:
    "Once upon a pixel: the tiny black cat that wanders the bottom of this website, meows when you say hi, and has opinions about naps.",
  alternates: { canonical: CAT_PATH },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    ...OPEN_GRAPH_SITE,
    title: "The Arcade Cat",
    description:
      "A tiny black cat lives at the bottom of this site. This is its story.",
    url: CAT_URL,
    type: "article",
    images: [CAT_SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Arcade Cat",
    description:
      "A tiny black cat lives at the bottom of this site. This is its story.",
    creator: "@hemendra_tr",
    images: [CAT_SHARE_IMAGE.url],
  },
};

const SCENES = [
  {
    n: "I",
    title: "How it arrived",
    meow: "mrrp?",
    body: "One night a little black cat slipped out of an old arcade cabinet, shook the dust off its ears, and decided the bottom of this website looked like a perfectly good windowsill. It never asked permission. Cats rarely do.",
  },
  {
    n: "II",
    title: "A day in the life",
    meow: "nyaa",
    body: "Morning is for walking. Midday is for sitting like a loaf and judging strangers. Afternoons are for sudden zooms left to right for no reason. Evenings are for the long stretch, a washed paw, and a nap so serious it needs a tiny Z.",
  },
  {
    n: "III",
    title: "The meow treaty",
    meow: "…",
    body: "It will not talk unprompted. That would be needy. But if you hover, or give it a gentle tap, it meows once — like a secret handshake. Orange eyes. Soft protest. Then back to the important business of existing.",
  },
  {
    n: "IV",
    title: "Favorite things",
    meow: "purr",
    body: "Warm paper-colored floors. The feeling of almost catching a cursor. Being noticed, then pretending it doesn’t care. Being ignored, then walking past you again just to check. And Udaipur sun, somehow, even through a screen.",
  },
  {
    n: "V",
    title: "Why it stays",
    meow: "!!",
    body: "Because every serious place needs one silly guardian. This cat doesn’t sell anything. It doesn’t explain a résumé. It just keeps you company while you scroll — a little black shadow with a big opinion about naps. If you made it here, it already likes you.",
  },
] as const;

export default function CatPage() {
  return (
    <div>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteNav />
      <JsonLd
        data={jsonLdGraph([
          breadcrumbJsonLd([
            { name: "Home", item: SITE_URL },
            { name: "The Arcade Cat", item: CAT_URL },
          ]),
          {
            "@type": "WebPage",
            "@id": `${CAT_URL}#webpage`,
            url: CAT_URL,
            name: "The Arcade Cat",
            description:
              "A short, silly story about the black arcade cat on this website.",
            isPartOf: { "@id": `${SITE_URL}/#website` },
            primaryImageOfPage: {
              "@type": "ImageObject",
              url: `${SITE_URL}${CAT_SHARE_IMAGE.url}`,
            },
          },
        ])}
      />

      <main id="main">
        <PageHero tone="lilac" kicker="A tiny story, extremely canon" title="The Arcade Cat">
          <p className="mt-7 max-w-xl text-[clamp(18px,1.8vw,22px)] leading-normal">
            It doesn’t work here. It just lives here — black pixels, orange
            eyes, professional napper.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <CatMeowButton label="Pet me for a meow" />
            <a href="#story" className="btn btn-quiet">
              Read the story
            </a>
          </div>
        </PageHero>

        <figure className="mx-auto max-w-4xl px-5 pt-24 text-center sm:px-8 sm:pt-32">
          <blockquote className="title text-[clamp(26px,3.4vw,42px)]">
            “I came for the windowsill. I stayed because the floor is warm and
            someone keeps almost giving me the cursor.”
          </blockquote>
          <figcaption className="mt-5 text-steel">the cat, probably</figcaption>
        </figure>

        <section
          id="story"
          className="mx-auto max-w-7xl scroll-mt-28 px-5 pt-28 sm:px-8 sm:pt-36"
        >
          <h2 className="display text-[clamp(34px,5vw,60px)]">Once upon a pixel</h2>
          <p className="mt-4 text-steel">Five soft scenes. No résumé. Only vibes.</p>
          <div className="mt-12 grid gap-4 md:grid-cols-6">
            {SCENES.map((scene, i) => (
              <article
                key={scene.n}
                className={`card reveal p-7 sm:p-9 ${i < 4 ? "md:col-span-3" : "md:col-span-6"}`}
              >
                <span className="inline-block rounded-full rounded-bl-md bg-mint px-4 py-1.5 font-medium">
                  {scene.meow}
                </span>
                <h3 className="title mt-6 text-[28px]">{scene.title}</h3>
                <p className="mt-3 max-w-2xl text-steel">{scene.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 pt-28 sm:px-8 sm:pt-36">
          <div className="panel grid gap-8 bg-pine p-7 text-white sm:p-14 lg:grid-cols-2">
            <h2 className="display text-[clamp(34px,5vw,60px)]">How to be a good guest</h2>
            <ol className="list-decimal space-y-4 pl-6 text-[19px] marker:text-mint">
              <li>Look down. That’s not a bug — that’s staff.</li>
              <li>Hover softly. Tap once. Celebrate the meow.</li>
              <li>Double-click the cat to return to this page.</li>
              <li>Do not offer it pineapple on pizza. It has standards.</li>
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 pt-28 sm:px-8 sm:pt-36">
          <h2 className="display max-w-4xl text-[clamp(38px,6vw,80px)]">
            The end? Not really. It’s still down there.
          </h2>
          <p className="mt-6 max-w-lg text-[19px] text-steel">
            Go say hi. Then wander home whenever the nap energy runs out.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CatMeowButton label="One more meow" />
            <Link href="/" className="btn btn-quiet">
              Back home
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
