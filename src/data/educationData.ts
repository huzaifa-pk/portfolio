export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  period: string;
  status: string;
  coursework?: string[];
  accent: "cyan" | "neutral";
}

/**
 * ============================================================
 * EDUCATION DATA — EDIT ACADEMIC HISTORY HERE
 * ============================================================
 */
export const educationItems: EducationEntry[] = [
  {
    id: "paf-iast-bsse",
    institution:
      "Pak-Austria Fachhochschule: Institute of Applied Sciences and Technology (PAF-IAST)",
    degree: "BS Software Engineering",
    period: "Ongoing · Expected Graduation June 2028",
    status: "In Progress",
    coursework: [
      "Object-Oriented Programming (OOP)",
      "Data Structures & Algorithms (DSA)",
      "Computer Networks",
      "Software Requirements Engineering",
      "Operating Systems",
    ],
    accent: "cyan",
  },
  {
    id: "hitec-school-college",
    institution: "HITEC School and College",
    degree: "KG to HSSC",
    period: "Completed",
    status: "Graduated",
    accent: "neutral",
  },
];
