"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

import { Experience as ExperienceType } from "@prisma/client";

function useCountUp(end: number, duration = 2, enabled: boolean) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!enabled) return;
    let start = 0;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / (duration * 1000), 1);
      setValue(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [end, duration, enabled]);
  return value;
}

function StatCard({
  value,
  label,
  suffix = "",
  index,
}: {
  value: number | string;
  label: string;
  suffix?: string;
  index: number;
}) {
  const isInteger = typeof value === "number" && Number.isInteger(value);
  const [inView, setInView] = useState(false);
  const count = useCountUp(isInteger ? (value as number) : 0, 1.5, inView);
  const displayValue = isInteger ? count : value;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onViewportEnter={() => setInView(true)}
      transition={{ delay: index * 0.1 }}
      className={`text-center p-6 rounded-none transition-all ${
        index === 1
          ? "bg-primary text-[var(--foreground)] border-4 border-[var(--foreground)] shadow-[8px_8px_0_0_var(--foreground)] scale-105"
          : "border-2 border-[var(--foreground)] bg-[var(--card)] shadow-[4px_4px_0_0_var(--foreground)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none"
      }`}
    >
      <p className="text-2xl md:text-3xl font-display font-bold mb-1">
        {displayValue}
        {suffix}
      </p>
      <p className={`text-xs uppercase tracking-wider ${index === 1 ? "text-primary-foreground/80" : "text-[var(--muted)]"}`}>
        {label}
      </p>
    </motion.div>
  );
}


interface ExperienceProps {
  experiences?: ExperienceType[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  profile?: any; // Use any to allow new stats fields until global types update
}

export function Experience({ experiences = [], profile }: ExperienceProps) {
  const statsList = [
    { label: "Years Teaching & Dev", value: profile?.yearsOfExperience || 5, suffix: "+" },
    { label: "Students Reached", value: profile?.studentsReached || 200, suffix: "+" },
    { label: "Projects Delivered", value: profile?.projectsCompleted || 15, suffix: "+" },
    { label: "Teaching Platforms", value: profile?.teachingPlatforms || 4, suffix: "" },
  ];

  return (
    <>
      <section className="py-12 border-y border-[var(--border)] bg-[var(--card)]/50">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6">
          {statsList.map((stat, i) => (
            <StatCard
              key={stat.label}
              value={stat.value}
              label={stat.label}
              suffix={stat.suffix}
              index={i}
            />
          ))}
        </div>
      </section>

      <section id="experience" className="py-20 bg-[var(--background)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Experience & Impact"
            title="Teaching and development journey"
            className="text-center mb-16"
          />
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 -translate-x-px bg-[var(--border)]" />
            {experiences.map((item, i) => {
               // Safely cast or parse highlights
               const highlights = (item.highlights as string[]) || [];

               return (
                <motion.div
                  key={item.role + item.company}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className={`relative flex gap-8 mb-12 last:mb-0 ${
                    i % 2 === 1 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-none bg-primary border-4 border-[var(--foreground)] shadow-[4px_4px_0_0_var(--foreground)] absolute left-4 md:left-1/2 -translate-x-1/2 top-0 z-10" />
                  <div
                    className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${i % 2 === 1 ? "md:pr-8 md:text-right" : "md:pl-8"}`}
                  >
                    <p className="text-sm font-medium text-primary mb-1">{item.period}</p>
                    <h3 className="text-lg font-display font-bold text-[var(--foreground)]">
                      {item.role}
                    </h3>
                    <p className="text-[var(--muted)] text-sm mb-2">{item.company}</p>
                    <p className="text-sm text-[var(--foreground)]/80">{item.description}</p>
                    {highlights.length > 0 && (
                      <ul className={`mt-2 flex flex-wrap gap-2 ${i % 2 === 1 ? "md:justify-end" : ""}`}>
                        {highlights.map((h: string) => (
                          <li
                            key={h}
                            className="px-2 py-0.5 rounded bg-primary/10 text-primary text-xs"
                          >
                            {h}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </motion.div>
               );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
