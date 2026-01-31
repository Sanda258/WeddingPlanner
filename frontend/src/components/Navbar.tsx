import { Link } from 'react-router-dom';
import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white/95 backdrop-blur-sm shadow-soft sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <span className="text-2xl md:text-3xl font-display text-vintage-pink-500">
              Elegant Weddings
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-vintage-sage-700 hover:text-vintage-pink-500 transition-colors">
              Home
            </a>
            <a href="#vision" className="text-vintage-sage-700 hover:text-vintage-pink-500 transition-colors">
              About
            </a>
            <a href="#services" className="text-vintage-sage-700 hover:text-vintage-pink-500 transition-colors">
              Services
            </a>
            <a href="#events" className="text-vintage-sage-700 hover:text-vintage-pink-500 transition-colors">
              Events
            </a>
            <a href="#vendors" className="text-vintage-sage-700 hover:text-vintage-pink-500 transition-colors">
              Vendors
            </a>
            <a href="#contact" className="text-vintage-sage-700 hover:text-vintage-pink-500 transition-colors">
              Contact
            </a>
            <Link to="/admin/login" className="btn-primary text-sm">
              Admin
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-vintage-sage-700 focus:outline-none"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-vintage-cream-200">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <a
              href="#home"
              className="block px-3 py-2 text-vintage-sage-700 hover:bg-vintage-cream-100 rounded-md"
              onClick={() => setIsOpen(false)}
            >
              Home
            </a>
            <a
              href="#vision"
              className="block px-3 py-2 text-vintage-sage-700 hover:bg-vintage-cream-100 rounded-md"
              onClick={() => setIsOpen(false)}
            >
              About
            </a>
            <a
              href="#services"
              className="block px-3 py-2 text-vintage-sage-700 hover:bg-vintage-cream-100 rounded-md"
              onClick={() => setIsOpen(false)}
            >
              Services
            </a>
            <a
              href="#events"
              className="block px-3 py-2 text-vintage-sage-700 hover:bg-vintage-cream-100 rounded-md"
              onClick={() => setIsOpen(false)}
            >
              Events
            </a>
            <a
              href="#vendors"
              className="block px-3 py-2 text-vintage-sage-700 hover:bg-vintage-cream-100 rounded-md"
              onClick={() => setIsOpen(false)}
            >
              Vendors
            </a>
            <a
              href="#contact"
              className="block px-3 py-2 text-vintage-sage-700 hover:bg-vintage-cream-100 rounded-md"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </a>
            <Link
              to="/admin/login"
              className="block px-3 py-2 text-vintage-pink-500 hover:bg-vintage-cream-100 rounded-md font-medium"
              onClick={() => setIsOpen(false)}
            >
              Admin Login
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
