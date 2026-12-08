import type { NavItem, ExperienceItem, ProjectItem, SkillCategory, CertificationItem, LeadershipItem } from './types';
import { Trophy, Users, Flag, Medal } from 'lucide-react';

export const SOCIAL_LINKS = {
  github: "https://github.com/AryanBhatare07",
  linkedin: "https://www.linkedin.com/in/aryan-bhatare/",
  email: "https://mail.google.com/mail/?view=cm&fs=1&to=aryanbhatare07@gmail.com"
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', to: 'about' },
  { label: 'Experience', to: 'experience' },
  { label: 'Projects', to: 'projects' },
  { label: 'Skills', to: 'skills' },
  { label: 'Certifications', to: 'certifications' },
  { label: 'Contact', to: 'contact' },
];

export const ABOUT_TEXT = "I'm a Computer Engineering graduate and aspiring Full-Stack + AI Developer who enjoys building responsive web applications and intelligent AI-powered solutions. I work with React.js, Node.js, Express.js, and MongoDB, while continuously exploring Python, TypeScript, and AI technologies. I'm passionate about learning, problem-solving, and turning ideas into real-world applications.";

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    title: "Full Stack Developer Intern",
    company: "SapphireIQ",
    period: "OCT 2026 – Present",
    description: [
      "Working on full-stack web development projects, focusing on building responsive and user-friendly web applications. Responsibilities include developing frontend components using React.js, building RESTful APIs with Node.js and Express.js, integrating MongoDB databases, implementing authentication, and managing frontend-backend communication. Gaining hands-on experience in real-world application development, debugging, and improving application functionality while strengthening problem-solving and software development skills."
    ]
  }
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    title: "NexusAI – AI-Powered Multi-Agent Assistant",
    category: "Full Stack",
    description: "Built and deployed an AI-powered assistant using a microservices architecture and LangGraph-based agents for chat, web search, code generation, PDF Q&A, document creation, and image analysis. Integrated Firebase authentication, Redis sessions, MongoDB, Qdrant vector search, and Cloudinary for a scalable AI application.",
    tags: ["React.js", "Node.js", "MongoDB", "LangChain", "LangGraph", "Redis", "Qdrant", "Firebase"],
    image: "/images/nexusAI.png",
    liveUrl: "https://nexus-ai-navy-mu.vercel.app/"
  },
  {
    title: "NotesGenix",
    category: "Full Stack",
    description: "Built an AI-powered study platform that generates exam-focused notes, quick revisions, important questions, diagrams, and charts using Google Gemini. Includes Google authentication, note history, PDF downloads, and a credit-based payment system to help students study more efficiently.",
    tags: ["React", "Node.js", "Express.js", "MongoDB", " Gemini API", "Tailwind CSS ", "Stripe"],
    image: "/images/notesgenix.png",
    liveUrl: "https://notesgenix-aiclient.onrender.com"
  },
  {
    title: "Expense Tracker & Analytics Platform",
    category: "MERN Stack",
    description: "Developed a full-stack expense management application for tracking income and expenses, with secure authentication, financial dashboards, date-based analytics, Excel exports, and an integrated Gemini AI assistant for intelligent financial insights.",
    tags: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Axios"],
    image: "/images/expenseTracker.png",
    liveUrl: "https://expense-tracker-eight-gamma-21.vercel.app/"
  },
  {
    title: "Airbnb Clone",
    category: "MERN Stack",
    description: "Full-stack property rental platform where users can explore listings, book stays, and manage properties. Features secure authentication, booking management, reviews, and cloud-based image uploads.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Cloudinary"],
    image: "/images/airbnb.png",
    liveUrl: "https://airbnb-clone-rho-nine-85.vercel.app/"
  }
];

export const SKILLS_DATA: SkillCategory[] = [
  {
    title: "Core Stack",
    skills: ["MERN Stack", "React.js", "Node.js", "Express.js", "Tailwind", "Redux"]
  },
  {
    title: "GenAI & Automation",
    skills: [
      "LLM API Integration (Gemini, Groq, OpenRouter)",
      "RAG Pipelines",
      "LangChain",
      "LangGraph",
      "AI Agents & Tool Calling",
      "Prompt Engineering",
      "Vector Databases (Qdrant)",
      "AI-powered Automation"
    ]
  },
  {
    title: "Languages & Scripting",
    skills: ["JavaScript (ES6+)", "Python", "HTML5", "CSS3", "SQL"]
  },
  {
    title: "Backend & Databases",
    skills: ["MongoDB", "Express.js", "Firebase", "REST APIs"]
  },
  {
    title: "DevOps & Cloud Hosting",
    skills: ["AWS", "Docker", "Vercel", "CI/CD Pipelines"]
  },
  {
    title: "Tools & Management",
    skills: ["Git & GitHub", "Postman", "VS Code"]
  }
];

/* ----------- FIX: EXTENDED TYPE TO INCLUDE logoBgColor ----------- */
export type CertificationItemExtended = CertificationItem & {
  logoBgColor: string;
};
/* ---------------------------------------------------------------- */

export const CERTIFICATIONS_DATA: CertificationItemExtended[] = [
  {
    name: "React JS",
    issuer: "W3 Schools",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/W3Schools_logo.svg/1280px-W3Schools_logo.svg.png",
    credentialUrl: "/images/certificates/react.webp",
    logoBgColor: 'white'
  },
  {
    name: "SQL",
    issuer: "Great Learning",
    image: "https://d1vwxdpzbgdqj.cloudfront.net/s3-public-images/learning-partners/greatlearning-brand.svg",
    credentialUrl: "/images/certificates/Sql.pdf",
    logoBgColor: 'white'
  },
  {
    name: "Generative AI Literacy",
    issuer: "Simplilearn",
    image: "https://www.simplilearn.com/ice9/new_logo.svgz",
    credentialUrl: "images/certificates/genai.pdf",
    logoBgColor: 'white'
  },
  {
    name: "Software	Engineering	Job	Simulation",
    issuer: "Skyscanner",
    image: "https://logos-world.net/wp-content/uploads/2022/05/Skyscanner-Logo.jpg",
    credentialUrl: "images/certificates/Skyscanner certificate.pdf",
    logoBgColor: 'white'
  },
  {
    name: "Programming Fundamentals using Python",
    issuer: "Infosys",
    image: "https://th.bing.com/th/id/ODF.pxELF3NNsy95u7CqLo-lZw?w=32&h=32&qlt=90&pcl=fffffa&o=6&pid=1.2",
    credentialUrl: "images/certificates/infosys.pdf",
    logoBgColor: 'white'
  }
];

export const LEADERSHIP_DATA: LeadershipItem[] = [
  {
    role: "Technical Lead",
    organization: "College Tech Club",
    description: "Led a team of 20+ students to organize technical workshops and hackathons. Managed the club's digital presence and technical infrastructure.",
    highlight: "Leadership",
    icon: Users
  },
  {
    role: "Campus Ambassador",
    organization: "TechFest 2024",
    description: "Represented the college at national level events, coordinating with 50+ participating institutions and managing logistics for 500+ attendees.",
    highlight: "Outreach",
    icon: Flag
  },
  {
    role: "Hackathon Winner",
    organization: "National Codeathon",
    description: "Secured 1st place among 100+ teams by developing an innovative solution for smart city traffic management using IoT and Machine Learning.",
    highlight: "Achievement",
    icon: Trophy
  },
  {
    role: "Sports Captain",
    organization: "College Badminton Team",
    description: "Led the college team to state-level semi-finals. Organized inter-departmental tournaments and managed team training schedules.",
    highlight: "Teamwork",
    icon: Medal
  }
];
