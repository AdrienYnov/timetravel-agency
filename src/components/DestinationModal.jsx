import { useEffect, useRef } from 'react';

export default function DestinationModal({ destination, onClose, onBook }) {
  const modalRef = useRef(null);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const handleOverlayClick = (e) => {
    if (e.target === modalRef.current) onClose();
  };

  if (!destination) return null;

  return (
    <div className="modal-overlay" ref={modalRef} onClick={handleOverlayClick}>
      <div className="modal-content" role="dialog" aria-label={`Détails de ${destination.name}`}>
        <div className="modal-hero">
          <video autoPlay muted loop playsInline poster={destination.image}>
            <source src={destination.video} type="video/mp4" />
          </video>
          <button className="modal-close" onClick={onClose} aria-label="Fermer">✕</button>
        </div>

        <div className="modal-body">
          <div className="modal-epoch">{destination.epoch} — {destination.year}</div>
          <h2 className="modal-title">{destination.name}</h2>
          <p className="modal-description">{destination.fullDesc}</p>

          <div className="modal-highlights">
            {destination.highlights.map((h, i) => (
              <div key={i} className="highlight-item">
                <span className="highlight-icon">{h.icon}</span>
                <span className="highlight-text">{h.text}</span>
              </div>
            ))}
          </div>

          <div className="modal-price-section">
            <div className="modal-price-info">
              <div className="modal-price-label">À partir de · {destination.duration}</div>
              <div className="modal-price-value">{destination.price} {destination.currency}</div>
            </div>
            <button className="modal-book-btn" onClick={() => onBook(destination)}>
              Réserver maintenant ✦
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
