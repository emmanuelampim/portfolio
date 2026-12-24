const STEPS = [
  {
    id: "01",
    name: "Understand the problem",
    description:
      "Define what the business or product actually needs, who will use it, and what constraints matter before decisions are locked in.",
  },
  {
    id: "02",
    name: "Plan the product",
    description:
      "Shape the system, user flows and technical approach so the build has a clear direction.",
  },
  {
    id: "03",
    name: "Design the experience",
    description:
      "Work out the interface and interactions around the way people will use the product day to day.",
  },
  {
    id: "04",
    name: "Build frontend and backend",
    description:
      "Implement the interface, application logic and data layer as one working product.",
  },
  {
    id: "05",
    name: "Test and refine",
    description:
      "Check actual user flows, fix weak points and tighten the details before release.",
  },
  {
    id: "06",
    name: "Deploy and maintain",
    description:
      "Launch the product, confirm it runs in its environment, and keep it dependable after handover.",
  },
];

function ProcessDiagram() {
  const items = [
    { x: 40, y: 70, label: "Problem" },
    { x: 220, y: 70, label: "Plan" },
    { x: 400, y: 70, label: "Design" },
    { x: 580, y: 70, label: "Build" },
    { x: 760, y: 70, label: "Test" },
    { x: 940, y: 70, label: "Deploy" },
  ];

  return (
    <div className="process-diagram" aria-hidden="true">
      <svg viewBox="0 0 1100 180" xmlns="http://www.w3.org/2000/svg" role="img">
        <defs>
          <marker id="arrowhead" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#6a6a6a" />
          </marker>
        </defs>

        {/* main line */}
        <line x1="70" y1="70" x2="1030" y2="70" stroke="#2a2a2a" strokeWidth="1" />

        {/* connectors */}
        {items.slice(0, -1).map((item, i) => {
          const next = items[i + 1];
          return (
            <line
              key={item.label}
              x1={item.x + 48}
              y1="70"
              x2={next.x - 52}
              y2="70"
              stroke="#6a6a6a"
              strokeWidth="1"
              markerEnd="url(#arrowhead)"
            />
          );
        })}

        {/* nodes */}
        {items.map((item, i) => (
          <g key={item.label}>
            <circle cx={item.x} cy="70" r="26" fill="#0b0b0b" stroke={i === 3 ? "#ffffff" : "#4a4a4a"} strokeWidth="1" />
            <circle cx={item.x} cy="70" r="3" fill={i === 3 ? "#ffffff" : "#8a8a8a"} />
            <text
              x={item.x}
              y="124"
              textAnchor="middle"
              fill="#a8a8a8"
              fontFamily="Manrope, system-ui, sans-serif"
              fontSize="13"
              fontWeight="500"
            >
              {item.label}
            </text>
            <text
              x={item.x}
              y="146"
              textAnchor="middle"
              fill="#666"
              fontFamily="JetBrains Mono, ui-monospace, monospace"
              fontSize="10"
              letterSpacing="0.08em"
            >
              {`0${i + 1}`}
            </text>
          </g>
        ))}

        {/* return/maintenance loop */}
        <path
          d="M940 44 C940 10, 580 10, 580 44"
          fill="none"
          stroke="#2e2e2e"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <text
          x="760"
          y="18"
          textAnchor="middle"
          fill="#5f5f5f"
          fontFamily="JetBrains Mono, ui-monospace, monospace"
          fontSize="9"
          letterSpacing="0.1em"
        >
          ITERATE / MAINTAIN
        </text>
      </svg>
    </div>
  );
}

export default function Process() {
  return (
    <section className="section process-section" id="process" aria-labelledby="process-heading">
      <div className="container">
        <div className="section-header">
          <p className="section-label">Working process</p>
          <div className="section-header-main">
            <h2 className="section-heading" id="process-heading">
              From first conversation to a working product.
            </h2>
            <p className="section-intro">
              The work moves in a clear sequence, with room to test, adjust and
              improve before and after launch.
            </p>
          </div>
        </div>

        <div className="process-layout">
          <div className="process-note">
            <p className="section-intro">
              Every project is different, but the responsibility is the same:
              make sound decisions early, build with care, and deliver software
              that holds up in use.
            </p>
          </div>

          <div className="process-list">
            {STEPS.map((step) => (
              <div className="process-item" key={step.id}>
                <span className="process-id">{step.id}</span>
                <h3 className="process-name">{step.name}</h3>
                <p className="process-desc">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        <ProcessDiagram />
      </div>
    </section>
  );
}
