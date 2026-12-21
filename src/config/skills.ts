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
        "usage": "project",
        "iconSlug": ""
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
        "usage": "project",
        "iconSlug": ""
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
        "usage": "project",
        "iconSlug": ""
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
        "usage": "project",
        "iconSlug": ""
      },
      {
        "name": "OpenCV",
        "usage": "project",
        "iconSlug": "opencv"
      },
      {
        "name": "MediaPipe",
        "usage": "project",
        "iconSlug": ""
      },
      {
        "name": "TensorFlow",
        "usage": "project",
        "iconSlug": "tensorflow"
      },
      {
        "name": "AI-powered application development",
        "usage": "project",
        "iconSlug": ""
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
        "usage": "project",
        "iconSlug": ""
      },
      {
        "name": "Pivot Tables",
        "usage": "project",
        "iconSlug": ""
      },
      {
        "name": "VLOOKUP",
        "usage": "project",
        "iconSlug": ""
      },
      {
        "name": "Data Analysis",
        "usage": "project",
        "iconSlug": ""
      },
      {
        "name": "Data Visualization",
        "usage": "project",
        "iconSlug": ""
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
        "usage": "learning",
        "iconSlug": ""
      },
      {
        "name": "Mobile Application Development",
        "usage": "learning",
        "iconSlug": ""
      },
      {
        "name": "Software Architecture",
        "usage": "learning",
        "iconSlug": ""
      },
      {
        "name": "Cloud Deployment",
        "usage": "learning",
        "iconSlug": ""
      },
      {
        "name": "Advanced AI Integration",
        "usage": "learning",
        "iconSlug": ""
      }
    ]
  }
]
/* cms:skillCategories:end */;
