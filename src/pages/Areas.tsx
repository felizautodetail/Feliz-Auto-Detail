import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, ArrowRight } from 'lucide-react';
import { SERVICE_AREAS } from '../constants';

const Areas = () => {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="bg-navy py-20 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy to-charcoal opacity-90" />
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-extrabold mb-6">Service Areas</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            We bring the shine to you across San Francisco and the entire Bay Area.
          </p>
        </div>
      </section>

      {/* Map & List */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-4xl font-display font-extrabold mb-8">Where We Work</h2>
              <p className="text-gray-600 text-lg mb-12 leading-relaxed">
                Feliz Auto Detail is a 100% mobile service. We come to your home, office, or any location that's convenient for you. Our service radius covers most of the San Francisco Bay Area.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
                <div className="bg-light p-8 rounded-3xl border border-gray-100">
                  <h3 className="text-xl font-bold mb-6 flex items-center">
                    <MapPin className="text-yellow mr-2" /> San Francisco
                  </h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>Downtown / Financial District</li>
                    <li>The Presidio / Richmond</li>
                    <li>Sunset / Parkside</li>
                    <li>Mission / Noe Valley</li>
                    <li>Marina / Pacific Heights</li>
                  </ul>
                </div>
                <div className="bg-light p-8 rounded-3xl border border-gray-100">
                  <h3 className="text-xl font-bold mb-6 flex items-center">
                    <MapPin className="text-yellow mr-2" /> Bay Area
                  </h3>
                  <ul className="space-y-3 text-gray-600">
                    <li>Oakland & Berkeley</li>
                    <li>San Mateo & Palo Alto</li>
                    <li>Walnut Creek & Concord</li>
                    <li>San Rafael & Marin County</li>
                    <li>South San Francisco</li>
                  </ul>
                </div>
              </div>

              <div className="bg-navy text-white p-8 rounded-3xl shadow-xl">
                <h3 className="text-xl font-bold mb-4">Don't See Your City?</h3>
                <p className="text-gray-300 mb-6">We're constantly expanding our service area. Contact us to see if we can make it to your location!</p>
                <Link to="/contact" className="text-yellow font-bold flex items-center hover:text-white transition-colors">
                  Check Availability <ArrowRight className="ml-2" size={18} />
                </Link>
              </div>
            </div>

            <div className="lg:w-1/2">
              <div className="bg-gray-200 rounded-3xl overflow-hidden shadow-2xl h-[600px] relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="text-gray-500 font-medium">Interactive Map Placeholder</p>
                </div>
                <img
                  src="https://picsum.photos/seed/full-map/800/1200"
                  alt="Service Area Map"
                  className="w-full h-full object-cover opacity-60"
                  referrerPolicy="no-referrer"
                />
                {/* Simulated Pins */}
                <div className="absolute top-1/4 left-1/3 animate-bounce">
                  <MapPin size={40} className="text-navy fill-yellow" />
                </div>
                <div className="absolute top-1/2 left-1/2 animate-bounce delay-100">
                  <MapPin size={40} className="text-navy fill-yellow" />
                </div>
                <div className="absolute bottom-1/3 right-1/4 animate-bounce delay-200">
                  <MapPin size={40} className="text-navy fill-yellow" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-light text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-display font-extrabold mb-8">Ready to Schedule?</h2>
          <p className="text-gray-600 text-xl mb-12 max-w-2xl mx-auto">We're just a call or click away. Get your free quote and book your detail today.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link
              to="/contact"
              className="bg-yellow text-navy px-12 py-5 rounded-full font-bold text-xl hover:bg-navy hover:text-white transition-all transform hover:scale-105 shadow-2xl w-full sm:w-auto"
            >
              Request My Free Quote
            </Link>
            <a
              href="tel:5551234567"
              className="flex items-center justify-center space-x-3 text-navy font-bold text-xl hover:text-yellow transition-colors"
            >
              <Phone size={24} />
              <span>(555) 123-4567</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Areas;
