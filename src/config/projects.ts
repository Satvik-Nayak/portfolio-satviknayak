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
    "description": "An AI fitness application that tracks push-ups and squats, coaches seven yoga poses in real time, and generates personalized workout and diet plans through a voice assistant.",
    "techStack": [
      "Next.js",
      "React.js",
      "TypeScript",
      "TensorFlow.js",
      "MoveNet",
      "Node.js",
      "Convex",
      "Clerk",
      "Vapi AI",
      "Google Gemini AI"
    ],
    "additionalTech": [
      "Python",
      "OpenCV",
      "MediaPipe"
    ],
    "highlights": [
      "Real-time camera-based pose tracking",
      "Push-up and squat rep counting with live form feedback",
      "Seven guided yoga poses with hold timers and scores",
      "AI-generated workout and diet plans via voice or form",
      "Clerk authentication and Convex plan storage",
      "Browser-based TensorFlow.js inference and session history"
    ],
    "githubUrl": "https://github.com/Satvik-Nayak/Flexifit",
    "liveDemoUrl": "https://project-flexit.vercel.app",
    "isLiveConfigured": true,
    "thumbnailPath": "/images/projects/flexifit.jpg",
    "caseStudy": {
      "problemStatement": "People exercising at home often lack a way to count repetitions, check their form, and follow a plan tailored to their goals.",
      "solution": "Built a unified Next.js fitness platform with three modules: an AI program coach, a workout tracker for push-ups and squats, and a yoga trainer for seven supported poses. MoveNet and TensorFlow.js run pose detection and classification in the browser for real-time feedback, while Gemini and Vapi support personalized planning.",
      "architecture": [
        "Frontend: Next.js and React with dedicated workout, yoga, program generation, and profile routes.",
        "Computer vision: MoveNet pose detection and custom TensorFlow.js classifiers process video frames locally in the browser with WebGL acceleration.",
        "Workout engine: Repetition counting, exercise rules, joint-angle overlays, and form feedback for push-ups and squats.",
        "Yoga engine: Seven supported poses with skeleton feedback, confidence scoring, hold timers, and pose tutorials.",
        "Identity and data: Clerk authentication, Convex plan persistence, and local workout and yoga session history.",
        "AI coaching: Google Gemini generates tailored fitness and diet plans, with Vapi supporting conversational voice input."
      ],
      "implementedFeatures": [
        "Real-time push-up and squat repetition counting with live form advice and joint-angle overlays.",
        "Seven yoga poses: Tree, Chair, Cobra, Warrior III, Downward Dog, Triangle, and Shoulderstand.",
        "Camera-based yoga pose classification, skeleton overlays, hold timers, best scores, and tutorials.",
        "Workout video upload mode and CSV keypoint recording.",
        "Personalized workout and diet plan generation via voice or form with Gemini and Vapi.",
        "Authenticated profile, saved fitness plans, and session history."
      ],
      "proposedFeatures": [
        "Longitudinal workout adherence analytics dashboard",
        "Adaptive progression based on historical session logs"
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
    },
    "galleryPaths": []
  },
  {
    "slug": "vistara-trails",
    "title": "Vistara Trails – Full-Stack Travel Booking Platform",
    "category": "Full-Stack Web Development",
    "filterTags": [
      "Full Stack",
      "Web Development",
      "Travel and Tourism",
      "Cloudflare",
      "React"
    ],
    "description": "A full-stack travel booking and management platform designed for Vistara Trails, a tourism company based in Uttara Kannada, Karnataka. The platform features destination discovery, customizable itineraries, dynamic group-based package pricing, vehicle booking, customer enquiry tracking, and a centralized administration dashboard, backed by Cloudflare D1 and deployed on Cloudflare Pages.",
    "techStack": [
      "React.js",
      "JavaScript",
      "Node.js",
      "Cloudflare Pages",
      "Cloudflare Workers",
      "Cloudflare D1",
      "SQLite"
    ],
    "additionalTech": [
      "HTML5",
      "CSS3",
      "Vite",
      "GSAP",
      "ScrollTrigger",
      "Lenis Smooth Scroll",
      "REST API",
      "WhatsApp Integration",
      "Git and GitHub"
    ],
    "highlights": [
      "74 tourist destinations across 8 regions of Karnataka",
      "Custom multi-destination trip planner",
      "Dynamic group-size package pricing",
      "Secure administrator dashboard",
      "Database-backed booking and enquiry management",
      "English and Kannada language support",
      "Responsive mobile-first design",
      "Cloudflare cloud deployment",
      "20 successfully passed automated tests"
    ],
    "githubUrl": null,
    "liveDemoUrl": "https://vistara-trails.pages.dev",
    "isLiveConfigured": true,
    "thumbnailPath": "/uploads/7034babb-ffe6-4c78-acae-4e94f54f9dd7.webp",
    "caseStudy": {
      "problemStatement": "Traditional travel businesses often rely on manual booking enquiries, WhatsApp conversations, spreadsheets, and fixed tour packages. This makes managing personalized itineraries, flexible group pricing, customer records, and booking statuses difficult. Vistara Trails required a centralized digital platform to simplify customer travel planning and business administration.",
      "solution": "Developed a full-stack travel management platform that allows customers to explore destinations, build custom itineraries, select vehicles, view tour packages, receive group-based pricing estimates, and submit travel enquiries. An integrated administrator dashboard enables the travel company to manage bookings, destinations, packages, pricing, vehicles, customer reviews, and business information through a centralized system.",
      "architecture": [
        "Frontend: React.js and Vite",
        "Backend: Cloudflare Workers-compatible Pages Functions",
        "Production Database: Cloudflare D1",
        "Local Development Database: SQLite",
        "Authentication: Password hashing and secure session management",
        "Communication: REST APIs and WhatsApp integration",
        "Hosting: Cloudflare Pages",
        "Animations: GSAP, ScrollTrigger and Lenis",
        "Version Control: Git and GitHub"
      ],
      "implementedFeatures": [
        "Responsive travel booking website",
        "Searchable Karnataka destination directory",
        "Individual destination detail pages",
        "Custom multi-destination itinerary planner",
        "Tour package and Tour Offers management",
        "Dynamic pricing based on number of travellers",
        "Custom Standard and Premium package tiers",
        "Administrator-defined trip categories",
        "School and college group tour enquiries",
        "Vehicle booking enquiries",
        "Hotel and room preference selection",
        "WhatsApp enquiry integration",
        "Unique booking ID and private booking tracking",
        "Booking status and payment status management",
        "Administrator authentication",
        "Destination and package CRUD operations",
        "Image upload and management",
        "Customer review moderation",
        "Booking statistics dashboard",
        "English and Kannada language switching",
        "SEO-friendly pages and XML sitemap",
        "Database-backed enquiry storage"
      ],
      "proposedFeatures": [
        "Online payment gateway integration",
        "Automated booking confirmation emails and SMS",
        "Customer registration and login",
        "Downloadable booking invoices and receipts",
        "Google Maps itinerary integration",
        "Real-time hotel and vehicle availability",
        "Discount coupons and promotional offers"
      ],
      "futureEnhancements": [
        "AI-powered personalized itinerary recommendations",
        "Android and iOS mobile applications",
        "GPS-based vehicle tracking",
        "Multi-vendor travel marketplace",
        "Driver and travel partner dashboards",
        "Advanced revenue analytics and reporting",
        "Expansion of destination coverage across India",
        "Automated travel quotation generation",
        "Customer loyalty and referral programs"
      ]
    },
    "galleryPaths": [
      "/uploads/57f3c9b0-45c1-4f73-ae06-5e005ebd8482.webp",
      "/uploads/8c3429de-e726-4f9f-a502-3e914b1718a1.webp",
      "/uploads/d0e5733b-a4b3-40fc-8578-2921feeeef9f.webp",
      "/uploads/63310a50-9b15-4de7-ab45-99fdfa0074e8.webp",
      "/uploads/1131dc8e-2902-4b19-a582-860b74b62bea.webp",
      "/uploads/b9bf18aa-1b24-4e39-80a0-f1e781a87583.webp",
      "/uploads/9abca8f6-86af-4fcf-aa19-c49d18e5dcb5.webp"
    ]
  },
  {
    "slug": "jayadeva-construction",
    "title": "Jayadeva Construction – Construction & Business Management Platform",
    "category": "Full-Stack Web Development",
    "filterTags": [
      "Full Stack",
      "Web Development",
      "Business Website",
      "Construction",
      "Cloudflare"
    ],
    "description": "A responsive full-stack business website developed for Jayadeva Construction, a construction, structural engineering and interior design company serving coastal Karnataka. The platform features an interactive interiors gallery, construction service directory, WhatsApp quotation enquiries, dynamic project listings and a database-backed administration dashboard for managing projects, bills and quotations.",
    "techStack": [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Cloudflare Workers",
      "Cloudflare D1",
      "SQLite",
      "REST API"
    ],
    "additionalTech": [
      "Git",
      "GitHub",
      "GitHub Pages",
      "GitHub Actions",
      "WhatsApp Integration",
      "Responsive Web Design",
      "Intersection Observer API",
      "Local Storage"
    ],
    "highlights": [
      "Responsive construction and interior design website",
      "Dynamic ongoing and completed project listings",
      "Interactive gallery featuring 13 interior design references",
      "Searchable directory of 24 construction terms",
      "Multiple light and dark themes",
      "WhatsApp quotation enquiry with live preview",
      "Administrator authentication and project management",
      "Database-backed billing and quotation management",
      "Automated deployment using GitHub Actions"
    ],
    "githubUrl": "https://github.com/Satvik-Nayak/jayadev-construction-website",
    "liveDemoUrl": "https://satvik-nayak.github.io/jayadev-construction-website/",
    "isLiveConfigured": true,
    "thumbnailPath": "/uploads/95de3a33-626b-42ca-967f-933673168951.webp",
    "caseStudy": {
      "problemStatement": "Construction businesses often depend on manual enquiries, offline project portfolios and traditional billing processes. Managing project updates, customer quotations and business documents without a centralized digital platform can make operations inefficient and limit online visibility.",
      "solution": "Developed a modern construction business website integrated with an administration dashboard. Customers can explore construction services, browse interior design references, view ongoing and completed projects, and submit customized quotation enquiries through WhatsApp. Administrators can manage project listings, billing documents and quotations using a Cloudflare D1 database.",
      "architecture": [
        "Frontend: HTML5, CSS3 and JavaScript",
        "Backend: Cloudflare Workers",
        "Database: Cloudflare D1",
        "API: REST API",
        "Authentication: Administrator session management",
        "Frontend Hosting: GitHub Pages",
        "Backend Hosting: Cloudflare Workers",
        "CI/CD: GitHub Actions",
        "Communication: WhatsApp Integration"
      ],
      "implementedFeatures": [
        "Responsive business website",
        "Construction service directory",
        "Ongoing and completed project management",
        "Dynamic public project listings through REST API",
        "Interactive interior gallery with category filters",
        "Image lightbox viewer",
        "Searchable construction terminology",
        "Construction contract comparison",
        "Multiple website themes",
        "Structural engineer profile",
        "Service location directory",
        "Interactive quotation request form",
        "Live WhatsApp message preview",
        "Administrator authentication",
        "Billing and quotation management",
        "Database-backed document storage",
        "Automated GitHub Pages deployment"
      ],
      "proposedFeatures": [
        "Online construction cost estimator",
        "Customer login and project tracking",
        "Digital payment integration",
        "Automated email notifications",
        "Construction milestone tracking",
        "Downloadable project reports"
      ],
      "futureEnhancements": [
        "AI-powered construction cost estimation",
        "3D building visualization",
        "Material and inventory management",
        "Contractor and employee management",
        "Advanced financial reporting",
        "Supplier and vendor management",
        "Dedicated mobile application",
        "Complete construction ERP integration"
      ]
    },
    "galleryPaths": []
  }
]
/* cms:projects:end */;
