/** Canonical production origin — override with NEXT_PUBLIC_SITE_URL if needed. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://hemendra.readwith.io";

/** Hostname only, for visible copy and robots Host. */
export const SITE_HOST = SITE_URL.replace(/^https?:\/\//, "");

export const SITE = {
  url: SITE_URL,
  name: "Hemendra Tripathi",
  title: "Hemendra Tripathi | Founding Engineer, Voice AI",
  description:
    "I build AI people can talk to: Callin.io, a voice platform serving 500+ businesses, and Readwith, my own reading companion. Open to hire.",
  shortDescription:
    "Hemendra Tripathi, Founding Engineer and Technical Lead. Builds AI people can talk to: Callin.io and Readwith. Open to hire.",
  profileDescription:
    "Hemendra Tripathi is a Founding Engineer and Technical Lead building Callin.io, a voice AI platform, and founder of Readwith, an AI reading companion. Remote from India.",
  caseTitle: "Callin.io Voice AI Case Study",
  caseDescription:
    "How Callin.io scaled voice agents serving 500+ businesses, cut LLM cost roughly 20%, and designed telephony and billing around latency.",
  hireTitle: "Hire an AI Voice Engineer",
  hireDescription:
    "Hire Hemendra Tripathi, Founding Engineer and Technical Lead at Callin.io and founder of Readwith. Production voice agents, multi-LLM routing, fully remote from India.",
  locale: "en_US",
  email: "hemendratripathi880@gmail.com",
  location: "Udaipur, IN",
  jobTitle: "Founding Engineer and Technical Lead",
} as const;
