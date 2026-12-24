"use client";

import dynamic from "next/dynamic";

const Threads = dynamic(() => import("@/components/Threads"), { ssr: false });

/** Two voices as one field of threads: agent mint fraying into caller lilac. */
export default function VoiceField({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 ${className}`}
    >
      <Threads
        color="#8debc4"
        accentColor="#d2c6ff"
        lineCount={64}
        amplitude={1.5}
        distance={0.5}
        angle={-8}
        speed={0.45}
        thickness={0.7}
        softness={1}
        taper={0.7}
        opacity={0.75}
        enableMouseInteraction
      />
    </div>
  );
}
