"use client";

import { useState, useEffect } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { cn } from "@/lib/utils/cn";

export function DateTimeDisplay({ className }: { className?: string }) {
  const [mounted, setMounted] = useState(false);
  const [date, setDate] = useState<Date | null>(null);
  const { language } = useLanguage();

  useEffect(() => {
    // eslint-disable-next-line
    setMounted(true);
    setDate(new Date());
    const interval = setInterval(() => {
      setDate(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!mounted || !date) return null;

  const dateOptions: Intl.DateTimeFormatOptions = {
    weekday: "short",
    day: "numeric",
    month: "short",
  };

  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  // Simple blinking effect using seconds
  const isColonVisible = date.getSeconds() % 2 === 0;

  const dateString = date.toLocaleDateString(language === "id" ? "id-ID" : "en-US", dateOptions);

  return (
    <div className={cn("flex items-center gap-3 px-4 py-2 rounded-2xl bg-[var(--card)]/50 border border-[var(--border)] backdrop-blur-sm hover:border-primary/30 transition-colors", className)}>
      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
        <span className="material-icons-outlined text-sm">schedule</span>
      </div>
      <div className="flex flex-col">
        <div className="flex items-center justify-center text-sm font-display font-bold text-[var(--foreground)] leading-none tracking-wide min-w-[3rem]">
          <span>{hours}</span>
          <span className={`mx-0.5 transition-opacity duration-200 ${isColonVisible ? "opacity-100" : "opacity-0"}`}>:</span>
          <span>{minutes}</span>
        </div>
        <span className="text-[10px] font-medium text-[var(--muted)] uppercase tracking-wider mt-0.5 text-center">
          {dateString}
        </span>
      </div>
    </div>
  );
}
