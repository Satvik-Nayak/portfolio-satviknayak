export type SkillUsageType = "project" | "learning";

export interface SkillItem {
  name: string;
  usage: SkillUsageType;
  iconSlug?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export const skillCategories: SkillCategory[] = /* cms:skillCategories:start */
[
  {
    "id": "languages",
    "title": "Programming Languages",
    "subtitle": "Core languages applied across academic and software projects",
    "items": [
      {
        "name": "C",
        "usage": "project",
        "iconSlug": "c"
      },
      {
        "name": "Python",
        "usage": "project",
        "iconSlug": "python"
      },
      {
        "name": "Java",
        "usage": "project",
        "iconSlug": "openjdk"
      },
      {
        "name": "JavaScript",
        "usage": "project",
        "iconSlug": "javascript"
      },
      {
        "name": "PHP",
        "usage": "project",
        "iconSlug": "php"
      }
    ]
  },
  {
    "id": "frontend",
    "title": "Frontend Development",
    "subtitle": "Building responsive, accessible user interfaces",
    "items": [
      {
        "name": "HTML5",
        "usage": "project",
        "iconSlug": "html5"
      },
      {
        "name": "CSS3",
        "usage": "project",
        "iconSlug": "css3"
      },
      {
        "name": "JavaScript",
        "usage": "project",
        "iconSlug": "javascript"
      },
      {
        "name": "React.js",
        "usage": "project",
        "iconSlug": "react"
      },
      {
        "name": "Responsive Web Design",
        "usage": "project"
      }
    ]
  },
  {
    "id": "backend",
    "title": "Backend Development",
    "subtitle": "Server-side logic, APIs, and service integration",
    "items": [
      {
        "name": "Node.js",
        "usage": "project",
        "iconSlug": "nodedotjs"
      },
      {
        "name": "Python",
        "usage": "project",
        "iconSlug": "python"
      },
      {
        "name": "PHP",
        "usage": "project",
        "iconSlug": "php"
      },
      {
        "name": "API Integration",
        "usage": "project"
      }
    ]
  },
  {
    "id": "databases",
    "title": "Databases and Backend Platforms",
    "subtitle": "Relational, document, and reactive data stores",
    "items": [
      {
        "name": "MySQL",
        "usage": "project",
        "iconSlug": "mysql"
      },
      {
        "name": "MongoDB",
        "usage": "project",
        "iconSlug": "mongodb"
      },
      {
        "name": "Convex",
        "usage": "project"
      }
    ]
  },
  {
    "id": "ai-ml",
    "title": "Artificial Intelligence and Machine Learning",
    "subtitle": "Generative AI, voice agents, and computer vision exploration",
    "items": [
      {
        "name": "Google Gemini API",
        "usage": "project",
        "iconSlug": "googlegemini"
      },
      {
        "name": "Vapi AI",
        "usage": "project"
      },
      {
        "name": "OpenCV",
        "usage": "project",
        "iconSlug": "opencv"
      },
      {
        "name": "MediaPipe",
        "usage": "project"
      },
      {
        "name": "TensorFlow",
        "usage": "project",
        "iconSlug": "tensorflow"
      },
      {
        "name": "AI-powered application development",
        "usage": "project"
      }
    ]
  },
  {
    "id": "cloud-auth",
    "title": "Cloud and Authentication",
    "subtitle": "Cloud platforms, deployment fundamentals, and identity",
    "items": [
      {
        "name": "Google Cloud",
        "usage": "learning",
        "iconSlug": "googlecloud"
      },
      {
        "name": "AWS fundamentals",
        "usage": "learning",
        "iconSlug": "amazonwebservices"
      },
      {
        "name": "Clerk Authentication",
        "usage": "project",
        "iconSlug": "clerk"
      }
    ]
  },
  {
    "id": "devtools",
    "title": "Developer Tools",
    "subtitle": "Version control and daily engineering environment",
    "items": [
      {
        "name": "Git",
        "usage": "project",
        "iconSlug": "git"
      },
      {
        "name": "GitHub",
        "usage": "project",
        "iconSlug": "github"
      },
      {
        "name": "Visual Studio Code",
        "usage": "project",
        "iconSlug": "visualstudiocode"
      }
    ]
  },
  {
    "id": "analytics",
    "title": "Data Analysis and Productivity",
    "subtitle": "Spreadsheet modeling, data cleaning, and reporting",
    "items": [
      {
        "name": "Advanced Microsoft Excel",
        "usage": "project"
      },
      {
        "name": "Pivot Tables",
        "usage": "project"
      },
      {
        "name": "VLOOKUP",
        "usage": "project"
      },
      {
        "name": "Data Analysis",
        "usage": "project"
      },
      {
        "name": "Data Visualization",
        "usage": "project"
      }
    ]
  },
  {
    "id": "exploring",
    "title": "Currently Exploring",
    "subtitle": "Active focus areas for ongoing engineering growth",
    "items": [
      {
        "name": "Advanced Full-Stack Development",
        "usage": "learning"
      },
      {
        "name": "Mobile Application Development",
        "usage": "learning"
      },
      {
        "name": "Software Architecture",
        "usage": "learning"
      },
      {
        "name": "Cloud Deployment",
        "usage": "learning"
      },
      {
        "name": "Advanced AI Integration",
        "usage": "learning"
      }
    ]
  }
]
/* cms:skillCategories:end */;
