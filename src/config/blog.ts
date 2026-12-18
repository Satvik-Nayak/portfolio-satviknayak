export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  summary: string;
  isEditableDraft?: boolean;
  sections: {
    heading: string;
    body: string;
  }[];
}

export const blogArticles: BlogArticle[] = [
  {
    slug: "integrating-ai-apis-in-modern-web-apps",
    title: "What went into voice guidance for FlexiFit",
    category: "AI & Full-Stack",
    summary:
      "How FlexiFit brings together workout recommendations, voice interaction and a user’s saved plans.",
    isEditableDraft: true,
    sections: [
      {
        heading: "Separating UI State from AI Orchestration",
        body: "Keep sensitive API keys strictly on the server or backend actions, validate user inputs before invoking LLM endpoints, and design clear loading and fallback states for real-time voice or text responses.",
      },
      {
        heading: "Pairing Authentication with Personalization",
        body: "Using structured identity layers like Clerk alongside reactive backends such as Convex allows personalized recommendations to remain scoped cleanly to each authenticated user.",
      },
    ],
  },
  {
    slug: "bridging-software-and-it-infrastructure",
    title: "What I ask before starting a client project",
    category: "Entrepreneurship",
    summary:
      "The questions are similar whether I’m planning a website, a network or a CCTV installation. Someone has to use and maintain it after launch.",
    isEditableDraft: true,
    sections: [
      {
        heading: "Requirements Clarity Comes First",
        body: "Whether delivering a web application or an IP CCTV and LAN infrastructure setup, gathering clear client requirements upfront prevents costly rework later.",
      },
      {
        heading: "Reliability Over Complexity",
        body: "Businesses value systems that stay online, are easy to maintain, and solve operational bottlenecks cleanly.",
      },
    ],
  },
];
