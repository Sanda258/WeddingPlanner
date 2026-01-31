import { useState, useEffect } from 'react';
import { homepageAPI } from '../../utils/api.js';

const HeroSection = () => {
  const [content, setContent] = useState({ title: '', content: '' });

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const response = await homepageAPI.getSection('hero');
        setContent(response.data.content);
      } catch (error) {
        console.error('Error fetching hero content:', error);
      }
    };
    fetchContent();
  }, []);

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-vintage-pink-50 via-vintage-cream-50 to-vintage-lavender-50"></div>
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-vintage-pink-200 rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-vintage-lavender-200 rounded-full opacity-20 blur-3xl"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in-up">
        <h1 className="text-5xl md:text-7xl font-display text-vintage-sage-700 mb-6">
          {content.title || 'Creating Timeless Memories'}
        </h1>
        <p className="text-xl md:text-2xl text-vintage-sage-600 mb-8 font-light">
          {content.content || 'Your dream wedding, perfectly planned with elegance and grace'}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#contact" className="btn-primary text-lg">
            Get Started
          </a>
          <a href="#events" className="btn-outline text-lg">
            View Our Work
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-vintage-sage-600"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
