import type { ReactNode } from "react";

/** Runs off the bottom of the screen, so only its top half ever matters. */
export default function Phone({ dark = false, children }: { dark?: boolean; children: ReactNode }) {
  return (
    <div className="w-[320px] rounded-t-[54px] bg-ink px-2.5 pt-2.5 shadow-[0_0_0_1.5px_#4a4a4a] sm:w-[350px]">
      <div className={`h-[520px] overflow-hidden rounded-t-[44px] px-5 pt-3 lg:h-[100svh] ${dark ? "on-dark bg-[#242424] text-paper" : "bg-paper text-ink"}`}>
        <div className="mx-auto mb-7 h-[26px] w-[92px] rounded-full bg-black" />
        {children}
      </div>
    </div>
  );
}
