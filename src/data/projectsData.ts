export type ProjectCategory = "Tech" | "Community";

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  category: ProjectCategory;
  // Replace "#" with your live demo / event page / GitHub repository URLs
  liveUrl: string;
  githubUrl: string;
  // Put custom thumbnails in /public/projects/ and update the path below
  image: string;
  imageAlt: string;
}

/**
 * ============================================================
 * PROJECTS DATA — EDIT PROJECTS, IMAGES & LINKS HERE
 * ============================================================
 * Replace `liveUrl` and `githubUrl` ("#") with your actual URLs.
 * Add new project objects to this array to display them in the grid.
 */
export const projectsData: Project[] = [
  {
    id: "healthcare-ims",
    title: "Healthcare Information Management System",
    description:
      "Academic Software Engineering project focused on structured patient record management, clean object-oriented architecture, UML system modeling, and secure role-based access control.",
    tags: ["Java", "OOP", "UML", "RBAC"],
    category: "Tech",
    liveUrl: "#",
    githubUrl: "#",
    image: "/projects/hims.svg",
    imageAlt:
      "Abstract neon preview artwork for Healthcare Information Management System",
  },
  {
    id: "devfest-haripur-2026",
    title: "DevFest Haripur 2026",
    description:
      "Flagship technology community event presented by GDG Live Pakistan in collaboration with GDGoC PAF-IAST. Contributed to event coordination, community engagement, and participant experience.",
    tags: ["Event Management", "Community", "GDG"],
    category: "Community",
    liveUrl: "#",
    githubUrl: "#",
    image: "/projects/devfest.svg",
    imageAlt: "Abstract neon preview artwork for DevFest Haripur 2026",
  },
  {
    id: "project-rahmat",
    title: "Project Rahmat",
    description:
      "Community welfare initiative supporting orphaned children through organized assistance, transparent fundraising drives, and coordinated volunteer contributions.",
    tags: ["Welfare", "Fundraising", "Community"],
    category: "Community",
    liveUrl: "#",
    githubUrl: "#",
    image: "/projects/rahmat.svg",
    imageAlt: "Abstract neon preview artwork for Project Rahmat",
  },
  {
    id: "breast-cancer-symposium-2026",
    title: "Breast Cancer Awareness Symposium 2026",
    description:
      "Organized an impactful awareness symposium at PAF-IAST bringing together approximately 150 students and 20 faculty members for education, dialogue, and community health outreach.",
    tags: ["Awareness", "Event Management", "Healthcare"],
    category: "Community",
    liveUrl: "#",
    githubUrl: "#",
    image: "/projects/symposium.svg",
    imageAlt:
      "Abstract neon preview artwork for Breast Cancer Awareness Symposium 2026",
  },
];

export const projectFilters: Array<"All" | ProjectCategory> = [
  "All",
  "Tech",
  "Community",
];
