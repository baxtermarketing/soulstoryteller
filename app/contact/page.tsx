"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name && form.email && form.message) setSubmitted(true);
  };

  const fieldClass =
    "w-full px-4 py-3 bg-linen border border-stone rounded-sm font-sans text-sm text-soft-charcoal placeholder-warm-grey focus:outline-none focus:border-deep-turquoise transition-colors duration-200";

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative pt-40 pb-16 bg-linen overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E\")",
          }}
        />
        <div className="max-w-2xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center gap-6"
          >
            <span className="font-sans text-xs uppercase tracking-widest text-clay font-medium">
              Get in touch
            </span>
            <h1 className="font-serif text-5xl md:text-6xl text-ink-blue leading-tight">
              Reach out.
            </h1>
            <p className="font-sans text-lg text-soft-charcoal/80 max-w-md leading-relaxed">
              Whether you have a question, a story to share, or simply want to say hello —
              this is a quiet place for that. There is no rush.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Form ── */}
      <section className="py-20 md:py-28">
        <div className="max-w-lg mx-auto px-6">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-center flex flex-col items-center gap-5 py-16"
            >
              <span className="text-4xl text-clay">◎</span>
              <h2 className="font-serif text-3xl text-ink-blue">Received, with gratitude.</h2>
              <p className="font-sans text-soft-charcoal leading-relaxed max-w-sm">
                Thank you for reaching out. A response will come — unhurried, but with care.
              </p>
            </motion.div>
          ) : (
            <motion.form
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              onSubmit={handleSubmit}
              className="flex flex-col gap-6"
            >
              <div className="flex flex-col gap-2">
                <label className="font-sans text-xs uppercase tracking-widest text-soft-charcoal/70 font-medium">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  className={fieldClass}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-sans text-xs uppercase tracking-widest text-soft-charcoal/70 font-medium">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Your email address"
                  required
                  className={fieldClass}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-sans text-xs uppercase tracking-widest text-soft-charcoal/70 font-medium">
                  Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="What's on your heart?"
                  required
                  rows={7}
                  className={`${fieldClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                className="self-start px-8 py-3 bg-ink-blue text-linen font-sans text-sm font-medium rounded-sm hover:bg-deep-turquoise transition-colors duration-300"
              >
                Send
              </button>

              <p className="font-sans text-xs text-warm-grey">
                Your message is held with care. We don&rsquo;t share, sell, or use your
                details for anything else.
              </p>
            </motion.form>
          )}
        </div>
      </section>
    </>
  );
}
