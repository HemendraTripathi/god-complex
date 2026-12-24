export const LINKS = {
  email: "hemendratripathi880@gmail.com",
  resume: "/Hemendra_Tripathi_Resume.pdf",
  github: "https://github.com/hemendratripathi",
  linkedin: "https://www.linkedin.com/in/hemendratripathi",
  twitter: "https://x.com/hemendra_tr",
  reddit: "https://www.reddit.com/u/hemendra_tripathi",
  callin: "https://callin.io",
  /** 20-minute hiring conversation. */
  calendar: "https://cal.com/hemendratripathi/hiring",
};

export const NAV = [
  ["Work", "/#work"],
  ["Ask my agent", "/#agent"],
  ["Experience", "/#experience"],
  ["Writing", "/writing"],
  ["Hire", "/hire"],
] as const;

export type WorkItem = {
  name: string;
  /** The whole project in one plain sentence. */
  line: string;
  /** Same three questions for every project. */
  facts: [string, string][];
  stack: string;
  visual: "callin" | "condo" | "realead";
  /** Real screenshot, used instead of the drawing when `ready` is true. */
  img: string;
  ready?: boolean;
};

export const WORK: WorkItem[] = [
  {
    name: "Callin.io",
    line: "AI agents that handle a business's phone calls.",
    facts: [
      [
        "What it is",
        "A voice AI platform. Businesses in healthcare and real estate build their own phone agents on it.",
      ],
      [
        "What I did",
        "Built it from the ground up as an engineer. Now I lead it: call path, model routing, architecture and infrastructure spend.",
      ],
      [
        "Result",
        "500+ businesses served, roughly 20% lower LLM cost and roughly 40% fewer cancellations.",
      ],
    ],
    stack: "React / Node.js / Supabase / Stripe / Redis",
    visual: "callin",
    img: "/images/work-callin.png",
  },
  {
    name: "CondoMail",
    line: "An inbox that sorts and answers itself.",
    facts: [
      [
        "What it is",
        "AI agents that sort, draft and auto-reply to email across providers.",
      ],
      ["What I did", "Product architecture and the multi-provider email sync."],
      ["Result", "In production, with early adopters running real inboxes on it."],
    ],
    stack: "React / Node.js / Supabase / Stripe / Firebase",
    visual: "condo",
    img: "/images/work-condomail.png",
  },
  {
    name: "Realead",
    line: "AI that calls property leads and finds the serious ones.",
    facts: [
      [
        "What it is",
        "Connects a business's lead sources, then places AI qualification and follow-up calls.",
      ],
      ["What I did", "Full-stack and mobile build, plus the AI calling flows."],
      [
        "Result",
        "In final beta ahead of release. My agent below uses the same conversational model.",
      ],
    ],
    stack: "React Native / NestJS / Supabase / Stripe",
    visual: "realead",
    img: "/images/work-realead.png",
  },
];

export const CASE = {
  product: "Callin.io",
  eyebrow: "Featured voice AI case study",
  title: "Callin.io: building a voice AI platform that holds up on real calls",
  summary:
    "How I helped take Callin.io from first commit to a platform serving 500+ businesses across healthcare and real estate, with lower cost per call and fewer cancellations.",
  problem: [
    "Every turn of a voice call is a race. If the agent takes too long to answer, the caller hangs up.",
    "Using one large model for everything burned margin on simple turns like greetings and confirmations.",
    "Customers were leaving, and the causes were spread across latency, voice quality, language support and how hard agents were to manage.",
  ],
  approach: [
    {
      title: "Route by complexity",
      body: "Classify each turn and send it to the smallest model that can handle it, keeping large models for hard reasoning. This is what cut inference cost by roughly 20%.",
    },
    {
      title: "Treat latency as a budget",
      body: "Each part of the call path gets a time allowance, and anything that blows it gets fixed first.",
    },
    {
      title: "Choose providers on evidence",
      body: "I compared speech and voice providers side by side and recommended a switch, which the CEO approved.",
    },
    {
      title: "Learn from every call",
      body: "Post-call analytics (goal analysis, sentiment, key moments, recommendations) show customers what to fix in their agents.",
    },
  ],
  metrics: [
    { to: 500, suffix: "+", separator: ",", label: "businesses served" },
    { to: 20, prefix: "~", suffix: "%", label: "lower LLM inference cost" },
    { to: 40, prefix: "~", suffix: "%", label: "fewer cancellations" },
  ] satisfies {
    to: number;
    label: string;
    prefix?: string;
    suffix?: string;
    separator?: string;
  }[],
  /** Pipeline shown in the case study — one hop per ownership surface. */
  architecture: [
    { id: "call", label: "Caller", detail: "Phone or web" },
    { id: "tel", label: "Telephony", detail: "SIP · WebRTC" },
    { id: "orch", label: "Orchestrator", detail: "Routing · cache · latency budget" },
    { id: "runtime", label: "Models", detail: "STT · LLM · TTS" },
    { id: "voice", label: "Post-call analytics", detail: "Insights back to the customer" },
  ],
  stack: ["React", "Node.js", "Supabase", "Stripe", "Redis"],
  quote: "",
  quoteName: "",
  quoteOrg: "",
};

