export interface ProjectCaseStudy {
  problemStatement: string;
  solution: string;
  architecture: string[];
  implementedFeatures: string[];
  proposedFeatures: string[];
  futureEnhancements: string[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  filterTags: string[];
  description: string;
  techStack: string[];
  additionalTech?: string[];
  highlights: string[];
  // Leave null when unavailable; UI displays a clear configurable placeholder state
  githubUrl: string | null;
  liveDemoUrl: string | null;
  thumbnailPath: string;
  galleryPaths?: string[];
  isLiveConfigured?: boolean;
  caseStudy?: ProjectCaseStudy;
}

export const projects: ProjectItem[] = /* cms:projects:start */
[
  {
    "slug": "flexifit-ai-fitness-trainer",
    "title": "FlexiFit – AI-Powered Fitness Trainer",
    "category": "Artificial Intelligence / Full-Stack Development",
    "filterTags": [
      "AI",
      "Full-Stack",
      "Web"
    ],
    "description": "FlexiFit is an AI-powered fitness application designed to deliver intelligent, personalized and interactive fitness experiences by combining modern web technologies with artificial intelligence.",
    "techStack": [
      "React.js",
      "Python",
      "Node.js",
      "Convex",
      "Clerk",
      "Vapi AI",
      "Google Gemini AI"
    ],
    "additionalTech": [
      "OpenCV",
      "MediaPipe",
      "TensorFlow"
    ],
    "highlights": [
      "AI-powered fitness assistance",
      "Personalized fitness experiences",
      "Voice-based AI interaction",
      "User authentication",
      "Intelligent fitness recommendations",
      "Modern responsive user interface",
      "Computer vision and exercise tracking concepts"
    ],
    "githubUrl": "https://github.com/Satvik-Nayak/Flexifit",
    "liveDemoUrl": "https://project-flexit.vercel.app",
    "isLiveConfigured": true,
    "thumbnailPath": "/images/projects/flexifit.jpg",
    "caseStudy": {
      "problemStatement": "Many individuals struggle to maintain consistent workout routines without personalized coaching, interactive guidance, or real-time posture awareness, while personal training remains inaccessible or expensive.",
      "solution": "FlexiFit combines a responsive React.js web interface, Clerk authentication, Convex backend synchronization, and AI services (Google Gemini AI and Vapi AI) to deliver personalized workout guidance and voice-driven interactions, alongside computer vision exploration using OpenCV, MediaPipe, and TensorFlow.",
      "architecture": [
        "Presentation Layer: Responsive React.js UI for workout plans, user onboarding, and AI interaction views.",
        "Identity & Access: Clerk authentication managing user sessions and personalized profile access.",
        "Data & Backend Services: Node.js and Convex reactive backend handling user state and fitness plan records.",
        "AI & Voice Orchestration: Google Gemini AI for tailored fitness recommendations and Vapi AI for conversational voice interactions.",
        "Computer Vision Module (Python): OpenCV, MediaPipe, and TensorFlow exploration for exercise pose and movement tracking concepts."
      ],
      "implementedFeatures": [
        "Modern responsive user interface in React.js",
        "User authentication flow via Clerk",
        "Backend data storage and state workflows with Node.js and Convex",
        "AI-generated personalized fitness recommendations using Google Gemini AI",
        "Voice-based AI interaction concepts integrated with Vapi AI",
        "Python computer vision prototypes using OpenCV, MediaPipe, and TensorFlow"
      ],
      "proposedFeatures": [
        "Unified browser-to-Python real-time pose correction feedback stream",
        "Longitudinal workout adherence analytics dashboard",
        "Adaptive progressive overload scheduling driven by historical session logs"
      ],
      "futureEnhancements": [
        "Mobile companion experience with offline workout caching",
        "Expanded exercise library with multi-angle pose estimation models",
        "Wearable device sync for heart-rate and recovery-aware coaching"
      ]
    },
    "galleryPaths": []
  },
  {
    "slug": "attendance-management-system",
    "title": "Attendance Management System",
    "category": "Software Development / Database Management",
    "filterTags": [
      "Software",
      "Database",
      "Web"
    ],
    "description": "A software solution designed to simplify attendance recording, management and reporting through a centralized digital system.",
    "techStack": [
      "PHP",
      "MySQL",
      "HTML5",
      "CSS3",
      "JavaScript"
    ],
    "additionalTech": [],
    "highlights": [
      "Digital attendance management",
      "Student record management",
      "Database integration",
      "Attendance reports",
      "Administrative efficiency"
    ],
    "githubUrl": null,
    "liveDemoUrl": null,
    "isLiveConfigured": false,
    "thumbnailPath": "/images/projects/attendance.jpg",
    "caseStudy": {
      "problemStatement": "Manual paper-based attendance tracking is time-consuming, prone to transcription errors, and makes generating periodic attendance summaries slow for educators and administrators.",
      "solution": "A centralized web-based Attendance Management System backed by MySQL to digitize student records, daily attendance entry, and automated report generation.",
      "architecture": [
        "Frontend Interface: HTML5, CSS3, and JavaScript forms for marking and reviewing attendance.",
        "Application Logic: PHP server-side scripts handling authentication and attendance workflows.",
        "Database Layer: Relational MySQL schema storing student records and date-wise attendance logs."
      ],
      "implementedFeatures": [
        "Centralized digital attendance entry",
        "Student record management",
        "MySQL database persistence",
        "Structured attendance reports"
      ],
      "proposedFeatures": [
        "Automated threshold alerts for low-attendance notifications",
        "CSV/PDF batch export templates"
      ],
      "futureEnhancements": [
        "Optional biometric or QR-assisted check-in integration",
        "Department-wide summary analytics"
      ]
    },
    "galleryPaths": []
  },
  {
    "slug": "college-management-system",
    "title": "College Management System",
    "category": "Full-Stack Development",
    "filterTags": [
      "Full-Stack",
      "Database",
      "Web"
    ],
    "description": "A centralized digital management system designed to streamline academic and administrative operations within educational institutions.",
    "techStack": [
      "React.js",
      "Node.js",
      "JavaScript",
      "MySQL",
      "HTML5",
      "CSS3"
    ],
    "additionalTech": [],
    "highlights": [
      "Student information management",
      "Secure authentication",
      "Role-based access control",
      "Academic record management",
      "Automated reporting",
      "Administrative dashboard"
    ],
    "githubUrl": null,
    "liveDemoUrl": null,
    "isLiveConfigured": false,
    "thumbnailPath": "/images/projects/college.jpg",
    "caseStudy": {
      "problemStatement": "Educational institutions often manage student profiles, academic records, and administrative notices across disconnected spreadsheets and manual registers.",
      "solution": "A unified digital platform supporting role-based access control, structured student and academic record management, and administrative dashboards.",
      "architecture": [
        "Client Dashboard: Role-aware responsive web interface for students, faculty, and administrators.",
        "Auth & RBAC Layer: Secure authentication enforcing role-based permissions.",
        "Data Layer: Centralized relational storage for student information and academic records."
      ],
      "implementedFeatures": [
        "Student information management module",
        "Secure login and role-based access control",
        "Academic record management workflows",
        "Administrative dashboard and reporting views"
      ],
      "proposedFeatures": [
        "Fee ledger and examination timetable automation",
        "Parent portal read-only access"
      ],
      "futureEnhancements": [
        "Cloud deployment with automated daily database backups",
        "Institution-wide notification center"
      ]
    },
    "galleryPaths": []
  },
  {
    "slug": "sn-tech-solutions-website",
    "title": "SN Tech Solutions Business Website",
    "category": "Freelance Client Project / Business Website",
    "filterTags": [
      "Freelance Client Projects",
      "Business",
      "Web",
      "Full-Stack"
    ],
    "description": "Developed and deployed a responsive business portal for SN Tech Solutions using Next.js and TypeScript. The website presents a searchable service catalogue and customer enquiry workflows.",
    "techStack": [
      "Next.js",
      "TypeScript",
      "React.js",
      "Responsive Web Design"
    ],
    "additionalTech": [],
    "highlights": [
      "Responsive service catalogue",
      "Customer enquiry portal",
      "Mobile-first design",
      "Production deployment"
    ],
    "githubUrl": "https://github.com/Satvik-Nayak/SN-Tech-Solutions",
    "liveDemoUrl": "https://www.sntechsolutions.in/",
    "isLiveConfigured": true,
    "thumbnailPath": "/images/projects/sntech.jpg",
    "caseStudy": {
      "problemStatement": "Local and regional businesses need a credible, clear digital storefront to explore software, networking, CCTV security, and hardware services in one place.",
      "solution": "Designed and launched the official web presence for SN Tech Solutions at sntechsolutions.in to present service verticals clearly and streamline client inquiries.",
      "architecture": [
        "Responsive Web Frontend: Structured service landing sections optimized for desktop and mobile visitors.",
        "Lead & Contact Channels: Direct phone, email, and digital inquiry pathways."
      ],
      "implementedFeatures": [
        "Live company website at sntechsolutions.in",
        "Structured service vertical breakdown",
        "Company branding and contact integration"
      ],
      "proposedFeatures": [
        "Interactive service quote estimator",
        "Client knowledge base & AMC status portal"
      ],
      "futureEnhancements": [
        "Expanded regional SEO landing pages across Karnataka",
        "Automated support ticket intake"
      ]
    },
    "galleryPaths": []
  },
  {
    "slug": "divine-nest-homestay",
    "title": "Divine Nest Homestay – Booking & Content Management Website",
    "category": "Freelance Client Project / Hospitality Website",
    "filterTags": [
      "Freelance Client Projects",
      "Business",
      "Web"
    ],
    "description": "Built a responsive homestay website with 360° virtual tours, property media, room rates, guest travel guidance and WhatsApp enquiries. Implemented owner/manager workflows for seasonal offers and review approvals.",
    "techStack": [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Cloudflare Pages",
      "Cloudflare Workers"
    ],
    "additionalTech": [],
    "highlights": [
      "360° virtual tours and property media",
      "Room rates and seasonal offers",
      "WhatsApp booking enquiries",
      "Owner/manager content and review approval workflows"
    ],
    "githubUrl": "https://github.com/Satvik-Nayak/divine-stay",
    "liveDemoUrl": "https://divine-stay.pages.dev/",
    "isLiveConfigured": true,
    "thumbnailPath": "/images/projects/divine-nest.webp",
    "galleryPaths": [],
    "caseStudy": {
      "problemStatement": "A homestay needs a responsive website where potential guests can explore its property, room information and local attractions before making an enquiry.",
      "solution": "Built a responsive site with property media, virtual tours and WhatsApp enquiries, along with owner/manager tools for rates, offers and review approvals.",
      "architecture": [
        "Frontend: responsive HTML, CSS and JavaScript.",
        "Cloudflare Pages for public site deployment.",
        "Cloudflare Workers for owner/manager content workflows."
      ],
      "implementedFeatures": [
        "Property media and virtual tours",
        "Room rates and seasonal offers",
        "WhatsApp enquiries",
        "Review approval workflows"
      ],
      "proposedFeatures": [],
      "futureEnhancements": []
    }
  }
]
/* cms:projects:end */;
