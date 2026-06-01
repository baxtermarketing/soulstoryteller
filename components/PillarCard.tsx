"use client";

import { motion } from "framer-motion";
import { BookOpen, Leaf, Anchor, Flame, Star } from "lucide-react";
import type { Pillar } from "@/lib/placeholder-data";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  BookOpen,
  Leaf,
  Anchor,
  Flame,
  Star,
};

interface PillarCardProps {
  pillar: Pillar;
  index?: number;
}

export default function PillarCard({ pillar, index = 0 }: PillarCardProps) {
  const Icon = iconMap[pillar.icon] || BookOpen;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65, ease: "easeOut", delay: index * 0.1 }}
      className="flex flex-col gap-4 p-7 bg-linen border border-stone rounded-sm hover:border-warm-grey transition-all duration-500 hover:shadow-sm group"
    >
      <div className="w-10 h-10 flex items-center justify-center rounded-full bg-clay/15 text-clay group-hover:bg-clay/25 transition-colors duration-300">
        <Icon size={20} />
      </div>
      <h3 className="font-serif text-xl text-ink-blue">{pillar.title}</h3>
      <p className="font-sans text-sm text-soft-charcoal leading-relaxed opacity-85">
        {pillar.description}
      </p>
    </motion.div>
  );
}
