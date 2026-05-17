export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  problem: string;
  solution: string;
  impact: string;
  category: ProjectCategory;
  image?: string;
  link?: string;
  repo?: string;
  tags: string[];
  year: number;
  featured?: boolean;
}

export type ProjectCategory = "web" | "education" | "stem";

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  items: { name: string; detail?: string }[];
}

export interface STEMPlatform {
  id: string;
  name: string;
  description: string;
  learningGoals: string[];
  projectTypes: string[];
  icon: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  description: string;
  highlights?: string[];
}

export interface StatItem {
  value: number | string;
  label: string;
  suffix?: string;
}
