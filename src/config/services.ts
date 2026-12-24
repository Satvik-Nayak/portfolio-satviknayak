export interface ServiceCategory {
  id: string;
  title: string;
  iconName: "code" | "shield" | "network" | "cpu";
  description: string;
  services: string[];
}

export const companyProfile = (/* cms:companyProfile:start */
{
  "name": "SN Tech Solutions",
  "tagline": "Software, networking, CCTV and IT equipment.",
  "founded": "2023",
  "founderAndCeo": "Satvik Nayak",
  "businessType": "Proprietorship",
  "industry": "Information Technology",
  "headquarters": "Ankola, Uttara Kannada, Karnataka",
  "serviceCoverage": "India",
  "website": "https://www.sntechsolutions.in/",
  "email": "info@sntechsolutions.in",
  "phone": "+91 8431161859",
  "alternatePhone": "+91 7676740564",
  "logoPlaceholderPath": "/uploads/3be5e7e9-6dd0-44ba-888d-b3e8219e57ce.webp",
  "description": "SN Tech Solutions provides software development, CCTV installation, networking, computer hardware and ongoing IT support."
}
/* cms:companyProfile:end */) as const;

export const serviceCategories: ServiceCategory[] = /* cms:serviceCategories:start */
[
  {
    "id": "software-digital",
    "title": "Software and Digital Services",
    "iconName": "code",
    "description": "Websites, applications, maintenance and digital marketing.",
    "services": [
      "Website Development",
      "Web Application Development",
      "Custom Software Solutions",
      "Mobile Application Development",
      "E-commerce Website Development",
      "Website Maintenance",
      "Digital Marketing",
      "Technology Consulting"
    ]
  },
  {
    "id": "cctv-security",
    "title": "CCTV and Security Solutions",
    "iconName": "shield",
    "description": "Cameras, attendance, access control and fire alarms.",
    "services": [
      "HD CCTV Camera Systems",
      "IP CCTV Camera Systems",
      "Solar CCTV Cameras",
      "Wireless CCTV Solutions",
      "Remote Monitoring Systems",
      "CCTV Installation and Maintenance",
      "Biometric Attendance Systems",
      "Access Control Systems",
      "Video Door Phones",
      "Fire Alarm Systems"
    ]
  },
  {
    "id": "it-infrastructure",
    "title": "IT Infrastructure and Networking",
    "iconName": "network",
    "description": "Office networking, servers, firewalls and troubleshooting.",
    "services": [
      "Computer Networking",
      "LAN and Wi-Fi Solutions",
      "Structured Cabling",
      "Server Solutions",
      "Firewall Solutions",
      "IT Infrastructure Setup",
      "Network Troubleshooting",
      "IT Support and Maintenance"
    ]
  },
  {
    "id": "hardware-communication",
    "title": "Computer Hardware and Communication",
    "iconName": "cpu",
    "description": "Computers, printers, communications and annual maintenance.",
    "services": [
      "Desktop and Laptop Solutions",
      "Printer Solutions",
      "Computer Hardware Sales and Service",
      "EPABX and Intercom Systems",
      "Public Address Systems",
      "Annual Maintenance Contracts"
    ]
  }
]
/* cms:serviceCategories:end */;
