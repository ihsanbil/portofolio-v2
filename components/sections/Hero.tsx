"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import WordPullUp from "@/components/magicui/word-pull-up";
import ShimmerButton from "@/components/magicui/shimmer-button";
import { Meteors } from "@/components/magicui/meteors";
import { useLanguage } from "@/lib/i18n/LanguageContext";

interface HeroProps {
  name?: string;
  headline?: string;
  bio?: string;
  cvUrl?: string;
  avatarUrl?: string;
}

export function Hero({ 
  name = "Ihsan Bilhaq",
  headline = "STEM Teacher & Web Developer",
  bio,
  cvUrl = "/cv.pdf",
  avatarUrl = "/profile-final.png"
}: HeroProps) {
  const { t } = useLanguage();

  return (

    <section
      id="home"
      className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-screen flex items-center bg-[var(--background)]"
    >
      <AuroraBackground />
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <Meteors number={20} />
      </div>
      
      {/* Bottom fade to blend with next section */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[var(--background)] via-[var(--background)]/80 to-transparent z-10 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-6 md:space-y-8"
          >
            <h2 className="text-xl md:text-2xl font-medium text-[var(--muted)] pl-1">
              {headline}
            </h2>
            
            <div className="text-left flex">
              <span className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-[var(--foreground)] leading-[1.1] mr-3">I am</span>
              <WordPullUp
                words={name}
                className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-primary leading-[1.1] text-left drop-shadow-none"
              />
            </div>
            
            <p className="text-lg md:text-xl text-[var(--muted)] leading-relaxed max-w-lg">
              {bio || t.hero.description}
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <Link href={cvUrl} target="_blank">
                <ShimmerButton className="shadow-2xl">
                  <span className="whitespace-pre-wrap text-center font-semibold leading-none tracking-tight text-white dark:from-white dark:to-slate-900/10">
                    {t.hero.downloadCv}
                  </span>
                </ShimmerButton>
              </Link>
              <Link href="#about">
                <ShimmerButton className="shadow-2xl" background="var(--card)" shimmerColor="var(--primary)">
                  <span className="whitespace-pre-wrap text-center font-semibold leading-none tracking-tight text-[var(--foreground)]">
                    {t.hero.more}
                  </span>
                </ShimmerButton>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center lg:justify-end h-full min-h-[500px] items-center"
          >
            {/* Gradient Organic Shape (SVG) */}
            <svg
              className="absolute top-[40%] left-[65%] -translate-x-1/2 -translate-y-1/2 w-full max-w-[300px] -z-10 drop-shadow-2xl opacity-90"
              viewBox="0 0 200 200"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="blobGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{ stopColor: "#4f46e5", stopOpacity: 1 }} /> {/* Indigo-600 */}
                  <stop offset="100%" style={{ stopColor: "#8b5cf6", stopOpacity: 1 }} /> {/* Violet-500 */}
                </linearGradient>
              </defs>
              <path
                d="M20,20 L180,100 L20,180 Z"
                fill="url(#blobGradient)"
                stroke="url(#blobGradient)"
                strokeWidth="40"
                strokeLinejoin="round"
              />
            </svg>

            {/* Decorative Elements */}
            <div className="absolute -top-8 -right-8 text-primary text-6xl font-bold opacity-80 rotate-12">+</div>
            <div className="absolute top-1/2 -right-12 w-5 h-5 rounded-full border-2 border-primary/60 bg-transparent" />
            <div className="absolute bottom-10 left-0 w-2 h-2 rounded-full bg-secondary/80 blur-[1px]" />

            <div className="relative z-10 w-full max-w-sm">
               {/* Main Image Container */}
               <div className="relative w-full max-w-sm mx-auto">
                 <Image
                    src={avatarUrl}
                    alt={name}
                    width={500}
                    height={600}
                    className="w-full h-auto object-contain drop-shadow-2xl relative z-10 [mask-image:linear-gradient(to_bottom,black_80%,transparent)]"
                    priority
                 />

               </div>
               
               {/* Floating Card - Covering the bottom left area */}
               <motion.div
                 initial={{ x: 20, opacity: 0 }}
                 animate={{ x: 0, opacity: 1 }}
                 transition={{ delay: 1 }}
                 className="absolute bottom-8 -left-8 p-4 bg-[var(--card)] rounded-xl border-4 border-[var(--foreground)] shadow-[8px_8px_0_0_var(--foreground)] flex items-center gap-4 z-20"
               >
                  <div className="w-12 h-12 rounded-lg bg-[var(--foreground)] flex items-center justify-center text-[var(--background)] border-2 border-[var(--foreground)]">
                    <span className="material-icons-outlined text-2xl">code</span>
                  </div>
                  <div>
                    <p className="text-xs text-[var(--muted)]/80 uppercase tracking-wider">Expertise</p>
                    <p className="font-display font-bold text-lg text-[var(--foreground)]">{t.hero.expertise}</p>
                  </div>
               </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
