const EMAIL = "hello@manuelampim.com";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <p className="footer-brand-name">manuel.dev</p>
          <p>
            Full-stack developer and product builder based in Accra, Ghana.
          </p>
        </div>

        <div className="footer-right">
          <div className="footer-links" aria-label="Footer links">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#process">Process</a>
            <a href="#contact">Contact</a>
            <a href={`mailto:${EMAIL}`}>Email</a>
          </div>
          <p className="footer-copy">© {new Date().getFullYear()} manuel.dev</p>
        </div>
      </div>
    </footer>
  );
}
