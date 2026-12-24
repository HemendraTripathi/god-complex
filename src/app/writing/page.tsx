import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import { PageHero } from "@/components/ui";
import WritingIndex from "@/components/WritingIndex";
import {
  OPEN_GRAPH_SITE,
  SHARE_IMAGE,
  breadcrumbJsonLd,
  jsonLdGraph,
  writingCollectionJsonLd,
} from "@/lib/seo";
import { SITE, SITE_URL } from "@/lib/site";
import { getPosts } from "@/sanity/lib/fetch";

const TITLE = "Writing on Leadership & Shipping";
const DESCRIPTION =
  "Essays on technical leadership, choosing the right problem, and how Hemendra Tripathi thinks about engineering.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/writing",
    types: {
      "application/rss+xml": `${SITE_URL}/feed.xml`,
    },
  },
  openGraph: {
    ...OPEN_GRAPH_SITE,
    type: "website",
    title: `${TITLE} · ${SITE.name}`,
    description: DESCRIPTION,
    url: `${SITE_URL}/writing`,
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} · ${SITE.name}`,
    description: DESCRIPTION,
    creator: "@hemendra_tr",
    images: [SHARE_IMAGE.url],
  },
};

export default async function WritingIndexPage() {
  const posts = await getPosts();

  return (
    <div>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteNav />
      <JsonLd
        data={jsonLdGraph([
          writingCollectionJsonLd(posts.length),
          breadcrumbJsonLd([
            { name: "Home", item: SITE_URL },
            { name: "Writing", item: `${SITE_URL}/writing` },
          ]),
        ])}
      />

      <main id="main">
        <PageHero tone="lilac" kicker="Essays and notes" title="Writing">
          <p className="mt-7 max-w-2xl text-[clamp(18px,1.8vw,22px)] leading-normal">
            {DESCRIPTION}
          </p>
        </PageHero>

        <section className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8 sm:pt-24">
          <h2 className="sr-only">All essays</h2>
          {posts.length === 0 ? (
            <p className="max-w-xl text-[20px] text-steel">
              First piece is on the way. Meanwhile,{" "}
              <Link
                href="/#contact"
                prefetch={false}
                className="link"
              >
                say hello
              </Link>
              .
            </p>
          ) : (
            <WritingIndex posts={posts} />
          )}
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
