import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import ApproachBento from "@/components/ApproachBento";
import ArchitectureFlow from "@/components/ArchitectureFlow";
import BharatMark from "@/components/BharatMark";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import LiveCall from "@/components/LiveCall";
import Magnet from "@/components/Magnet";
import MockVisual from "@/components/MockVisual";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import SocialLink from "@/components/SocialLink";
import SpotlightPortrait from "@/components/SpotlightPortrait";
import VoiceField from "@/components/VoiceField";
import { Metrics, RiseText, SectionHead } from "@/components/ui";
import {
  CAPABILITIES,
  CASE,
  EXPERIENCE,
  FAQS,
  LINKS,
  PRINCIPLES,
  WORK,
} from "@/lib/content";
import {
  CASE_PATH,
  faqJsonLd,
  jsonLdGraph,
  OPEN_GRAPH_SITE,
  PORTRAIT_BATMAN_PATH,
  PORTRAIT_PATH,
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

const PRINCIPLE_TONES = [
  "bg-lilac",
  "bg-mint",
  "bg-white",
  "bg-pine text-white",
] as const;

export default function Home() {
  return (
    <div>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <SiteNav />
      <JsonLd
        data={jsonLdGraph([
          faqJsonLd(),
          profilePageJsonLd(SITE_URL, `${SITE_URL}#webpage`),
        ])}
      />

      <main id="main">
        <div className="p-2 sm:p-3">
          <header className="panel on-dark bg-pine text-white">
            <VoiceField className="max-lg:[mask-image:linear-gradient(transparent_45%,black_75%)] lg:[mask-image:linear-gradient(to_right,transparent_38%,black_68%)]" />
            <div
              className={`${WRAP} grid items-center gap-12 pb-12 pt-32 sm:pt-36 lg:min-h-[calc(100svh-24px)] lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pb-14`}
            >
              <div>
                <h1>
                  <span className="rise block text-[18px] font-medium text-mint">
                    Hemendra Tripathi, AI Voice Engineer and Technical Lead
                  </span>
                  <span className="display mt-5 block text-[clamp(42px,5.7vw,84px)]">
                    <RiseText
                      text="I build real-time voice AI that works on actual phone calls."
                      from={0.1}
                    />
                  </span>
                </h1>
                <p className="mt-7 max-w-xl text-[clamp(17px,1.5vw,20px)] text-white/85">
                  I lead engineering for Callin.io, a voice platform serving
                  500+ businesses across healthcare and real estate, and I own
                  everything from the call path to the infrastructure bill.
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <a href="#agent" className="btn btn-mint">
                    Talk to my AI agent
                  </a>
                  <Link href={CASE_PATH} className="btn btn-glass">
                    Read the case study
                  </Link>
                </div>
                <p className="mt-9 flex flex-wrap items-center gap-x-5 text-[15px] text-white/80">
                  <span className="flex items-center gap-[0.4em]">
                    Udaipur, IN <BharatMark />
                  </span>
                  <span>Remote from India, working with APAC time zones</span>
                </p>
              </div>
              <div className="mx-auto w-full max-w-md lg:max-w-none">
                <LiveCall />
              </div>
            </div>
          </header>
        </div>

        <section className={`${WRAP} pt-20 sm:pt-28`}>
          <Metrics />
          <p className="mt-10 text-steel">
            Callin.io is pre-incubated by I3P, the incubator of Politecnico di
            Torino.
          </p>
        </section>

        {/* agent */}
        <section id="agent" className={SECTION}>
          <SectionHead title="The demo is the résumé">
            I build AI voice agents that make real phone calls for a living.
            This one runs on the same conversational patterns as production
            voice agents, except its lead-qualification target is{" "}
            <strong className="font-semibold text-ink">you</strong>.
          </SectionHead>
          <div className="reveal mt-12">
            <AgentCall />
          </div>
          <p className="mt-6 text-steel">
            Prefer the short path?{" "}
            <Link href={CASE_PATH} className="link">
              Read the case study
            </Link>
            . Prefer proof? Answer the call. The lead file builds as you ask.
          </p>
        </section>

        {/* case study */}
        <section id="case" className={SECTION}>
          <SectionHead title={CASE.title}>{CASE.summary}</SectionHead>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={CASE_PATH} className="btn btn-primary">
              Full case study
            </Link>
            <a
              href={LINKS.callin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-quiet"
            >
              Visit callin.io
            </a>
          </div>

          <h3 className="title mt-20 text-[26px]">The problem</h3>
          <ul className="mt-6 grid gap-x-10 gap-y-6 md:grid-cols-3">
            {CASE.problem.map((p) => (
              <li key={p} className="reveal text-[18px] leading-normal">
                {p}
              </li>
            ))}
          </ul>

          <h3 className="title mb-9 mt-20 text-[26px]">The path of a call</h3>
          <ArchitectureFlow />

          <h3 className="title mb-7 mt-20 text-[26px]">What I built</h3>
          <ApproachBento />
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Stack">
            {CASE.stack.map((s) => (
              <li key={s} className="tag">
                {s}
              </li>
            ))}
          </ul>
        </section>

        {/* supporting work */}
        <section id="work" className={SECTION}>
          <SectionHead title="More AI product work">
            Callin.io is the deep dive above. These are related suite products
            and earlier shipped work. Shorter notes, same bar for outcomes.
          </SectionHead>
          <div className="mt-12 grid gap-x-8 gap-y-14 lg:grid-cols-2">
            {WORK.map((w) => (
              <article key={w.name} className="reveal group">
                <MockVisual kind={w.visual} src={w.img} alt={`${w.name}: ${w.role}`} />
                <div className="mt-7 flex items-center gap-3">
                  <h3 className="title text-[30px]">{w.name}</h3>
                  <span className="tag">{w.status}</span>
                </div>
                <p className="mt-1 font-medium">{w.role}</p>
                <p className="mt-3 max-w-xl text-steel">{w.desc}</p>
                <p className="mt-3 text-[15px] text-steel">{w.stack}</p>
                {w.href ? (
                  <a href={w.href} className="link mt-4 inline-block">
                    {w.href === "#agent" ? "See the demo" : "Learn more"}
                  </a>
                ) : null}
              </article>
            ))}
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
          <ol className="space-y-14">
            {EXPERIENCE.map((e) => (
              <li key={e.title} className="reveal">
                <p className="font-medium text-accent">{e.period}</p>
                <h3 className="title mt-1 text-[clamp(23px,2.4vw,30px)]">{e.title}</h3>
                <p className="mt-1 text-steel">{e.org}</p>
                <ul className="mt-5 list-disc space-y-2.5 pl-5 marker:text-accent">
                  {e.points.map((p) => (
                    <li key={p} className="pl-1">
                      {p}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        {/* thinking */}
        <section id="thinking" className={SECTION}>
          <SectionHead title="How I think about voice AI" />
          <ol className="mt-12 space-y-4">
            {PRINCIPLES.map((p, i) => (
              <li
                key={p.n}
                className={`sticky grid gap-6 rounded-[32px] p-7 shadow-soft sm:p-12 md:min-h-[340px] md:grid-cols-[1.2fr_0.8fr] md:gap-12 ${PRINCIPLE_TONES[i % PRINCIPLE_TONES.length]}`}
                style={{ top: `${104 + i * 14}px` }}
              >
                <h3 className="display text-[clamp(32px,4.6vw,60px)]">{p.title}</h3>
                <p className="self-end text-[clamp(17px,1.5vw,20px)]">{p.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* capabilities */}
        <section className={SECTION}>
          <SectionHead title="AI & engineering capabilities" />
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
            srcA={PORTRAIT_PATH}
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

        {/* contact */}
        <section id="contact" className="scroll-mt-4 px-2 pt-28 sm:px-3 sm:pt-40">
          <div className="panel on-dark bg-pine text-white">
            <VoiceField className="[mask-image:radial-gradient(closest-side,transparent_45%,black)]" />
            <div className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 sm:py-36">
              <h2 className="display text-[clamp(64px,13vw,176px)]">Hire me.</h2>
              <p className="mx-auto mt-7 max-w-xl text-[clamp(17px,1.5vw,20px)] text-white/85">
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
                    className="btn btn-mint"
                  >
                    Book 20 minutes
                  </a>
                </Magnet>
                <a href={LINKS.resume} download className="btn btn-glass">
                  Download résumé
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
