export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-text animate-on-scroll">
            <h2>
              L'agence qui <span className="gold-text">transcende le temps</span>
            </h2>
            <p>
              Fondée en 2087 par une équipe de physiciens quantiques et d'historiens passionnés,
              TimeTravel Agency est la première agence de voyage temporel au monde.
              Notre mission : rendre l'Histoire accessible à tous, en toute sécurité.
            </p>
            <p>
              Grâce à notre technologie brevetée de distorsion spatio-temporelle,
              nous proposons des expériences immersives dans 3 époques soigneusement
              sélectionnées, avec un accompagnement haut de gamme et un respect absolu
              du Protocole Temporel.
            </p>

            <div className="about-stats">
              <div className="stat-item">
                <span className="stat-number">3</span>
                <span className="stat-label">Époques</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">2K+</span>
                <span className="stat-label">Voyageurs</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">99.9%</span>
                <span className="stat-label">Sécurité</span>
              </div>
            </div>
          </div>

          <div className="about-visual animate-on-scroll delay-2">
            <div className="about-image-wrapper">
              <img
                src="/images/florence.png"
                alt="TimeTravel Agency — L'art du voyage temporel"
                loading="lazy"
              />
            </div>
            <div className="about-floating-badge">
              <div className="badge-icon">⏳</div>
              <div className="badge-text">Depuis 2087</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
