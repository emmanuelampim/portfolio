export default function About() {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-header">
          <p className="section-label">About</p>
          <div className="section-header-main">
            <h2 className="section-heading" id="about-heading">
              Software built around the problem it needs to solve.
            </h2>
          </div>
        </div>

        <div className="about-layout">
          <p className="about-statement">
            I work across frontend, backend, data and deployment
            <span> to turn product ideas into working systems.</span>
          </p>

          <div className="about-body">
            <p>
              I build full-stack web applications and products for businesses,
              founders and teams that need software people can actually use. My
              work spans interface design, application logic, databases and
              deployment, so the product is considered as a whole rather than as
              disconnected parts.
            </p>
            <p>
              I am interested in software that solves practical problems. That
              means paying attention to how a shop worker, landlord, manager or
              customer will use the product, then making the technical decisions
              that support that experience.
            </p>
            <p>
              I approach development as a product-building process: understand
              the problem, shape the system, build it carefully, and ship
              something dependable.
            </p>

            <dl className="about-details">
              <div className="about-detail">
                <dt>Location</dt>
                <dd>Accra, Ghana</dd>
              </div>
              <div className="about-detail">
                <dt>Focus</dt>
                <dd>Web applications, platforms, business systems</dd>
              </div>
              <div className="about-detail">
                <dt>Practice</dt>
                <dd>Frontend, backend, databases, deployment</dd>
              </div>
              <div className="about-detail">
                <dt>Approach</dt>
                <dd>Product thinking with technical execution</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
