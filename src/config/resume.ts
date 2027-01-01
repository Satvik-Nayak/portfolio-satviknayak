export type ResumeConfig = {
  name: string; location: string; phone: string; email: string;
  linkedinUrl: string; githubUrl: string; defaultTemplate: "classic" | "modern";
  summary: string;
  technicalSkills: readonly { category: string; details: string }[];
  experienceEntries: readonly { title: string; dates: string; bullets: readonly string[] }[];
  projectEntries: readonly { title: string; technologies: string; liveDemoUrl?: string; githubUrl?: string; bullets: readonly string[] }[];
  educationEntries: readonly { degree: string; institution: string; dates: string }[];
  certifications: readonly string[]; languages: readonly string[];
};

export const resumeConfig: ResumeConfig = (/* cms:resumeConfig:start */
{
  "name": "Satvik Nayak",
  "location": "Ankola, Karnataka, India",
  "phone": "+91 8431161859",
  "email": "satviknayak63@gmail.com",
  "linkedinUrl": "https://www.linkedin.com/in/satvikankola/",
  "githubUrl": "https://github.com/Satvik-Nayak/",
  "defaultTemplate": "classic",
  "summary": "2026 Computer Science Engineering graduate with a 15-week software development internship at Edutainer and 5 live deployed web applications using Next.js, React.js, TypeScript, Python, and Cloudflare. Developed FlexiFit (100/100 Desktop Lighthouse across Performance, Accessibility & SEO) and production client websites; grounded in DSA, OOP, DBMS, and REST APIs. Seeking Software Engineer, Full-Stack/Frontend, or Graduate Engineer Trainee roles in Bengaluru or remotely.",
  "technicalSkills": [
    {
      "category": "Languages",
      "details": "Java, Python, C, JavaScript, TypeScript, PHP, Kotlin, SQL"
    },
    {
      "category": "Frontend",
      "details": "React.js, Next.js, HTML5, CSS3, Bootstrap, Responsive Web Design"
    },
    {
      "category": "Backend, DB & Auth",
      "details": "Node.js, Flask, REST APIs, MySQL, MongoDB, SQLite, Convex, Cloudflare D1, Clerk Auth"
    },
    {
      "category": "AI / ML & Vision",
      "details": "Google Gemini API, Vapi AI, MediaPipe, OpenCV, TensorFlow.js, scikit-learn, NumPy, Pandas, RAG"
    },
    {
      "category": "Cloud, Mobile & Tools",
      "details": "Git, GitHub, Cloudflare Pages & Workers, Vercel, GitHub Pages, Android Studio (XML), Tableau, Excel"
    },
    {
      "category": "Core CS & Cloud",
      "details": "Data Structures & Algorithms, OOP, DBMS, OS, Computer Networks, AWS & GCP Fundamentals"
    }
  ],
  "experienceEntries": [
    {
      "title": "Edutainer — Job Ready Software Intern",
      "dates": "Feb 2026 – May 2026",
      "bullets": [
        "Completed a 15-week hands-on internship building responsive web and mobile modules with HTML5, CSS3, JavaScript, Bootstrap, React.js, Kotlin, and Android Studio.",
        "Engineered reusable React components with predictable state management and Android XML UIs while practicing structured debugging."
      ]
    }
  ],
  "projectEntries": [
    {
      "title": "FlexiFit – AI-Powered Fitness Coach",
      "technologies": "React.js, Python, Node.js, Convex, Clerk, Vapi AI, Google Gemini API, MediaPipe, OpenCV, TensorFlow.js",
      "liveDemoUrl": "https://project-flexit.vercel.app/",
      "githubUrl": "https://github.com/Satvik-Nayak/Flexifit",
      "bullets": [
        "Engineered real-time camera pose tracking across 7 yoga pose models and 2 workout rep-counting engines (push-ups, squats) with live form feedback.",
        "Integrated Gemini & Vapi voice coaching across 8 Next.js routes with Clerk auth and indexed Convex tables, scoring 100/100 Desktop Lighthouse in Performance, Accessibility & SEO (0.3s FCP, 0 CLS)."
      ]
    },
    {
      "title": "Developer Portfolio & Authenticated Owner CMS",
      "technologies": "Next.js, TypeScript, Cloudflare Workers, Cloudflare D1, GitHub Pages",
      "liveDemoUrl": "https://satvik-nayak.github.io/portfolio-satviknayak/",
      "githubUrl": "https://github.com/Satvik-Nayak/portfolio-satviknayak",
      "bullets": [
        "Built a portfolio (95 Performance / 100 SEO Desktop Lighthouse) with live GitHub activity, 2 ATS resume templates, and an authenticated Cloudflare Workers CMS (SHA-256 auth, CSP, 8h sessions) managing 8 config modules."
      ]
    },
    {
      "title": "Divine Nest Homestay – Booking & Content Management Website (Freelance Client Project)",
      "technologies": "HTML5, CSS3, JavaScript, Cloudflare Pages, Cloudflare Workers",
      "liveDemoUrl": "https://divine-stay.pages.dev/",
      "githubUrl": "https://github.com/Satvik-Nayak/divine-stay",
      "bullets": [
        "Delivered a production homestay site (98 Performance / 100 SEO Desktop Lighthouse, 29ms TTFB on Cloudflare Pages) with 11 interactive 360° scenes, 11 travel-guide cards, and WhatsApp enquiries.",
        "Implemented Cloudflare Workers manager controls for room rates, seasonal offers, and review moderation alongside 6 light/dark themes."
      ]
    },
    {
      "title": "SN Tech Solutions – Business Portal (Independent Project)",
      "technologies": "Next.js, TypeScript, Responsive Web Design",
      "liveDemoUrl": "https://www.sntechsolutions.in/",
      "githubUrl": "https://github.com/Satvik-Nayak/SN-Tech-Solutions",
      "bullets": [
        "Engineered a mobile-friendly service catalogue and quote-enquiry portal (97 Performance / 100 Accessibility / 100 SEO Lighthouse, 10 UI themes; college-era independent showcase)."
      ]
    },
    {
      "title": "Vistara Trails – Full-Stack Travel Booking Platform",
      "technologies": "React.js, JavaScript, Node.js, Cloudflare Pages, D1, REST APIs, GSAP",
      "liveDemoUrl": "https://vistara-trails.pages.dev/",
      "githubUrl": "https://github.com/Satvik-Nayak/vistara-trails",
      "bullets": [
        "Developed a full-stack travel booking platform featuring 74 tourist destinations, custom itinerary planning and dynamic group-based package pricing.",
        "Implemented secure admin authentication, REST APIs, customer enquiry tracking, and CRUD operations using Cloudflare D1.",
        "Deployed a responsive bilingual website on Cloudflare Pages and validated backend functionality through 20 automated tests."
      ]
    },
    {
      "title": "Jayadeva Construction – Full-Stack Business Management Website",
      "technologies": "HTML5, CSS3, JavaScript, REST APIs, Cloudflare Workers, D1, GitHub Actions",
      "liveDemoUrl": "https://satvik-nayak.github.io/jayadev-construction-website/",
      "githubUrl": "https://github.com/Satvik-Nayak/jayadev-construction-website",
      "bullets": [
        "Developed a responsive construction business website featuring dynamic project listings, interactive interior galleries, and WhatsApp quotation enquiries.",
        "Implemented administrator authentication, REST APIs, project management, and database-backed billing and quotation modules using Cloudflare Workers and D1.",
        "Configured automated CI/CD deployment through GitHub Actions and GitHub Pages."
      ]
    }
  ],
  "educationEntries": [
    {
      "degree": "B.E., Computer Science Engineering",
      "institution": "Anjuman Institute of Technology and Management, Bhatkal (VTU)",
      "dates": "2022 – 2026"
    },
    {
      "degree": "Pre-University (PCMB)",
      "institution": "Govt. PU College, Kumta",
      "dates": "2020–2022"
    },
    {
      "degree": "SSLC",
      "institution": "Sri Katagideva Secondary School, Ankola",
      "dates": "2019–2020"
    }
  ],
  "certifications": [
    "Deloitte Australia Data Analytics Job Simulation (Forage, Jul 2026 — Excel & Tableau)",
    "Web Development (Internshala)",
    "Python Programming for Academic Projects (Govt. College, Rajahmundry)",
    "Java Programming & C Programming (DataFlair)"
  ],
  "languages": [
    "English",
    "Kannada",
    "Hindi"
  ]
}
/* cms:resumeConfig:end */) as const;
