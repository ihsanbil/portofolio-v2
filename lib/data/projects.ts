import type { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    id: "1",
    title: "Student LMS Portal",
    slug: "student-lms-portal",
    description:
      "Web-based learning management portal for schools: assignments, grades, and materials in one place.",
    problem:
      "Teachers and students needed a single place to access courses, submit work, and track progress without relying on scattered tools.",
    solution:
      "Built a responsive Laravel app with role-based dashboards, file uploads, and MySQL-backed gradebooks. Integrated with existing school accounts.",
    impact:
      "Adopted by 3 schools; reduced time spent chasing submissions and improved visibility into student progress for educators.",
    category: "education",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
    link: "#",
    tags: ["Laravel", "MySQL", "PHP", "Bootstrap"],
    year: 2024,
    featured: true,
  },
  {
    id: "2",
    title: "Scratch Curriculum Modules",
    slug: "scratch-curriculum-modules",
    description:
      "Structured lesson plans and project templates for teaching block-based coding with Scratch.",
    problem:
      "Instructors had no consistent curriculum for introducing logic and creativity through Scratch in after-school and camp settings.",
    solution:
      "Designed and documented a 12-week curriculum with weekly projects, rubrics, and extension challenges. Delivered as PDFs and live workshops.",
    impact:
      "Used with 200+ students across workshops; many completed their first game or animation and continued to Roblox or web scripting.",
    category: "stem",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
    tags: ["Scratch", "Curriculum", "STEM"],
    year: 2024,
    featured: true,
  },
  {
    id: "3",
    title: "Portfolio & Brand Website",
    slug: "portfolio-website",
    description:
      "Full-stack personal brand site with dark mode, contact API, and clear sections for teaching and development work.",
    problem:
      "Needed one professional site to showcase both STEM teaching and web development for recruiters, clients, and institutions.",
    solution:
      "Built with Next.js, TypeScript, and Tailwind. REST API for projects and contact form; Framer Motion for subtle animations; mobile-first layout.",
    impact:
      "Single source of truth for credentials and projects; used in applications and when approaching schools or clients.",
    category: "web",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80",
    link: "#",
    repo: "#",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    year: 2024,
    featured: true,
  },
  {
    id: "4",
    title: "Roblox Game Design Workshops",
    slug: "roblox-workshops",
    description:
      "Hands-on workshops teaching game design and Lua scripting in Roblox Studio.",
    problem:
      "Students wanted to make their own games but didn't know where to start with Roblox Studio or basic scripting.",
    solution:
      "Created workshop series: level design, Lua basics, and publishing. Each session ends with a playable prototype and take-home project.",
    impact:
      "Delivered to 80+ students; several published games to Roblox; increased interest in STEM and follow-up web development courses.",
    category: "stem",
    tags: ["Roblox Studio", "Lua", "Game Design"],
    year: 2023,
  },
  {
    id: "5",
    title: "Internal Admin Dashboard",
    slug: "admin-dashboard",
    description:
      "Internal tool for managing users, content, and reports for an education nonprofit.",
    problem:
      "Staff were editing data in spreadsheets and MySQL directly, leading to errors and no audit trail.",
    solution:
      "Laravel admin panel with CRUD, role-based access, and simple reporting. React front end for complex filters and exports.",
    impact:
      "Faster operations and fewer mistakes; admins can onboard new staff without touching the database.",
    category: "web",
    tags: ["Laravel", "React", "MySQL"],
    year: 2023,
  },
];
