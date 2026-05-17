"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import Marquee from "@/components/magicui/marquee";
import { useLanguage } from "@/lib/i18n/LanguageContext";

import { Skill } from "@prisma/client";

const getIconUrl = (name: string) => {
  const normalized = name.toLowerCase();
  if (normalized.includes('react')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg';
  if (normalized.includes('next')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg';
  if (normalized.includes('laravel')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg';
  if (normalized.includes('tailwind')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg';
  if (normalized.includes('node')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg';
  if (normalized.includes('php')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg';
  if (normalized.includes('mysql')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg';
  if (normalized.includes('javascript') || normalized === 'js') return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg';
  if (normalized.includes('typescript') || normalized === 'ts') return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg';
  if (normalized.includes('html')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg';
  if (normalized.includes('css')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg';
  if (normalized.includes('git')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg';
  if (normalized.includes('python')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg';
  if (normalized.includes('java')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg';
  if (normalized.includes('figma')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg';
  if (normalized.includes('bootstrap')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg';
  if (normalized.includes('c++') || normalized.includes('cpp')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg';
  if (normalized.includes('c#') || normalized.includes('csharp')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg';
  if (normalized.includes('docker')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg';
  if (normalized.includes('aws')) return 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg';
  
  // Custom simple icons for specific tools
  if (normalized.includes('scratch')) return 'https://cdn.simpleicons.org/scratch/2563eb';
  if (normalized.includes('roblox')) return 'https://cdn.simpleicons.org/roblox/2563eb';
  if (normalized.includes('pictoblox')) return 'https://cdn.simpleicons.org/dependabot/2563eb'; // fallback robot icon

  return null;
}

function SkillLogo({ skill, className = "w-8 h-8" }: { skill: Skill; className?: string }) {
  if (skill.icon && skill.icon.startsWith('http')) {
    return <img src={skill.icon} alt={skill.name} className={`${className} object-contain flex-shrink-0`} />;
  }
  const iconUrl = getIconUrl(skill.name);
  if (iconUrl) {
    return <img src={iconUrl} alt={skill.name} className={`${className} object-contain flex-shrink-0`} />;
  }
  // Only use Material Icons if it's a valid word (length > 2) and not a single letter
  if (skill.icon && skill.icon.length > 2 && !skill.icon.includes(' ')) {
    return <span className={`material-icons-outlined text-primary flex-shrink-0 ${className.includes('w-5') ? 'text-xl' : 'text-3xl'}`}>{skill.icon}</span>;
  }
  return <span className="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_10px_rgba(37,99,235,0.5)] flex-shrink-0" />;
}

interface SkillsProps {
  skills: Skill[];
}

export function Skills({ skills }: SkillsProps) {
  const { t } = useLanguage();

  // Group skills by category
  // You might want to define a specific order or mapping
  const categoriesMap: Record<string, Skill[]> = {};
  skills.forEach(skill => {
    if (!categoriesMap[skill.category]) {
      categoriesMap[skill.category] = [];
    }
    categoriesMap[skill.category].push(skill);
  });

  // Convert map to array for rendering. Use defined categories or just Object.keys
  // If we want to strictly follow the design "Frontend, Backend, Tools", we can map specific keys.
  const displayCategories = [
    { title: "Frontend", icon: "code", items: categoriesMap["Frontend"] || [] },
    { title: "Backend", icon: "storage", items: categoriesMap["Backend"] || [] },
    { title: "Tools & Others", icon: "table_chart", items: [...(categoriesMap["Tools"] || []), ...(categoriesMap["Soft Skills"] || [])] }
  ];

  return (
    <section id="skills" className="py-20 bg-[var(--card)]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.skills.eyebrow}
          title={t.skills.title}
          className="text-center mb-16"
        />
        
        {/* Magic UI Marquee for all skills */}
        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden rounded-xl bg-[var(--card)] py-8 border-4 border-[var(--foreground)] mb-16 shadow-[8px_8px_0_0_var(--foreground)]">
          <Marquee pauseOnHover className="[--duration:35s]">
            {skills.map((skill) => (
              <div key={skill.id} className="mx-6 flex items-center gap-3 bg-[var(--background)] px-6 py-3 rounded-none border-2 border-[var(--foreground)] shadow-[4px_4px_0_0_var(--foreground)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[0px_0px_0_0_var(--foreground)] transition-all cursor-default min-w-fit">
                <SkillLogo skill={skill} className="w-8 h-8" />
                <span className="text-lg font-display font-bold text-[var(--foreground)] whitespace-nowrap">{skill.name}</span>
              </div>
            ))}
          </Marquee>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-[var(--card)]"></div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-[var(--card)]"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: catIndex * 0.1 }}
              className="group relative bg-[var(--card)] p-8 rounded-xl border-4 border-[var(--foreground)] shadow-[8px_8px_0_0_var(--foreground)] transition-all duration-200 hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-[0px_0px_0_0_var(--foreground)]"
            >
              <div className="w-14 h-14 rounded-none border-2 border-[var(--foreground)] bg-primary/20 flex items-center justify-center mb-6 shadow-[4px_4px_0_0_var(--foreground)] group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <span className="material-icons-outlined text-3xl text-[var(--foreground)] group-hover:text-white transition-colors">
                  {category.icon}
                </span>
              </div>
              <h3 className="text-xl font-display font-bold text-[var(--foreground)] mb-3">
                {category.title}
              </h3>
              <p className="text-sm text-[var(--muted)] mb-8 leading-relaxed">
                 {/* Description could be dynamic or static */}
                 {category.title === "Frontend" ? "Building responsive and interactive UIs." : 
                  category.title === "Backend" ? "Creating robust APIs and server logic." : 
                  "Tools and methodologies I use daily."}
              </p>
              <ul className="grid grid-cols-2 gap-3">
                {category.items.map((skill) => (
                  <li
                    key={skill.id}
                    className="flex items-center gap-2.5 text-sm font-medium text-[var(--foreground)]/80 hover:text-primary transition-colors cursor-default overflow-hidden"
                  >
                    <SkillLogo skill={skill} className="w-5 h-5 flex-shrink-0" />
                    <span className="truncate" title={skill.name}>{skill.name}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
