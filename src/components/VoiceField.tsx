"use client";

import dynamic from "next/dynamic";

const Threads = dynamic(() => import("@/components/Threads"), { ssr: false });

/** A field of voice-like threads, orange fraying into cream. */
export default function VoiceField({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 ${className}`}
    >
      <Threads
        color="#ff4d00"
        accentColor="#ece9e2"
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
