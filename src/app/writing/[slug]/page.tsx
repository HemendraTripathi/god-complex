import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleTracker from "@/components/ArticleTracker";
import JsonLd from "@/components/JsonLd";
import PostBody from "@/components/PostBody";
import PostShare from "@/components/PostShare";
import ZoomableImage from "@/components/ZoomableImage";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import { RiseText } from "@/components/ui";
import WritingAdjacent from "@/components/WritingAdjacent";
import WritingEssayRail from "@/components/WritingEssayRail";
import WritingToc from "@/components/WritingToc";
import {
  CASE_PATH,
  HIRE_PATH,
  OPEN_GRAPH_SITE,
  SHARE_IMAGE,
  blogPostingJsonLd,
  breadcrumbJsonLd,
  jsonLdGraph,
} from "@/lib/seo";
import { SITE, SITE_URL } from "@/lib/site";
import { getAdjacentPosts, getReadingMinutes, getWritingToc } from "@/lib/writing";
import { getPost, getPostSlugs, getPosts } from "@/sanity/lib/fetch";
import { urlFor } from "@/sanity/lib/image";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const posts = await getPostSlugs();
  return posts.map((post) => ({ slug: post.slug }));
}

const SHORT_TITLES: Record<string, string> = {
  "same-job-title-different-pay-2026": "Same Title, Different Pay in 2026",
  "solving-the-right-problem": "Solve the Right Problem First",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};

  const title = SHORT_TITLES[slug] || post.seoTitle || post.title;
  const description =
    post.seoDescription || post.excerpt || SITE.shortDescription;
  const url = `${SITE_URL}/writing/${post.slug}`;
  const ogImage = post.coverImage?.asset
    ? urlFor(post.coverImage).width(1200).height(630).fit("crop").url()
    : SHARE_IMAGE.url;

  return {
    title,
    description,
    alternates: {
      canonical: `/writing/${post.slug}`,
    },
    openGraph: {
      ...OPEN_GRAPH_SITE,
      type: "article",
      title,
      description,
      url,
      publishedTime: post.publishedAt,
      modifiedTime: post._updatedAt,
      authors: [SITE.name],
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@hemendra_tr",
      images: [ogImage],
    },
  };
}

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}

export default async function WritingPostPage({ params }: Props) {
  const { slug } = await params;
  const [post, posts] = await Promise.all([getPost(slug), getPosts()]);
  if (!post) notFound();

  const coverSrc = post.coverImage?.asset
    ? urlFor(post.coverImage).width(1600).fit("max").url()
    : null;
  const coverFullSrc = post.coverImage?.asset
    ? urlFor(post.coverImage).width(2400).fit("max").url()
    : null;
  const toc = getWritingToc(post.body);
  const minutes = getReadingMinutes(post.body);
  const { newer, older } = getAdjacentPosts(posts, post.slug);
  const postUrl = `${SITE_URL}/writing/${post.slug}`;
  const shareTitle = post.seoTitle || post.title;

  return (
    <div>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteNav />
      <ArticleTracker
        slug={post.slug}
        title={shareTitle}
        minutes={minutes}
      />
      <JsonLd
        data={jsonLdGraph([
          blogPostingJsonLd({
            title: post.seoTitle || post.title,
            description:
              post.seoDescription || post.excerpt || SITE.shortDescription,
            url: `${SITE_URL}/writing/${post.slug}`,
            publishedAt: post.publishedAt,
            updatedAt: post._updatedAt,
            imageUrl: coverSrc ?? undefined,
            tags: post.tags,
          }),
          breadcrumbJsonLd([
            { name: "Home", item: SITE_URL },
            { name: "Writing", item: `${SITE_URL}/writing` },
            {
              name: post.title,
              item: `${SITE_URL}/writing/${post.slug}`,
            },
          ]),
        ])}
      />

      <main id="main">
        <article>
          <header className="mx-auto max-w-7xl px-5 pb-12 pt-32 sm:px-8 sm:pb-16 sm:pt-44">
            <Link href="/writing" className="link">
              All writing
            </Link>
            <h1 className="display mt-6 max-w-5xl text-[clamp(38px,6vw,80px)]">
              <RiseText text={post.title} />
            </h1>
            {post.excerpt ? (
              <p className="mt-7 max-w-2xl text-[clamp(18px,1.8vw,22px)] leading-normal text-steel">
                {post.excerpt}
              </p>
            ) : null}
            <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-steel">
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              <span>{minutes} min read</span>
              {post.tags?.slice(0, 4).map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-8 lg:hidden">
              <PostShare url={postUrl} title={shareTitle} />
            </div>
          </header>

          {coverSrc ? (
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <figure className="overflow-hidden rounded-[32px]">
                <ZoomableImage
                  src={coverSrc}
                  fullSrc={coverFullSrc ?? coverSrc}
                  alt={post.coverImage?.alt || post.title}
                  width={1600}
                  height={900}
                  className="h-auto w-full"
                  priority
                  sizes="100vw"
                />
              </figure>
            </div>
          ) : null}

          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,13rem)_minmax(0,42rem)_minmax(0,14rem)] lg:justify-between lg:gap-10 xl:grid-cols-[minmax(0,14rem)_minmax(0,42rem)_minmax(0,16rem)]">
            <aside className="hidden lg:block">
              <WritingEssayRail
                publishedAt={post.publishedAt}
                minutes={minutes}
                url={postUrl}
                title={shareTitle}
                newer={newer}
                older={older}
              />
            </aside>

            <div className="min-w-0">
              <div className="mb-10 lg:hidden">
                <WritingToc items={toc} />
              </div>

              <PostBody value={post.body} toc={toc} />

              <footer className="mt-16 border-t border-hair pt-8">
                <p className="text-steel">
                  Looking for the case study or to hire me? See{" "}
                  <Link
                    href={CASE_PATH}
                    className="link"
                  >
                    Callin.io
                  </Link>{" "}
                  and <Link
                    href={HIRE_PATH}
                    className="link"
                  >Hire</Link>.
                </p>

                <div className="mt-8">
                  <PostShare url={postUrl} title={shareTitle} />
                </div>

                {(newer || older) ? (
                  <div className="mt-10 border-t border-hair pt-8 lg:hidden">
                    <WritingAdjacent newer={newer} older={older} />
                  </div>
                ) : null}

                <div className="mt-10 flex flex-col gap-6 border-t border-hair pt-8 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-[15px] text-steel">
                      Author
                    </p>
                    <p className="title mt-1 text-[22px]">
                      {SITE.name}
                    </p>
                    <p className="mt-1 max-w-sm text-[15px] leading-relaxed text-steel">
                      Technical lead and AI engineer. Builds voice systems that
                      stay up in production.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      href="/writing"
                      className="btn btn-sm btn-quiet"
                    >
                      All writing
                    </Link>
                    <Link
                      href="/hire"
                      className="btn btn-sm btn-primary"
                    >
                      Hire me
                    </Link>
                  </div>
                </div>
              </footer>
            </div>

            <aside className="hidden lg:block">
              <div className="sticky top-28">
                <WritingToc items={toc} />
              </div>
            </aside>
          </div>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
