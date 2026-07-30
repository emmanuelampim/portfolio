import { motion } from "framer-motion";

const HEADLINE = "Full-stack products, built to run a business.";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.045, delayChildren: 0.2 },
  },
};

const word = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-center px-8 max-w-6xl mx-auto pt-32 pb-20"
    >
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="font-mono text-xs tracking-[0.2em] text-accent mb-6"
      >
        DEVELOPER — ACCRA, GHANA
      </motion.p>

      <motion.h1
        variants={container}
        initial="hidden"
        animate="show"
        className="text-5xl sm:text-6xl md:text-8xl font-semibold tracking-tight leading-[1.02] flex flex-wrap gap-x-4"
      >
        {HEADLINE.split(" ").map((w, i) => (
          <motion.span key={i} variants={word} className="inline-block">
            {w}
          </motion.span>
        ))}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
        className="mt-8 text-lg md:text-xl text-paper-dim max-w-xl leading-relaxed"
      >
        I design and build web platforms for businesses
        from point-of-sale systems to rental marketplaces — hosted,
        deployed, and maintained end to end.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
        className="mt-10 flex items-center gap-6"
      >
        <a
          href="#work"
          className="px-6 py-3 rounded-full bg-paper text-ink font-medium text-sm hover:bg-accent hover:text-white transition-colors"
        >
          View the work
        </a>
        <a
          href="#contact"
          className="text-sm text-paper-dim hover:text-paper transition-colors underline underline-offset-4"
        >
          Get in touch →
        </a>
      </motion.div>
    </section>
  );
}
