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
  "linkedinUrl": "",
  "githubUrl": "",
  "defaultTemplate": "classic",
  "summary": "Information Science Engineering graduate with hands-on experience in Java, Python, C, JavaScript, React, SQL and database-driven web applications. Completed a 15-week Edutainer Job Ready Software Internship and Deloitte Data Analytics Virtual Job Simulation. Built FlexiFit, an AI-powered fitness platform using computer vision and machine learning. Strong foundation in Data Structures, Algorithms, OOP, DBMS, software development and problem solving; seeking an entry-level Software Engineer / Developer role.",
  "technicalSkills": [
    {
      "category": "Programming Languages",
      "details": "Java, Python, C, JavaScript"
    },
    {
      "category": "Web Technologies",
      "details": "HTML, CSS, JavaScript, React"
    },
    {
      "category": "Databases",
      "details": "MySQL, MongoDB, SQL"
    },
    {
      "category": "AI / ML & Computer Vision",
      "details": "TensorFlow, MediaPipe, OpenCV, NumPy, Pandas"
    },
    {
      "category": "Data Analytics & Tools",
      "details": "Microsoft Excel, Pivot Tables, VLOOKUP, Tableau, Git/GitHub, VS Code"
    },
    {
      "category": "Core Concepts",
      "details": "Data Structures & Algorithms, OOP, DBMS, REST APIs, Problem Solving"
    }
  ],
  "experienceEntries": [
    {
      "title": "Edutainer – Job Ready Software Intern",
      "dates": "Feb 2026 – May 2026",
      "bullets": [
        "Completed a 15-week practical software development internship covering HTML, CSS, JavaScript, Bootstrap, React, Kotlin and Android Studio.",
        "Developed hands-on assignments and mini-projects using React, JavaScript and Android UI components; practiced debugging, problem solving and project-based development.",
        "Followed daily learning modules, weekly assignments and quizzes in a structured, industry-oriented software development program."
      ]
    },
    {
      "title": "Deloitte – Data Analytics Virtual Job Simulation",
      "dates": "July 2026",
      "bullets": [
        "Completed a data analytics simulation involving data analysis in Microsoft Excel and development of a Tableau dashboard.",
        "Applied data cleaning, analysis, visualization and insight communication techniques to present findings through an interactive dashboard."
      ]
    }
  ],
  "projectEntries": [
    {
      "title": "FlexiFit – AI Personalized Fitness Coach",
      "technologies": "Python, React, MediaPipe, OpenCV, TensorFlow",
      "bullets": [
        "Developed an AI-powered fitness platform providing real-time exercise pose detection, form correction, workout guidance and progress tracking.",
        "Implemented human pose estimation and movement tracking with MediaPipe/OpenCV and AI-based processing for exercise form analysis.",
        "Designed a responsive web interface with personalized workout and diet planning features and automated feedback."
      ]
    },
    {
      "title": "TransRent – Vehicle Rental Management System",
      "technologies": "Java, MySQL, HTML/CSS",
      "bullets": [
        "Built a vehicle rental application supporting vehicle search, comparison, booking, authentication and admin management.",
        "Integrated MySQL for vehicle inventory, customer records and booking data; implemented booking workflows and availability management."
      ]
    },
    {
      "title": "Attendance Management System",
      "technologies": "PHP, MySQL, HTML/CSS/JavaScript",
      "bullets": [
        "Developed a web-based attendance system with role-based login, attendance tracking, MySQL integration and automated reports."
      ]
    }
  ],
  "educationEntries": [
    {
      "degree": "Bachelor of Engineering, Information Science Engineering",
      "institution": "Anjuman Institute of Technology and Management, Bhatkal, Karnataka",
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
    "Python Programming for Academic Projects – Government College (Autonomous), Rajahmundry",
    "Java Programming – DataFlair | C Programming – DataFlair | Web Development – Internshala"
  ],
  "languages": [
    "English",
    "Kannada",
    "Hindi"
  ]
}
/* cms:resumeConfig:end */) as const;
