import { destinations } from '../data/destinations';

export default function Destinations({ onSelectDestination }) {
  return (
    <section className="destinations-section" id="destinations">
      <div className="container">
        <div className="animate-on-scroll">
          <h2 className="section-title">
            Nos <span className="gold-text">Destinations</span>
          </h2>
          <div className="gold-line" />
          <p className="section-subtitle">
            Trois époques extraordinaires vous attendent. Choisissez votre aventure temporelle.
          </p>
        </div>

        <div className="destinations-grid">
          {destinations.map((dest, index) => (
            <div
              key={dest.id}
              className={`destination-card animate-on-scroll delay-${index + 1}`}
              onClick={() => onSelectDestination(dest)}
              role="button"
              tabIndex={0}
              aria-label={`Découvrir ${dest.name}`}
              onKeyDown={(e) => e.key === 'Enter' && onSelectDestination(dest)}
            >
              <div className="destination-card-image">
                <img
                  src={dest.image}
                  alt={`${dest.name} — ${dest.epoch}`}
                  loading="lazy"
                />
                <span className="destination-card-badge">{dest.badge}</span>
              </div>
              <div className="destination-card-content">
                <div className="destination-card-epoch">{dest.epoch} — {dest.year}</div>
                <h3 className="destination-card-name">{dest.name}</h3>
                <p className="destination-card-desc">{dest.shortDesc}</p>
                <div className="destination-card-price">
                  <div>
                    <span className="price-label">À partir de</span>
                    <span className="price-value">{dest.price} {dest.currency}</span>
                  </div>
                  <span className="destination-card-cta">Découvrir →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
