import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center"
    >
      <nav
        className={`flex items-center justify-between transition-all duration-500 ease-out
        ${scrolled
            ? "mt-3 w-[92%] max-w-3xl rounded-full bg-ink-soft/80 backdrop-blur-xl px-6 py-2.5 border border-white/10"
            : "mt-0 w-full max-w-6xl px-8 py-6"
          }`}
      >
        <a
          href="#top"
          className="font-mono text-sm tracking-tight text-paper hover:text-accent transition-colors"
        >
          MANUEL AMPIM
        </a>
        <div className="hidden md:flex items-center gap-8">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-paper-dim hover:text-paper transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="text-sm font-medium px-4 py-1.5 rounded-full bg-paper text-ink hover:bg-accent hover:text-white transition-colors"
        >
          Start a project
        </a>
      </nav>
    </motion.header>
  );
}
