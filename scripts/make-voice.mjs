/**
 * Records the agent's lines with ElevenLabs into public/voice, with the timing
 * of every word. Run after editing src/lib/script.ts; unchanged lines are kept.
 *
 *   ELEVENLABS_API_KEY=... node scripts/make-voice.mjs
 *
 * Needs ffmpeg.
 */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { BRIEF, INTRO, OUTRO, PERSONA_OPENERS, TOPICS } from "../src/lib/script.ts";
import { lineKey, STEP_MS, toWords } from "../src/lib/voice.ts";

const VOICE = "DODLEQrClDo8wCz460ld"; // Lauren
const MODEL = "eleven_v4";
const DIR = "public/voice";
const MANIFEST = "src/lib/voice-clips.json";

/** Written one way, said another. Applied word by word, so timings still line up. */
const SAID = [
  [/Callin\.io/, "Call-in.io"],
  [/Supabase\/Postgres/, "Supabase, Postgres"],
  [/×/, "times"],
  [/[“”]/g, '"'],
];
const say = (word) => SAID.reduce((w, [from, to]) => w.replace(from, to), word);

const lines = [
  ...INTRO,
  ...Object.values(PERSONA_OPENERS),
  ...BRIEF,
  ...Object.values(TOPICS).flatMap((t) => t.lines),
  ...OUTRO,
];
/** @type {Record<string, import("../src/lib/voice.ts").Clip>} */
const old = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, "utf8")) : {};
const clips = {};

async function record(html) {
  const spoken = toWords(html).map((w) => say(w.text));
  const res = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${VOICE}/with-timestamps?output_format=mp3_44100_128`,
    {
      method: "POST",
      headers: { "content-type": "application/json", "xi-api-key": process.env.ELEVENLABS_API_KEY ?? "" },
      body: JSON.stringify({ text: spoken.join(""), model_id: MODEL, seed: 7 }),
    },
  );
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  const { audio_base64, alignment } = await res.json();
  if (alignment.characters.join("") !== spoken.join("")) throw new Error(`Timings do not match: ${spoken.join("")}`);

  let at = 0;
  const words = spoken.map((w) => {
    const ms = Math.round(alignment.character_start_times_seconds[at] * 1000);
    at += w.length;
    return ms;
  });

  // Even loudness from line to line, and small enough for a phone.
  const mp3 = execFileSync(
    "ffmpeg",
    ["-v", "error", "-i", "-", "-af", "loudnorm=I=-17:TP=-1.5", "-ac", "1", "-ar", "44100", "-b:a", "64k", "-map_metadata", "-1", "-f", "mp3", "-"],
    { input: Buffer.from(audio_base64, "base64") },
  );
  const rate = 8000;
  const pcm = execFileSync("ffmpeg", ["-v", "error", "-i", "-", "-ac", "1", "-ar", `${rate}`, "-f", "s16le", "-"], {
    input: mp3,
    maxBuffer: 1 << 26,
  });
  const samples = new Int16Array(pcm.buffer, pcm.byteOffset, pcm.length >> 1);
  const size = (rate * STEP_MS) / 1000;
  const loud = [];
  for (let i = 0; i < samples.length; i += size) {
    const part = samples.subarray(i, i + size);
    loud.push(Math.sqrt(part.reduce((sum, v) => sum + v * v, 0) / part.length));
  }
  const top = [...loud].sort((a, b) => a - b)[Math.floor(loud.length * 0.95)];

  const file = `${createHash("sha256").update(mp3).digest("hex").slice(0, 10)}.mp3`;
  writeFileSync(`${DIR}/${file}`, mp3);
  return {
    file,
    ms: Math.round((samples.length / rate) * 1000),
    words,
    level: loud.map((v) => Math.min(9, Math.round((v / top) * 9))).join(""),
  };
}

const todo = [...lines];
await Promise.all(
  Array.from({ length: 3 }, async () => {
    for (let html = todo.shift(); html; html = todo.shift()) {
      const key = lineKey(html);
      const kept = old[key];
      clips[key] = kept && existsSync(`${DIR}/${kept.file}`) ? kept : await record(html);
    }
  }),
);

const sorted = Object.fromEntries(lines.map((l) => [lineKey(l), clips[lineKey(l)]]));
writeFileSync(MANIFEST, `${JSON.stringify(sorted)}\n`);
const used = new Set(Object.values(sorted).map((c) => c.file));
for (const f of readdirSync(DIR)) if (f.endsWith(".mp3") && !used.has(f)) rmSync(`${DIR}/${f}`);
console.log(`${lines.length} lines, ${Math.round(Object.values(sorted).reduce((s, c) => s + c.ms, 0) / 1000)} seconds`);
