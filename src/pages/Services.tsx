import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight, Car, Shield, Sparkles, SprayCan, Truck } from 'lucide-react';
import { SERVICES } from '../constants';

const Services = () => {
  const serviceDetails = [
    {
      id: 'interior',
      name: 'Interior Detailing',
      icon: <Sparkles size={32} />,
      features: [
        'Deep vacuum and extraction',
        'Leather cleaning and conditioning',
        'Dashboard and console detail',
        'Window cleaning interior',
        'Odor elimination',
        'Steam cleaning',
      ],
    },
    {
      id: 'exterior',
      name: 'Exterior Detailing',
      icon: <SprayCan size={32} />,
      features: [
        'Hand wash and dry',
        'Clay bar treatment',
        'Machine polish',
        'Tire and wheel detail',
        'Trim restoration',
        'Glass treatment',
      ],
    },
    {
      id: 'full-detail',
      name: 'Full Detail Packages',
      icon: <Car size={32} />,
      features: [
        'Bronze Package (basic)',
        'Silver Package (standard)',
        'Gold Package (premium)',
        'Platinum Package (ultimate)',
        'Full interior & exterior care',
      ],
    },
    {
      id: 'ceramic-coating',
      name: 'Ceramic Coating',
      icon: <Shield size={32} />,
      features: [
        'Long-term paint protection',
        'Hydrophobic properties',
        'UV and chemical resistance',
        'Enhanced gloss and depth',
        'Maintenance requirements guide',
      ],
    },
    {
      id: 'paint-correction',
      name: 'Paint Correction',
      icon: <Sparkles size={32} />,
      features: [
        'Swirl removal',
        'Scratch repair',
        'Oxidation treatment',
        'Multi-stage correction options',
        'Paint depth measurement',
      ],
    },
    {
      id: 'fleet',
      name: 'Fleet Services',
      icon: <Truck size={32} />,
      features: [
        'Business fleet pricing',
        'Scheduled maintenance plans',
        'Volume discounts',
        'Custom corporate packages',
        'Priority scheduling',
      ],
    },
  ];

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="bg-navy py-20 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy to-charcoal opacity-90" />
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-extrabold mb-6">Our Detailing Services</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Professional mobile detailing that comes to you. We offer a wide range of services to keep your vehicle in pristine condition.
          </p>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-24 bg-light">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {serviceDetails.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 flex flex-col"
              >
                <div className="p-10 flex-grow">
                  <div className="w-16 h-16 bg-navy text-yellow rounded-2xl flex items-center justify-center mb-8 shadow-lg">
                    {service.icon}
                  </div>
                  <h2 className="text-3xl font-display font-bold mb-6">{service.name}</h2>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                    {service.features.map((feature, j) => (
                      <li key={j} className="flex items-start space-x-3 text-gray-600">
                        <CheckCircle2 size={18} className="text-yellow mt-1 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-8 bg-gray-50 border-t border-gray-100">
                  <Link
                    to="/contact"
                    className="bg-navy text-white px-8 py-4 rounded-full font-bold w-full inline-block text-center hover:bg-yellow hover:text-navy transition-all"
                  >
                    Get Quote for This Service
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto bg-navy rounded-3xl p-12 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-yellow/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <h2 className="text-4xl font-display font-extrabold mb-6 relative z-10">Not Sure Which Service You Need?</h2>
            <p className="text-gray-300 text-lg mb-10 relative z-10">
              Our experts are here to help. Contact us for a free consultation and we'll recommend the best package for your vehicle.
            </p>
            <Link
              to="/contact"
              className="bg-yellow text-navy px-12 py-5 rounded-full font-bold text-xl hover:bg-white transition-all transform hover:scale-105 inline-block relative z-10"
            >
              Get a Custom Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
