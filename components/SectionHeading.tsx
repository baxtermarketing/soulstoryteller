"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  align = "center",
  className = "",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`flex flex-col gap-4 ${alignClass} ${className}`}
    >
      <div className={`flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}>
        <span className="h-px w-8 bg-clay opacity-60" />
        <span className="font-sans text-xs uppercase tracking-widest text-clay font-medium">
          Soul Storyteller
        </span>
        <span className="h-px w-8 bg-clay opacity-60" />
      </div>
      <h2 className="font-serif text-3xl md:text-4xl text-ink-blue leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="font-sans text-soft-charcoal max-w-prose leading-relaxed opacity-80">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
