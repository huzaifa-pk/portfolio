export type SkillAccent = "cyan" | "purple" | "magenta";

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: SkillAccent;
  skills: string[];
}

export interface LanguageItem {
  id: string;
  name: string;
  proficiency: string;
  badge: string;
  level: number; // 0-100 visual bar
  accent: SkillAccent;
}

export interface HobbyItem {
  id: string;
  title: string;
  description: string;
  icon: "cooking" | "reading" | "adventure" | "events";
  accent: SkillAccent;
}

/**
 * ============================================================
 * SKILLS, LANGUAGES & HOBBIES DATA — EDIT HERE
 * ============================================================
 * Experience and Education timelines now live in:
 *   src/data/experienceData.ts  &  src/data/educationData.ts
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "technical",
    title: "Core Software Engineering & Coursework",
    subtitle:
      "Academic foundations in software systems, design, and engineering principles",
    accent: "cyan",
    skills: [
      "Object-Oriented Programming (OOP)",
      "Data Structures & Algorithms (DSA)",
      "Computer Networks",
      "Software Requirements Engineering",
      "Operating Systems",
      "UML & System Design",
      "Technical Documentation",
    ],
  },
  {
    id: "management",
    title: "Project Management & Leadership",
    subtitle: "Planning, team coordination, events, and community initiatives",
    accent: "purple",
    skills: [
      "Project Planning & Coordination",
      "Team Leadership",
      "Event Management",
      "Stakeholder Engagement",
      "Resource Management",
      "Strategic Planning",
      "Fundraising",
    ],
  },
  {
    id: "professional",
    title: "Professional Competencies",
    subtitle: "Communication, collaboration, and analytical problem solving",
    accent: "magenta",
    skills: [
      "Communication",
      "Problem Solving",
      "Team Collaboration",
      "Critical Thinking",
      "Adaptability",
      "Public Relations",
    ],
  },
];

export const languagesData: LanguageItem[] = [
  {
    id: "urdu",
    name: "Urdu",
    proficiency: "Mother tongue",
    badge: "Native",
    level: 100,
    accent: "cyan",
  },
  {
    id: "hindko-punjabi",
    name: "Hindko-Punjabi",
    proficiency: "Mother tongue",
    badge: "Native",
    level: 100,
    accent: "purple",
  },
  {
    id: "english",
    name: "English",
    proficiency: "Upper Intermediate (Professional Working)",
    badge: "B2",
    level: 78,
    accent: "cyan",
  },
];

export const hobbiesData: HobbyItem[] = [
  {
    id: "cooking-baking",
    title: "Cooking and Baking",
    description: "Experimenting with recipes and crafting homemade dishes.",
    icon: "cooking",
    accent: "cyan",
  },
  {
    id: "book-reading",
    title: "Book Reading",
    description: "Exploring ideas across technology, leadership, and stories.",
    icon: "reading",
    accent: "purple",
  },
  {
    id: "adventurer",
    title: "Adventurer",
    description: "Seeking new places, trails, and memorable outdoor experiences.",
    icon: "adventure",
    accent: "cyan",
  },
  {
    id: "event-management",
    title: "Event Management",
    description: "Planning experiences that bring people and ideas together.",
    icon: "events",
    accent: "purple",
  },
];
