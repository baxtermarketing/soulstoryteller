"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Leaf, Users, Heart } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import NewsletterSignup from "@/components/NewsletterSignup";

const services = [
  {
    icon: BookOpen,
    title: "Reflective Guides",
    description:
      "Written resources to help you pause, reflect, and find meaning in the story you're living.",
    href: "/reflective-guides",
    accent: "text-deep-turquoise",
    bg: "bg-soft-aqua/25",
  },
  {
    icon: Leaf,
    title: "Retreats",
    description:
      "A retreat with Jenny will fill your cup, strengthen you, and focus you on your calling.",
    href: "/retreats",
    accent: "text-clay",
    bg: "bg-clay/10",
  },
  {
    icon: Users,
    title: "Courageous Leaders Cohort",
    description:
      "For women who lead with faith and want to grow deeper — together, over time.",
    href: "/cohort",
    accent: "text-ink-blue",
    bg: "bg-stone/50",
  },
  {
    icon: Heart,
    title: "Mentoring",
    description:
      "One-on-one mentoring for the long, faithful work of leadership and inner life.",
    href: "/mentoring",
    accent: "text-soft-charcoal",
    bg: "bg-warm-grey/20",
  },
];

const testimonials = [
  {
    quote:
      "Jenny is a gifted leader and writer. I thoroughly commend her devotional series.",
    name: "Ruth Hanlon",
    role: "Rector, Anglican Parish of Bass and Phillip Island",
  },
  {
    quote:
      "Jenny's writing is clear, warm, and deeply engaging, inviting the reader to pause, reflect, learn, and grow.",
    name: "Karen Wilson",
    role: "Founder, Women Leaders Network",
  },
  {
    quote:
      "A retreat with Jenny will fill your cup, strengthen you and focus you on your calling.",
    name: "Belinda",
    role: "Retreat Participant",
  },
];

const orgs = [
  "Women Leaders Network",
  "EmpowHer",
  "Operation Christmas Child",
  "Baptist World Aid",
  "Mentors & Business Coaches International",
];

