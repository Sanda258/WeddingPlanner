import { useState, useEffect } from 'react';
import { eventsAPI, vendorsAPI } from '../utils/api.js';
import { FaCalendarAlt, FaUsers, FaStar } from 'react-icons/fa';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalEvents: 0,
    featuredEvents: 0,
    totalVendors: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [eventsRes, vendorsRes] = await Promise.all([
          eventsAPI.getAllAdmin(),
          vendorsAPI.getAllAdmin(),
        ]);

        const events = eventsRes.data.events;
        setStats({
          totalEvents: events.length,
          featuredEvents: events.filter((e: any) => e.isFeatured).length,
          totalVendors: vendorsRes.data.count,
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    {
      icon: <FaCalendarAlt />,
      label: 'Total Events',
      value: stats.totalEvents,
      color: 'vintage-pink',
    },
    {
      icon: <FaStar />,
      label: 'Featured Events',
      value: stats.featuredEvents,
      color: 'vintage-lavender',
    },
    {
      icon: <FaUsers />,
      label: 'Total Vendors',
      value: stats.totalVendors,
      color: 'vintage-sage',
    },
  ];

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-vintage-pink-400"></div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-3xl font-display text-vintage-sage-700 mb-8">Dashboard</h2>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {statCards.map((stat, index) => (
          <div key={index} className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-vintage-sage-700">{stat.value}</p>
              </div>
              <div className={`text-4xl text-${stat.color}-400`}>{stat.icon}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h3 className="text-xl font-serif text-vintage-sage-700 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <a href="/admin/events" className="btn-primary text-center">
            Manage Events
          </a>
          <a href="/admin/vendors" className="btn-secondary text-center">
            Manage Vendors
          </a>
          <a href="/admin/content" className="btn-outline text-center">
            Edit Content
          </a>
          <a href="/" target="_blank" rel="noopener noreferrer" className="btn-outline text-center">
            View Website
          </a>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
