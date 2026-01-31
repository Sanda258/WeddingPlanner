import { useState, useEffect } from 'react';
import { homepageAPI } from '../../utils/api.js';

const VisionMissionSection = () => {
  const [vision, setVision] = useState({ title: '', content: '' });
  const [mission, setMission] = useState({ title: '', content: '' });

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const [visionRes, missionRes] = await Promise.all([
          homepageAPI.getSection('vision'),
          homepageAPI.getSection('mission'),
        ]);
        setVision(visionRes.data.content);
        setMission(missionRes.data.content);
      } catch (error) {
        console.error('Error fetching content:', error);
      }
    };
    fetchContent();
  }, []);

  return (
    <section id="vision" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Vision */}
          <div className="card animate-on-scroll">
            <div className="h-1 w-20 bg-vintage-pink-400 mb-6 rounded-full"></div>
            <h2 className="text-3xl font-display text-vintage-sage-700 mb-4">
              {vision.title || 'Our Vision'}
            </h2>
            <p className="text-gray-600 leading-relaxed">
              {vision.content || 
                'To create unforgettable wedding experiences that reflect the unique love story of each couple. We believe every detail matters in crafting the perfect celebration of your forever.'}
            </p>
          </div>

          {/* Mission */}
          <div className="card animate-on-scroll" style={{ animationDelay: '0.2s' }}>
            <div className="h-1 w-20 bg-vintage-lavender-400 mb-6 rounded-full"></div>
            <h2 className="text-3xl font-display text-vintage-sage-700 mb-4">
              {mission.title || 'Our Mission'}
            </h2>
            <p className="text-gray-600 leading-relaxed">
              {mission.content ||
                'We are dedicated to providing exceptional wedding planning services with personalized attention to detail. Our goal is to turn your dreams into reality while ensuring a stress-free and joyful planning journey.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionMissionSection;
