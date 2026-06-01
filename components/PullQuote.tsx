"use client";

import { motion } from "framer-motion";

interface PullQuoteProps {
  quote: string;
  attribution?: string;
  className?: string;
}

export default function PullQuote({ quote, attribution, className = "" }: PullQuoteProps) {
  return (
    <motion.blockquote
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`relative my-12 px-8 md:px-16 ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute top-0 left-6 md:left-10 font-serif text-7xl leading-none text-clay opacity-25 select-none"
      >
        &ldquo;
      </span>
      <p className="font-serif text-xl md:text-2xl italic text-ink-blue leading-relaxed relative z-10">
        {quote}
      </p>
      {attribution && (
        <footer className="mt-4 font-sans text-sm text-warm-grey tracking-wide">
          — {attribution}
        </footer>
      )}
    </motion.blockquote>
  );
}
