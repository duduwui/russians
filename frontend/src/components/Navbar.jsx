import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import GlassButton from './GlassButton';

function SpacestackMark() {
  return (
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
  );
}

const NAV_ITEMS = [
  { to: '/#about', label: 'About' },
  { to: '/#highlighted-projects', label: 'Featured' },
  { to: '/#projects', label: 'Projects' },
  { to: '/services', label: 'Services' },
  { to: '/#contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const barRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (barRef.current && !barRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <header ref={barRef} className="bar" data-open={open ? 'true' : 'false'}>
      <Link className="brand" to="/" aria-label="Spacestack — home">
        <SpacestackMark />
        <span>Spacestack</span>
      </Link>

      <nav className="links" aria-label="Primary">
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.to} to={item.to}>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="actions">
        <GlassButton className="nav-glass-btn" to="/#projects" variant="ghost">
          Our work
        </GlassButton>
        <GlassButton className="nav-glass-btn" to="/#contact" variant="primary">
          Book a call
        </GlassButton>
        <button
          className="menu"
          type="button"
          aria-label={open ? 'Close menu' : 'Menu'}
          aria-expanded={open}
          aria-controls="menu-sheet"
          onClick={(e) => {
            e.stopPropagation();
            setOpen((prev) => !prev);
          }}
        >
          <svg viewBox="0 0 20 14" fill="none" aria-hidden="true">
            <path
              d="M0 1h20M0 7h20M0 13h20"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <nav className="sheet" id="menu-sheet" aria-label="Menu">
          {NAV_ITEMS.map((item) => (
            <Link key={item.to} to={item.to} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <GlassButton
            className="sheet-glass-btn"
            to="/#contact"
            variant="primary"
            onClick={() => setOpen(false)}
          >
            Book a call
          </GlassButton>
        </nav>
      </div>
    </header>
  );
}
