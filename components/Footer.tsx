import Link from "next/link";
import { Share2, Mail } from "lucide-react";

const exploreLinks = [
  { href: "/about", label: "About" },
  { href: "/reflective-guides", label: "Reflective Guides" },
  { href: "/retreats", label: "Retreats" },
  { href: "/cohort", label: "Leader's Cohort" },
  { href: "/mentoring", label: "Mentoring" },
];

const connectLinks = [
  { href: "/blog", label: "Jenny's Blog" },
  { href: "/articles", label: "Published Articles" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-ink-blue text-linen/80">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="md:col-span-2 flex flex-col gap-4">
          <div>
            <span className="font-serif text-xl text-linen tracking-wide block">soul storyteller</span>
            <span className="font-sans text-xs text-linen/40 tracking-widest uppercase">Jenny Baxter</span>
          </div>
          <p className="font-sans text-sm leading-relaxed opacity-60 max-w-sm">
            A reflective space for faithful women — where story, courage, and community meet.
          </p>
          <div className="flex items-center gap-4 mt-2">
            <a href="#" aria-label="Instagram" className="text-linen/50 hover:text-linen transition-colors duration-200">
              <Share2 size={17} />
            </a>
            <a href="#" aria-label="Facebook" className="text-linen/50 hover:text-linen transition-colors duration-200 font-sans text-sm">
              f
            </a>
            <a href="mailto:hello@jennybaxter.com.au" className="text-linen/50 hover:text-linen transition-colors duration-200">
              <Mail size={17} />
            </a>
          </div>
        </div>

        {/* Explore */}
        <div className="flex flex-col gap-3">
          <span className="font-sans text-xs uppercase tracking-widest text-clay font-medium mb-2">
            Explore
          </span>
          {exploreLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-sans text-sm text-linen/60 hover:text-linen transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Connect */}
        <div className="flex flex-col gap-3">
          <span className="font-sans text-xs uppercase tracking-widest text-clay font-medium mb-2">
            Connect
          </span>
          {connectLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-sans text-sm text-linen/60 hover:text-linen transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="mailto:hello@jennybaxter.com.au"
            className="font-sans text-sm text-linen/60 hover:text-linen transition-colors duration-200 mt-1"
          >
            hello@jennybaxter.com.au
          </a>
        </div>
      </div>

      <div className="border-t border-linen/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-sans text-xs text-linen/30">
            &copy; {new Date().getFullYear()} Soul Storyteller &middot; Jenny Baxter
          </p>
          <p className="font-sans text-xs text-linen/20 italic">
            Real stories. Real courage.
          </p>
        </div>
      </div>
    </footer>
  );
}
