import { useEffect, useRef } from 'react';

export default function Hero() {
  const particlesRef = useRef(null);

  useEffect(() => {
    // Create floating particles
    if (particlesRef.current) {
      for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDuration = `${8 + Math.random() * 12}s`;
        particle.style.animationDelay = `${Math.random() * 8}s`;
        particle.style.width = `${1 + Math.random() * 2}px`;
        particle.style.height = particle.style.width;
        particlesRef.current.appendChild(particle);
      }
    }
  }, []);

  const scrollToDestinations = () => {
    document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="hero">
      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        poster="/images/paris.png"
      >
        <source src="/videos/paris.mp4" type="video/mp4" />
      </video>

      <div className="hero-overlay" />
      <div className="hero-particles" ref={particlesRef} />

      <div className="hero-content">
        <div className="hero-badge">✦ Agence de Voyage Temporel de Luxe ✦</div>
        <h1 className="hero-title">
          Explorez le Temps,
          <span className="highlight">Vivez l'Histoire</span>
        </h1>
        <p className="hero-description">
          Voyagez à travers les époques les plus fascinantes de l'humanité.
          De la Belle Époque parisienne aux terres préhistoriques du Crétacé,
          chaque destination est une aventure inoubliable.
        </p>
        <div className="hero-buttons">
          <button className="btn-primary" onClick={scrollToDestinations}>
            Nos Destinations ✦
          </button>
          <button className="btn-secondary" onClick={scrollToBooking}>
            Réserver un Voyage →
          </button>
        </div>
      </div>

      <div className="hero-scroll-indicator">
        <span>Découvrir</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}
