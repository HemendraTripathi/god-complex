/** Copy for /work/readwith only. */
export const READWITH_STORY = {
  title: "Someone to talk to at 1 a.m.",
  pageTitle: "Why I built Readwith",
  description:
    "Readwith began as the app I wanted in the middle of a book. The story of building an AI reading companion alone, and why I built its voice twice.",
} as const;

export const CHAPTERS = 61;

/** What a companion could fairly say about Mr. Darcy, by chapter reached. */
export const DARCY: { from: number; says: string }[] = [
  { from: 1, says: "We haven't met him yet. Ask me again after the ball." },
  { from: 3, says: "Cold. He called Elizabeth “tolerable” where she could hear it. I wouldn't warm to him either." },
  { from: 16, says: "Worse than cold, if Wickham is telling the truth. But we've only heard one side." },
  { from: 35, says: "That letter changes things. Wickham left a lot out, didn't he?" },
  { from: 43, says: "His own housekeeper adores him. Elizabeth is starting to wonder if she got him wrong. So am I." },
  { from: 52, says: "He found Wickham, paid his debts and saved Lydia's name. Then he asked them to keep it quiet." },
  { from: 58, says: "Proud, and then he learned better. So did she. When did you see it coming?" },
];

export const CHOICES: [string, string][] = [
  ["One companion per book", "You name it, and it belongs to that title. It's never one chatbot for your whole shelf."],
  ["The page stays quiet", "No feeds, no badges, no pop-ups. The companion waits until you want it."],
  ["Reading never locks", "Only talking uses credits. When they run out, your book stays open."],
];
