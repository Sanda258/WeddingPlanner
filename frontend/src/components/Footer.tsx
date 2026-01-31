import { FaInstagram, FaFacebook, FaWhatsapp, FaHeart } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-vintage-sage-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-2xl font-display mb-4">Elegant Weddings</h3>
            <p className="text-vintage-sage-100 text-sm">
              Creating timeless memories with elegance and grace. Your dream wedding, perfectly planned.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#home" className="text-vintage-sage-100 hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#vision" className="text-vintage-sage-100 hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="text-vintage-sage-100 hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#events" className="text-vintage-sage-100 hover:text-white transition-colors">
                  Past Events
                </a>
              </li>
              <li>
                <a href="#contact" className="text-vintage-sage-100 hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-vintage-sage-600 p-3 rounded-full hover:bg-vintage-pink-400 transition-colors"
                aria-label="Instagram"
              >
                <FaInstagram className="text-xl" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-vintage-sage-600 p-3 rounded-full hover:bg-vintage-pink-400 transition-colors"
                aria-label="Facebook"
              >
                <FaFacebook className="text-xl" />
              </a>
              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-vintage-sage-600 p-3 rounded-full hover:bg-vintage-pink-400 transition-colors"
                aria-label="WhatsApp"
              >
                <FaWhatsapp className="text-xl" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-vintage-sage-600 text-center">
          <p className="text-vintage-sage-200 text-sm flex items-center justify-center gap-2">
            © {currentYear} Elegant Weddings. Made with <FaHeart className="text-vintage-pink-400" /> for your special day.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
