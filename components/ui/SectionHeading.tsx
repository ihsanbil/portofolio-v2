import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  className?: string;
}

export function SectionHeading({ eyebrow, title, className = "" }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className={className}
    >
      {eyebrow && (
        <p className="text-primary font-medium tracking-wide uppercase text-sm mb-2">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl lg:text-4xl font-display font-bold text-[var(--foreground)]">
        {title}
      </h2>
    </motion.div>
  );
}
