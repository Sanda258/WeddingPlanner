import { useState, useEffect } from 'react';
import { FaInstagram, FaFacebook, FaWhatsapp } from 'react-icons/fa';
import { homepageAPI } from '../../utils/api.js';

const ContactSection = () => {
  const [content, setContent] = useState({
    title: 'Get In Touch',
    content: "Let's start planning your special day together",
    additionalData: {
      instagram: '',
      facebook: '',
      whatsapp: '',
    },
  });

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const response = await homepageAPI.getSection('contact');
        setContent(response.data.content);
      } catch (error) {
        console.error('Error fetching contact content:', error);
      }
    };
    fetchContent();
  }, []);

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-vintage-pink-50 to-vintage-lavender-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="section-title">{content.title}</h2>
        <p className="text-xl text-gray-600 mb-12">{content.content}</p>

        <div className="flex justify-center space-x-8 mb-12">
          {content.additionalData?.instagram && (
            <a
              href={content.additionalData.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <div className="bg-white p-6 rounded-full shadow-soft group-hover:shadow-soft-lg transition-all duration-300 group-hover:scale-110">
                <FaInstagram className="text-4xl text-vintage-pink-400 group-hover:text-vintage-pink-500" />
              </div>
              <p className="mt-3 text-sm text-gray-600">Instagram</p>
            </a>
          )}

          {content.additionalData?.facebook && (
            <a
              href={content.additionalData.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <div className="bg-white p-6 rounded-full shadow-soft group-hover:shadow-soft-lg transition-all duration-300 group-hover:scale-110">
                <FaFacebook className="text-4xl text-vintage-lavender-400 group-hover:text-vintage-lavender-500" />
              </div>
              <p className="mt-3 text-sm text-gray-600">Facebook</p>
            </a>
          )}

          {content.additionalData?.whatsapp && (
            <a
              href={`https://wa.me/${content.additionalData.whatsapp.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <div className="bg-white p-6 rounded-full shadow-soft group-hover:shadow-soft-lg transition-all duration-300 group-hover:scale-110">
                <FaWhatsapp className="text-4xl text-vintage-sage-400 group-hover:text-vintage-sage-500" />
              </div>
              <p className="mt-3 text-sm text-gray-600">WhatsApp</p>
            </a>
          )}
        </div>

        <div className="card">
          <p className="text-gray-700 leading-relaxed">
            Ready to start planning your dream wedding? Reach out to us through any of our social
            channels. We'd love to hear your story and help make your special day unforgettable.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
