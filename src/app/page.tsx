import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import Chapter from "@/components/Chapter";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import Magnet from "@/components/Magnet";
import Opening from "@/components/Opening";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import SocialLink from "@/components/SocialLink";
import SpotlightPortrait from "@/components/SpotlightPortrait";
import { SectionHead } from "@/components/ui";
import {
  CAPABILITIES,
  EXPERIENCE,
  FAQS,
  LINKS,
  WORK,
} from "@/lib/content";
import {
  CASE_PATH,
  faqJsonLd,
  jsonLdGraph,
  OPEN_GRAPH_SITE,
  PORTRAIT_BATMAN_PATH,
  profilePageJsonLd,
  SHARE_IMAGE,
} from "@/lib/seo";
import { SITE, SITE_URL } from "@/lib/site";

const AgentCall = dynamic(() => import("@/components/AgentCall"), {
  loading: () => (
    <div className="card min-h-[560px]" aria-hidden="true" />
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

const WRAP = "mx-auto max-w-7xl px-5 sm:px-8";
const SECTION = `${WRAP} scroll-mt-28 pt-28 sm:pt-40`;

export default function Home() {
  return (
    <div>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <SiteNav overDark />
      <JsonLd
        data={jsonLdGraph([
          faqJsonLd(),
          profilePageJsonLd(SITE_URL, `${SITE_URL}#webpage`),
        ])}
      />

      <main id="main">
        <Opening />

        {/* work */}
        <section id="work">
          <div className={`${WRAP} pb-12 pt-24 sm:pb-16 sm:pt-32`}>
            <h2 className="display text-[clamp(40px,6vw,92px)]">Three products</h2>
            <p className="mt-5 max-w-xl text-[clamp(18px,1.5vw,21px)] text-steel">
              For each one: what it is, what I did, and how it turned out.
            </p>
          </div>
          <div>
            {WORK.map((item) => (
              <Chapter key={item.name} item={item}>
                {item.visual === "callin" ? (
                  <>
                    <Link href={CASE_PATH} className="btn btn-org">
                      Read the case study
                    </Link>
                    <a
                      href={LINKS.callin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-glass"
                    >
                      Visit callin.io
                    </a>
                  </>
                ) : null}
              </Chapter>
            ))}
          </div>
        </section>

        {/* agent */}
        <section id="agent" className={SECTION}>
          <SectionHead title="Ask my AI agent about me">
            I build AI voice agents that make real phone calls for a living.
            This one runs on the same conversational patterns as production
            voice agents, except its lead-qualification target is{" "}
            <strong className="font-semibold text-ink">you</strong>.
          </SectionHead>
          <div className="reveal mt-12">
            <AgentCall />
          </div>
        </section>

        {/* experience */}
        <section
          id="experience"
          className={`${SECTION} grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}
        >
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHead title="Experience" />
            <div className="mt-6 space-y-1 text-steel">
              <p>BCA, Mohanlal Sukhadia University (2022)</p>
              <p>English: fluent · Hindi: native</p>
            </div>
            <a href={LINKS.resume} download className="btn btn-quiet mt-7">
              Download résumé
            </a>
          </div>
          <ol>
            {EXPERIENCE.map((e) => (
              <li
                key={e.title}
                className="reveal grid gap-x-8 gap-y-3 border-t-2 border-ink pb-14 pt-5 sm:grid-cols-[150px_1fr]"
              >
                <p className="font-medium text-accent">{e.period}</p>
                <div>
                  <h3 className="title text-[clamp(23px,2.2vw,31px)]">{e.title}</h3>
                  <p className="mt-1 text-steel">{e.org}</p>
                  <ul className="mt-5 space-y-3">
                    {e.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* capabilities */}
        <section className={SECTION}>
          <SectionHead title="What I work with" />
          <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {CAPABILITIES.map((c) => (
              <div key={c.title} className="reveal">
                <h3 className="title text-[21px]">{c.title}</h3>
                <ul className="mt-4 space-y-2.5 text-[16px] leading-snug text-steel">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* about */}
        <section
          className={`${SECTION} grid items-center gap-10 md:grid-cols-[minmax(0,380px)_1fr] md:gap-16`}
        >
          <SpotlightPortrait
            srcA="/images/hemendra-tripathi-about.webp"
            srcB={PORTRAIT_BATMAN_PATH}
            alt="Hemendra Tripathi, AI Voice Engineer and Technical Lead"
            altB="Hemendra Tripathi in a playful Batman portrait"
            width={960}
            height={960}
            className="max-w-[380px]"
          />
          <div className="reveal">
            <h2 className="display text-[clamp(34px,5vw,60px)]">Off the record</h2>
            <p className="mt-6 max-w-2xl text-[clamp(18px,1.8vw,22px)] leading-normal">
              Based in Udaipur. Remote from India, working with APAC time
              zones. I got here by teaching 150+ students to code and
              rebuilding a voice AI platform until 500+ businesses relied on
              it. I like systems that are fast, boring and profitable, and
              I&rsquo;m drawn to how people think and decide, which shapes how
              I design agents that talk to them.
            </p>
            <div className="-ml-2.5 mt-6 flex gap-1">
              {(["github", "linkedin", "twitter"] as const).map((network) => (
                <SocialLink
                  key={network}
                  network={network}
                  className="h-11 w-11 rounded-full text-[21px] transition-colors hover:bg-ink/8"
                />
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          className={`${SECTION} grid gap-8 lg:grid-cols-[0.6fr_1.4fr] lg:gap-16`}
        >
          <SectionHead title="FAQ" />
          <Faq items={FAQS} />
        </section>

        {/* contact: the disc again, rising */}
        <section id="contact" className="relative isolate mt-28 overflow-hidden sm:mt-40">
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
