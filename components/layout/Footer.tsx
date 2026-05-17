"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageContext";

interface FooterProps {
  brandName?: string;
  email?: string;
  phone?: string;
  address?: string;
  footerText?: string;
  socials?: { platform: string; url: string; icon: string }[]; // MVP
}

export function Footer({ 
  brandName = "Bilhaqtech", 
  email = "hello@ihsanbilhaq.com", 
  phone = "+62 123 4567 890", 
  address = "Jakarta, Indonesia",
  footerText,
}: FooterProps) {
  const { t } = useLanguage();

  return (
    <footer className="bg-[var(--background)] border-t border-[var(--border)] pt-20 pb-10 relative overflow-hidden">

      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="space-y-4 max-w-sm">
            <h3 className="font-display font-bold text-2xl text-[var(--foreground)]">
              {brandName}
            </h3>
            <p className="text-[var(--muted)] text-sm leading-relaxed">
              {footerText || t.footer.description}
            </p>
          </div>
          
          <div>
            <h3 className="font-display font-bold text-lg text-[var(--foreground)] mb-6">
              {t.footer.touch}
            </h3>
            <div className="space-y-4 text-sm text-[var(--muted)]">
              {email && (
                <a href={`mailto:${email}`} className="flex items-center gap-3 hover:text-primary transition-all group text-[var(--foreground)]">
                  <div className="w-8 h-8 rounded-none bg-[var(--card)] border-2 border-[var(--foreground)] shadow-[2px_2px_0_0_var(--foreground)] flex items-center justify-center group-hover:bg-primary group-hover:translate-x-[1px] group-hover:translate-y-[1px] group-hover:shadow-none transition-all">
                    <span className="material-icons-outlined text-sm">email</span>
                  </div>
                  {email}
                </a>
              )}
              {phone && (
                <a href={`tel:${phone}`} className="flex items-center gap-3 hover:text-primary transition-all group text-[var(--foreground)]">
                  <div className="w-8 h-8 rounded-none bg-[var(--card)] border-2 border-[var(--foreground)] shadow-[2px_2px_0_0_var(--foreground)] flex items-center justify-center group-hover:bg-primary group-hover:translate-x-[1px] group-hover:translate-y-[1px] group-hover:shadow-none transition-all">
                    <span className="material-icons-outlined text-sm">call</span>
                  </div>
                  {phone}
                </a>
              )}
              {address && (
                <div className="flex items-center gap-3 text-[var(--foreground)]">
                  <div className="w-8 h-8 rounded-none bg-[var(--card)] border-2 border-[var(--foreground)] shadow-[2px_2px_0_0_var(--foreground)] flex items-center justify-center">
                    <span className="material-icons-outlined text-sm">location_on</span>
                  </div>
                  {address}
                </div>
              )}
            </div>
          </div>
          
          <div className="flex flex-col gap-4">
            <h3 className="font-display font-bold text-lg text-[var(--foreground)] mb-2">
              {t.footer.menu}
            </h3>
            <Link href="#home" className="text-[var(--muted)] hover:text-primary text-sm hover:translate-x-1 transition-transform">
              {t.navbar.home}
            </Link>
            <Link href="#projects" className="text-[var(--muted)] hover:text-primary text-sm hover:translate-x-1 transition-transform">
              {t.navbar.projects}
            </Link>
            <Link href="#about" className="text-[var(--muted)] hover:text-primary text-sm hover:translate-x-1 transition-transform">
              {t.navbar.about}
            </Link>
            <Link href="#contact" className="text-[var(--muted)] hover:text-primary text-sm hover:translate-x-1 transition-transform">
              {t.navbar.contact}
            </Link>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-[var(--border)] flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[var(--muted)]">
          <p>© {new Date().getFullYear()} {brandName}. {t.footer.rights}</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">{t.footer.privacy}</a>
            <a href="#" className="hover:text-primary transition-colors">{t.footer.terms}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
