"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Article } from "@/lib/placeholder-data";

const categoryColours: Record<Article["category"], string> = {
  Story:      "bg-soft-aqua/40 text-deep-turquoise",
  Soul:       "bg-stone/60 text-ink-blue",
  Faith:      "bg-clay/20 text-clay",
  Courage:    "bg-warm-grey/30 text-soft-charcoal",
  Leadership: "bg-soft-aqua/30 text-deep-turquoise",
};

interface ArticleCardProps {
  article: Article;
  index?: number;
}

export default function ArticleCard({ article, index = 0 }: ArticleCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65, ease: "easeOut", delay: index * 0.08 }}
      className="group flex flex-col bg-linen border border-stone rounded-sm overflow-hidden hover:shadow-md transition-shadow duration-500"
    >
      <div className="relative h-48 overflow-hidden">
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-ink-blue/10" />
      </div>

      <div className="flex flex-col flex-1 p-6 gap-3">
        <div className="flex items-center gap-3">
          <span
            className={`font-sans text-xs uppercase tracking-widest px-2.5 py-1 rounded-sm font-medium ${categoryColours[article.category]}`}
          >
            {article.category}
          </span>
          <span className="font-sans text-xs text-warm-grey">{article.readTime}</span>
        </div>

        <h3 className="font-serif text-xl text-ink-blue leading-snug group-hover:text-deep-turquoise transition-colors duration-300">
          {article.title}
        </h3>

        <p className="font-sans text-sm text-soft-charcoal leading-relaxed line-clamp-2 opacity-80 flex-1">
          {article.excerpt}
        </p>

        <div className="flex items-center justify-between mt-2 pt-3 border-t border-stone">
          <span className="font-sans text-xs text-warm-grey">{article.date}</span>
          <Link
            href={`/stories/${article.slug}`}
            className="inline-flex items-center gap-1 font-sans text-sm text-deep-turquoise hover:opacity-70 transition-opacity group/link"
          >
            Read
            <ArrowRight
              size={14}
              className="transition-transform duration-300 group-hover/link:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
