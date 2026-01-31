import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.js';
import { FaHome, FaCalendarAlt, FaUsers, FaEdit, FaSignOutAlt } from 'react-icons/fa';

const AdminLayout = () => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const navLinks = [
    { to: '/admin/dashboard', icon: <FaHome />, label: 'Dashboard' },
    { to: '/admin/events', icon: <FaCalendarAlt />, label: 'Events' },
    { to: '/admin/vendors', icon: <FaUsers />, label: 'Vendors' },
    { to: '/admin/content', icon: <FaEdit />, label: 'Content' },
  ];

  return (
    <div className="min-h-screen bg-vintage-cream-50">
      {/* Top Header */}
      <header className="bg-white shadow-soft sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-display text-vintage-pink-500">
              Admin Panel
            </h1>
            <div className="flex items-center space-x-4">
              <span className="text-gray-600">Welcome, {admin?.name}</span>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 px-4 py-2 text-vintage-sage-700 hover:text-vintage-pink-500 transition-colors"
              >
                <FaSignOutAlt />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white min-h-[calc(100vh-4rem)] shadow-soft">
          <nav className="p-4">
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                        isActive
                          ? 'bg-vintage-pink-100 text-vintage-pink-600'
                          : 'text-gray-700 hover:bg-vintage-cream-100'
                      }`
                    }
                  >
                    <span className="text-xl">{link.icon}</span>
                    <span className="font-medium">{link.label}</span>
                  </NavLink>
                </li>
              ))}
              <li className="pt-4 border-t border-vintage-cream-200">
                <a
                  href="/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-vintage-cream-100 transition-colors"
                >
                  <FaHome className="text-xl" />
                  <span className="font-medium">View Site</span>
                </a>
              </li>
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
