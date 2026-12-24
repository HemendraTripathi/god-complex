/**
 * Product stand-ins. To use a real screenshot, add the file at `src`
 * and set `ready`; the drawing is only a stand-in until then.
 */
/* eslint-disable @next/next/no-img-element */

export default function MockVisual({
  kind,
  src,
  alt,
  ready = false,
}: {
  kind: "condo" | "realead";
  src: string;
  alt: string;
  ready?: boolean;
}) {
  if (ready) {
    return (
      <img
        src={src}
        alt={alt}
        width={1200}
        height={900}
        loading="lazy"
        decoding="async"
        className="aspect-[4/3] w-full rounded-[28px] object-cover"
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`Illustration of ${alt}`}
      className={`flex aspect-square items-center overflow-hidden rounded-[28px] p-5 sm:aspect-[4/3] sm:p-10 ${kind === "condo" ? "bg-lilac" : "bg-mint"}`}
    >
      {kind === "condo" ? <CondoMock /> : <RealeadMock />}
    </div>
  );
}

function CondoMock() {
  return (
    <div className="w-full space-y-2.5">
      {[
        ["Return dispute", "Customer", "Draft ready", true],
        ["Newsletters", "Promotions", "Archived", false],
        ["Partnership inquiry", "Lead", "Draft ready", true],
        ["Receipts", "Finance", "Sorted", false],
      ].map(([title, from, status, draft]) => (
        <div
          key={String(title)}
          className="flex items-center gap-3 rounded-[20px] bg-white px-4 py-3 transition-transform duration-500 ease-smooth odd:group-hover:translate-x-2 even:group-hover:-translate-x-2 sm:px-5"
        >
          <span className="min-w-0 flex-1 leading-snug">
            <span className="block truncate text-[16px] font-semibold">{title}</span>
            <span className="block text-[14px] text-steel">{from}</span>
          </span>
          <span
            className={`shrink-0 rounded-full px-3 py-1 text-[14px] font-medium ${draft ? "bg-mint" : "bg-ink/7"}`}
          >
            {status}
          </span>
        </div>
      ))}
    </div>
  );
}

function RealeadMock() {
  return (
    <div className="mx-auto w-full max-w-sm rounded-[28px] bg-white p-5 transition-transform duration-500 ease-smooth group-hover:-translate-y-2 sm:p-6">
      <div className="flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-lilac font-semibold">
          JH
        </span>
        <span className="leading-snug">
          <span className="title block text-[18px]">Jordan Hale</span>
          <span className="block text-[15px] text-steel">3 bed, downtown</span>
        </span>
      </div>
      <ul className="mt-5 space-y-2.5 text-[15.5px]">
        {[
          ["Budget", "Confirmed", true],
          ["Move-in date", "Confirmed", true],
          ["Viewing", "Asking now", false],
        ].map(([label, value, done]) => (
          <li key={String(label)} className="flex items-center gap-3">
            <span
              className={`flex h-6 w-6 items-center justify-center rounded-full ${done ? "bg-accent text-white" : "border-2 border-accent"}`}
            >
              {done ? (
                <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m4 10.5 4 4 8-9" />
                </svg>
              ) : null}
            </span>
            <span className="flex-1 font-medium">{label}</span>
            <span className="text-steel">{value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
