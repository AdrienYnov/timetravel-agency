import { useState } from 'react';
import { destinations } from '../data/destinations';

export default function BookingForm({ preselectedDestination }) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    destination: preselectedDestination?.id || '',
    date: '',
    travelers: '1',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'Requis';
    if (!formData.lastName.trim()) newErrors.lastName = 'Requis';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email invalide';
    if (!formData.destination) newErrors.destination = 'Choisissez une destination';
    if (!formData.date) newErrors.date = 'Choisissez une date';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  if (submitted) {
    return (
      <section className="booking-section" id="booking">
        <div className="container">
          <div className="booking-form">
            <div className="form-success">
              <div className="form-success-icon">🎉</div>
              <h3>Réservation Confirmée !</h3>
              <p>
                Merci {formData.firstName} ! Votre demande de voyage vers{' '}
                <strong>{destinations.find((d) => d.id === formData.destination)?.name}</strong> a été
                enregistrée. Notre équipe vous contactera sous 24h à <strong>{formData.email}</strong> pour
                finaliser les détails de votre aventure temporelle.
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="booking-section" id="booking">
      <div className="container">
        <div className="animate-on-scroll">
          <h2 className="section-title">
            Réservez votre <span className="gold-text">Voyage</span>
          </h2>
          <div className="gold-line" />
          <p className="section-subtitle">
            Remplissez le formulaire ci-dessous et notre équipe vous contactera pour organiser votre aventure temporelle.
          </p>
        </div>

        <form className="booking-form animate-on-scroll delay-1" onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="firstName">Prénom *</label>
              <input
                id="firstName"
                name="firstName"
                type="text"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Votre prénom"
                style={errors.firstName ? { borderColor: '#ef4444' } : {}}
              />
            </div>
            <div className="form-group">
              <label htmlFor="lastName">Nom *</label>
              <input
                id="lastName"
                name="lastName"
                type="text"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Votre nom"
                style={errors.lastName ? { borderColor: '#ef4444' } : {}}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="votre@email.com"
                style={errors.email ? { borderColor: '#ef4444' } : {}}
              />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Téléphone</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+33 6 00 00 00 00"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="destination">Destination *</label>
              <select
                id="destination"
                name="destination"
                value={formData.destination}
                onChange={handleChange}
                style={errors.destination ? { borderColor: '#ef4444' } : {}}
              >
                <option value="">— Choisir une destination —</option>
                {destinations.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} — {d.epoch} ({d.price} {d.currency})
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="date">Date de départ *</label>
              <input
                id="date"
                name="date"
                type="date"
                value={formData.date}
                onChange={handleChange}
                style={errors.date ? { borderColor: '#ef4444' } : {}}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="travelers">Nombre de voyageurs</label>
            <select
              id="travelers"
              name="travelers"
              value={formData.travelers}
              onChange={handleChange}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option key={n} value={n}>
                  {n} voyageur{n > 1 ? 's' : ''}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="notes">Notes / Demandes spéciales</label>
            <textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Des demandes particulières pour votre voyage ?"
            />
          </div>

          <button type="submit" className="form-submit-btn">
            ✦ Confirmer la Réservation
          </button>
        </form>
      </div>
    </section>
  );
}
