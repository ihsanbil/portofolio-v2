"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";


import { Service } from "@prisma/client";

interface STEMTeachingProps {
  services: Service[];
}

export function STEMTeaching({ services }: STEMTeachingProps) {
  // If no services from DB, fallback to stemPlatforms or empty?
  // User wants dynamic data. I will prioritize DB.
  // if DB is empty, maybe show fallback?
  // For now, I'll assume DB has data or show empty.
  
  return (
    <section id="stem" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="STEM Teaching & Services"
          title="What I Offer"
          className="text-center mb-16"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group relative bg-[var(--card)] p-8 rounded-xl border-4 border-[var(--foreground)] shadow-[8px_8px_0_0_var(--foreground)] hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-[0px_0px_0_0_var(--foreground)] transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-none border-2 border-[var(--foreground)] shadow-[4px_4px_0_0_var(--foreground)] bg-primary/15 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                <span className="material-icons-outlined text-3xl">
                  {service.icon || "school"}
                </span>
              </div>
              <h3 className="text-xl font-display font-bold text-[var(--foreground)] mb-3">
                {service.title}
              </h3>
              <p className="text-sm text-[var(--muted)] leading-relaxed mb-6">
                {service.description}
              </p>
              
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-b-2xl" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
