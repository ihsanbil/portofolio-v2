"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils/cn";

export function AuroraBackground({ className }: { className?: string }) {
  return (
    <div className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ duration: 2 }}
        className="absolute inset-0"
      >
        {/* Blob 1 - Primary Blue */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
          className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/20 blur-[100px]"
        />

        {/* Blob 2 - Secondary Blue/Cyan */}
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute top-[20%] right-[-10%] w-[40%] h-[60%] rounded-full bg-secondary/20 blur-[120px]"
        />

        {/* Blob 3 - Accent (maybe lighter blue or white) */}
        <motion.div
          animate={{
            x: [0, 50, 0],
            y: [0, 50, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
            delay: 5,
          }}
          className="absolute bottom-[-10%] left-[20%] w-[60%] h-[40%] rounded-full bg-blue-400/10 blur-[90px]"
        />
      </motion.div>
    </div>
  );
}