const galleryImages = [
  "https://jennybaxter.com.au/wp-content/uploads/2026/04/image.jpg",
  "https://jennybaxter.com.au/wp-content/uploads/2026/04/image-3.jpg",
  "https://jennybaxter.com.au/wp-content/uploads/2026/04/image-5.jpg",
  "https://jennybaxter.com.au/wp-content/uploads/2026/04/image-4.jpg",
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center bg-linen overflow-hidden">
        {/* Subtle grain */}
        <div
          className="absolute inset-0 opacity-[0.18] pointer-events-none z-0"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E\")",
          }}
        />

        <div className="max-w-7xl mx-auto px-6 w-full pt-28 pb-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left — text */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="flex flex-col gap-7 order-2 lg:order-1"
            >
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-clay opacity-70" />
                <span className="font-sans text-xs uppercase tracking-widest text-clay font-medium">
                  Real stories · Real courage
                </span>
              </div>

              <h1 className="font-serif text-4xl md:text-5xl xl:text-6xl text-ink-blue leading-[1.2]">
                Let&rsquo;s enter a sacred space — where your story meets the courage
                you haven&rsquo;t yet named.
              </h1>

              <p className="font-sans text-lg text-soft-charcoal leading-relaxed max-w-xl">
                Soul Storyteller is a reflective space for faithful women who carry
                responsibility with tenderness — and want their inner life to grow as
                strong as their outer one.
              </p>

              <div className="flex flex-wrap items-center gap-4 mt-1">
                <Link
                  href="/journey"
                  className="inline-flex items-center gap-2 px-7 py-3 bg-ink-blue text-linen font-sans text-sm font-medium rounded-sm hover:bg-deep-turquoise transition-colors duration-300"
                >
                  Start Your Journey
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 font-sans text-sm text-deep-turquoise hover:opacity-70 transition-opacity group"
                >
                  Meet Jenny
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform duration-300" />
                </Link>
              </div>
            </motion.div>

            {/* Right — Jenny's photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, ease: "easeOut", delay: 0.15 }}
              className="order-1 lg:order-2 relative"
            >
              <div className="relative h-[420px] md:h-[560px] rounded-sm overflow-hidden">
                <Image
                  src="https://jennybaxter.com.au/wp-content/uploads/2026/04/PXL_20260316_034116546.PORTRAIT-scaled.jpg"
                  alt="Jenny Baxter — Soul Storyteller"
                  fill
                  priority
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {/* Soft vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-linen/30 via-transparent to-transparent" />
              </div>
              {/* Decorative offset block */}
              <div className="absolute -bottom-4 -right-4 w-2/3 h-1/2 border border-stone/60 rounded-sm -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Welcome statement ── */}
      <section className="py-24 md:py-32 bg-ink-blue">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="flex flex-col items-center gap-6"
          >
            <span className="h-px w-12 bg-clay/60" />
            <p className="font-serif text-2xl md:text-3xl text-linen/90 leading-relaxed italic">
              &ldquo;This is a place to breathe. A place to remember who you are.
              A place to keep going with courage.&rdquo;
            </p>
            <span className="font-sans text-sm text-linen/40 tracking-widest uppercase">Jenny Baxter</span>
          </motion.div>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="py-24 md:py-32 bg-linen">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeading
            title="Start your journey"
            subtitle="Four ways to go deeper — choose what fits where you are right now."
            className="mb-16"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((service, i) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.65, ease: "easeOut", delay: i * 0.09 }}
                  className="group flex flex-col gap-4 p-7 bg-linen border border-stone rounded-sm hover:shadow-md hover:border-warm-grey transition-all duration-500"
                >
                  <div className={`w-10 h-10 flex items-center justify-center rounded-full ${service.bg} ${service.accent}`}>
                    <Icon size={19} />
                  </div>
                  <h3 className="font-serif text-xl text-ink-blue leading-snug">{service.title}</h3>
                  <p className="font-sans text-sm text-soft-charcoal leading-relaxed flex-1 opacity-85">
                    {service.description}
                  </p>
                  <Link
                    href={service.href}
                    className={`inline-flex items-center gap-1.5 font-sans text-sm ${service.accent} hover:opacity-70 transition-opacity group/link mt-1`}
                  >
                    Learn more
                    <ArrowRight size={13} className="group-hover/link:translate-x-0.5 transition-transform duration-300" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── About Jenny ── */}
      <section className="py-24 md:py-32 bg-stone/20">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Gallery mosaic */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="grid grid-cols-2 gap-3"
          >
            {galleryImages.map((src, i) => (
              <div
                key={i}
                className={`relative overflow-hidden rounded-sm ${i === 0 ? "col-span-2 h-64" : "h-44"}`}
              >
                <Image
                  src={src}
                  alt="Soul Storyteller"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
            ))}
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-clay opacity-70" />
              <span className="font-sans text-xs uppercase tracking-widest text-clay font-medium">
                Hi, I&rsquo;m Jenny
              </span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-ink-blue leading-tight">
              I believe story is sacred ground.
            </h2>
            <div className="flex flex-col gap-4 font-sans text-soft-charcoal leading-loose">
              <p>
                Writer. Mentor. Community Leader. I write, mentor, and create space
                for women to find meaning in their stories and courage for their lives.
              </p>
              <p>
                If you&rsquo;ve sensed your story holds courage you haven&rsquo;t yet named,
                you&rsquo;re in the right place.
              </p>
              <p className="text-sm">
                Tasmanian State Leader for EmpowHer Women&rsquo;s Ministry · Cohort Leader for
                Women Leaders&rsquo; Network in Hobart · Married to Stephen · Mother of five ·
                Grandmother of eight.
              </p>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 font-sans text-sm text-deep-turquoise hover:opacity-70 transition-opacity group w-fit mt-2"
            >
              More about Jenny
              <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform duration-300" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-24 md:py-32 bg-linen">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeading title="What others say" className="mb-16" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, ease: "easeOut", delay: i * 0.1 }}
                className="flex flex-col gap-5 p-8 border border-stone rounded-sm bg-linen hover:shadow-sm transition-shadow duration-500"
              >
                <span className="font-serif text-5xl text-clay/25 leading-none select-none">&ldquo;</span>
                <p className="font-serif italic text-lg text-ink-blue leading-relaxed -mt-3">
                  {t.quote}
                </p>
                <div className="mt-auto pt-5 border-t border-stone/60">
                  <p className="font-sans text-sm font-medium text-ink-blue">{t.name}</p>
                  <p className="font-sans text-xs text-warm-grey mt-0.5">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Organisations ── */}
      <section className="py-14 border-t border-b border-stone/60 bg-stone/10">
        <div className="max-w-5xl mx-auto px-6">
          <p className="font-sans text-xs uppercase tracking-widest text-warm-grey text-center mb-8">
            Connected with
          </p>
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-3">
            {orgs.map((org) => (
              <span key={org} className="font-sans text-sm text-soft-charcoal/50 font-medium">
                {org}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Newsletter ── */}
      <NewsletterSignup />
    </>
  );
}
