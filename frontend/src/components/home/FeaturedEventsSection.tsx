import { useState, useEffect } from 'react';
import { eventsAPI } from '../../utils/api.js';

interface Event {
  _id: string;
  title: string;
  description: string;
  eventDate: string;
  images: { filename: string; path: string }[];
}

const FeaturedEventsSection = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await eventsAPI.getFeatured();
        setEvents(response.data.events);
      } catch (error) {
        console.error('Error fetching events:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  const getImageUrl = (path: string) => {
    return `http://localhost:5000${path}`;
  };

  if (loading) {
    return (
      <section id="events" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-vintage-pink-400 mx-auto"></div>
          </div>
        </div>
      </section>
    );
  }

  if (events.length === 0) {
    return null;
  }

  return (
    <section id="events" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">Featured Celebrations</h2>
          <p className="section-subtitle">
            A glimpse into the beautiful moments we've had the honor to create
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <div
              key={event._id}
              className="card overflow-hidden p-0 animate-on-scroll"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              {event.images.length > 0 && (
                <div className="h-64 overflow-hidden">
                  <img
                    src={getImageUrl(event.images[0].path)}
                    alt={event.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
              )}

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-serif text-vintage-sage-700 mb-2">
                  {event.title}
                </h3>
                <p className="text-sm text-vintage-pink-500 mb-3">
                  {new Date(event.eventDate).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
                <p className="text-gray-600 line-clamp-3">{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedEventsSection;
