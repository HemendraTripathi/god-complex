import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import VoiceField from "@/components/VoiceField";
import { Metrics, SectionHead } from "@/components/ui";
import {
  CASE_PATH,
  HIRE_PATH,
  HIRE_URL,
  OPEN_GRAPH_SITE,
  SHARE_IMAGE,
  breadcrumbJsonLd,
  faqJsonLd,
  jsonLdGraph,
  webPageJsonLd,
} from "@/lib/seo";
import { CAPABILITIES, EXPERIENCE, FAQS, HIRE, LINKS, PRINCIPLES } from "@/lib/content";
import { SITE, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: `${SITE.hireTitle} | ${SITE.name}`,
  },
  description: SITE.hireDescription,
  alternates: {
    canonical: HIRE_PATH,
  },
  openGraph: {
    ...OPEN_GRAPH_SITE,
    type: "website",
    title: SITE.hireTitle,
    description: SITE.hireDescription,
    url: HIRE_URL,
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.hireTitle,
    description: SITE.hireDescription,
    creator: "@hemendra_tr",
    images: [SHARE_IMAGE.url],
  },
};

export default function HirePage() {
  return (
    <div>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteNav overDark />
      <JsonLd
        data={jsonLdGraph([
          webPageJsonLd({
            url: HIRE_URL,
            pageId: `${HIRE_URL}#webpage`,
            name: SITE.hireTitle,
            description: SITE.hireDescription,
          }),
          breadcrumbJsonLd([
            { name: "Home", item: SITE_URL },
            { name: "Hire", item: HIRE_URL },
          ]),
          faqJsonLd(),
        ])}
      />

      <main id="main">
        <header className="hire-hero on-dark bg-coal text-paper">
          <div className="hire-disc" aria-hidden="true" />
          <Image
            src="/images/hemendra-tripathi-hire-dark-cutout.webp"
            alt="Hemendra Tripathi in a dark suit and sunglasses, looking down"
            width={1048}
            height={1196}
            priority
            sizes="(min-width: 1024px) 48vw, 90vw"
            className="hire-portrait"
          />
          <div className="relative flex flex-col px-5 pt-[88px] sm:px-8 lg:h-full lg:justify-between lg:pb-10 lg:pt-[104px]">
            <h1 className="display text-[clamp(54px,16.4vw,150px)] !leading-[0.88] lg:text-[min(10.4vw,21svh)]">
              Hire an <span className="block">AI Voice</span>{" "}
              <span className="block">Engineer</span>
            </h1>
            <div className="mt-5 lg:mt-8">
              <p className="title max-w-[27ch] text-[clamp(20px,2vw,32px)] !leading-[1.16]">
                I take voice agents from architecture to production.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 lg:mt-7">
                <a
                  href={LINKS.calendar}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-paper"
                >
                  Book 20 minutes
                </a>
                <span className="max-sm:hidden">Replies within 24 hours.</span>
              </div>
            </div>
          </div>
        </header>

        <section className="mx-auto max-w-7xl px-5 pt-20 sm:px-8 sm:pt-28">
          <p className="title max-w-[36ch] text-[clamp(24px,3vw,44px)] !leading-[1.15]">
            {HIRE.lede}
          </p>
          <p className="mt-6 text-steel">{HIRE.eyebrow}</p>
        </section>

        <section className="mx-auto max-w-7xl px-5 pt-16 sm:px-8 sm:pt-24">
          <Metrics />
        </section>

        <section className="mx-auto max-w-7xl px-5 pt-28 sm:px-8 sm:pt-36">
          <SectionHead title="What this hire is for" />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {HIRE.fits.map((item) => (
              <div key={item.title} className="card reveal p-7 sm:p-8">
                <h3 className="title text-[24px]">{item.title}</h3>
                <p className="mt-3 text-steel">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 pt-28 sm:px-8 sm:pt-36">
          <SectionHead title="Experience" />
          <ol className="mt-12">
            {EXPERIENCE.map((e) => (
              <li
                key={e.title}
                className="reveal grid gap-x-12 gap-y-4 border-t-2 border-ink pb-14 pt-5 lg:grid-cols-[0.8fr_1.2fr]"
              >
                <div>
                  <h3 className="title text-[clamp(24px,2.4vw,34px)]">{e.title}</h3>
                  <p className="mt-2 text-steel">{e.org}</p>
                  <p className="text-steel">{e.period}</p>
                </div>
                <ul className="space-y-3">
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <p className="text-steel">
            BCA, Mohanlal Sukhadia University (2022). English: fluent. Hindi:
            native.
          </p>
        </section>

        <section className="mx-auto max-w-7xl px-5 pt-28 sm:px-8 sm:pt-36">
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

        <section className="mx-auto max-w-7xl px-5 pt-28 sm:px-8 sm:pt-36">
          <SectionHead title="How I think about voice AI" />
          <ol className="mt-12 grid gap-x-12 gap-y-12 md:grid-cols-2">
            {PRINCIPLES.map((p) => (
              <li key={p.n} className="reveal border-t-2 border-ink pt-5">
                <h3 className="display text-[clamp(26px,2.8vw,38px)]">{p.title}</h3>
                <p className="mt-4 max-w-lg text-steel">{p.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mx-auto max-w-7xl px-5 pt-28 sm:px-8 sm:pt-36">
          <div className="panel reveal bg-org p-7 sm:p-14">
            <h2 className="display text-[clamp(34px,5vw,60px)]">Proof, not a deck</h2>
            <p className="mt-5 max-w-2xl text-[clamp(17px,1.5vw,20px)]">
              The Callin.io case study is the résumé: a platform serving 500+
              businesses, roughly 20% lower LLM inference cost and roughly 40%
              fewer cancellations. Read it, or call the live agent on the home
              page, before we talk.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={CASE_PATH} className="btn btn-primary">
                Read the case study
              </Link>
              <Link href="/#agent" className="btn btn-outline">
                Call the agent
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-8 px-5 pt-28 sm:px-8 sm:pt-36 lg:grid-cols-[0.6fr_1.4fr] lg:gap-16">
          <SectionHead title="Not a fit" />
          <ul>
            {HIRE.notFor.map((item) => (
              <li
                key={item}
                className="title border-b border-hair py-5 text-[clamp(18px,1.8vw,22px)]"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section
          id="faq"
          className="mx-auto grid max-w-7xl scroll-mt-16 gap-8 px-5 pt-28 sm:px-8 sm:pt-36 lg:grid-cols-[0.6fr_1.4fr] lg:gap-16"
        >
          <SectionHead title="FAQ" />
          <Faq items={FAQS} />
        </section>

        <section className="pt-28 sm:pt-36">
          <div className="relative isolate overflow-hidden on-dark bg-coal text-white">
            <VoiceField className="[mask-image:radial-gradient(closest-side,transparent_45%,black)]" />
            <div className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 sm:py-32">
              <h2 className="display text-[clamp(44px,8vw,104px)]">Book 20 minutes.</h2>
              <p className="mx-auto mt-6 max-w-xl text-[clamp(17px,1.5vw,20px)] text-white/85">
                Timezone is converted for you. Replies within 24 hours. Bring
                the problem, not a spec. The case study and résumé are ready if
                you want them first.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <a
                  href={LINKS.calendar}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-org"
                >
                  Book 20 minutes
                </a>
                <Link href={CASE_PATH} className="btn btn-glass">
                  Read the case study
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
