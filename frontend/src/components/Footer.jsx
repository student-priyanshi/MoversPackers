import { Package, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Package className="w-8 h-8 text-orange-600" />
              <span className="text-2xl font-bold">SwiftMove</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Professional moving and packing services you can trust. Making relocation stress-free since 1999.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['Home', 'Services', 'About', 'Process', 'Contact'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() =>
                      document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="text-gray-400 hover:text-orange-600 transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Services</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Residential Moving</li>
              <li>Commercial Moving</li>
              <li>Packing Services</li>
              <li>Long Distance Moving</li>
              <li>Storage Solutions</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Connect With Us</h3>
            <div className="flex space-x-4 mb-4">
              <a
                href="#"
                className="social-icon bg-gray-800 p-3 rounded-full hover:bg-orange-600 transition-all duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="social-icon bg-gray-800 p-3 rounded-full hover:bg-orange-600 transition-all duration-300"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="social-icon bg-gray-800 p-3 rounded-full hover:bg-orange-600 transition-all duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="social-icon bg-gray-800 p-3 rounded-full hover:bg-orange-600 transition-all duration-300"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
            <p className="text-gray-400 text-sm">
              Follow us for moving tips and special offers
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; {currentYear} SwiftMove. All rights reserved.</p>
        </div>
      </div>

      <style>{`
        .social-icon {
          transform-style: preserve-3d;
          transition: transform 0.3s;
        }

        .social-icon:hover {
          transform: translateZ(10px) rotateY(15deg);
        }
      `}</style>
    </footer>
  );
}
