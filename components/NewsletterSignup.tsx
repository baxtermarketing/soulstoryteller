"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section className="py-24 bg-stone/40">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center gap-6"
        >
          <span className="font-sans text-xs uppercase tracking-widest text-clay font-medium">
            Join the Journey
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-ink-blue">
            Walk slowly with us.
          </h2>
          <p className="font-sans text-soft-charcoal leading-relaxed max-w-md opacity-80">
            Reflections delivered without urgency. Stories, questions, and quiet courage —
            arriving when they&rsquo;re ready. Unsubscribe anytime.
          </p>

          {submitted ? (
            <p className="font-serif italic text-deep-turquoise text-lg">
              Welcome. We&rsquo;re glad you&rsquo;re here.
            </p>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 w-full max-w-md mt-2"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                className="flex-1 px-4 py-3 bg-linen border border-stone rounded-sm font-sans text-sm text-soft-charcoal placeholder-warm-grey focus:outline-none focus:border-deep-turquoise transition-colors duration-200"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-ink-blue text-linen font-sans text-sm font-medium rounded-sm hover:bg-deep-turquoise transition-colors duration-300 whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          )}

          <p className="font-sans text-xs text-warm-grey">
            No spam. No urgency. Just thoughtful words.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
