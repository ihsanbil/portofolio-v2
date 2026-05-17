import { projects as projectsData } from "@/lib/data/projects";
import type { Project, ProjectCategory } from "@/lib/types";

export const projectService = {
  getProjects(category?: ProjectCategory): Project[] {
    if (category) {
      return projectsData.filter((p) => p.category === category);
    }
    return [...projectsData];
  },

  getProjectBySlug(slug: string): Project | undefined {
    return projectsData.find((p) => p.slug === slug);
  },

  getFeaturedProjects(): Project[] {
    return projectsData.filter((p) => p.featured);
  },
};
