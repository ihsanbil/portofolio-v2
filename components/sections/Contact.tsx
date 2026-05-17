"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage } from "@/lib/i18n/LanguageContext";

type Status = "idle" | "loading" | "success" | "error";


interface ContactProps {
  email?: string;
  phone?: string;
  address?: string;
}

export function Contact({ email, phone, address }: ContactProps) {
  const { t } = useLanguage();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    // ... (existing handleSubmit logic)
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: (data.get("name") as string) ?? "",
      email: (data.get("email") as string) ?? "",
      subject: (data.get("subject") as string) ?? "",
      message: (data.get("message") as string) ?? "",
    };

    setErrors({});
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrors(json.errors ?? { form: json.error ?? "Something went wrong" });
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrors({ form: "Network error. Please try again." });
    }
  }

  return (
    <section id="contact" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <SectionHeading
              eyebrow={t.contact.title}
              title={t.contact.subtitle} 
              className="mb-6"
            />
            
             <p className="text-[var(--muted)] text-lg mb-8 leading-relaxed max-w-md">
              {t.contact.description || "Have a project in mind? Let's discuss how we can work together."}
            </p>

            <div className="space-y-6">
              {email && (
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[var(--card)] border border-[var(--border)] flex items-center justify-center text-primary shadow-sm">
                    <span className="material-icons-outlined">email</span>
                  </div>
                  <div>
                    <p className="text-sm text-[var(--muted)] font-medium">Email Me</p>
                    <a href={`mailto:${email}`} className="text-[var(--foreground)] hover:text-primary transition-colors text-lg font-medium">{email}</a>
                  </div>
                </div>
              )}

              {phone && (
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[var(--card)] border border-[var(--border)] flex items-center justify-center text-primary shadow-sm">
                    <span className="material-icons-outlined">call</span>
                  </div>
                  <div>
                    <p className="text-sm text-[var(--muted)] font-medium">Call Me</p>
                    <a href={`tel:${phone}`} className="text-[var(--foreground)] hover:text-primary transition-colors text-lg font-medium">{phone}</a>
                  </div>
                </div>
              )}

              {address && (
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[var(--card)] border border-[var(--border)] flex items-center justify-center text-primary shadow-sm">
                     <span className="material-icons-outlined">location_on</span>
                  </div>
                  <div>
                    <p className="text-sm text-[var(--muted)] font-medium">Location</p>
                    <p className="text-[var(--foreground)] text-lg font-medium">{address}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[var(--card)] rounded-xl border-4 border-[var(--foreground)] shadow-[8px_8px_0_0_var(--foreground)] p-6 md:p-8 transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[0px_0px_0_0_var(--foreground)]"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* ... error/success messages ... */}
              {status === "success" && (
                <p className="text-sm text-green-600 dark:text-green-400 bg-green-500/10 px-3 py-2 rounded-lg">
                  {t.contact.success}
                </p>
              )}
              {errors.form && (
                 <p className="text-sm text-red-500 bg-red-500/10 px-3 py-2 rounded-lg">
                   {errors.form}
                 </p>
              )}

              <div>
                <label htmlFor="name" className="block text-sm font-medium text-[var(--foreground)] mb-1">
                  {t.contact.name}
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  maxLength={100}
                  className="w-full px-4 py-2.5 rounded-none border-2 border-[var(--foreground)] shadow-[4px_4px_0_0_var(--foreground)] bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:translate-x-[2px] focus:translate-y-[2px] focus:shadow-none transition-all"
                  placeholder={t.contact.placeholders.name}
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-500">{errors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[var(--foreground)] mb-1">
                  {t.contact.email}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full px-4 py-2.5 rounded-none border-2 border-[var(--foreground)] shadow-[4px_4px_0_0_var(--foreground)] bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:translate-x-[2px] focus:translate-y-[2px] focus:shadow-none transition-all"
                  placeholder={t.contact.placeholders.email}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-500">{errors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-[var(--foreground)] mb-1">
                  {t.contact.subject}
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  maxLength={200}
                  className="w-full px-4 py-2.5 rounded-none border-2 border-[var(--foreground)] shadow-[4px_4px_0_0_var(--foreground)] bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:translate-x-[2px] focus:translate-y-[2px] focus:shadow-none transition-all"
                  placeholder={t.contact.placeholders.subject}
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-red-500">{errors.subject}</p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-[var(--foreground)] mb-1">
                  {t.contact.message}
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  maxLength={2000}
                  className="w-full px-4 py-2.5 rounded-none border-2 border-[var(--foreground)] shadow-[4px_4px_0_0_var(--foreground)] bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:translate-x-[2px] focus:translate-y-[2px] focus:shadow-none transition-all resize-none"
                  placeholder={t.contact.placeholders.message}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-500">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full md:w-auto px-8 py-3 bg-primary text-[var(--foreground)] font-bold rounded-none border-2 border-[var(--foreground)] shadow-[4px_4px_0_0_var(--foreground)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === "loading" ? t.contact.sending : t.contact.send}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
