import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import Chapter from "@/components/Chapter";
import Climb from "@/components/Climb";
import JsonLd from "@/components/JsonLd";
import Magnet from "@/components/Magnet";
import Opening from "@/components/Opening";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import SpotlightPortrait from "@/components/SpotlightPortrait";
import {
  LINKS,
  WORK,
} from "@/lib/content";
import {
  CASE_PATH,
  jsonLdGraph,
  OPEN_GRAPH_SITE,
  profilePageJsonLd,
  SHARE_IMAGE,
} from "@/lib/seo";
import { SITE, SITE_URL } from "@/lib/site";

const AgentCall = dynamic(() => import("@/components/AgentCall"), {
  loading: () => (
    <div className="min-h-[560px]" aria-hidden="true" />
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

      <SiteNav overDark />
      <JsonLd
        data={jsonLdGraph([
          profilePageJsonLd(SITE_URL, `${SITE_URL}#webpage`),
        ])}
      />

      <main id="main">
        <Opening />

        {/* work: one screen each */}
        <section id="work">
          <h2 className="sr-only">Work</h2>
            {WORK.map((item) => (
              <Chapter key={item.name} item={item}>
                {item.visual === "callin" ? (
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
              </Chapter>
            ))}
        </section>

        {/* agent */}
        <section
          id="agent"
          className="on-dark relative isolate flex min-h-svh flex-col justify-center overflow-hidden bg-coal px-5 py-24 text-paper sm:px-8"
        >
          <AgentCall />
        </section>

        <Climb />

        {/* off the record: ground matches the portrait's backdrop */}
        <section className="relative overflow-hidden bg-[#e6e6e6] lg:h-svh lg:min-h-[680px]">
          <div className="relative z-10 px-5 pt-20 sm:px-8 lg:flex lg:h-full lg:w-[52vw] lg:flex-col lg:justify-center lg:pt-0">
            <h2 className="display text-[clamp(52px,8.4vw,150px)]">
              Off the record
            </h2>
            <p className="title mt-7 max-w-[34ch] text-[clamp(20px,1.9vw,30px)] !leading-[1.3]">
              I like systems that are fast, boring and profitable. I&rsquo;m
              drawn to how people think and decide, which shapes how I design
              agents that talk to them.
            </p>
          </div>
          <div className="mt-8 lg:absolute lg:bottom-0 lg:right-0 lg:mt-0 lg:w-[min(56vw,100svh)]">
            <SpotlightPortrait
              srcA="/images/hemendra-tripathi-about.webp"
              srcB="/images/hemendra-tripathi-about-batman.webp"
              alt="Hemendra Tripathi, AI Voice Engineer and Technical Lead"
              altB="Hemendra Tripathi in a playful Batman portrait"
              width={960}
              height={960}
              className="!rounded-none"
            />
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
