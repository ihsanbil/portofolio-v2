"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { MagicCard } from "@/components/magicui/magic-card";
import { Project } from "@prisma/client";

function ProjectCard({ project }: { project: Project }) {
  const { t, language } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);
  
  // Cast tags safely
  const tags = (project.tags as string[]) || [];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="h-full"
    >
      <MagicCard 
        gradientColor="var(--primary)" 
        gradientOpacity={0.15} 
        className="group relative bg-[var(--card)] rounded-xl border-4 border-[var(--foreground)] shadow-[8px_8px_0_0_var(--foreground)] overflow-hidden transition-all duration-300 hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-[0px_0px_0_0_var(--foreground)] h-full flex flex-col"
      >
      <div className="aspect-video relative bg-[var(--background)]">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, 400px"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20">
            <span className="material-icons-outlined text-6xl text-primary/50">image</span>
          </div>
        )}
        <div className="absolute top-3 left-3 right-3 flex flex-wrap gap-2">
          {tags.slice(0, 3).map((tag, i) => (
            <span
              key={i}
              className="px-2 py-1 rounded-none bg-[var(--card)]/90 text-xs font-bold text-[var(--foreground)] border-2 border-[var(--foreground)] shadow-[2px_2px_0_0_var(--foreground)]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="p-6">
        <p className="text-xs font-medium text-primary uppercase tracking-wider mb-1">
          {project.category} · {project.year}
        </p>
        <h3 className="text-lg font-display font-bold text-[var(--foreground)] mb-3 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <div className="space-y-2 text-sm">
          <div>
            <span className="font-semibold text-[var(--foreground)]/80">{t.common.problem}: </span>
            <span className={isExpanded ? "text-[var(--muted)]" : "text-[var(--muted)] line-clamp-2"}>{project.description}</span>
          </div>
          {project.description && project.description.length > 80 && (
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-primary font-bold hover:underline text-xs mt-1 transition-all"
            >
              {isExpanded ? (t.common.showLess || "Sembunyikan") : (language === "id" ? "Selengkapnya" : "Read more")}
            </button>
          )}
        </div>

        <div className="flex gap-3 mt-4 pt-4 border-t border-[var(--foreground)]">
          {project.demoLink && (
            <Link
              href={project.demoLink}
              target="_blank"
              className="text-sm font-medium text-primary hover:underline"
            >
              {t.common.viewProject}
            </Link>
          )}
          {project.repoLink && (
            <Link
              href={project.repoLink}
              target="_blank"
              className="text-sm font-medium text-[var(--muted)] hover:text-primary"
            >
              {t.common.code}
            </Link>
          )}
        </div>
      </div>
      </MagicCard>
    </motion.article>
  );
}

interface ProjectsProps {
  projects: Project[];
}

export function Projects({ projects }: ProjectsProps) {
  const [filter, setFilter] = useState<string>("all");
  const { t } = useLanguage();

  const categories = [
    { value: "all", label: t.projects.all },
    { value: "web", label: t.projects.web },
    { value: "education", label: t.projects.education },
    { value: "stem", label: t.projects.stem },
  ];

  const filtered =
    filter === "all"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.projects.eyebrow}
          title={t.projects.title}
          className="mb-8"
        />
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setFilter(cat.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filter === cat.value
                  ? "bg-primary text-primary-foreground"
                  : "bg-[var(--background)] text-[var(--muted)] hover:text-[var(--foreground)] border border-[var(--border)]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filtered.length ? (
                filtered.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))
              ) : (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="col-span-full text-center text-[var(--muted)] py-12"
                >
                  {t.projects.noProjects}
                </motion.p>
              )}
            </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
