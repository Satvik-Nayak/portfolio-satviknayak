export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  summary: string;
  isEditableDraft?: boolean;
  galleryPaths?: string[];
  sections: {
    heading: string;
    body: string;
  }[];
}

export const blogArticles: BlogArticle[] = /* cms:blogArticles:start */
[
  {
    "slug": "integrating-ai-apis-in-modern-web-apps",
    "title": "Designing Practical AI-Powered Web Applications with Gemini & Voice APIs",
    "category": "AI & Full-Stack",
    "summary": "Architectural notes from building FlexiFit—combining React.js, reactive backends, authentication, and conversational AI responsibly.",
    "isEditableDraft": true,
    "sections": [
      {
        "heading": "Separating UI State from AI Orchestration",
        "body": "Keep sensitive API keys strictly on the server or backend actions, validate user inputs before invoking LLM endpoints, and design clear loading and fallback states for real-time voice or text responses."
      },
      {
        "heading": "Pairing Authentication with Personalization",
        "body": "Using structured identity layers like Clerk alongside reactive backends such as Convex allows personalized recommendations to remain scoped cleanly to each authenticated user."
      }
    ],
    "galleryPaths": []
  },
  {
    "slug": "bridging-software-and-it-infrastructure",
    "title": "Lessons from Running SN Tech Solutions Alongside a CSE Degree",
    "category": "Entrepreneurship",
    "summary": "How coordinating real-world client deployments across web development, networking, and security systems sharpens software engineering discipline.",
    "isEditableDraft": true,
    "sections": [
      {
        "heading": "Requirements Clarity Comes First",
        "body": "Whether delivering a web application or an IP CCTV and LAN infrastructure setup, gathering clear client requirements upfront prevents costly rework later."
      },
      {
        "heading": "Reliability Over Complexity",
        "body": "Businesses value systems that stay online, are easy to maintain, and solve operational bottlenecks cleanly."
      }
    ],
    "galleryPaths": []
  }
]
/* cms:blogArticles:end */;
