import { PhoneCall } from "@/components/LiveCall";
import Phone from "@/components/Phone";
import { VoiceBars } from "@/components/ui";
import type { WorkItem } from "@/lib/content";

/**
 * The object at the centre of a project screen. Drawings stand in for real
 * screenshots: add the file at `img` and set `ready` in content.ts to swap.
 */
export default function MockVisual({ item }: { item: WorkItem }) {
  if (item.ready) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={item.img} alt={`${item.name} screenshot`} loading="lazy" className="w-[min(88vw,760px)] rounded-xl" />
    );
  }
  if (item.visual === "callin") {
    return (
      <Phone>
        <PhoneCall />
      </Phone>
    );
  }
  if (item.visual === "readwith") {
    return (
      <picture>
        <source media="(min-width: 1024px)" srcSet={item.img} width={1600} height={1075} />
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
  return item.visual === "condo" ? <MailPile /> : <LeadCall />;
}

const MAIL = [
  { from: "A resident", subject: "Return dispute", status: "Drafted", hot: true, tilt: -4, x: -14 },
  { from: "Promotions", subject: "Newsletters", status: "Archived", hot: false, tilt: 3, x: 26 },
  { from: "A new lead", subject: "Partnership inquiry", status: "Drafted", hot: true, tilt: -2, x: -30 },
  { from: "Finance", subject: "Receipts", status: "Sorted", hot: false, tilt: 4, x: 18 },
];

function MailPile() {
  return (
    <div role="img" aria-label="Illustration: four emails, already sorted or answered" className="w-[min(80vw,500px)] pb-16 lg:w-[min(36vw,500px)] lg:pb-0 lg:pt-[4svh]">
      {MAIL.map((m, i) => (
        <div
          key={m.subject}
          className="mail relative -mt-3 rounded-xl bg-paper px-6 pb-8 pt-7 text-ink shadow-[0_18px_40px_-12px_rgba(0,0,0,0.55)]"
          style={{ rotate: `${m.tilt}deg`, translate: `${m.x}px`, zIndex: i }}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[15px] text-steel">{m.from}</p>
              <p className="title mt-0.5 text-[clamp(20px,1.8vw,26px)]">{m.subject}</p>
            </div>
            <span className={`mt-1 shrink-0 rounded-full px-3.5 py-1.5 text-[14px] font-semibold ${m.hot ? "bg-org" : "bg-ink/8"}`}>
              {m.status}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

function LeadCall() {
  return (
    <div role="img" aria-label="Illustration: the AI on a call with a property lead, checking budget, move-in date and viewing">
      <Phone dark>
        <div className="text-center">
          <p className="text-[15px] text-paper/70">Calling a lead</p>
          <p className="title mt-1 text-[30px]">Jordan Hale</p>
          <VoiceBars on className="mx-auto mt-6 h-12 w-fit !gap-2" barClassName="bg-org !w-2" />
        </div>
        <ul className="mt-8 space-y-2.5">
          {[
            ["Budget", "Confirmed"],
            ["Move-in date", "Confirmed"],
            ["Viewing", "Asking now"],
          ].map(([k, v], i) => (
            <li key={k} className={`flex justify-between rounded-2xl px-4 py-3.5 text-[16px] ${i < 2 ? "bg-paper/10" : "bg-org font-semibold text-ink"}`}>
              <span>{k}</span>
              <span className={i < 2 ? "text-paper/70" : ""}>{v}</span>
            </li>
          ))}
        </ul>
      </Phone>
    </div>
  );
}
