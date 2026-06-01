"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface StubPageProps {
  title: string;
  subtitle: string;
  description: string;
}

export default function StubPage({ title, subtitle, description }: StubPageProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-linen pt-20">
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E\")",
        }}
      />
      <div className="max-w-2xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center gap-6"
        >
          <span className="font-sans text-xs uppercase tracking-widest text-clay font-medium">
            {subtitle}
          </span>
          <h1 className="font-serif text-5xl md:text-6xl text-ink-blue leading-tight">{title}</h1>
          <p className="font-sans text-lg text-soft-charcoal/80 leading-relaxed max-w-md">
            {description}
          </p>
          <div className="w-16 h-px bg-stone mt-4" />
          <p className="font-serif italic text-soft-charcoal/60">
            This page is coming soon.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-sans text-sm text-deep-turquoise hover:opacity-70 transition-opacity group mt-4"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform duration-300" />
            Back home
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
