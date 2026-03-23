import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, Clock, Instagram, Facebook, Twitter, Star, Shield, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="bg-navy py-20 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy to-charcoal opacity-90" />
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-extrabold mb-6">Get Your Free Quote</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            No obligation. Fast response. Experience the FELIZ difference today.
          </p>
        </div>
      </section>

      <section className="py-24 bg-light">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16 max-w-6xl mx-auto">
            {/* Quote Form */}
            <div className="lg:w-2/3">
              <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-gray-100">
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
                      <CheckCircle2 size={48} />
                    </div>
                    <h2 className="text-3xl font-display font-bold mb-4">Quote Request Received!</h2>
                    <p className="text-gray-600 text-lg mb-8">
                      Thank you for choosing Feliz Auto Detail. We've received your request and will get back to you with a custom quote within 2 hours.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="bg-navy text-white px-8 py-3 rounded-full font-bold hover:bg-yellow hover:text-navy transition-all"
                    >
                      Send Another Request
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Full Name *</label>
                        <input
                          required
                          type="text"
                          className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-yellow focus:ring-2 focus:ring-yellow/20 outline-none transition-all"
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number *</label>
                        <input
                          required
                          type="tel"
                          className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-yellow focus:ring-2 focus:ring-yellow/20 outline-none transition-all"
                          placeholder="(555) 123-4567"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Email Address *</label>
                        <input
                          required
                          type="email"
                          className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-yellow focus:ring-2 focus:ring-yellow/20 outline-none transition-all"
                          placeholder="john@example.com"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Vehicle Year/Make/Model *</label>
                        <input
                          required
                          type="text"
                          className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-yellow focus:ring-2 focus:ring-yellow/20 outline-none transition-all"
                          placeholder="2022 Porsche 911"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Vehicle Condition</label>
                        <select className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-yellow focus:ring-2 focus:ring-yellow/20 outline-none transition-all appearance-none bg-white">
                          <option>Light (Regular Maintenance)</option>
                          <option>Moderate (Needs Attention)</option>
                          <option>Heavy (Deep Clean Needed)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Service Interested In</label>
                        <select className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-yellow focus:ring-2 focus:ring-yellow/20 outline-none transition-all appearance-none bg-white">
                          <option>Full Detail Package</option>
                          <option>Interior Only</option>
                          <option>Exterior Only</option>
                          <option>Ceramic Coating</option>
                          <option>Paint Correction</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Preferred Date</label>
                        <input
                          type="date"
                          className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-yellow focus:ring-2 focus:ring-yellow/20 outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Address / Zip Code *</label>
                        <input
                          required
                          type="text"
                          className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-yellow focus:ring-2 focus:ring-yellow/20 outline-none transition-all"
                          placeholder="123 Main St, San Francisco"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Additional Notes</label>
                      <textarea
                        rows={4}
                        className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:border-yellow focus:ring-2 focus:ring-yellow/20 outline-none transition-all"
                        placeholder="Tell us about any specific areas of concern..."
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-yellow text-navy py-5 rounded-2xl font-display font-extrabold text-xl shadow-xl hover:bg-navy hover:text-white transition-all transform hover:scale-[1.02]"
                    >
                      Request My Free Quote
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Contact Info */}
            <div className="lg:w-1/3 space-y-8">
              <div className="bg-navy text-white p-10 rounded-3xl shadow-xl">
                <h3 className="text-2xl font-display font-bold mb-8">Contact Information</h3>
                <div className="space-y-6">
                  <a href="tel:5551234567" className="flex items-center space-x-4 group">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-yellow group-hover:text-navy transition-colors">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Call or Text</p>
                      <p className="font-bold text-lg">(555) 123-4567</p>
                    </div>
                  </a>
                  <a href="mailto:info@felizautodetail.com" className="flex items-center space-x-4 group">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center group-hover:bg-yellow group-hover:text-navy transition-colors">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Email Us</p>
                      <p className="font-bold">info@felizautodetail.com</p>
                    </div>
                  </a>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                      <Clock size={24} />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Business Hours</p>
                      <p className="font-bold">Mon-Sat: 8am - 6pm</p>
                    </div>
                  </div>
                </div>

                <div className="mt-12 pt-12 border-t border-white/10">
                  <h4 className="font-bold mb-6">Follow Us</h4>
                  <div className="flex space-x-4">
                    <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-yellow hover:text-navy transition-all"><Instagram size={20} /></a>
                    <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-yellow hover:text-navy transition-all"><Facebook size={20} /></a>
                    <a href="#" className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-yellow hover:text-navy transition-all"><Twitter size={20} /></a>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
                <div className="flex items-center space-x-2 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="text-yellow fill-yellow" size={20} />)}
                </div>
                <p className="text-gray-600 italic mb-4">"The easiest detailing experience I've ever had. They came to my driveway and my car looks showroom ready!"</p>
                <p className="font-bold text-navy">- James T., San Francisco</p>
              </div>

              <div className="flex flex-col space-y-4">
                <div className="flex items-center space-x-3 text-navy font-bold">
                  <Shield className="text-yellow" />
                  <span>Fully Insured & Bonded</span>
                </div>
                <div className="flex items-center space-x-3 text-navy font-bold">
                  <CheckCircle2 className="text-yellow" />
                  <span>100% Satisfaction Guaranteed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
