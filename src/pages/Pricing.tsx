import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Check, Phone, Plus, Minus } from 'lucide-react';
import { PACKAGES } from '../constants';
import { cn } from '../lib/utils';

const Pricing = () => {
  const addOns = [
    { name: 'Pet Hair Removal', price: '$50+' },
    { name: 'Engine Bay Cleaning', price: '$75+' },
    { name: 'Headlight Restoration', price: '$100+' },
    { name: 'Ceramic Coating Upgrade', price: '$200+' },
    { name: 'Odor Elimination', price: '$75+' },
    { name: 'Fabric Protection', price: '$50+' },
  ];

  const faqs = [
    { q: 'What affects the final price?', a: 'Prices vary based on vehicle size (Sedan, SUV, Truck) and the overall condition of the vehicle. Heavy soiling or pet hair may incur additional charges.' },
    { q: 'Do you offer discounts for multiple vehicles?', a: 'Yes! We offer multi-car discounts for households and special rates for recurring maintenance plans.' },
    { q: 'What payment methods do you accept?', a: 'We accept all major credit cards, Apple Pay, Google Pay, and cash.' },
    { q: 'What is your cancellation policy?', a: 'We require 24 hours notice for cancellations. Cancellations within 24 hours may be subject to a small rescheduling fee.' },
  ];

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="bg-navy py-20 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy to-charcoal opacity-90" />
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-extrabold mb-6">Transparent Pricing</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            No surprises, just premium results. Choose the package that fits your needs and vehicle size.
          </p>
        </div>
      </section>

      {/* Pricing Tables */}
      <section className="py-24 bg-light">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {PACKAGES.map((pkg, i) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={cn(
                  "bg-white rounded-3xl shadow-xl overflow-hidden border-2 flex flex-col relative",
                  pkg.isPopular ? "border-yellow scale-105 z-10" : "border-transparent"
                )}
              >
                {pkg.isPopular && (
                  <div className="bg-yellow text-navy font-bold text-sm uppercase tracking-widest py-2 text-center">
                    Most Popular
                  </div>
                )}
                <div className="p-10 flex-grow">
                  <h3 className="text-2xl font-display font-bold mb-2">{pkg.name}</h3>
                  <div className="flex items-baseline mb-6">
                    <span className="text-5xl font-display font-extrabold text-navy">{pkg.price}</span>
                    <span className="text-gray-500 ml-2">starting at</span>
                  </div>
                  <p className="text-gray-600 mb-8">{pkg.description}</p>
                  <ul className="space-y-4 mb-10">
                    {pkg.features.map((feature, j) => (
                      <li key={j} className="flex items-center space-x-3 text-gray-700">
                        <Check size={20} className="text-yellow shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-8 bg-gray-50 border-t border-gray-100">
                  <Link
                    to="/contact"
                    className={cn(
                      "w-full py-4 rounded-full font-bold text-center inline-block transition-all",
                      pkg.isPopular ? "bg-yellow text-navy hover:bg-navy hover:text-white" : "bg-navy text-white hover:bg-yellow hover:text-navy"
                    )}
                  >
                    Select Package
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center text-gray-500">
            <p>* Prices vary by vehicle size: Sedan, SUV/Truck, Large SUV/Van</p>
          </div>
        </div>
      </section>

      {/* Add-Ons */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-extrabold mb-4">Service Add-Ons</h2>
            <p className="text-gray-600">Customize your detail with these additional services.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {addOns.map((addon, i) => (
              <div key={i} className="flex items-center justify-between p-6 bg-light rounded-2xl border border-gray-100 hover:border-yellow transition-colors group">
                <span className="font-bold text-lg group-hover:text-navy">{addon.name}</span>
                <span className="text-navy font-display font-extrabold">{addon.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-24 bg-light">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-extrabold mb-4">Pricing FAQ</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100">
                <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                  <h4 className="font-bold text-lg">{faq.q}</h4>
                  <span className="text-yellow group-open:rotate-180 transition-transform">
                    <Plus size={24} className="group-open:hidden" />
                    <Minus size={24} className="hidden group-open:block" />
                  </span>
                </summary>
                <div className="p-6 pt-0 text-gray-600 leading-relaxed border-t border-gray-50">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-navy text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-display font-extrabold mb-8">Need a Custom Quote?</h2>
          <p className="text-gray-300 text-xl mb-12 max-w-2xl mx-auto">Have a unique vehicle or specific requirements? We're happy to provide a tailored quote.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link
              to="/contact"
              className="bg-yellow text-navy px-12 py-5 rounded-full font-bold text-xl hover:bg-white transition-all transform hover:scale-105 shadow-2xl w-full sm:w-auto"
            >
              Request Custom Quote
            </Link>
            <a
              href="tel:5551234567"
              className="flex items-center justify-center space-x-3 text-white font-bold text-xl hover:text-yellow transition-colors"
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

export default Pricing;
