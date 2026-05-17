"use client";

import Link from "next/link";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils/cn";
import { useScrollSpy } from "@/hooks/useScrollSpy";

import { DateTimeDisplay } from "@/components/ui/DateTimeDisplay";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { ContactModal } from "@/components/ui/ContactModal";
import { Mail } from "lucide-react";

interface NavbarProps {
  brandName?: string;
  email?: string;
  phone?: string;
}

export function Navbar({ brandName = "Bilhaqtech", email, phone }: NavbarProps) {
  const { language, toggleLanguage, t } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileSectionsOpen, setMobileSectionsOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const activeSection = useScrollSpy(
    ["home", "about", "stem", "skills", "projects", "experience", "contact"],
    100
  );

  const dropdownLinks = [
    { href: "#about", label: t.navbar.about },
    { href: "#stem", label: t.navbar.stem },
    { href: "#skills", label: t.navbar.skills },
    { href: "#projects", label: t.navbar.projects },
    { href: "#experience", label: t.navbar.experience },
  ];

  useEffect(() => {
    // eslint-disable-next-line
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!dropdownOpen) return;
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [dropdownOpen]);



  const closeMobile = () => {
    setMobileOpen(false);
    setMobileSectionsOpen(false);
  };

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50",
          "backdrop-blur-md bg-[var(--background)]/80 border-b border-[var(--border)]",
          "transition-colors duration-300"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 md:h-20 items-center">
            <Link
              href="#home"
              className="flex-shrink-0 flex items-center gap-2 font-display font-bold text-xl md:text-2xl"
            >
              <span className="text-primary">{brandName}</span>
            </Link>

            <div className="hidden md:flex items-center gap-4 lg:gap-6">
              <Link
                href="#home"
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary",
                  activeSection === "home" ? "text-primary" : "text-[var(--muted)]"
                )}
              >
                {t.navbar.home}
              </Link>

              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setDropdownOpen((o) => !o)}
                  className={cn(
                    "flex items-center gap-1 px-3 py-2 rounded-none border-2 border-transparent hover:border-[var(--foreground)] hover:shadow-[4px_4px_0_0_var(--foreground)] text-[var(--foreground)] text-sm font-bold transition-all",
                    dropdownOpen
                      ? "border-[var(--foreground)] shadow-[4px_4px_0_0_var(--foreground)]"
                      : ""
                  )}
                  aria-expanded={dropdownOpen}
                  aria-haspopup="true"
                >
                  {t.navbar.sections}
                  <span
                    className={cn(
                      "material-icons-outlined text-lg transition-transform",
                      dropdownOpen && "rotate-180"
                    )}
                  >
                    expand_more
                  </span>
                </button>

                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 mt-1 min-w-[180px] py-2 rounded-xl border border-[var(--border)] bg-[var(--card)] shadow-xl"
                    >
                      {dropdownLinks.map((link) => {
                        // Simple check to match hash with scrollSpy ID
                        const sectionId = link.href.replace("#", "");
                        const isActive = activeSection === sectionId;
                        
                        return (
                          <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setDropdownOpen(false)}
                            className={cn(
                              "block px-4 py-2.5 text-sm transition-colors first:rounded-t-xl last:rounded-b-xl",
                              isActive 
                                ? "bg-primary/10 text-primary font-medium" 
                                : "text-[var(--foreground)] hover:bg-primary/5 hover:text-primary"
                            )}
                          >
                            {link.label}
                          </Link>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <DateTimeDisplay className="hidden lg:flex mr-6" />

              {mounted && (
                <div className="flex items-center gap-2 border-l border-[var(--border)] pl-4 ml-2">
                  <button
                    type="button"
                    onClick={toggleLanguage}
                    className="px-2 py-1 text-xs font-bold rounded-none border-2 border-[var(--foreground)] bg-[var(--card)] shadow-[4px_4px_0_0_var(--foreground)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all uppercase min-w-[32px] text-[var(--foreground)]"
                  >
                    {language}
                  </button>

                </div>
              )}

              <button
                onClick={() => setContactModalOpen(true)}
                className={cn(
                  "px-5 py-2.5 font-bold rounded-none border-2 border-[var(--foreground)] shadow-[4px_4px_0_0_var(--foreground)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all duration-300 text-sm flex items-center gap-2",
                   activeSection === "contact"
                    ? "bg-primary text-[var(--foreground)]"
                    : "bg-[var(--card)] text-[var(--foreground)]"
                )}
              >
                <Mail className="w-4 h-4" />
                {t.navbar.contactBtn}
              </button>
            </div>

            <div className="md:hidden flex items-center gap-2">
               <button
                  type="button"
                  onClick={toggleLanguage}
                  className="px-2 py-1 text-xs font-bold rounded-md bg-[var(--card)] border border-[var(--border)] uppercase"
                >
                  {language}
                </button>

              <button
                type="button"
                onClick={() => setMobileOpen((o) => !o)}
                className="p-2 rounded-lg hover:bg-[var(--card)]"
                aria-label="Toggle menu"
              >
                <span className="material-icons-outlined text-[var(--foreground)]">
                  {mobileOpen ? "close" : "menu"}
                </span>
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden border-t border-[var(--border)] bg-[var(--background)]"
            >
              <div className="px-4 py-4 flex flex-col gap-1">
                <DateTimeDisplay className="mb-4 w-full justify-center lg:hidden" />
                <Link
                  href="#home"
                  onClick={closeMobile}
                  className={cn(
                    "py-3 font-medium",
                    activeSection === "home" ? "text-primary" : "text-[var(--foreground)] hover:text-primary"
                  )}
                >
                  {t.navbar.home}
                </Link>

                <div>
                  <button
                    type="button"
                    onClick={() => setMobileSectionsOpen((o) => !o)}
                    className="flex items-center justify-between w-full py-3 text-[var(--foreground)] hover:text-primary font-medium"
                  >
                    {t.navbar.sections}
                    <span
                      className={cn(
                        "material-icons-outlined text-lg transition-transform",
                        mobileSectionsOpen && "rotate-180"
                      )}
                    >
                      expand_more
                    </span>
                  </button>
                  <AnimatePresence>
                    {mobileSectionsOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden pl-3 border-l-2 border-[var(--border)] ml-2"
                      >
                        {dropdownLinks.map((link) => {
                           const sectionId = link.href.replace("#", "");
                           const isActive = activeSection === sectionId;
                          return (
                            <Link
                              key={link.href}
                              href={link.href}
                              onClick={closeMobile}
                              className={cn(
                                "block py-2.5 text-sm hover:text-primary",
                                 isActive ? "text-primary font-medium" : "text-[var(--muted)]"
                              )}
                            >
                              {link.label}
                            </Link>
                          )
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <button
                  onClick={() => {
                    closeMobile();
                    setContactModalOpen(true);
                  }}
                  className="mt-2 px-5 py-2.5 border-2 border-primary text-primary text-center font-medium rounded-lg flex items-center justify-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  {t.navbar.contactBtn}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <ContactModal 
        isOpen={contactModalOpen} 
        onClose={() => setContactModalOpen(false)} 
        email={email}
        phone={phone}
      />
    </>
  );
}
