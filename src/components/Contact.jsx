const EMAIL = "emmanuelampim6@gmail.com";
const WHATSAPP = "https://wa.me/233245902089";

export default function Contact() {
  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact-layout">
          <div className="contact-main">
            <p className="section-label">Contact</p>
            <h2 className="contact-heading" id="contact-heading">
              Have a product to build?
              <span> Let&apos;s talk.</span>
            </h2>
          </div>

          <div className="contact-meta">
            <p className="contact-copy">
              If you need a web application, platform or business system built
              properly, send a message with the context. I&apos;ll reply with the
              next practical step.
            </p>

            <div className="contact-actions">
              <a className="btn btn-solid" href={`mailto:${EMAIL}`}>
                Email me
              </a>
              <a
                className="btn btn-outline"
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer noopener"
              >
                WhatsApp
              </a>
            </div>

            <div className="contact-details">
              <div className="contact-detail">
                <span className="contact-detail-label">Email</span>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </div>
              <div className="contact-detail">
                <span className="contact-detail-label">WhatsApp</span>
                <a href={WHATSAPP} target="_blank" rel="noreferrer noopener">
                  +233 245 902 089
                </a>
              </div>
              <div className="contact-detail">
                <span className="contact-detail-label">Location</span>
                <span>Accra, Ghana</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
