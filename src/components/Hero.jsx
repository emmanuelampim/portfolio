import { useEffect, useRef, useState } from "react";
import SystemVisual from "./SystemVisual";

const LINES = [
  "Welcome to manuel.dev.",
  "Explore my work.",
  "I build full-stack web applications.",
  "From idea to deployment, line by line.",
];

export default function Hero() {
  const lineRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];
  const cursorRef = useRef(null);
  const skipRef = useRef(false);
  const timersRef = useRef([]);
  const [done, setDone] = useState(false);

  const clearTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  const wait = (ms) =>
    new Promise((resolve) => {
      if (skipRef.current) {
        resolve();
        return;
      }
      const id = setTimeout(() => {
        timersRef.current = timersRef.current.filter((t) => t !== id);
        resolve();
      }, ms);
      timersRef.current.push(id);
    });

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const nodes = lineRefs.map((r) => r.current);
    const cursor = cursorRef.current;
    if (nodes.some((n) => !n) || !cursor) return undefined;

    // Reset
    nodes.forEach((n) => {
      n.textContent = "";
    });
    nodes[0].appendChild(cursor);
    nodes.forEach((n) => n.classList.remove("is-active"));

    if (reduced) {
      LINES.forEach((line, i) => {
        nodes[i].textContent = line;
      });
      nodes[LINES.length - 1].appendChild(cursor);
      setDone(true);
      return undefined;
    }

    let cancelled = false;
    skipRef.current = false;
    setDone(false);

    const revealAll = () => {
      LINES.forEach((line, i) => {
        nodes[i].textContent = line;
      });
      nodes[LINES.length - 1].appendChild(cursor);
      nodes.forEach((n) => n.classList.remove("is-active"));
      setDone(true);
    };

    const run = async () => {
      await wait(250);
      if (cancelled) return;
      if (skipRef.current) {
        revealAll();
        return;
      }

      for (let i = 0; i < LINES.length; i += 1) {
        if (cancelled) return;
        if (skipRef.current) {
          revealAll();
          return;
        }

        const node = nodes[i];
        const text = LINES[i];
        node.classList.add("is-active");
        node.textContent = "";
        node.appendChild(cursor);

        await wait(i === 0 ? 120 : 220);
        if (cancelled) return;
        if (skipRef.current) {
          revealAll();
          return;
        }

        // type characters
        let current = "";
        for (let j = 0; j < text.length; j += 1) {
          if (cancelled) return;
          if (skipRef.current) {
            revealAll();
            return;
          }
          current += text[j];
          node.textContent = current;
          node.appendChild(cursor);

          const ch = text[j];
          let delay = 24 + Math.random() * 28;
          if (ch === " ") delay = 55 + Math.random() * 25;
          if (ch === "." || ch === ",") delay = 130 + Math.random() * 60;
          if (ch === "'") delay = 70 + Math.random() * 20;
          await wait(delay);
        }

        node.classList.remove("is-active");
        await wait(320);
      }

      if (!cancelled) setDone(true);
    };

    run();

    return () => {
      cancelled = true;
      clearTimers();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSkip = (e) => {
    if (done) return;
    if (e && e.target && e.target.closest && e.target.closest("a, button")) return;
    skipRef.current = true;
    clearTimers();
    const nodes = lineRefs.map((r) => r.current);
    const cursor = cursorRef.current;
    if (nodes.some((n) => !n) || !cursor) return;
    LINES.forEach((line, i) => {
      nodes[i].textContent = line;
      nodes[i].classList.remove("is-active");
    });
    nodes[LINES.length - 1].appendChild(cursor);
    setDone(true);
  };

  return (
    <section className="hero" id="top" aria-label="Introduction" onPointerDown={handleSkip}>
      <SystemVisual />
      <div className="hero-overlay" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-kicker">Full-stack developer / product builder</p>

          <p className="sr" aria-label="Introduction">
            Welcome to manuel.dev. Explore my work. I build full-stack web applications. From idea to deployment, line by line.
          </p>

          <h1 className="hero-title" aria-hidden="true">
            <span className="hero-title-line" ref={lineRefs[0]}>
              <span ref={cursorRef} className="typing-cursor" />
            </span>
            <span className="hero-title-line" ref={lineRefs[1]} />
            <span className="hero-title-line" ref={lineRefs[2]} />
            <span className="hero-title-line" ref={lineRefs[3]} />
          </h1>
        </div>

        <div className="hero-meta">
          <p>
            I design and build software products, web platforms and business
            systems with attention to how they work in practice.
          </p>
          <div className="hero-actions">
            <a className="btn btn-solid" href="#work">
              View my work
            </a>
            <a className="btn btn-outline" href="#contact">
              Contact
            </a>
          </div>
          <p className="hero-note">Accra, Ghana / Available for selected projects</p>
        </div>
      </div>

      <div className="hero-scroll" aria-hidden="true">
        <span className="hero-scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  );
}
