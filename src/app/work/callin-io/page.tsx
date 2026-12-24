import type { Metadata } from "next";
import Link from "next/link";
import CaseChapters from "@/components/CaseChapters";
import JsonLd from "@/components/JsonLd";
import LiveCall from "@/components/LiveCall";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import { Metrics, PageHero } from "@/components/ui";
import { CALLIN_CASE } from "@/lib/callin-case";
import { CASE, LINKS } from "@/lib/content";
import {
  CASE_PATH,
  CASE_URL,
  HIRE_PATH,
  OPEN_GRAPH_SITE,
  SHARE_IMAGE,
  breadcrumbJsonLd,
  caseStudyJsonLd,
  jsonLdGraph,
} from "@/lib/seo";
import { SITE, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: `${SITE.caseTitle} · ${SITE.name}`,
  },
  description: SITE.caseDescription,
  alternates: {
    canonical: CASE_PATH,
  },
  openGraph: {
    ...OPEN_GRAPH_SITE,
    type: "article",
    title: SITE.caseTitle,
    description: SITE.caseDescription,
    url: CASE_URL,
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.caseTitle,
    description: SITE.caseDescription,
    creator: "@hemendra_tr",
    images: [SHARE_IMAGE.url],
  },
};

export default function CallinCaseStudyPage() {
  return (
    <div>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteNav />
      <JsonLd
        data={jsonLdGraph([
          caseStudyJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", item: SITE_URL },
            { name: "Callin.io case study", item: CASE_URL },
          ]),
        ])}
      />

      <main id="main">
        <PageHero
          tone="mint"
          kicker={`${CASE.product}, production voice AI`}
          title={`${CASE.product} voice AI case study`}
        >
          <p className="mt-7 max-w-2xl text-[clamp(18px,1.8vw,22px)] leading-normal">
            {SITE.caseDescription} 9M+ conversation minutes processed (per
            Callin.io).
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={LINKS.callin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Visit callin.io
            </a>
            <Link href={HIRE_PATH} className="btn btn-quiet">
              Hire this lead
            </Link>
          </div>
        </PageHero>

        <section className="mx-auto max-w-7xl px-5 pt-16 sm:px-8 sm:pt-24">
          <Metrics />
        </section>

        <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pt-24 sm:px-8 sm:pt-32 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <h2 className="display max-w-xl text-[clamp(32px,4.4vw,54px)]">
              {CALLIN_CASE.demoKicker}
            </h2>
            <p className="mt-6 max-w-xl text-steel">
              This is the canonical write-up of the work: routing each turn by
              complexity, a latency budget on the call path, and post-call
              analytics that show what to fix. If you are hiring an AI Voice
              Engineer or technical lead, start here, then{" "}
              <Link href={HIRE_PATH} className="link">
                book 20 minutes
              </Link>
              .
            </p>
          </div>
          <LiveCall />
        </section>

        <CaseChapters />

        <section className="mx-auto max-w-7xl px-5 pt-28 sm:px-8">
          <div className="panel reveal bg-lilac p-7 sm:p-14">
            <p className="display max-w-3xl text-[clamp(28px,3.8vw,46px)] !leading-[1.1]">
              {CALLIN_CASE.close}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={HIRE_PATH} className="btn btn-primary">
                Hire this lead
              </Link>
              <a
                href={LINKS.calendar}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-quiet"
              >
                Book 20 minutes
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
