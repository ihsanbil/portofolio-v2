import type { ExperienceItem, StatItem } from "@/lib/types";

export const experience: ExperienceItem[] = [
  {
    period: "2022 – Present",
    role: "STEM Teacher & Web Developer",
    company: "Freelance & Institutions",
    description:
      "Teach coding and STEM through Scratch, Roblox Studio, web scripting, and PictoBlox. Build web applications with React, Next.js, PHP, and Laravel for education and small businesses.",
    highlights: ["Project-based curricula", "Laravel & Next.js projects", "Workshop delivery"],
  },
  {
    period: "2020 – 2022",
    role: "Coding Instructor",
    company: "After-School & Camp Programs",
    description:
      "Designed and delivered coding workshops for K–12. Focus on Scratch, introductory web development, and game design. Collaborated with schools on curriculum alignment.",
    highlights: ["Scratch & Roblox", "Web basics", "Student projects"],
  },
  {
    period: "2018 – 2020",
    role: "Junior Web Developer",
    company: "Agency & Startup",
    description:
      "Built and maintained PHP/Laravel and front-end projects. Learned production workflows, databases, and deployment—foundation for teaching and freelance work.",
    highlights: ["PHP, Laravel", "MySQL", "Front-end support"],
  },
];

export const stats: StatItem[] = [
  { value: 5, label: "Years Teaching & Dev", suffix: "+" },
  { value: 200, label: "Students Reached", suffix: "+" },
  { value: 15, label: "Projects Delivered", suffix: "+" },
  { value: 4, label: "Teaching Platforms", suffix: "" },
];
