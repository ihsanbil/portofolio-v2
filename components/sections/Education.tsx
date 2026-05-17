"use client";

import { Education } from "@prisma/client";
import { motion } from "framer-motion";
import { fadeInUp, containerStagger } from "@/lib/utils/animations";
import BlurFade from "@/components/magicui/blur-fade";

interface EducationProps {
  educations: Education[];
}

export function EducationSection({ educations }: EducationProps) {
  if (!educations || educations.length === 0) return null;

  return (
    <section id="education" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
           variants={containerStagger}
           initial="initial"
           whileInView="animate"
           viewport={{ once: true }}
           className="space-y-12"
        >
          <motion.div variants={fadeInUp} className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-[var(--foreground)]">
              Education
            </h2>
            <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
            <p className="text-[var(--muted)] max-w-2xl mx-auto">
              Academic background and qualifications.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {educations.map((edu, idx) => (
              <BlurFade key={edu.id} delay={0.25 + idx * 0.05} inView>
                <div
                  className="group relative bg-[var(--card)] border-4 border-[var(--foreground)] shadow-[8px_8px_0_0_var(--foreground)] rounded-xl p-8 transition-all duration-300 hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-[0px_0px_0_0_var(--foreground)] h-full"
                >
                  <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                     <span className="material-icons-outlined text-6xl text-[var(--foreground)]">school</span>
                  </div>

                  <div className="relative z-10 space-y-4">
                     <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider rounded-full">
                        {edu.period}
                     </span>
                     
                     <div>
                        <h3 className="text-xl font-bold text-[var(--foreground)] font-display group-hover:text-primary transition-colors">
                            {edu.school}
                        </h3>
                        <p className="text-[var(--primary)] font-medium mt-1">
                            {edu.degree}
                        </p>
                     </div>

                     <p className="text-[var(--muted)] text-sm leading-relaxed">
                        {edu.description}
                     </p>
                  </div>
                </div>
               </BlurFade>
             ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
