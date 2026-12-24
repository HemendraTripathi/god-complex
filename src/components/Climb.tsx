import { CAREER, LINKS, SIDE_PROJECT } from "@/lib/content";

const SIZES = [
  "text-[clamp(34px,5vw,84px)]",
  "text-[clamp(46px,8.4vw,140px)]",
  "text-[clamp(52px,12.6vw,240px)]",
];

/** The career, set so the type grows with the role. */
export default function Climb() {
  return (
    <section id="experience" className="scroll-mt-0 bg-paper px-5 py-28 sm:px-8 sm:py-40">
      <h2 className="sr-only">Experience</h2>
      <ol className="space-y-16 sm:space-y-24">
        {CAREER.map((c, i) => (
          <li key={c.role} className="climb">
            <h3 className={`display ${SIZES[i]}`}>{c.role}</h3>
            <p className="title mt-4 max-w-2xl text-[clamp(19px,1.9vw,29px)] !leading-[1.25] sm:mt-6">
              <span className="text-accent">{c.period}.</span> {c.line}
            </p>
          </li>
        ))}
      </ol>
      <p className="title mt-16 max-w-2xl text-[clamp(19px,1.9vw,29px)] !leading-[1.25] sm:mt-24">
        <span className="text-accent">On the side,</span> I&rsquo;m building {SIDE_PROJECT.name}. It{" "}
        {SIDE_PROJECT.line}
      </p>
      <a href={LINKS.resume} download className="btn btn-primary mt-14">
        Download résumé
      </a>
    </section>
  );
}
