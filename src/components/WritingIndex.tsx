import Link from "next/link";
import WritingCover from "@/components/WritingCover";
import { urlFor } from "@/sanity/lib/image";
import type { PostCard } from "@/sanity/lib/types";

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}

function coverSrc(image: PostCard["coverImage"], width: number) {
  if (!image?.asset) return null;
  return urlFor(image).width(width).fit("max").url();
}

function Meta({ post }: { post: PostCard }) {
  return (
    <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[15px] text-steel">
      <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
      {post.tags?.slice(0, 3).map((tag) => (
        <span key={tag} className="tag">
          {tag}
        </span>
      ))}
    </p>
  );
}

function FeaturedPost({ post }: { post: PostCard }) {
  return (
    <Link
      href={`/writing/${post.slug}`}
      className="group grid gap-7 md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-14"
    >
      <WritingCover
        src={coverSrc(post.coverImage, 1280)}
        preload
        sizes="(min-width: 1024px) 50vw, 100vw"
      />
      <div>
        <Meta post={post} />
        <h3 className="display mt-4 text-[clamp(30px,4vw,50px)]">{post.title}</h3>
        {post.excerpt ? <p className="mt-5 max-w-xl text-steel">{post.excerpt}</p> : null}
        <span className="btn btn-primary mt-7">Read essay</span>
      </div>
    </Link>
  );
}

function PostTile({ post }: { post: PostCard }) {
  return (
    <Link href={`/writing/${post.slug}`} className="group block">
      <WritingCover
        src={coverSrc(post.coverImage, 800)}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
      />
      <div className="mt-5">
        <Meta post={post} />
      </div>
      <h3 className="title mt-2.5 text-[24px] transition-colors group-hover:text-accent">
        {post.title}
      </h3>
      {post.excerpt ? (
        <p className="mt-2 line-clamp-3 text-[16px] text-steel">{post.excerpt}</p>
      ) : null}
    </Link>
  );
}

export default function WritingIndex({ posts }: { posts: PostCard[] }) {
  const [latest, ...rest] = posts;
  if (!latest) return null;
  return (
    <>
      <FeaturedPost post={latest} />
      {rest.length ? (
        <ul className="mt-20 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <li key={post._id} className="reveal">
              <PostTile post={post} />
            </li>
          ))}
        </ul>
      ) : null}
    </>
  );
}
