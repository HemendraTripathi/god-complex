import { PhoneCall } from "@/components/LiveCall";
import Phone from "@/components/Phone";
import type { WorkItem } from "@/lib/content";

/** The object at the centre of a project screen. */
export default function MockVisual({ name }: { name: WorkItem["name"] }) {
  if (name === "Callin.io") {
    return (
      <Phone>
        <PhoneCall />
      </Phone>
    );
  }
  return (
    <picture>
      <source media="(min-width: 1024px)" srcSet="/images/work-readwith.webp" width={1600} height={1075} />
      <img
        src="/images/work-readwith-phone.webp"
        alt="The Readwith home page: a painted lake at sunrise and the words Every book invites a different kind of conversation"
        width={780}
        height={1200}
        loading="lazy"
        className="mt-12 h-auto w-[min(78vw,350px)] rounded-[28px] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)] lg:mt-[11svh] lg:w-[min(39vw,74svh)] lg:rounded-2xl min-[106.25rem]:w-[min(29vw,48svh)]"
      />
    </picture>
  );
}
