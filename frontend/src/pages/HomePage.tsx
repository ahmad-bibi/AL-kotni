// src/pages/HomePage.tsx
import { useState, useEffect } from 'react';
import LoadingScreen from '../components/LoadingScreen';
import BackToTop from '../components/BackToTop';
import HeroSection from '../sections/HeroSection';
import AboutSection from '../sections/AboutSection';
import CollectionSection from '../sections/CollectionSection';
import TestimonialsSection from '../sections/TestimonialsSection';
import SpecialOffersSection from '../sections/SpecialOffersSection';
import GallerySection from '../sections/GallerySection';
import ContactSection from '../sections/ContactSection';

export default function HomePage() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <>
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
      <div style={{ opacity: loaded ? 1 : 0, transition: 'opacity 300ms ease' }}>

        <main>
          <HeroSection />
          <AboutSection />
          <CollectionSection />
          <TestimonialsSection />
          <SpecialOffersSection />
          <GallerySection />
          <ContactSection />
        </main>

        <BackToTop />
      </div>
    </>
  );
}