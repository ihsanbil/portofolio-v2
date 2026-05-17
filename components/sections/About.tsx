"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import BlurFade from "@/components/magicui/blur-fade";

import { useLanguage } from "@/lib/i18n/LanguageContext";

import { Profile } from "@prisma/client";

interface AboutProps {
  profile: Profile | null;
}

export function About({ profile }: AboutProps) {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-20 bg-[var(--card)]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <BlurFade delay={0.25} inView>
              <SectionHeading
                eyebrow={t.about.eyebrow}
                title={t.about.title}
                className="mb-8"
              />
            </BlurFade>
            <BlurFade delay={0.3} inView>
              <div className="space-y-4 text-[var(--foreground)]/90 leading-relaxed">
              {profile?.bio ? (
                <p className="whitespace-pre-wrap">{profile.bio}</p>
              ) : (
                <>
                  <p>{t.about.p1}</p>
                  <p>{t.about.p2}</p>
                  <p>{t.about.p3}</p>
                </>
              )}
              </div>
            </BlurFade>
          </div>
          <BlurFade delay={0.4} inView className="space-y-8">
            <div className="relative p-8 rounded-xl bg-[var(--card)] border-4 border-[var(--foreground)] shadow-[8px_8px_0_0_var(--foreground)] overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[60px] rounded-full pointer-events-none" />
               
               <h3 className="text-xl font-display font-bold text-[var(--foreground)] mb-6">
                 {t.about.whyHireMe}
               </h3>
               
               <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: "work_history", title: t.about.badges.workaholic, desc: "Dedicated to results" },
                    { icon: "chat", title: t.about.badges.communicative, desc: "Always in touch" },
                    { icon: "handshake", title: t.about.badges.cooperative, desc: "Team player" },
                    { icon: "verified", title: t.about.badges.perfectionist, desc: "Detail oriented" }
                  ].map((item, i) => (
                    <div key={i} className="flex flex-col gap-3 p-4 rounded-xl bg-[var(--background)] border-2 border-[var(--foreground)] shadow-[4px_4px_0_0_var(--foreground)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[0px_0px_0_0_var(--foreground)] transition-all">
                       <div className="w-10 h-10 rounded-none border-2 border-[var(--foreground)] bg-primary/20 flex items-center justify-center text-[var(--foreground)] shadow-[2px_2px_0_0_var(--foreground)]">
                          <span className="material-icons-outlined text-lg">{item.icon}</span>
                       </div>
                       <div>
                         <p className="font-bold text-[var(--foreground)] text-sm">{item.title}</p>
                         <p className="text-xs text-[var(--muted)]">{item.desc}</p>
                       </div>
                    </div>
                  ))}
               </div>
            </div>

            <div className="flex items-center justify-between gap-4 p-6 rounded-xl bg-primary border-4 border-[var(--foreground)] shadow-[8px_8px_0_0_var(--foreground)] text-[var(--foreground)] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[0px_0px_0_0_var(--foreground)]">
               <div>
                  <p className="font-bold text-lg text-white">{t.about.haveProject}</p>
                  <p className="text-white/80 text-sm">{t.about.discuss}</p>
               </div>
               <a href="#contact" className="px-5 py-2 bg-[var(--card)] text-[var(--foreground)] font-bold rounded-none border-2 border-[var(--foreground)] shadow-[4px_4px_0_0_var(--foreground)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all text-sm">
                 {t.about.emailMe}
               </a>
            </div>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
