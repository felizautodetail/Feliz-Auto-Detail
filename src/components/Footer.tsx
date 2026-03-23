import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, Clock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-charcoal text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-block mb-6">
              <div className="text-white font-display font-extrabold text-2xl tracking-tighter">
                FELIZ <span className="text-yellow italic font-normal font-sans">Auto Detail</span>
              </div>
            </Link>
            <p className="text-gray-400 mb-6 max-w-xs">
              Experience the FELIZ difference with our premium mobile detailing services. We bring the shine to your doorstep.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-white hover:text-yellow transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-white hover:text-yellow transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-white hover:text-yellow transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/services" className="text-gray-400 hover:text-yellow transition-colors">Services</Link></li>
              <li><Link to="/pricing" className="text-gray-400 hover:text-yellow transition-colors">Pricing</Link></li>
              <li><Link to="/gallery" className="text-gray-400 hover:text-yellow transition-colors">Gallery</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-yellow transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-yellow transition-colors">Free Quote</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6">Our Services</h4>
            <ul className="space-y-4">
              <li><Link to="/services" className="text-gray-400 hover:text-yellow transition-colors">Interior Detailing</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-yellow transition-colors">Exterior Detailing</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-yellow transition-colors">Ceramic Coating</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-yellow transition-colors">Paint Correction</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-yellow transition-colors">Fleet Services</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <Phone size={18} className="text-yellow mt-1 shrink-0" />
                <a href="tel:5551234567" className="text-gray-400 hover:text-yellow transition-colors">(555) 123-4567</a>
              </li>
              <li className="flex items-start space-x-3">
                <Mail size={18} className="text-yellow mt-1 shrink-0" />
                <a href="mailto:info@felizautodetail.com" className="text-gray-400 hover:text-yellow transition-colors">info@felizautodetail.com</a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-yellow mt-1 shrink-0" />
                <span className="text-gray-400">Serving San Francisco & Bay Area</span>
              </li>
              <li className="flex items-start space-x-3">
                <Clock size={18} className="text-yellow mt-1 shrink-0" />
                <span className="text-gray-400">Mon-Sat: 8am - 6pm</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Feliz Auto Detail. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="hover:text-yellow transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-yellow transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
