import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-8 py-28 md:py-40 border-t border-white/10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center"
      >
        <p className="font-mono text-xs tracking-[0.2em] text-accent mb-6">
          GET IN TOUCH
        </p>
        <h2 className="text-5xl md:text-7xl font-semibold tracking-tight max-w-3xl mx-auto leading-[1.05]">
          Have a project in mind?
        </h2>
        <p className="text-paper-dim text-lg mt-6 max-w-lg mx-auto">
          Tell me what you're building. I'll reply within a day with next steps.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="mailto:hello@manuelampim.com"
            className="px-7 py-3.5 rounded-full bg-paper text-ink font-medium text-sm hover:bg-accent hover:text-white transition-colors"
          >
            emmanuelampim6@gmail.com
          </a>
          <a
            href="https://wa.me/233245902089"
            className="px-7 py-3.5 rounded-full border border-white/15 text-paper font-medium text-sm hover:border-white/40 transition-colors"
          >
            Message on WhatsApp
          </a>
        </div>
      </motion.div>
    </section>
  );
}
