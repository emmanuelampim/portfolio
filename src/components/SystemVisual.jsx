import { useEffect, useRef } from "react";

const NODES = [
  { id: "n1", x: 120, y: 560, r: 3.5, label: "input" },
  { id: "n2", x: 250, y: 430, r: 4.5 },
  { id: "n3", x: 420, y: 470, r: 3.5 },
  { id: "n4", x: 430, y: 290, r: 5.5, label: "interface" },
  { id: "n5", x: 610, y: 220, r: 4.5 },
  { id: "n6", x: 640, y: 390, r: 3.5 },
  { id: "n7", x: 790, y: 330, r: 5.5, label: "logic" },
  { id: "n8", x: 820, y: 150, r: 3.5 },
  { id: "n9", x: 960, y: 250, r: 4.5 },
  { id: "n10", x: 1010, y: 430, r: 5.5, label: "deploy" },
  { id: "n11", x: 860, y: 520, r: 3.5 },
  { id: "n12", x: 700, y: 560, r: 4.5, label: "data" },
  { id: "n13", x: 1120, y: 160, r: 3.5 },
  { id: "n14", x: 1080, y: 620, r: 3.5 },
];

const EDGES = [
  { id: "e1", from: "n1", to: "n2", d: "M120 560 L250 430" },
  { id: "e2", from: "n2", to: "n4", d: "M250 430 L430 290" },
  { id: "e3", from: "n2", to: "n3", d: "M250 430 L420 470" },
  { id: "e4", from: "n3", to: "n6", d: "M420 470 L640 390" },
  { id: "e5", from: "n4", to: "n5", d: "M430 290 L610 220" },
  { id: "e6", from: "n4", to: "n6", d: "M430 290 L640 390" },
  { id: "e7", from: "n5", to: "n7", d: "M610 220 L790 330" },
  { id: "e8", from: "n6", to: "n7", d: "M640 390 L790 330" },
  { id: "e9", from: "n5", to: "n8", d: "M610 220 L820 150" },
  { id: "e10", from: "n8", to: "n9", d: "M820 150 L960 250" },
  { id: "e11", from: "n7", to: "n9", d: "M790 330 L960 250" },
  { id: "e12", from: "n9", to: "n10", d: "M960 250 L1010 430" },
  { id: "e13", from: "n7", to: "n11", d: "M790 330 L860 520" },
  { id: "e14", from: "n11", to: "n10", d: "M860 520 L1010 430" },
  { id: "e15", from: "n6", to: "n12", d: "M640 390 L700 560" },
  { id: "e16", from: "n12", to: "n11", d: "M700 560 L860 520" },
  { id: "e17", from: "n9", to: "n13", d: "M960 250 L1120 160" },
  { id: "e18", from: "n10", to: "n14", d: "M1010 430 L1080 620" },
  { id: "e19", from: "n3", to: "n12", d: "M420 470 L700 560" },
  { id: "e20", from: "n1", to: "n3", d: "M120 560 L420 470" },
];

// extra structural lines extending outward / framing
const FRAMES = [
  "M0 620 L120 560 L250 430 L430 290 L610 220 L820 150 L1120 160 L1200 90",
  "M700 560 L640 390 L430 290",
  "M1080 620 L1010 430 L960 250",
];

const SIGNAL_PATHS = [
  { id: "s1", d: "M120 560 L250 430 L430 290 L610 220 L790 330 L960 250 L1010 430", dur: "8s", begin: "0s" },
  { id: "s2", d: "M420 470 L640 390 L790 330 L860 520 L1010 430 L1080 620", dur: "9s", begin: "1.8s" },
  { id: "s3", d: "M0 620 L120 560 L420 470 L700 560 L860 520", dur: "10s", begin: "3.5s" },
];

const nodeById = Object.fromEntries(NODES.map((n) => [n.id, n]));

function getPointOnPath(x1, y1, x2, y2, t) {
  return { x: x1 + (x2 - x1) * t, y: y1 + (y2 - y1) * t };
}

