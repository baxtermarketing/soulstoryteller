"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import PullQuote from "@/components/PullQuote";

export default function AboutPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative pt-40 pb-20 bg-linen overflow-hidden">
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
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
            className="flex flex-col items-center gap-5"
          >
            <span className="font-sans text-xs uppercase tracking-widest text-clay font-medium">
              About
            </span>
            <h1 className="font-serif text-5xl md:text-6xl text-ink-blue leading-tight">
              About Soul Storyteller
            </h1>
            <p className="font-serif italic text-xl text-soft-charcoal/80">
              &ldquo;A companion voice for the long journey.&rdquo;
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Jenny's Story ── */}
      <section className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative h-80 lg:h-[560px] rounded-sm overflow-hidden"
          >
            <Image
              src="https://jennybaxter.com.au/wp-content/uploads/2026/04/PXL_20260316_034116546.PORTRAIT-scaled.jpg"
              alt="Jenny Baxter"
              fill
              className="object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            className="flex flex-col gap-6 justify-center"
          >
            <span className="font-sans text-xs uppercase tracking-widest text-clay font-medium">
              Hi, I&rsquo;m Jenny
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-ink-blue leading-tight">
              Writer. Mentor. Community Leader.
            </h2>
            <div className="flex flex-col gap-4 font-sans text-soft-charcoal leading-loose">
              <p>
                Jenny Baxter writes, mentors, and creates space for women to find meaning
                in their stories and courage for their lives.
              </p>
              <p>
                If you&rsquo;ve sensed your story holds courage you haven&rsquo;t yet named,
                you&rsquo;re in the right place. Soul Storyteller exists for women who carry
                responsibility with tenderness — who want their inner life to grow as strong
                as their outer one.
              </p>
              <p>
                Jenny is the Tasmanian State Leader for EmpowHer Women&rsquo;s Ministry and
                Cohort Leader for the Women Leaders&rsquo; Network in Hobart, Australia.
              </p>
              <p>
                Married to Stephen, a mother of five and grandmother of eight, Jenny is most
                herself with a journal nearby, a sourdough loaf proving on the bench, and a
                book she can&rsquo;t quite put down.
              </p>
            </div>
            <Link
              href="/journey"
              className="inline-flex items-center gap-2 font-sans text-sm text-deep-turquoise hover:opacity-70 transition-opacity group w-fit mt-2"
            >
              Start your journey
              <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform duration-300" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Mission & Vision ── */}
      <section className="py-24 md:py-32 bg-stone/20">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeading title="Mission & Vision" className="mb-16" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                label: "Mission",
                icon: "◎",
                body: "Soul Storyteller exists to support women who lead faithfully, using story and reflection to cultivate courage, clarity, and spiritual grounding.",
              },
              {
                label: "Vision",
                icon: "◇",
                body: "An enduring influence that forms resilient souls for leadership and life — through the quiet power of honest story, faithful community, and unhurried reflection.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: "easeOut", delay: i * 0.12 }}
                className="p-8 bg-linen border border-stone rounded-sm flex flex-col gap-5"
              >
                <div className="flex items-center gap-3">
                  <span className="text-clay text-xl">{item.icon}</span>
                  <span className="font-sans text-xs uppercase tracking-widest text-clay font-medium">
                    {item.label}
                  </span>
                </div>
                <p className="font-serif text-lg text-ink-blue leading-relaxed">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pull Quote ── */}
      <section className="py-20 bg-ink-blue">
        <div className="max-w-3xl mx-auto px-6">
          <PullQuote
            quote="Naming what is true, sacred, and forming beneath the surface of ordinary life."
            className="text-linen"
          />
        </div>
      </section>

      {/* ── What to Expect ── */}
      <section className="py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-6 text-center flex flex-col items-center gap-10">
          <SectionHeading
            title="What you can expect here"
            subtitle="Soul Storyteller is shaped by these convictions."
          />
          <div className="flex flex-wrap justify-center gap-3 mt-4">
            {["Safe", "Seen", "Unrushed", "Thoughtful", "Gently anchored"].map((feeling, i) => (
              <motion.span
                key={feeling}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.1 }}
                className="px-5 py-2.5 border border-stone rounded-sm font-serif italic text-lg text-ink-blue/80"
              >
                {feeling}
              </motion.span>
            ))}
          </div>
          <p className="font-serif italic text-xl text-soft-charcoal/70 max-w-lg">
            &ldquo;I wasn&rsquo;t told what to do — but I know what matters a little more
            clearly.&rdquo;
          </p>
        </div>
      </section>
    </>
  );
}