export function formatMetricValue(m: (typeof CASE.metrics)[number]) {
  const n = new Intl.NumberFormat("en-US", {
    useGrouping: Boolean(m.separator),
  }).format(m.to);
  const grouped = m.separator ? n.replace(/,/g, m.separator) : n;
  return `${m.prefix ?? ""}${grouped}${m.suffix ?? ""}`;
}

export const HIRE = {
  eyebrow: "Open to fully remote roles · Remote from India, working with APAC time zones",
  lede:
    "I take real-time voice agents from architecture to production: telephony, model routing, latency and cost. Open to fully remote Applied AI, voice-agent and forward-deployed engineering roles.",
  fits: [
    {
      title: "Voice agents in production",
      body: "SIP/VoIP and WebRTC orchestration, STT/LLM/TTS selection, latency budgets and failover.",
    },
    {
      title: "LLM cost and quality",
      body: "Multi-LLM routing by complexity, self-hosted models and post-call analytics.",
    },
    {
      title: "Technical leadership",
      body: "Architecture decisions, mentoring, and ownership of the roadmap and the infrastructure bill.",
    },
  ],
  notFor: [
    "Prompt-only chatbot wrappers with no telephony",
    "Staff-aug that needs a body in a seat tomorrow",
    "Unpaid test projects or speculative equity-only gigs",
  ],
};

export const PRINCIPLES = [
  {
    n: "01",
    title: "Latency is the product",
    body: "In voice AI, silence is a bug. Every architectural choice (caching, routing, carrier failover) exists to keep the human from hanging up.",
  },
  {
    n: "02",
    title: "Pay for intelligence only when you need it",
    body: "A confirmation doesn't deserve a frontier model. Route by complexity. Your CFO will notice. So will your p95.",
  },
  {
    n: "03",
    title: "Billing that doesn't create tickets",
    body: "If customers argue about invoices, the product is unfinished. Usage ledgers should be boringly correct.",
  },
  {
    n: "04",
    title: "Own the stack's P&L",
    body: "Architecture without vendor spend ownership is theater. I ship the system, and I know what the infra bill was last Tuesday.",
  },
];

export const EXPERIENCE = [
  {
    period: "Feb 2026 to present",
    title: "Technical Lead, AI Voice Platform",
    org: "Appspundit Infotech · Callin.io",
    points: [
      "Own the call path, multi-LLM routing, self-hosted Qwen for post-call analytics, and the AI-agent ticket pipeline.",
      "Own architecture decisions and infrastructure spend for a platform serving 500+ businesses across healthcare and real estate.",
      "Cut LLM inference cost roughly 20% by routing each request by complexity.",
    ],
  },
  {
    period: "Oct 2024 to Jan 2026",
    title: "Software Engineer, AI Voice Platform",
    org: "Appspundit Infotech · Callin.io",
    points: [
      "Built Callin.io from the ground up: voice agents, carrier integrations, multi-tenant architecture and Stripe usage-based billing.",
      "Extended the shared multi-LLM architecture into CondoMail and Realead.",
    ],
  },
  {
    period: "2021 to 2024",
    title: "Earlier: engineering and teaching",
    org: "Aimers Institute",
    points: [
      "Built 10+ web applications across MERN, Django, Flask and Laravel.",
      "Taught 150+ students Python, Django, MERN and Flutter through project-based learning.",
    ],
  },
];

