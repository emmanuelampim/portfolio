import { motion } from "framer-motion";

const STEPS = [
  {
    n: "01",
    title: "Discovery",
    desc: "We talk through what the business actually needs not just what's asked for. Scope, users, and constraints get defined before anything is built.",
  },
  {
    n: "02",
    title: "Design",
    desc: "A visual direction and structure get mapped out, matched to how the business operates day to day including staff who aren't technical.",
  },
  {
    n: "03",
    title: "Build",
    desc: "Full-stack development frontend, backend, and database built as one working system, tested against real use cases as it goes.",
  },
  {
    n: "04",
    title: "Deploy",
    desc: "Hosted, configured, and handed over live with documentation so the business isn't dependent on me for every small change.",
  },
];

export default function Process() {
  return (
    <section id="process" className="max-w-6xl mx-auto px-8 py-28 md:py-36">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="font-mono text-xs tracking-[0.2em] text-accent mb-4"
      >
        HOW IT WORKS
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="text-4xl md:text-5xl font-semibold tracking-tight max-w-2xl mb-16"
      >
        Four steps, same order, every time.
      </motion.h2>

      <div className="grid md:grid-cols-4 gap-8 md:gap-6">
        {STEPS.map((s, i) => (
          <motion.div
            key={s.n}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative pt-6 border-t border-white/15"
          >
            <span className="font-mono text-sm text-accent">{s.n}</span>
            <h3 className="text-xl font-semibold mt-3">{s.title}</h3>
            <p className="text-paper-dim text-sm leading-relaxed mt-3">
              {s.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
