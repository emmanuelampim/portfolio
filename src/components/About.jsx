import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-8 py-28 md:py-36 border-t border-white/10">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-mono text-xs tracking-[0.2em] text-accent mb-4">
            ABOUT
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
            Based in Accra. Building for how businesses actually run here.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="text-paper-dim text-lg leading-relaxed space-y-5"
        >
          <p>
            I build full-stack web platforms, React,
            Node.js and MySQL, Deployment and hosted end to end,
            shared infrastructure that keeps costs realistic for
            growing businesses.
          </p>
          <p>
            The work that matters most to me is the kind used by people who
            aren't developers: shop staff running a POS at the end of a long
            day, landlords checking on a listing from their phone. Software
            that has to just work, without a manual.
          </p>
          <p>
            If you're building something and need it done properly from
            first sketch to a live domain that's the conversation I want
            to have.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
