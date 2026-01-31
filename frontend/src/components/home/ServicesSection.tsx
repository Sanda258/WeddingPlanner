import { FaCalendarCheck, FaPalette, FaUsers, FaCamera, FaUtensils, FaMusic } from 'react-icons/fa';

const ServicesSection = () => {
  const services = [
    {
      icon: <FaCalendarCheck />,
      title: 'Full Planning',
      description: 'Complete wedding planning from start to finish, handling every detail of your special day.',
    },
    {
      icon: <FaPalette />,
      title: 'Design & Styling',
      description: 'Creative design concepts and styling that bring your vision to life with elegance.',
    },
    {
      icon: <FaUsers />,
      title: 'Vendor Coordination',
      description: 'Access to our network of trusted vendors and seamless coordination throughout.',
    },
    {
      icon: <FaCamera />,
      title: 'Photography & Video',
      description: 'Professional documentation of your day with our carefully selected photographers.',
    },
    {
      icon: <FaUtensils />,
      title: 'Catering Services',
      description: 'Exquisite culinary experiences tailored to your preferences and dietary needs.',
    },
    {
      icon: <FaMusic />,
      title: 'Entertainment',
      description: 'Curated entertainment options from live music to DJs for the perfect ambiance.',
    },
  ];

  return (
    <section id="services" className="py-20 bg-vintage-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Comprehensive wedding planning services tailored to your unique vision
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="card text-center hover:transform hover:scale-105 transition-all duration-300 animate-on-scroll"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-5xl text-vintage-pink-400 mb-4 flex justify-center">
                {service.icon}
              </div>
              <h3 className="text-xl font-serif text-vintage-sage-700 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