export default function SystemVisual() {
  const svgRef = useRef(null);
  const nodeRefs = useRef({});
  const edgeRefs = useRef({});
  const scrollSignalRef = useRef(null);
  const rafRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const visibleRef = useRef(true);
  const reducedRef = useRef(false);
  const touchRef = useRef(false);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return undefined;

    reducedRef.current =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    touchRef.current =
      window.matchMedia &&
      window.matchMedia("(hover: none), (pointer: coarse)").matches;

    const root = document.documentElement;
    if (touchRef.current) root.classList.add("touch-device");

    // Prepare edge lengths for dash animation feel (static)
    EDGES.forEach((edge) => {
      const el = edgeRefs.current[edge.id];
      if (!el) return;
      const len = el.getTotalLength ? el.getTotalLength() : 0;
      el.dataset.len = String(len);
    });

    const setNodeActive = (id, active) => {
      const el = nodeRefs.current[id];
      if (el) el.classList.toggle("is-active", active);
    };
    const setNodeNear = (id, near) => {
      const el = nodeRefs.current[id];
      if (el) el.classList.toggle("is-near", near);
    };
    const setEdgeNear = (id, near) => {
      const el = edgeRefs.current[id];
      if (el) el.classList.toggle("is-near", near);
    };

    const resetProximity = () => {
      NODES.forEach((n) => setNodeNear(n.id, false));
      EDGES.forEach((e) => setEdgeNear(e.id, false));
    };

    const toSvgPoint = (clientX, clientY) => {
      const pt = svg.createSVGPoint();
      pt.x = clientX;
      pt.y = clientY;
      const ctm = svg.getScreenCTM();
      if (!ctm) return { x: 0, y: 0 };
      const p = pt.matrixTransform(ctm.inverse());
      return { x: p.x, y: p.y };
    };

    const updateProximity = () => {
      rafRef.current = 0;
      if (!visibleRef.current || reducedRef.current || touchRef.current) return;
      const { x, y, active } = pointerRef.current;
      if (!active) {
        resetProximity();
        return;
      }

      // node proximity
      NODES.forEach((n) => {
        const dx = n.x - x;
        const dy = n.y - y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const near = dist < 140;
        setNodeNear(n.id, near);

        // subtle magnetic shift via transform
        const el = nodeRefs.current[n.id];
        if (!el) return;
        if (near) {
          const strength = (1 - dist / 140) * 4;
          const ox = (dx / (dist || 1)) * -strength;
          const oy = (dy / (dist || 1)) * -strength;
          el.style.transform = `translate(${ox}px, ${oy}px) scale(1.35)`;
        } else {
          el.style.transform = "";
        }
      });

      // edge proximity (distance from pointer to segment midpoint/simple projection)
      EDGES.forEach((e) => {
        const a = nodeById[e.from];
        const b = nodeById[e.to];
        if (!a || !b) return;
        const midx = (a.x + b.x) / 2;
        const midy = (a.y + b.y) / 2;
        const dx = midx - x;
        const dy = midy - y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const near = dist < 160;
        setEdgeNear(e.id, near);
        const el = edgeRefs.current[e.id];
        if (el) {
          el.style.opacity = near ? "1" : "";
        }
      });
    };

    const scheduleProximity = () => {
      if (rafRef.current) return;
      rafRef.current = window.requestAnimationFrame(updateProximity);
    };

    const onPointerMove = (e) => {
      if (touchRef.current || reducedRef.current) return;
      const p = toSvgPoint(e.clientX, e.clientY);
      pointerRef.current = { x: p.x, y: p.y, active: true };
      scheduleProximity();
    };

    const onPointerLeave = () => {
      pointerRef.current.active = false;
      resetProximity();
    };

    // Scroll-aware behavior for touch / all devices: move a signal along a main path and activate nodes
    const mainPathNodes = ["n1", "n2", "n4", "n5", "n7", "n9", "n10", "n14"];
    const mainPoints = mainPathNodes.map((id) => nodeById[id]).filter(Boolean);

    const updatePreserve = () => {
      const narrow = window.innerWidth < 1100;
      svg.setAttribute("preserveAspectRatio", narrow ? "xMidYMid meet" : "xMidYMid slice");
    };
    updatePreserve();

    const updateScrollSignal = () => {
      if (reducedRef.current) return;
      const scrollSignal = scrollSignalRef.current;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;

      // activate nodes progressively
      const activeCount = Math.max(1, Math.floor(p * mainPathNodes.length));
      mainPathNodes.forEach((id, idx) => {
        setNodeActive(id, idx < activeCount);
      });
      // also light up some connected nodes
      ["n3", "n6", "n8", "n11", "n12", "n13"].forEach((id, idx) => {
        const threshold = (idx + 1) / 8;
        setNodeActive(id, p > threshold * 0.8);
      });

      // position scroll signal
      if (scrollSignal && mainPoints.length > 1) {
        const total = mainPoints.length - 1;
        const f = p * total;
        const i = Math.min(total - 1, Math.floor(f));
        const t = f - i;
        const a = mainPoints[i];
        const b = mainPoints[i + 1];
        const pos = getPointOnPath(a.x, a.y, b.x, b.y, t);
        scrollSignal.setAttribute("cx", String(pos.x));
        scrollSignal.setAttribute("cy", String(pos.y));
        scrollSignal.style.opacity = "0.9";
      }

      // activate edges near progress
      EDGES.forEach((e, idx) => {
        const el = edgeRefs.current[e.id];
        if (!el) return;
        const threshold = idx / EDGES.length;
        el.classList.toggle("is-active", Math.abs(p - threshold) < 0.12 || p > threshold);
      });
    };

    let scrollTicking = false;
    const onScroll = () => {
      if (scrollTicking) return;
      scrollTicking = true;
      window.requestAnimationFrame(() => {
        scrollTicking = false;
        if (visibleRef.current) updateScrollSignal();
      });
    };

    // Pause when offscreen
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleRef.current = entry.isIntersecting;
          const anims = svg.querySelectorAll("animateMotion");
          anims.forEach((a) => {
            try {
              if (entry.isIntersecting && !reducedRef.current) a.beginElement();
              else a.endElement();
            } catch {
              // ignore if not supported
            }
          });
          if (entry.isIntersecting) updateScrollSignal();
          if (!entry.isIntersecting) resetProximity();
        });
      },
      { threshold: 0.05 }
    );
    io.observe(svg);

    // Touch ripple (restrained) on hero area
    const hero = svg.closest(".hero");
    const onPointerDown = (e) => {
      if (!touchRef.current || reducedRef.current) return;
      if (!hero) return;
      // only ripple when tapping background/visual area, not links/buttons
      if (e.target.closest("a, button, input, textarea")) return;
      const d = document.createElement("div");
      d.className = "tap";
      d.style.left = `${e.clientX}px`;
      d.style.top = `${e.clientY}px`;
      document.body.appendChild(d);
      setTimeout(() => d.remove(), 650);
    };

    const onResize = () => {
      updatePreserve();
      onScroll();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    if (hero) hero.addEventListener("pointerdown", onPointerDown, { passive: true });

    updateScrollSignal();

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (hero) hero.removeEventListener("pointerdown", onPointerDown);
      io.disconnect();
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      document.documentElement.classList.remove("touch-device");
    };
  }, []);

  return (
    <div className="system-visual" aria-hidden="true">
      <svg
        ref={svgRef}
        viewBox="0 0 1200 760"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="dotGrid" x="0" y="0" width="48" height="48" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.7" fill="#2a2a2a" />
          </pattern>
          <clipPath id="visClip">
            <rect x="0" y="0" width="1200" height="760" />
          </clipPath>
        </defs>
        <g clipPath="url(#visClip)">

        {/* subtle construction grid */}
        <rect x="0" y="0" width="1200" height="760" fill="url(#dotGrid)" opacity="0.55" />

        {/* framing lines */}
        {FRAMES.map((d, i) => (
          <path key={d} d={d} className="visual-frame" opacity={0.45 - i * 0.08} />
        ))}

        {/* geometric structures */}
        <rect x="560" y="170" width="310" height="250" rx="0" className="visual-frame" opacity="0.35" />
        <path d="M560 295 L870 295" className="visual-frame" opacity="0.2" />
        <path d="M715 170 L715 420" className="visual-frame" opacity="0.2" />
        <path d="M960 250 L1010 430 L860 520 L700 560 L640 390 L790 330 Z" className="visual-frame" opacity="0.25" />
        <path d="M250 430 L430 290 L640 390 L420 470 Z" className="visual-frame" opacity="0.18" />

        {/* edges */}
        {EDGES.map((edge) => (
          <path
            key={edge.id}
            ref={(el) => {
              edgeRefs.current[edge.id] = el;
            }}
            d={edge.d}
            className="visual-line"
            data-from={edge.from}
            data-to={edge.to}
          />
        ))}

        {/* ambient signal paths */}
        {SIGNAL_PATHS.map((s) => (
          <g key={s.id}>
            <path d={s.d} fill="none" stroke="none" />
            <circle className="visual-signal" r="2.2">
              <animateMotion dur={s.dur} repeatCount="indefinite" begin={s.begin} path={s.d} />
            </circle>
          </g>
        ))}

        {/* scroll-driven signal */}
        <circle ref={scrollSignalRef} className="visual-signal" r="3" cx="120" cy="560" style={{ opacity: 0.9 }} />

        {/* nodes */}
        {NODES.map((node) => (
          <g key={node.id}>
            <circle
              ref={(el) => {
                nodeRefs.current[node.id] = el;
              }}
              className="visual-node"
              cx={node.x}
              cy={node.y}
              r={node.r}
            />
            {node.label ? (
              <text
                className="visual-label"
                x={node.x + 10}
                y={node.y - 10}
              >
                {node.label}
              </text>
            ) : null}
          </g>
        ))}

        {/* small annotation marks */}
        <text className="visual-label" x="572" y="188">system map</text>
        <text className="visual-label" x="572" y="434">flow / state / delivery</text>
        </g>
      </svg>
    </div>
  );
}
