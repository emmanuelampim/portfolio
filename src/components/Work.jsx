import { motion } from "framer-motion";
import { projects } from "../data/projects";

function BrowserFrame({ color }) {
  return (
    <div className="rounded-xl overflow-hidden border border-white/10 bg-ink-soft shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]">
      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/10 bg-white/[0.02]">
        <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
        <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
      </div>
      {/* Swap this block for a real screenshot: <img src="/projects/x.png" className="w-full h-full object-cover" /> */}
      <div
        className="aspect-[16/10] flex items-center justify-center"
        style={{
          background: `linear-gradient(135deg, ${color}22, transparent 60%)`,
        }}
      >
        <span className="font-mono text-xs text-paper-dim tracking-wider">
          PROJECT SCREENSHOT YET TO COME
        </span>
      </div>
    </div>
  );
}

function ProjectRow({ project, index }) {
  const reverse = index % 2 === 1;
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`grid md:grid-cols-2 gap-10 md:gap-16 items-center py-20 md:py-28 border-b border-white/10 ${
        reverse ? "md:[&>*:first-child]:order-2" : ""
      }`}
    >
      <div>
        <span className="font-mono text-xs text-accent tracking-widest">
          {project.id}
        </span>
        <h3 className="text-3xl md:text-4xl font-semibold mt-3 tracking-tight">
          {project.name}
        </h3>
        <p className="text-paper-dim mt-1 text-sm">{project.tag}</p>

        <div className="mt-6 space-y-4 text-paper-dim text-[15px] leading-relaxed">
          <p>
            <span className="text-paper font-medium">Problem — </span>
            {project.problem}
          </p>
          <p>
            <span className="text-paper font-medium">Built — </span>
            {project.build}
          </p>
          <p>
            <span className="text-paper font-medium">Result — </span>
            {project.result}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mt-6">
          {project.stack.map((s) => (
            <span
              key={s}
              className="font-mono text-xs px-3 py-1 rounded-full border border-white/10 text-paper-dim"
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      <BrowserFrame color={project.color} />
    </motion.div>
  );
}

export default function Work() {
  return (
    <section id="work" className="max-w-6xl mx-auto px-8 pt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="font-mono text-xs tracking-[0.2em] text-accent mb-4">
          FEW PROJECTS WORK
        </p>
        <h2 className="text-4xl md:text-5xl font-semibold tracking-tight max-w-2xl">
          A few things I've shipped for real businesses.
        </h2>
      </motion.div>

      <div>
        {projects.map((p, i) => (
          <ProjectRow key={p.id} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
