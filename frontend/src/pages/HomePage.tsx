import { useEffect } from 'react';
import Navbar from '../components/Navbar.js';
import Footer from '../components/Footer.js';
import HeroSection from '../components/home/HeroSection.js';
import VisionMissionSection from '../components/home/VisionMissionSection.js';
import ServicesSection from '../components/home/ServicesSection.js';
import FeaturedEventsSection from '../components/home/FeaturedEventsSection.js';
import VendorsSection from '../components/home/VendorsSection.js';
import ContactSection from '../components/home/ContactSection.js';

const HomePage = () => {
  useEffect(() => {
    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <VisionMissionSection />
        <ServicesSection />
        <FeaturedEventsSection />
        <VendorsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
