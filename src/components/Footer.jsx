export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="logo">
              <span className="logo-icon">⏳</span>
              <span>TimeTravel</span> Agency
            </div>
            <p>
              L'agence de voyage temporel de luxe. Explorez les époques les plus
              fascinantes de l'Histoire en toute sécurité.
            </p>
          </div>

          <div className="footer-col">
            <h4>Destinations</h4>
            <ul>
              <li><a href="#destinations">Paris 1889</a></li>
              <li><a href="#destinations">Crétacé -65M</a></li>
              <li><a href="#destinations">Florence 1504</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Agence</h4>
            <ul>
              <li><a href="#about">À propos</a></li>
              <li><a href="#quiz">Quiz</a></li>
              <li><a href="#booking">Réserver</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Support</h4>
            <ul>
              <li><a href="#chatbot" onClick={(e) => { e.preventDefault(); document.querySelector('.chatbot-toggle')?.click(); }}>Chat en direct</a></li>
              <li><a href="mailto:contact@timetravel.agency">Contact</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} TimeTravel Agency — Projet pédagogique M1/M2 Digital & IA<br/>
          <span style={{ fontSize: '0.75rem', opacity: 0.7 }}>Par Adrien Blanc, Tony Giardina, Thomas Martinez & William Minchella</span></p>
          <div className="footer-socials">
            <a href="#" aria-label="Instagram">📸</a>
            <a href="#" aria-label="Twitter">🐦</a>
            <a href="#" aria-label="LinkedIn">💼</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
