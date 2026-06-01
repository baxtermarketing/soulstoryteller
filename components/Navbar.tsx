"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/about", label: "About" },
  {
    label: "Journey",
    href: "/journey",
    children: [
      { href: "/reflective-guides", label: "Reflective Guides" },
      { href: "/retreats", label: "Retreats" },
      { href: "/cohort", label: "Courageous Leaders Cohort" },
      { href: "/mentoring", label: "Mentoring" },
    ],
  },
  { href: "/blog", label: "Blog" },
  { href: "/articles", label: "Articles" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  const isHome = pathname === "/";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled || !isHome
            ? "bg-linen/97 backdrop-blur-sm shadow-sm border-b border-stone/50"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none">
            <span className="font-serif text-lg text-ink-blue tracking-wide">soul storyteller</span>
            <span className="font-sans text-xs text-warm-grey tracking-widest uppercase">Jenny Baxter</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button className="nav-link font-sans text-sm text-soft-charcoal hover:text-ink-blue transition-colors duration-200 flex items-center gap-1">
                    {link.label}
                    <ChevronDown size={13} />
                  </button>
                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-2 w-56 bg-linen border border-stone shadow-md rounded-sm py-2"
                      >
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block px-5 py-2.5 font-sans text-sm text-soft-charcoal hover:text-ink-blue hover:bg-stone/30 transition-colors duration-150"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link font-sans text-sm text-soft-charcoal hover:text-ink-blue transition-colors duration-200 ${
                    pathname === link.href ? "text-ink-blue" : ""
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
            <Link
              href="/journey"
              className="ml-2 px-5 py-2 bg-ink-blue text-linen font-sans text-sm rounded-sm hover:bg-deep-turquoise transition-colors duration-300"
            >
              Start Your Journey
            </Link>
          </nav>

          {/* Mobile toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-ink-blue p-1"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed top-16 left-0 right-0 z-40 bg-linen border-b border-stone shadow-md lg:hidden overflow-y-auto max-h-[80vh]"
          >
            <nav className="flex flex-col px-6 py-6 gap-1">
              {navLinks.map((link) =>
                link.children ? (
                  <div key={link.label}>
                    <span className="font-sans text-xs uppercase tracking-widest text-clay font-medium px-0 py-3 block">
                      {link.label}
                    </span>
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block pl-3 py-2.5 font-sans text-sm text-soft-charcoal hover:text-ink-blue border-l border-stone/60"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="py-3 font-sans text-base text-soft-charcoal hover:text-ink-blue transition-colors duration-200 border-b border-stone/40"
                  >
                    {link.label}
                  </Link>
                )
              )}
              <Link
                href="/journey"
                className="mt-4 text-center px-5 py-3 bg-ink-blue text-linen font-sans text-sm rounded-sm"
              >
                Start Your Journey
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
