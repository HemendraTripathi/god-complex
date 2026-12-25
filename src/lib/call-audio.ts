import clips from "@/lib/voice-clips.json";
import { type Clip, lineKey, STEP_MS } from "@/lib/voice";

const CLIPS = clips as Record<string, Clip>;
// A moment of silence, for switching the player on inside a tap.
const HUSH = "data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA==";

/**
 * The agent's voice: one player for the whole call, because phones only allow
 * sound from a player that a tap has started.
 */
export function createCallAudio() {
  const player = new Audio();
  const ready = new Map<string, string>();
  const asked = new Set<string>();
  let now: Clip | null = null;
  let finish: (() => void) | null = null;
  let gone = false;
  let held = false;

  const stop = () => {
    player.pause();
    now = null;
    finish?.();
    finish = null;
  };

  return {
    clip: (html: string): Clip | undefined => CLIPS[lineKey(html)],

    /** Fetch lines shortly before they may be needed. */
    load(lines: string[]) {
      for (const html of lines) {
        const file = CLIPS[lineKey(html)]?.file;
        if (!file || asked.has(file)) continue;
        asked.add(file);
        fetch(`/voice/${file}`)
          .then((r) => (r.ok ? r.blob() : Promise.reject()))
          .then((b) => {
            if (!gone) ready.set(file, URL.createObjectURL(b));
          })
          .catch(() => asked.delete(file));
      }
    },

    /** Call inside a tap, so the browser lets this player speak later. */
    unlock() {
      player.src = HUSH;
      player.play().catch(() => {});
    },

    /**
     * Start a line. `started` is false if the sound can't play or takes too
     * long; `done` settles when the line ends or is stopped.
     */
    play(clip: Clip) {
      stop();
      const done = new Promise<void>((r) => (finish = r));
      const mine = finish;
      const over = () => {
        if (finish === mine) stop();
      };
      player.onended = over;
      player.onerror = over;
      player.src = ready.get(clip.file) ?? `/voice/${clip.file}`;
      const started = new Promise<boolean>((r) => {
        const late = setTimeout(() => r(false), 2500);
        const settle = (ok: boolean) => {
          clearTimeout(late);
          r(ok);
        };
        player.onplaying = () => {
          if (finish === mine) now = clip;
          if (held) player.pause();
          settle(finish === mine);
        };
        player.play().catch(() => settle(false));
        done.then(() => settle(false));
      });
      return { started, done };
    },

    stop,

    /** Hold the voice while nobody is there to hear it. */
    hold(on: boolean) {
      held = on;
      if (!now) return;
      if (on) player.pause();
      else player.play().catch(stop);
    },

    /** How loud the voice is right now, 0 to 1; null when it isn't speaking. */
    level() {
      if (!now) return null;
      return Number(now.level[Math.floor((player.currentTime * 1000) / STEP_MS)] ?? 0) / 9;
    },

    dispose() {
      gone = true;
      stop();
      player.removeAttribute("src");
      for (const url of ready.values()) URL.revokeObjectURL(url);
    },
  };
}

export type CallAudio = ReturnType<typeof createCallAudio>;
