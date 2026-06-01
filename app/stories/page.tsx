"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ArticleCard from "@/components/ArticleCard";
import { articles, type Article } from "@/lib/placeholder-data";

type Filter = "All" | Article["category"];
const filters: Filter[] = ["All", "Story", "Soul", "Faith", "Courage", "Leadership"];

export default function StoriesPage() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");

  const filtered =
    activeFilter === "All"
      ? articles
      : articles.filter((a) => a.category === activeFilter);

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative pt-40 pb-20 bg-linen overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E\")",
          }}
        />
        <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center gap-6"
          >
            <span className="font-sans text-xs uppercase tracking-widest text-clay font-medium">
              The Archive
            </span>
            <h1 className="font-serif text-5xl md:text-6xl text-ink-blue leading-tight">
              Stories
            </h1>
            <p className="font-sans text-lg text-soft-charcoal/80 max-w-md leading-relaxed">
              Memoir, lived experience, and honest reflection. Read slowly.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Filter Tabs ── */}
      <section className="border-b border-stone sticky top-16 md:top-20 bg-linen/95 backdrop-blur-sm z-30">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-1 overflow-x-auto py-4 scrollbar-hide">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`flex-shrink-0 px-4 py-1.5 rounded-sm font-sans text-sm transition-all duration-300 ${
                  activeFilter === filter
                    ? "bg-ink-blue text-linen"
                    : "text-soft-charcoal hover:text-ink-blue hover:bg-stone/40"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Grid ── */}
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filtered.map((article, i) => (
              <ArticleCard key={article.slug} article={article} index={i} />
            ))}
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-24">
              <p className="font-serif italic text-xl text-soft-charcoal/60">
                No stories here yet. Check back soon.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
