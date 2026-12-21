export type ResumeConfig = {
  name: string; location: string; phone: string; email: string;
  linkedinUrl: string; githubUrl: string; defaultTemplate: "classic" | "modern";
  summary: string;
  technicalSkills: readonly { category: string; details: string }[];
  experienceEntries: readonly { title: string; dates: string; bullets: readonly string[] }[];
  projectEntries: readonly { title: string; technologies: string; bullets: readonly string[] }[];
  educationEntries: readonly { degree: string; institution: string; dates: string }[];
  certifications: readonly string[]; languages: readonly string[];
};

export const resumeConfig: ResumeConfig = (/* cms:resumeConfig:start */
{
  "name": "Satvik Nayak",
  "location": "Ankola, Karnataka",
  "phone": "+91 8431161859",
  "email": "ankolasatvik@gmail.com",
  "linkedinUrl": "https://www.linkedin.com/in/satvikankola/",
  "githubUrl": "https://github.com/Satvik-Nayak/",
  "defaultTemplate": "classic",
  "summary": "Information Science Engineering graduate (2026), software developer and founder of SN Tech Solutions with hands-on experience building responsive web applications, database-driven systems and AI-powered products. Completed a 15-week software development internship at Edutainer and Deloitte's Data Analytics Job Simulation. Developed and deployed client websites and FlexiFit, an AI fitness platform. Strong foundation in data structures, algorithms, OOP, DBMS and REST APIs; seeking Software Engineer, Developer or Graduate Engineer Trainee roles in Bengaluru or remote.",
  "technicalSkills": [
    {
      "category": "Programming Languages",
      "details": "Java, Python, C, JavaScript, TypeScript, PHP, Kotlin"
    },
    {
      "category": "Frontend Development",
      "details": "HTML5, CSS3, Bootstrap, React.js, Next.js, responsive web design"
    },
    {
      "category": "Backend & APIs",
      "details": "Node.js, Python, PHP, Flask, REST APIs, API integration"
    },
    {
      "category": "Databases & Authentication",
      "details": "SQL, MySQL, MongoDB, SQLite, Convex, Clerk Authentication"
    },
    {
      "category": "AI / ML & Computer Vision",
      "details": "Google Gemini API, Vapi AI, MediaPipe, OpenCV, TensorFlow, scikit-learn, NumPy, Pandas, RAG"
    },
    {
      "category": "Mobile Development",
      "details": "Android Studio, Kotlin, XML layouts, Android emulator"
    },
    {
      "category": "Data Analytics",
      "details": "Microsoft Excel, Pivot Tables, VLOOKUP, Tableau, data cleaning and visualization"
    },
    {
      "category": "Developer Tools & Deployment",
      "details": "Git, GitHub, VS Code, GitHub Pages, Cloudflare Pages and Workers, Vercel"
    },
    {
      "category": "Core Concepts",
      "details": "Data Structures & Algorithms, OOP, DBMS, operating systems, computer networks, debugging, problem solving"
    },
    {
      "category": "Additional Learning",
      "details": "AWS and Google Cloud fundamentals, software architecture, advanced Java"
    }
  ],
  "experienceEntries": [
    {
      "title": "SN Tech Solutions – Founder & CEO",
      "dates": "2023 – Present",
      "bullets": [
        "Deliver responsive websites and digital solutions for local businesses, translating client requirements into practical implementations and managing project delivery.",
        "Coordinate IT infrastructure, networking and CCTV/security system projects; manage client communication, technical service requirements and ongoing support."
      ]
    },
    {
      "title": "Edutainer – Job Ready Software Intern",
      "dates": "Feb 2026 – May 2026",
      "bullets": [
        "Completed a 15-week hands-on internship covering HTML, CSS, JavaScript, Bootstrap, React, Kotlin and Android Studio.",
        "Built responsive web assignments, React mini-projects using reusable components and state, and Android interfaces using XML layouts; practiced debugging and problem solving."
      ]
    },
    {
      "title": "Deloitte Australia – Data Analytics Job Simulation (Forage)",
      "dates": "July 2026",
      "bullets": [
        "Completed a virtual job simulation involving data preparation and analysis in Excel, equality classification and an interactive Tableau downtime dashboard.",
        "Presented insights through data visualization and practiced selecting suitable charts for business questions."
      ]
    }
  ],
  "projectEntries": [
    {
      "title": "FlexiFit – AI-Powered Fitness Coach",
      "technologies": "React.js, Python, Node.js, Convex, Clerk, Vapi, Gemini, MediaPipe, OpenCV, TensorFlow",
      "bullets": [
        "Built an interactive AI fitness platform with real-time pose tracking, rep counting and exercise form feedback, personalized workout and diet planning, voice interaction and authentication.",
        "Live demo: https://project-flexit.vercel.app | GitHub: https://github.com/Satvik-Nayak/Flexifit"
      ]
    },
    {
      "title": "Divine Nest Homestay – Booking & Content Management Website",
      "technologies": "HTML, CSS, JavaScript, Cloudflare Pages, Workers",
      "bullets": [
        "Developed and deployed a responsive homestay website with 360° virtual tours, property media, travel guide, WhatsApp booking enquiries, and owner/manager tools for room rates, offers and review approvals.",
        "Live site: https://divine-stay.pages.dev/ | GitHub: https://github.com/Satvik-Nayak/divine-stay"
      ]
    },
    {
      "title": "SN Tech Solutions – Business Website",
      "technologies": "Next.js, TypeScript, responsive web design",
      "bullets": [
        "Built and deployed the company's service catalogue, customer enquiry flows and business information in a mobile-friendly website.",
        "Live site: https://www.sntechsolutions.in/ | GitHub: https://github.com/Satvik-Nayak/SN-Tech-Solutions"
      ]
    },
    {
      "title": "Satvik Nayak – Developer Portfolio & Owner CMS",
      "technologies": "Next.js, TypeScript, Cloudflare Workers, D1, GitHub Pages",
      "bullets": [
        "Created a developer portfolio with project case studies, GitHub activity, editable ATS resume templates and an authenticated owner dashboard for publishing content.",
        "Live site: https://satvik-nayak.github.io/portfolio-satviknayak/ | GitHub: https://github.com/Satvik-Nayak/portfolio-satviknayak"
      ]
    },
    {
      "title": "Jayadeva Construction – Business Website",
      "technologies": "HTML, CSS, JavaScript, GitHub Pages",
      "bullets": [
        "Created a responsive website presenting construction, interiors, engineering services, project information and client enquiries in coastal Karnataka.",
        "Live site: https://satvik-nayak.github.io/jayadev-construction-website/ | GitHub: https://github.com/Satvik-Nayak/jayadev-construction-website"
      ]
    },
    {
      "title": "AI Business Advisor for Startups",
      "technologies": "Python, scikit-learn, LSTM, Flask, FAISS, Sentence Transformers, Llama 3, SQLite",
      "bullets": [
        "Combined ML models for cost estimation, business success prediction and revenue forecasting with a retrieval-augmented chatbot using a locally hosted LLM."
      ]
    },
    {
      "title": "TransRent – Vehicle Rental Management System",
      "technologies": "Java, MySQL, HTML/CSS",
      "bullets": [
        "Developed vehicle search, comparison, authentication, booking, availability tracking and administrative inventory workflows backed by MySQL."
      ]
    },
    {
      "title": "College Management System",
      "technologies": "React.js, Node.js, JavaScript, MySQL",
      "bullets": [
        "Designed a centralized academic management system with student records, role-based access, reporting and an administrative dashboard."
      ]
    },
    {
      "title": "Attendance Management System",
      "technologies": "PHP, MySQL, HTML, CSS, JavaScript",
      "bullets": [
        "Developed role-based login, student attendance tracking, database integration and automated reporting."
      ]
    },
    {
      "title": "Modern School Website Redesign",
      "technologies": "HTML, CSS, JavaScript",
      "bullets": [
        "Built a seven-page responsive demonstration with academic information, admissions, searchable events and an enquiry form. GitHub: https://github.com/Satvik-Nayak/Modern-School-Website-Redesign-Project"
      ]
    },
    {
      "title": "Additional Academic Projects",
      "technologies": "C, Python, MongoDB, GPS/GSM, Android/Kotlin",
      "bullets": [
        "Student record management with C file handling; Python/MongoDB car rental application; microcontroller-based accident detection and notification prototype; Android UI mini-projects."
      ]
    }
  ],
  "educationEntries": [
    {
      "degree": "Bachelor of Engineering, Information Science Engineering",
      "institution": "Anjuman Institute of Technology and Management, Bhatkal, Karnataka (Visvesvaraya Technological University)",
      "dates": "2022–2026"
    },
    {
      "degree": "Pre-University (PCMB)",
      "institution": "Government PU College, Hiregutti, Kumta, Karnataka",
      "dates": "2020–2022"
    },
    {
      "degree": "Secondary School Education (SSLC)",
      "institution": "Sri Katagideva Secondary School, Mogta Moralli, Ankola, Karnataka",
      "dates": "2019–2020"
    }
  ],
  "certifications": [
    "Deloitte Australia – Data Analytics Job Simulation, Forage (July 2026)",
    "Python Programming for Academic Projects – Government College (Autonomous), Rajahmundry",
    "Java Programming – DataFlair",
    "C Programming – DataFlair",
    "Web Development – Internshala"
  ],
  "languages": [
    "English",
    "Kannada",
    "Hindi"
  ]
}
/* cms:resumeConfig:end */) as const;
