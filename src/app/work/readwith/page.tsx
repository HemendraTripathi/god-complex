import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import ReadingPace from "@/components/ReadingPace";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import { RiseText } from "@/components/ui";
import { LINKS } from "@/lib/content";
import { CHOICES, READWITH_STORY as STORY } from "@/lib/readwith-story";
import {
  CASE_PATH,
  OPEN_GRAPH_SITE,
  READWITH_PATH,
  READWITH_URL,
  SHARE_IMAGE,
  breadcrumbJsonLd,
  jsonLdGraph,
  readwithStoryJsonLd,
} from "@/lib/seo";
import { SITE, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${STORY.pageTitle} · ${SITE.name}` },
  description: STORY.description,
  alternates: { canonical: READWITH_PATH },
  openGraph: {
    ...OPEN_GRAPH_SITE,
    type: "article",
    title: STORY.pageTitle,
    description: STORY.description,
    url: READWITH_URL,
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: STORY.pageTitle,
    description: STORY.description,
    creator: "@hemendra_tr",
    images: [SHARE_IMAGE.url],
  },
};

/** A minute of conversation: [start, width] of each stretch of speech, in %. */
const SPEECH = [
  [0, 7],
  [10, 16],
  [51, 9],
  [63, 20],
] as const;

function Minute({ label, metered }: { label: string; metered: boolean }) {
  return (
    <div>
      <p className="text-[16px] text-steel">{label}</p>
      <div className="relative mt-3 h-16 overflow-hidden rounded-md bg-surface sm:h-20">
        {SPEECH.map(([left, width]) => (
          <span key={left} className="absolute inset-y-0" style={{ left: `${left}%`, width: `${width}%` }}>
            <span className="absolute inset-x-0 bottom-[30%] top-0 bg-ink" />
            {metered ? null : <span className="absolute inset-x-0 bottom-0 h-[30%] bg-org" />}
          </span>
        ))}
        {metered ? <span className="absolute inset-x-0 bottom-0 h-[30%] bg-org" /> : null}
      </div>
    </div>
  );
}

export default function ReadwithStoryPage() {
  return (
    <div>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteNav overDark />
      <JsonLd
        data={jsonLdGraph([
          readwithStoryJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", item: SITE_URL },
            { name: "Readwith", item: READWITH_URL },
          ]),
        ])}
      />

      <main id="main">
        <header className="on-dark bg-coal text-paper">
          <div className="mx-auto flex min-h-svh max-w-7xl flex-col justify-end px-5 pb-14 pt-32 sm:px-8 sm:pb-20">
            <p className="text-[17px] font-medium">Readwith, my own product</p>
            <h1 className="display mt-4 max-w-5xl text-[clamp(52px,10vw,148px)] !leading-[0.95]">
              <RiseText text={STORY.title} />
            </h1>
            <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
              <p className="max-w-2xl text-[clamp(18px,1.8vw,23px)] leading-normal">
                Readwith began as the app I wanted in the middle of a book: someone to talk with
                about the page I was on. You bring your own book, read it in quiet, and talk it
                through with a companion that belongs to it.
              </p>
              <div className="lg:justify-self-end">
                <a href={LINKS.readwith} target="_blank" rel="noopener noreferrer" className="btn btn-org">
                  Visit readwith.io
                </a>
                <p className="mt-4 max-w-xs text-[16px]">
                  Live and free to start. Still being built, by one person.
                </p>
              </div>
            </div>
          </div>
        </header>

        <section className="bg-org">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
            <h2 className="title text-[clamp(22px,2.4vw,32px)]">A good companion doesn&apos;t skip ahead</h2>
            <p className="mt-4 max-w-2xl text-[18px]">
              Something that knows the ending can ruin it. So the companion works from your copy
              and, by default, is built to stay with the part you&apos;ve read.
            </p>
            <ReadingPace />
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-32">
          <h2 className="display reveal max-w-4xl text-[clamp(40px,6.6vw,96px)]">
            The hard part was the voice. I built it twice.
          </h2>
          <div className="mt-14 grid gap-x-16 gap-y-10 sm:mt-20 lg:grid-cols-2">
            <div className="reveal">
              <h3 className="title text-[clamp(22px,2vw,28px)]">First, a phone call</h3>
              <p className="mt-3 max-w-xl text-[18px]">
                I started with a ready-made voice agent. You opened a call, talked, and hung up. The
                meter ran the whole time, even while you sat and thought. With a book, that&apos;s
                most of the time.
              </p>
            </div>
            <div className="reveal">
              <h3 className="title text-[clamp(22px,2vw,28px)]">Now, a conversation that waits</h3>
              <p className="mt-3 max-w-xl text-[18px]">
                So I replaced it with my own. Hold to speak, let go, and it finds the right passages
                in your book and answers out loud. There&apos;s no call to keep alive. Type or
                talk, it&apos;s the same thread.
              </p>
            </div>
          </div>
          <figure className="reveal mt-14 sm:mt-20">
            <div className="grid gap-8">
              <Minute label="A minute on the call" metered />
              <Minute label="The same minute now" metered={false} />
            </div>
            <figcaption className="mt-5 flex flex-wrap gap-x-7 gap-y-2 text-[16px]">
              <span className="flex items-center gap-2.5">
                <span className="size-4 rounded-sm bg-ink" aria-hidden="true" />
                Someone is speaking
              </span>
              <span className="flex items-center gap-2.5">
                <span className="size-4 rounded-sm bg-org" aria-hidden="true" />
                Credits are being used
              </span>
            </figcaption>
          </figure>
        </section>

        <section className="on-dark bg-coal text-paper">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-32">
            <h2 className="title text-[clamp(22px,2.4vw,32px)]">What I won&apos;t trade away</h2>
            <ul className="mt-10 border-b border-paper/20">
              {CHOICES.map(([name, line]) => (
                <li
                  key={name}
                  className="grid gap-x-12 gap-y-3 border-t border-paper/20 py-8 sm:py-10 lg:grid-cols-[1.5fr_1fr] lg:items-baseline"
                >
                  <h3 className="display text-[clamp(32px,4.6vw,66px)]">{name}</h3>
                  <p className="max-w-md text-[18px]">{line}</p>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-x-12 gap-y-8">
              <p className="max-w-xl text-[17px]">
                Built with Next.js and Supabase, Voyage for searching the book, and ElevenLabs for
                hearing and speaking.
              </p>
              <Link href={CASE_PATH} className="btn btn-paper">
                Next: Callin.io
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
