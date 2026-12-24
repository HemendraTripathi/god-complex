import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import Chapter from "@/components/Chapter";
import Climb from "@/components/Climb";
import JsonLd from "@/components/JsonLd";
import Magnet from "@/components/Magnet";
import Opening from "@/components/Opening";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import {
  ALSO_BUILT,
  LINKS,
  WORK,
} from "@/lib/content";
import {
  CASE_PATH,
  jsonLdGraph,
  OPEN_GRAPH_SITE,
  profilePageJsonLd,
  READWITH_PATH,
  SHARE_IMAGE,
} from "@/lib/seo";
import { SITE, SITE_URL } from "@/lib/site";

const AgentCall = dynamic(() => import("@/components/AgentCall"), {
  loading: () => (
    <div className="min-h-svh" aria-hidden="true" />
  ),
});

export const metadata: Metadata = {
  title: {
    absolute: SITE.title,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    ...OPEN_GRAPH_SITE,
    type: "profile",
    title: SITE.title,
    description: SITE.description,
    url: SITE_URL,
    firstName: "Hemendra",
    lastName: "Tripathi",
    username: "hemendratripathi",
    images: [SHARE_IMAGE],
  },
};

export default function Home() {
  return (
    <div>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <SiteNav overDark nameInOpening />
      <JsonLd
        data={jsonLdGraph([
          profilePageJsonLd(SITE_URL, `${SITE_URL}#webpage`),
        ])}
      />

      <main id="main">
        <Opening />

        {/* work: a screen each for the two that matter most, a list for the rest */}
        <section id="work">
          <h2 className="sr-only">Work</h2>
            {WORK.map((item) => (
              <Chapter key={item.name} item={item}>
                {item.name === "Callin.io" ? (
                  <>
                    <Link href={CASE_PATH} className="btn btn-primary">
                      Read the case study
                    </Link>
                    <a
                      href={LINKS.callin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-quiet"
                    >
                      Visit callin.io
                    </a>
                  </>
                ) : null}
                {item.name === "Readwith" ? (
                  <>
                    <Link href={READWITH_PATH} className="btn btn-paper">
                      Read the story
                    </Link>
                    <a
                      href={LINKS.readwith}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-glass"
                    >
                      Visit readwith.io
                    </a>
                  </>
                ) : null}
              </Chapter>
            ))}
          <div className="relative bg-paper px-5 py-20 sm:px-8 sm:py-28">
            <h3 className="title text-[clamp(20px,1.9vw,29px)] text-steel">Also built</h3>
            <ul className="mt-6 border-b border-ink/15">
              {ALSO_BUILT.map((p) => (
                <li
                  key={p.name}
                  className="grid gap-x-10 gap-y-1.5 border-t border-ink/15 py-7 lg:grid-cols-[1.1fr_1.6fr_1fr] lg:items-baseline"
                >
                  <h4 className="display text-[clamp(30px,3.6vw,60px)]">{p.name}</h4>
                  <p className="title text-[clamp(18px,1.7vw,27px)] !leading-[1.25]">{p.line}</p>
                  <p className="text-[16px] text-steel lg:text-right">{p.status}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* agent */}
        <section
          id="agent"
          className="on-dark relative isolate overflow-hidden bg-coal text-paper"
        >
          <AgentCall />
        </section>

        <Climb />

        {/* off the record: the real sunset, before the disc rises again */}
        <section className="relative -mt-20 h-[calc(100svh+7rem)] min-h-[880px] text-ink lg:min-h-[800px] lg:-mt-28 lg:h-[calc(100svh+14.2vw+7rem)] lg:text-paper">
          <div className="sunrise-fade pointer-events-none absolute inset-0 overflow-hidden">
            <Image
              src="/images/hemendra-tripathi-sunset.jpg"
              alt="Hemendra Tripathi from behind, watching the sun set over the hills"
              fill
              sizes="(min-width: 1024px) 100vw, 130vw"
              className="sunset object-cover object-[46%_46%] lg:object-[64%_46%]"
            />
          </div>
          <div className="relative px-5 pt-32 sm:px-8 lg:absolute lg:bottom-[calc(14.2vw+2.5rem)] lg:w-[46vw] lg:pt-0">
            <h2 className="display text-[clamp(44px,12.6vw,96px)] lg:text-[min(7.6vw,13.5svh)]">
              Off the record
            </h2>
            <p className="title mt-5 max-w-[34ch] text-[clamp(18px,1.7vw,28px)] !leading-[1.3] lg:mt-7">
              I like systems that are fast, boring and profitable. I&rsquo;m
              drawn to how people think and decide, which shapes how I design
              agents that talk to them.
            </p>
          </div>
        </section>

        {/* contact: the disc again, rising */}
        <section id="contact" className="relative z-10 -mt-8 overflow-hidden md:-mt-[14.2vw]">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-0 -z-10 aspect-square w-[max(190vw,1500px)] -translate-x-1/2 rounded-full bg-org"
          />
          <div className="px-5 pb-24 pt-40 text-center sm:px-8 sm:pb-36 sm:pt-56">
            <h2 className="display whitespace-nowrap text-[clamp(72px,15vw,230px)]">Hire me.</h2>
            <p className="mx-auto mt-8 max-w-xl text-[clamp(18px,1.6vw,22px)] font-medium leading-normal">
              Open to fully remote AI Voice Engineer, applied AI and
              technical-lead roles. Pick a 20-minute slot (timezone is
              converted for you). Replies within 24 hours.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Magnet padding={50} magnetStrength={5}>
                <a
                  href={LINKS.calendar}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary hover:!bg-paper"
                >
                  Book 20 minutes
                </a>
              </Magnet>
              <a href={LINKS.resume} download className="btn btn-outline">
                Download résumé
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
