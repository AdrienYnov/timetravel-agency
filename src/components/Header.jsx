import { useState, useEffect } from 'react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header className={`header ${scrolled ? 'scrolled' : ''}`} id="header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">⏳</span>
            <span>TimeTravel</span> Agency
          </div>

          <nav>
            <ul className="nav-links">
              <li><a href="#destinations" onClick={(e) => { e.preventDefault(); scrollTo('destinations'); }}>Destinations</a></li>
              <li><a href="#quiz" onClick={(e) => { e.preventDefault(); scrollTo('quiz'); }}>Quiz</a></li>
              <li><a href="#about" onClick={(e) => { e.preventDefault(); scrollTo('about'); }}>À Propos</a></li>
              <li><a href="#booking" onClick={(e) => { e.preventDefault(); scrollTo('booking'); }} className="nav-cta">Réserver</a></li>
            </ul>
          </nav>

          <button
            className="mobile-menu-btn"
            onClick={() => setMobileOpen(true)}
            aria-label="Ouvrir le menu"
          >
            ☰
          </button>
        </div>
      </header>

      {/* Mobile Nav */}
      <div className={`mobile-nav ${mobileOpen ? 'open' : ''}`}>
        <button className="mobile-nav-close" onClick={() => setMobileOpen(false)} aria-label="Fermer le menu">✕</button>
        <a href="#destinations" onClick={(e) => { e.preventDefault(); scrollTo('destinations'); }}>Destinations</a>
        <a href="#quiz" onClick={(e) => { e.preventDefault(); scrollTo('quiz'); }}>Quiz</a>
        <a href="#about" onClick={(e) => { e.preventDefault(); scrollTo('about'); }}>À Propos</a>
        <a href="#booking" onClick={(e) => { e.preventDefault(); scrollTo('booking'); }}>Réserver</a>
      </div>
    </>
  );
}
