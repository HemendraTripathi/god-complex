export default function Faq({
  items,
}: {
  items: readonly { question: string; answer: string }[];
}) {
  return (
    <div>
      {items.map((item) => (
        <details key={item.question} className="faq group border-b border-hair">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
            <h3 className="title text-[clamp(18px,1.8vw,22px)]">{item.question}</h3>
            <span
              aria-hidden="true"
              className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink/7 transition-all duration-300 ease-smooth group-open:rotate-45 group-open:bg-mint group-hover:bg-mint"
            >
              <span className="absolute h-0.5 w-3.5 rounded-full bg-ink" />
              <span className="absolute h-3.5 w-0.5 rounded-full bg-ink" />
            </span>
          </summary>
          <p className="max-w-2xl pb-7 pr-12 text-steel">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
