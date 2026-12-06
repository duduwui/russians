import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link className="footer-brand-row" to="/">
              <svg viewBox="0 0 26.9 16.6" fill="none" aria-hidden="true">
                <ellipse
                  cx="13.25"
                  cy="8.4"
                  rx="13.2"
                  ry="2.9"
                  transform="rotate(-25 13.25 8.4)"
                  stroke="currentColor"
                  strokeWidth="1.25"
                />
                <circle cx="13.25" cy="8.4" r="8.8" fill="#000" />
                <circle cx="13.25" cy="8.4" r="8.1" fill="currentColor" />
                <ellipse
                  cx="13.25"
                  cy="8.4"
                  rx="13.2"
                  ry="2.9"
                  transform="rotate(-25 13.25 8.4)"
                  stroke="#000"
                  strokeWidth="0.9"
                  strokeDasharray="28.2 28.2"
                />
                <ellipse
                  cx="13.25"
                  cy="8.4"
                  rx="13.2"
                  ry="2.9"
                  transform="rotate(-25 13.25 8.4)"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeDasharray="28.2 28.2"
                />
              </svg>
              <span>Spacestack</span>
            </Link>
            <p>
              Senior software engineering, cloud architecture, and applied AI services for teams
              shipping at high velocity.
            </p>
          </div>

          <div className="footer-cols">
            <div className="footer-col">
              <h4>Company</h4>
              <Link to="/about">About</Link>
              <Link to="/services">Services</Link>
              <Link to="/pricing">Pricing</Link>
            </div>
            <div className="footer-col">
              <h4>Resources</h4>
              <Link to="/blog">Engineering Blog</Link>
              <Link to="/services#work">Case Studies</Link>
              <Link to="/contact">Contact</Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Spacestack Inc. All rights reserved.</span>
          <span>hello@spacestack.dev</span>
        </div>
      </div>
    </footer>
  );
}
