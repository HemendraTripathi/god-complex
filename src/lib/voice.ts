/** Shared by the call and by scripts/make-voice.ts, which records its lines. */

export type Word = { text: string; tone: string };

/** One recorded line. A line without one is shown silently, at reading pace. */
export type Clip = {
  file: string;
  /** Length, and when each word starts, in ms. */
  ms: number;
  words: number[];
  /** Loudness 0 to 9, one digit per STEP_MS. */
  level: string;
};

export const STEP_MS = 50;

/** Split a scripted line into words, keeping its bold and highlighted parts. */
export function toWords(html: string): Word[] {
  let tone = "";
  const words: Word[] = [];
  for (const part of html.match(/<[^>]+>|[^<\s]+\s*|\s+/g) ?? []) {
    if (part.startsWith("</")) tone = "";
    else if (part.startsWith("<")) tone = part.includes("hl") ? "text-org" : "";
    else words.push({ text: part, tone });
  }
  return words;
}

/** Clips are found by what the line says, so an edited line falls silent until it is recorded again. */
export function lineKey(html: string) {
  let h = 5381;
  for (let i = 0; i < html.length; i++) h = ((h * 33) ^ html.charCodeAt(i)) >>> 0;
  return h.toString(36);
}
