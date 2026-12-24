import { useEffect, useRef } from "react";
import { projects } from "../data/projects";

const BRAND_SVG = (
  <svg
    viewBox="0 0 200 200"
    width="300"
    height="300"
    role="img"
    aria-label="manuel.dev logo"
    fill="none"
    stroke="#fff"
    strokeWidth="16"
    className="laptop-logo"
  >
    <path d="M40 30H95C150 30 175 60 175 100S150 170 95 170H40Z" />
    <path d="M40 170V30L100 110L160 30V170" />
  </svg>
);

function ProjectVisual({ project, index }) {
  const labels = {
    "spacebridge-living": "Housing platform",
    bronya: "Seasonal product",
    "style-haven": "Commerce system",
    chide: "Store + operations",
    "herbal-commerce": "Retail operations",
    "long-term-rentals": "Rental workflows",
    "security-services": "Service business",
  };

  return (
    <div className="project-visual-frame" aria-hidden="true">
      <div className="visual-geometry">
        <svg viewBox="0 0 800 420" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <line x1="0" y1={60 + (index % 3) * 30} x2="800" y2={60 + (index % 3) * 30} stroke="#1f1f1f" />
          <line x1={560 - (index % 2) * 80} y1="0" x2={560 - (index % 2) * 80} y2="420" stroke="#1f1f1f" />
          <line x1={120 + index * 20} y1="0" x2={120 + index * 20} y2="420" stroke="#181818" />
          <circle cx={620 - index * 18} cy={170 + (index % 4) * 24} r={90 - index * 4} stroke="#2a2a2a" fill="none" />
          <path d={`M${120 + index * 20} ${320 - index * 10} L${420 + index * 15} ${140 + index * 8} L${700 - index * 10} ${260 + index * 6}`} stroke="#3a3a3a" fill="none" />
          <circle cx={420 + index * 15} cy={140 + index * 8} r="3.5" fill="#f2f2f2" />
          <circle cx={120 + index * 20} cy={320 - index * 10} r="3" fill="#8a8a8a" />
          <circle cx={700 - index * 10} cy={260 + index * 6} r="3" fill="#8a8a8a" />
        </svg>
      </div>
      <div className="visual-type">
        <span className="visual-type-label">{labels[project.id] || "Project"}</span>
        <div className="visual-type-title">
          <span>{project.title.split(" ")[0]}</span>
          {project.title.split(" ").length > 1 ? (
            <>
              <br />
              <span className="muted">{project.title.split(" ").slice(1).join(" ")}</span>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function ProjectRow({ project, index }) {
  const isFeatured = project.presentation === "editorial";
  return (
    <article
      className={`project-row ${isFeatured ? "is-featured" : "is-compact"} will-reveal`}
      data-project-row
    >
      <div className="project-main">
        <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <div className="project-meta">
          <p className="project-status">{project.status}</p>
          {project.context ? <p className="project-context">{project.context}</p> : null}
          <ul className="project-stack" aria-label={`${project.title} technologies`}>
            {project.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {project.link ? (
            <a
              className="project-link"
              href={project.link.href}
              target="_blank"
              rel="noreferrer noopener"
            >
              {project.link.label} <span aria-hidden="true">↗</span>
            </a>
          ) : null}
        </div>
      </div>

      <div className="project-visual">
        <ProjectVisual project={project} index={index} />
      </div>
    </article>
  );
}

function LogoProject({ project, index }) {
  return (
    <article className="logo-project-layout will-reveal" data-project-row>
      <div className="project-main">
        <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <div className="project-meta">
          <p className="project-status">{project.status}</p>
          <ul className="project-stack" aria-label={`${project.title} details`}>
            {project.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="laptop-wrap">
        <div className="laptop" aria-label="Laptop mockup showing the manuel.dev logo">
          <div className="laptop-screen">
            <div className="laptop-screen-inner">
              <div className="laptop-notch" aria-hidden="true" />
              {BRAND_SVG}
              <p className="laptop-wordmark">manuel.dev</p>
            </div>
          </div>
          <div className="laptop-base" aria-hidden="true" />
          <div className="laptop-foot" aria-hidden="true" />
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const rows = Array.from(section.querySelectorAll("[data-project-row]"));
    const reduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      rows.forEach((row) => row.classList.add("is-visible"));
      return undefined;
    }

    // slide-in on scroll (touch and desktop, but subtle; spec says "Project items should slide into view on scroll" for touch)
    const seenObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            seenObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    rows.forEach((row, i) => {
      // alternate direction slightly for editorial feel on larger layouts
      if (i % 2 === 1) row.classList.add("from-right");
      seenObserver.observe(row);
    });

    // touch: mark central item
    let midObserver;
    const touch =
      window.matchMedia &&
      window.matchMedia("(hover: none), (pointer: coarse)").matches;

    if (touch) {
      midObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            entry.target.classList.toggle("is-mid", entry.isIntersecting);
          });
        },
        { rootMargin: "-35% 0px -35% 0px", threshold: 0 }
      );
      rows.forEach((row) => midObserver.observe(row));
    }

    return () => {
      seenObserver.disconnect();
      if (midObserver) midObserver.disconnect();
    };
  }, []);

  const mainProjects = projects.filter((p) => p.presentation !== "logo");
  const logoProject = projects.find((p) => p.presentation === "logo");

  return (
    <section className="section work-section" id="work" aria-labelledby="work-heading" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <p className="section-label">Selected work</p>
          <div className="section-header-main">
            <h2 className="section-heading" id="work-heading">
              Products, platforms and systems built for use.
            </h2>
            <p className="section-intro">
              A selection of work across product development, business software and
              brand identity. Each project is presented with the context and
              technical shape it actually has.
            </p>
          </div>
        </div>

        <div className="work-list">
          {mainProjects.map((project, index) => (
            <ProjectRow key={project.id} project={project} index={index} />
          ))}
          {logoProject ? <LogoProject project={logoProject} index={mainProjects.length} /> : null}
        </div>
      </div>
    </section>
  );
}
