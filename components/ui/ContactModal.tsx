"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Mail, MessageSquare, X } from "lucide-react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  email?: string;
  phone?: string; // Should be full international format e.g. 628...
}

export function ContactModal({ isOpen, onClose, email, phone }: ContactModalProps) {
  // Format phone for WhatsApp URL (remove non-digits)
  const cleanPhone = phone?.replace(/[^0-9]/g, "") || "";
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent("Halo, saya tertarik untuk bekerja sama.")}`;
  const mailtoUrl = `mailto:${email}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9998]"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-[var(--card)] border border-[var(--border)] rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl relative"
            >
              {/* Header */}
              <div className="p-6 pb-0 flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-display font-bold text-[var(--foreground)]">
                    Get in Touch
                  </h3>
                  <p className="text-sm text-[var(--muted)] mt-1">
                    Choose how you&apos;d like to reach me.
                  </p>
                </div>
                <button 
                  onClick={onClose}
                  className="p-1 rounded-full hover:bg-[var(--foreground)]/5 text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Options */}
              <div className="p-6 space-y-3">
                <a
                  href={mailtoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl border border-[var(--border)] bg-[var(--background)] hover:border-primary/50 hover:bg-primary/5 transition-all group"
                >
                  <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-[var(--foreground)]">Email</h4>
                    <p className="text-xs text-[var(--muted)]">{email || "Start a conversation via email"}</p>
                  </div>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl border border-[var(--border)] bg-[var(--background)] hover:border-[#25D366]/50 hover:bg-[#25D366]/5 transition-all group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#25D366]/10 flex items-center justify-center text-[#25D366] group-hover:scale-110 transition-transform">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-[var(--foreground)]">WhatsApp</h4>
                    <p className="text-xs text-[var(--muted)]">Chat directly on WhatsApp</p>
                  </div>
                </a>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
