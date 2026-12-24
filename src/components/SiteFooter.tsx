import Link from "next/link";
import BharatMark from "@/components/BharatMark";
import PixelCatLazy from "@/components/PixelCatLazy";
import SocialLink from "@/components/SocialLink";

const NETWORKS = ["github", "linkedin", "twitter", "reddit"] as const;

export default function SiteFooter() {
  return (
    <footer className="mx-auto max-w-7xl px-5 pt-14 sm:px-8">
      <PixelCatLazy />
      <div className="flex flex-col gap-5 border-t border-hair py-8 text-[15px] text-steel sm:flex-row sm:items-center sm:justify-between">
        <span className="inline-flex flex-wrap items-center gap-x-[0.4em]">
          © 2026 Hemendra Tripathi · Udaipur, IN <BharatMark />
        </span>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <span className="-ml-2.5 flex sm:ml-0">
            {NETWORKS.map((network) => (
              <SocialLink
                key={network}
                network={network}
                className="h-10 w-10 rounded-full text-[17px] transition-colors hover:bg-ink/8 hover:text-ink"
              />
            ))}
          </span>
          <Link
            href="/cat"
            className="transition-colors hover:text-ink"
            title="Meet the arcade cat"
          >
            Arcade cat
          </Link>
          <span>Designed &amp; built by him</span>
        </div>
      </div>
    </footer>
  );
}
