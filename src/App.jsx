import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';
import VideoModal from './components/VideoModal';
import Toast from './components/Toast';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalVideoUrl, setModalVideoUrl] = useState('');
  const [showToast, setShowToast] = useState(false);

  // Active link scroll highlight hook
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section');
      let current = 'home';
      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 180) {
          current = section.getAttribute('id') || 'home';
        }
      });
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll Reveal intersection observer
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    reveals.forEach((reveal) => {
      revealObserver.observe(reveal);
    });

    return () => {
      reveals.forEach((reveal) => {
        revealObserver.unobserve(reveal);
      });
    };
  }, []);

  const handlePlayClick = (url) => {
    setModalVideoUrl(url);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setModalVideoUrl('');
  };

  const handleFormSubmitSuccess = () => {
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 4000);
  };

  return (
    <>
      <Header activeSection={activeSection} />
      <main>
        <Hero />
        <Portfolio onPlayClick={handlePlayClick} />
        <Contact onSubmitSuccess={handleFormSubmitSuccess} />
      </main>
      <Footer />

      {/* Modals & Toast */}
      <VideoModal isOpen={modalOpen} videoUrl={modalVideoUrl} onClose={handleCloseModal} />
      <Toast show={showToast} />
    </>
  );
}
