import type { SkillCategory } from "@/lib/types";

export const skills: SkillCategory[] = [
  {
    title: "Frontend Engineering",
    description: "Building responsive, accessible interfaces with modern tooling.",
    items: [
      { name: "React.js", detail: "Components, hooks, state management" },
      { name: "Next.js", detail: "App Router, SSR, API routes" },
      { name: "TypeScript", detail: "Typed JavaScript for maintainable code" },
      { name: "HTML, CSS, JavaScript", detail: "Semantic markup and interactivity" },
    ],
  },
  {
    title: "Backend Development",
    description: "Server-side logic, APIs, and business rules.",
    items: [
      { name: "PHP", detail: "Procedural and OOP server-side scripting" },
      { name: "Laravel", detail: "MVC, Eloquent, Blade, REST APIs" },
      { name: "RESTful APIs", detail: "Design and consumption" },
    ],
  },
  {
    title: "Database Design",
    description: "Storing, querying, and structuring data reliably.",
    items: [
      { name: "MySQL", detail: "Schema design, queries, indexes" },
      { name: "Migrations", detail: "Version-controlled schema changes" },
    ],
  },
];
