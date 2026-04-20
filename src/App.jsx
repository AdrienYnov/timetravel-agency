import { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Destinations from './components/Destinations';
import DestinationModal from './components/DestinationModal';
import Quiz from './components/Quiz';
import BookingForm from './components/BookingForm';
import Chatbot from './components/Chatbot';
import Footer from './components/Footer';

export default function App() {
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [bookingDestination, setBookingDestination] = useState(null);

  // Scroll animation observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Re-observe after state changes (new elements may appear)
  useEffect(() => {
    const timer = setTimeout(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
      );

      document.querySelectorAll('.animate-on-scroll:not(.visible)').forEach((el) => {
        observer.observe(el);
      });

      return () => observer.disconnect();
    }, 100);

    return () => clearTimeout(timer);
  }, [selectedDestination, bookingDestination]);

  const handleBookFromModal = useCallback((destination) => {
    setSelectedDestination(null);
    setBookingDestination(destination);
    setTimeout(() => {
      document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Destinations onSelectDestination={setSelectedDestination} />
        <Quiz />
        <BookingForm preselectedDestination={bookingDestination} />
      </main>
      <Footer />
      <Chatbot />

      {/* Destination Detail Modal */}
      {selectedDestination && (
        <DestinationModal
          destination={selectedDestination}
          onClose={() => setSelectedDestination(null)}
          onBook={handleBookFromModal}
        />
      )}
    </>
  );
}
