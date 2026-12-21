export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  duration: string;
  location?: string;
  type: "Entrepreneurship" | "Internship";
  responsibilities: string[];
  technologies?: string[];
}

export interface WorkshopItem {
  id: string;
  title: string;
  category: string;
  issuingOrganizationPlaceholder: string;
  datePlaceholder: string;
  certificateImagePlaceholder: string;
  notes: string;
}

export const experiences: ExperienceItem[] = /* cms:experiences:start */
[
  {
    "id": "sn-tech-solutions",
    "role": "Founder & CEO",
    "organization": "SN Tech Solutions",
    "duration": "2023–Present",
    "location": "Ankola, Karnataka, India",
    "type": "Entrepreneurship",
    "responsibilities": [
      "Managing technology service operations.",
      "Coordinating IT infrastructure and security system projects.",
      "Providing web development and digital solutions.",
      "Managing customer requirements and technical service delivery.",
      "Planning technology projects and business development.",
      "Coordinating computer hardware, networking and CCTV solutions.",
      "Building professional relationships with clients and technology partners.",
      "Exploring innovative software and AI-powered business solutions."
    ],
    "technologies": [
      "Web Development",
      "IT Infrastructure",
      "Networking",
      "Security & CCTV Systems",
      "AI Business Solutions"
    ]
  },
  {
    "id": "edutainer-internship",
    "role": "Job Ready Software Intern",
    "organization": "Edutainer",
    "duration": "Feb 2 – May 9, 2026",
    "location": "",
    "type": "Internship",
    "responsibilities": [
      "Built a responsive portfolio site with HTML, CSS, and Bootstrap.",
      "Developed a React mini project using reusable components, props, and state.",
      "Built Android interfaces with XML layouts and tested them in the Android emulator.",
      "Completed Kotlin programming exercises, weekly assignments, and quizzes."
    ],
    "technologies": [
      "HTML",
      "CSS",
      "Bootstrap",
      "JavaScript",
      "React",
      "Kotlin",
      "Android Studio"
    ]
  }
]
/* cms:experiences:end */;

export const workshopsAndLearning: WorkshopItem[] = /* cms:workshopsAndLearning:start */
[
  {
    "id": "aws-workshop",
    "title": "AWS Workshop",
    "category": "Cloud Computing",
    "issuingOrganizationPlaceholder": "[Editable: Issuing Organization]",
    "datePlaceholder": "[Editable: Month / Year]",
    "certificateImagePlaceholder": "/images/certificates/placeholder-certificate.svg",
    "notes": "Hands-on cloud fundamentals and AWS ecosystem orientation."
  },
  {
    "id": "python-viz-workshop",
    "title": "Python Data Visualization Workshop",
    "category": "Data & Python",
    "issuingOrganizationPlaceholder": "[Editable: Issuing Organization]",
    "datePlaceholder": "[Editable: Month / Year]",
    "certificateImagePlaceholder": "/images/certificates/placeholder-certificate.svg",
    "notes": "Data analysis and visualization workflows using Python."
  },
  {
    "id": "advanced-java-workshop",
    "title": "Advanced Java Workshop",
    "category": "Backend & OOP",
    "issuingOrganizationPlaceholder": "[Editable: Issuing Organization]",
    "datePlaceholder": "[Editable: Month / Year]",
    "certificateImagePlaceholder": "/images/certificates/placeholder-certificate.svg",
    "notes": "Object-oriented design and advanced Java concepts."
  },
  {
    "id": "ai-ml-learning",
    "title": "Artificial Intelligence and Machine Learning Learning",
    "category": "AI & ML",
    "issuingOrganizationPlaceholder": "[Editable: Self-Directed / Program Name]",
    "datePlaceholder": "[Editable: Ongoing / Year]",
    "certificateImagePlaceholder": "/images/certificates/placeholder-certificate.svg",
    "notes": "Applied study of ML workflows, computer vision, and generative AI APIs."
  },
  {
    "id": "fullstack-learning",
    "title": "Full-Stack Development Learning",
    "category": "Web Engineering",
    "issuingOrganizationPlaceholder": "[Editable: Self-Directed / Program Name]",
    "datePlaceholder": "[Editable: Ongoing / Year]",
    "certificateImagePlaceholder": "/images/certificates/placeholder-certificate.svg",
    "notes": "Modern frontend, backend APIs, authentication, and database integration."
  }
]
/* cms:workshopsAndLearning:end */;