export const CAPABILITIES = [
  {
    title: "Voice AI Systems",
    items: [
      "Real-time telephony: SIP/VoIP and WebRTC",
      "STT/TTS selection, streaming and latency budgets",
      "Multi-LLM routing by complexity and cost",
      "Self-hosted Qwen for post-call analytics",
    ],
  },
  {
    title: "Product & Revenue",
    items: [
      "Usage-based billing architecture",
      "Stripe subscriptions & invoicing",
      "Pricing design & infra cost optimization",
      "Client acquisition & retention",
    ],
  },
  {
    title: "Engineering",
    items: [
      "React, Next.js, React Native",
      "Node.js, NestJS, Python",
      "PostgreSQL (Supabase), Redis",
      "Event-driven systems and REST APIs",
    ],
  },
  {
    title: "Cloud & Leadership",
    items: [
      "Docker, AWS, CI/CD pipelines",
      "System design and architecture decisions",
      "Technical leadership and mentorship",
      "Remote, cross-timezone collaboration",
    ],
  },
];

/** Hire-intent + expertise FAQs — keep answers ~40–60 words for snippet eligibility. */
export const FAQS = [
  {
    question: "Who is Hemendra?",
    answer:
      "Hemendra is Hemendra Tripathi, an AI Voice Engineer and Technical Lead based in Udaipur, India. He leads engineering on Callin.io, a voice AI platform serving 500+ businesses, and works fully remotely.",
  },
  {
    question: "Who is Hemendra Tripathi?",
    answer:
      "Hemendra Tripathi is an AI Voice Engineer and Technical Lead who builds real-time voice agents. At Appspundit Infotech he joined Callin.io as a Software Engineer in October 2024 and became Technical Lead in February 2026. He holds a BCA from Mohanlal Sukhadia University.",
  },
  {
    question: "What is an AI Voice Engineer?",
    answer:
      "An AI Voice Engineer designs and ships real-time voice agents: telephony, speech-to-text and text-to-speech, language-model routing, latency and cost. Hemendra Tripathi does this in production at Callin.io.",
  },
  {
    question: "Which Hemendra Tripathi is the Callin.io technical lead?",
    answer:
      "The one who leads engineering at Callin.io is an AI Voice Engineer based in Udaipur, India, and the author of this site. He is not the journalist or the academics who share the name. His LinkedIn and GitHub are linked from this page.",
  },
  {
    question: "How do I hire an AI Voice Engineer like Hemendra?",
    answer:
      "Book a 20-minute call from the hire page. Hemendra is open to fully remote Applied AI, voice-agent and forward-deployed engineering roles, and replies within 24 hours.",
  },
  {
    question: "What is complexity-aware multi-LLM orchestration?",
    answer:
      "Each turn of a call is classified and sent to the smallest model that can handle it, with large models reserved for hard reasoning. At Callin.io this cut LLM inference cost by roughly 20%.",
  },
  {
    question: "What does Hemendra work on?",
    answer:
      "Real-time voice systems (SIP/VoIP and WebRTC, speech-to-text and text-to-speech, latency budgets), multi-LLM routing and post-call analytics, plus the React, Node.js, Supabase and Stripe platform around them.",
  },
  {
    question: "What results did the Callin.io voice AI platform achieve?",
    answer:
      "Callin.io serves 500+ businesses across healthcare and real estate. Complexity-aware routing cut LLM inference cost by roughly 20%, and cancellations fell by roughly 40%. The case study explains how.",
  },
  {
    question: "What roles is Hemendra open to?",
    answer:
      "Fully remote Applied AI, voice-agent and forward-deployed engineering roles, and technical-lead roles. Remote from India, working with APAC time zones.",
  },
] as const;
