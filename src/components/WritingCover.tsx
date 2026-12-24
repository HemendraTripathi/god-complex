import Image from "next/image";
import { VoiceBars } from "@/components/ui";

export default function WritingCover({
  src,
  sizes,
  preload = false,
}: {
  src: string | null;
  sizes: string;
  preload?: boolean;
}) {
  return (
    <div
      className={`relative flex aspect-video items-center justify-center overflow-hidden rounded-[28px] ${src ? "bg-ink/6" : "bg-mint"}`}
      aria-hidden="true"
    >
      {src ? (
        <Image
          src={src}
          alt=""
          fill
          sizes={sizes}
          preload={preload}
          className="object-contain transition-transform duration-700 ease-smooth group-hover:scale-[1.04]"
        />
      ) : (
        <VoiceBars className="h-1/3 !gap-2.5" barClassName="bg-pine !w-2.5" />
      )}
    </div>
  );
}
