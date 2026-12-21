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
  "email": "ankolasatvik@gmail.com",
  "linkedinUrl": "https://www.linkedin.com/in/satvikankola/",
  "githubUrl": "https://github.com/Satvik-Nayak/",
  "defaultTemplate": "classic",
  "summary": "2026 Computer Science Engineering graduate experienced in full-stack web applications, database-driven systems, and AI-powered products. Completed a 15-week software internship at Edutainer and shipped production client websites (Next.js, TypeScript, Cloudflare) plus FlexiFit, a real-time AI fitness platform. Grounded in DSA, OOP, DBMS, and REST APIs; seeking Software Engineer, Full-Stack/Frontend, or GET roles (Bengaluru / Remote).",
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
      "category": "Backend, Databases & Auth",
      "details": "Node.js, Flask, REST APIs, MySQL, MongoDB, SQLite, Convex, Cloudflare D1, Clerk Authentication"
    },
    {
      "category": "AI / ML & Vision",
      "details": "Google Gemini API, Vapi AI, MediaPipe, OpenCV, TensorFlow, scikit-learn, NumPy, Pandas, RAG"
    },
    {
      "category": "Cloud, Mobile & Analytics",
      "details": "Git, GitHub, Cloudflare Pages & Workers, Vercel, GitHub Pages, Android Studio (XML), Tableau, Excel"
    },
    {
      "category": "Core CS & Cloud",
      "details": "Data Structures & Algorithms, OOP, DBMS, Operating Systems, Computer Networks, AWS & GCP Fundamentals"
    }
  ],
  "experienceEntries": [
    {
      "title": "Edutainer — Job Ready Software Intern",
      "dates": "Feb 2026 – May 2026",
      "bullets": [
        "Completed a 15-week hands-on internship building responsive web and mobile modules with HTML5, CSS3, JavaScript, Bootstrap, React.js, Kotlin, and Android Studio.",
        "Engineered reusable React components with state management and Android XML UIs while practicing structured debugging."
      ]
    },
    {
      "title": "SN Tech Solutions — Founder & Lead Web Developer (Independent)",
      "dates": "2023 – Present",
      "bullets": [
        "Built and deployed production client websites and enquiry workflows with Next.js, TypeScript and Cloudflare Pages/Workers.",
        "Translated client requirements into responsive web apps; managed implementation, deployment, maintenance and improvements."
      ]
    }
  ],
  "projectEntries": [
    {
      "title": "FlexiFit – AI-Powered Fitness Coach",
      "technologies": "React.js, Python, Node.js, Convex, Clerk, Vapi AI, Google Gemini API, MediaPipe, OpenCV, TensorFlow",
      "liveDemoUrl": "https://project-flexit.vercel.app/",
      "githubUrl": "https://github.com/Satvik-Nayak/Flexifit",
      "bullets": [
        "Built an interactive AI fitness platform delivering real-time camera pose tracking, rep counting, and exercise form feedback.",
        "Integrated Gemini and Vapi voice coaching for personalized workout/diet plans with Clerk auth and Convex storage."
      ]
    },
    {
      "title": "Divine Nest Homestay – Booking & Content Management Website",
      "technologies": "HTML5, CSS3, JavaScript, Cloudflare Pages, Cloudflare Workers",
      "liveDemoUrl": "https://divine-stay.pages.dev/",
      "githubUrl": "https://github.com/Satvik-Nayak/divine-stay",
      "bullets": [
        "Developed a responsive homestay website with 360° virtual tours, property media, travel guide, and WhatsApp enquiries.",
        "Implemented owner/manager workflows via Cloudflare Workers for room rates, seasonal offers, and review approvals."
      ]
    },
    {
      "title": "Developer Portfolio & Authenticated Owner CMS",
      "technologies": "Next.js, TypeScript, Cloudflare Workers, Cloudflare D1, GitHub Pages",
      "liveDemoUrl": "https://satvik-nayak.github.io/portfolio-satviknayak/",
      "githubUrl": "https://github.com/Satvik-Nayak/portfolio-satviknayak",
      "bullets": [
        "Built a developer portfolio with project case studies, GitHub activity, editable ATS resume templates, and an authenticated CMS."
      ]
    },
    {
      "title": "SN Tech Solutions – Business Portal",
      "technologies": "Next.js, TypeScript, Responsive Web Design",
      "liveDemoUrl": "https://www.sntechsolutions.in/",
      "githubUrl": "https://github.com/Satvik-Nayak/SN-Tech-Solutions",
      "bullets": [
        "Engineered and deployed a mobile-friendly service catalogue and customer enquiry portal for SN Tech Solutions."
      ]
    },
    {
      "title": "Full-Stack & Database Academic Systems",
      "technologies": "",
      "liveDemoUrl": "",
      "githubUrl": "",
      "bullets": [
        "College Management System (React.js, Node.js, MySQL): Academic portal with student records, role-based access, reporting, and admin dashboard.",
        "TransRent – Vehicle Rental System (Java, MySQL, HTML/CSS): Vehicle search, comparison, auth, booking, availability tracking, and inventory workflows."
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
    "Python Programming for Academic Projects (Govt. College, Rajahmundry)",
    "Java Programming & C Programming (DataFlair)",
    "Web Development (Internshala)"
  ],
  "languages": [
    "English",
    "Kannada",
    "Hindi"
  ]
}
/* cms:resumeConfig:end */) as const;
