import { useState, useEffect } from 'react';
import { eventsAPI } from '../utils/api.js';
import { FaPlus, FaEdit, FaTrash, FaStar } from 'react-icons/fa';

interface Event {
  _id: string;
  title: string;
  description: string;
  eventDate: string;
  images: { _id: string; filename: string; path: string }[];
  isFeatured: boolean;
  isPublished: boolean;
}

const AdminEvents = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await eventsAPI.getAllAdmin();
      setEvents(response.data.events);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this event and all its images?')) return;

    try {
      await eventsAPI.delete(id);
      await fetchEvents();
    } catch (error) {
      console.error('Error deleting event:', error);
      alert('Failed to delete event');
    }
  };

  const getImageUrl = (path: string) => {
    return `http://localhost:5000${path}`;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-vintage-pink-400"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-display text-vintage-sage-700">Event Management</h2>
        <button onClick={() => alert('Event form coming soon!')} className="btn-primary flex items-center gap-2">
          <FaPlus /> Add Event
        </button>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.length === 0 ? (
          <div className="col-span-full text-center py-12 text-gray-500">
            <p>No events yet. Click "Add Event" to get started.</p>
          </div>
        ) : (
          events.map((event) => (
            <div key={event._id} className="card p-0 overflow-hidden">
              {/* Event Image */}
              {event.images.length > 0 && (
                <div className="h-48 overflow-hidden">
                  <img
                    src={getImageUrl(event.images[0].path)}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="p-6">
                {/* Badges */}
                <div className="flex gap-2 mb-3">
                  {event.isFeatured && (
                    <span className="px-2 py-1 bg-vintage-pink-100 text-vintage-pink-600 rounded-full text-xs flex items-center gap-1">
                      <FaStar /> Featured
                    </span>
                  )}
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${
                      event.isPublished
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {event.isPublished ? 'Published' : 'Draft'}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-xl font-serif text-vintage-sage-700 mb-2">{event.title}</h3>
                <p className="text-sm text-gray-600 mb-2">
                  {new Date(event.eventDate).toLocaleDateString()}
                </p>
                <p className="text-gray-600 text-sm line-clamp-2 mb-4">{event.description}</p>
                <p className="text-xs text-gray-500 mb-4">{event.images.length} image(s)</p>

                {/* Actions */}
                <div className="flex gap-2">
                  <button
                    onClick={() => alert('Edit form coming soon!')}
                    className="flex-1 btn-secondary text-sm flex items-center justify-center gap-2"
                  >
                    <FaEdit /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(event._id)}
                    className="px-4 py-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminEvents;
