"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle } from "lucide-react";
import { useEffect } from "react";

interface StatusModalProps {
  isOpen: boolean;
  type: "success" | "error";
  message: string;
  onClose: () => void;
}

export function StatusModal({ isOpen, type, message, onClose }: StatusModalProps) {
  // Auto close after 3 seconds if success
  useEffect(() => {
    if (isOpen && type === "success") {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, type, onClose]);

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
            className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-white dark:bg-zinc-900 rounded-2xl p-8 shadow-2xl border border-gray-200 dark:border-zinc-800 max-w-sm w-full text-center"
          >
            <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
              type === "success" ? "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400" : "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
            }`}>
              {type === "success" ? (
                <CheckCircle className="w-8 h-8" />
              ) : (
                <XCircle className="w-8 h-8" />
              )}
            </div>
            
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              {type === "success" ? "Success!" : "Error"}
            </h3>
            
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              {message}
            </p>
            
            <button
              onClick={onClose}
              className={`w-full py-2.5 rounded-xl font-medium transition-colors ${
                type === "success" 
                  ? "bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-500/30"
                  : "bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-500/30"
              }`}
            >
              Close
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
