"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

import Image from "next/image";

export function IntroLoader() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Show for 2.5 seconds then exit
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }} // Simple fade out and slide up
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#050505]" // Always dark bg for intro
        >
          <div className="relative flex flex-col items-center">
            {/* Logo/Icon Animation */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="w-32 h-32 mb-6 rounded-full bg-primary/20 flex items-center justify-center shadow-2xl shadow-primary/50 relative overflow-hidden border-2 border-primary/50"
            >
               <motion.div 
                 animate={{ rotate: 360 }}
                 transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                 className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent"
               />
               <div className="relative w-full h-full p-2">
                 <Image 
                   src="/profile-final.png" 
                   alt="Bilhaqtech" 
                   fill
                   sizes="128px"
                   className="object-cover object-top"
                 />
               </div>
            </motion.div>

            {/* Text Animation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-center"
            >
              <h1 className="text-3xl font-display font-bold text-white tracking-wider mb-2">
                BILHAQTECH
              </h1>
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
                className="h-1 bg-primary mx-auto rounded-full" 
              />
              <p className="text-white/60 text-sm font-medium tracking-[0.2em] uppercase mt-4">
                Portfolio Loading
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
