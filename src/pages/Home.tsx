import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, Shield, Clock, MapPin, CheckCircle2, ArrowRight, Phone, Car } from 'lucide-react';
import { SERVICES, REVIEWS, SERVICE_AREAS } from '../constants';
import { cn } from '../lib/utils';

const Home = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-navy text-white overflow-hidden">
        {/* Animated Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy to-charcoal opacity-90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(245,197,24,0.1),transparent_70%)]" />

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <div className="text-white font-display font-extrabold text-5xl md:text-7xl tracking-tighter mb-2">
              FELIZ <span className="text-yellow italic font-normal font-sans">Auto Detail</span>
            </div>
            <p className="text-yellow font-display font-bold tracking-widest text-lg md:text-xl uppercase">
              Experience the FELIZ Difference
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl font-display font-extrabold mb-6 leading-tight"
          >
            Mobile Detailing That <br className="hidden md:block" /> Comes to You
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-12"
          >
            <Link
              to="/contact"
              className="bg-yellow text-navy px-10 py-4 rounded-full font-bold text-lg hover:bg-white transition-all transform hover:scale-105 shadow-xl w-full sm:w-auto"
            >
              Get Your Free Quote
            </Link>
            <Link
              to="/gallery"
              className="border-2 border-white text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-navy transition-all transform hover:scale-105 w-full sm:w-auto"
            >
              View Our Work
            </Link>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
          >
            {[
              { icon: <Star className="text-yellow" />, text: "5-Star Rated" },
              { icon: <MapPin className="text-yellow" />, text: "100% Mobile" },
              { icon: <Shield className="text-yellow" />, text: "Satisfaction Guaranteed" },
              { icon: <CheckCircle2 className="text-yellow" />, text: "Eco-Friendly" },
            ].map((badge, i) => (
              <div key={i} className="flex items-center justify-center space-x-2 bg-white/5 backdrop-blur-sm rounded-lg py-3 px-4 border border-white/10">
                {badge.icon}
                <span className="text-sm font-medium">{badge.text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-24 bg-light">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-4">Premium Detailing Services</h2>
            <div className="w-24 h-1 bg-yellow mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all group border border-gray-100"
              >
                <div className="w-16 h-16 bg-navy/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-navy transition-colors">
                  <Car className="text-navy group-hover:text-yellow transition-colors" size={32} />
                </div>
                <h3 className="text-2xl font-display font-bold mb-4">{service.name}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                <Link to="/services" className="text-navy font-bold flex items-center group-hover:text-yellow transition-colors">
                  Learn More <ArrowRight className="ml-2" size={18} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-8">Why Choose Feliz Auto Detail?</h2>
              <div className="space-y-8">
                {[
                  { title: "We Come to You", desc: "Experience ultimate convenience. We bring our professional equipment and premium products directly to your home or office.", icon: <MapPin className="text-yellow" /> },
                  { title: "Premium Products Only", desc: "We use only the highest quality, eco-friendly detailing products to ensure your vehicle gets the best treatment possible.", icon: <Shield className="text-yellow" /> },
                  { title: "Trained Professionals", desc: "Our team consists of highly skilled detailers who treat every vehicle with the utmost care and precision.", icon: <Star className="text-yellow" /> },
                  { title: "Transparent Pricing", desc: "No hidden fees or surprises. We provide clear, upfront pricing based on your vehicle's size and condition.", icon: <CheckCircle2 className="text-yellow" /> },
                ].map((item, i) => (
                  <div key={i} className="flex space-x-6">
                    <div className="shrink-0 w-12 h-12 bg-navy rounded-xl flex items-center justify-center">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://picsum.photos/seed/detailing-1/800/1000"
                  alt="Detailing Process"
                  className="w-full h-auto"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-yellow p-8 rounded-2xl shadow-xl hidden md:block">
                <p className="text-navy font-display font-extrabold text-4xl mb-1">1,000+</p>
                <p className="text-navy font-bold uppercase tracking-wider text-sm">Cars Detailed</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-24 bg-navy text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-4">What Our Customers Say</h2>
            <div className="flex items-center justify-center space-x-2 mb-8">
              {[...Array(5)].map((_, i) => <Star key={i} className="text-yellow fill-yellow" size={24} />)}
              <span className="text-2xl font-bold ml-2">5.0 Rating</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((review, i) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10"
              >
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-yellow rounded-full flex items-center justify-center text-navy font-bold text-xl">
                    {review.name.charAt(0)}
                  </div>
                  <div className="ml-4">
                    <h4 className="font-bold">{review.name}</h4>
                    <p className="text-gray-400 text-sm">{review.date}</p>
                  </div>
                </div>
                <p className="text-gray-300 italic mb-6 leading-relaxed">"{review.text}"</p>
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="text-yellow fill-yellow" size={16} />)}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-light">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-4">How It Works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Getting your car detailed has never been easier. Follow our simple 3-step process.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Connector Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-navy/10 -translate-y-1/2 z-0" />

            {[
              { title: "Request a Quote", desc: "Fill out our quick online form or give us a call to get a custom quote for your vehicle.", icon: <Clock size={32} /> },
              { title: "Schedule Your Detail", desc: "Choose a time and location that works best for you. We'll confirm your booking instantly.", icon: <CheckCircle2 size={32} /> },
              { title: "We Come to You", desc: "Our professional team arrives at your doorstep and transforms your vehicle while you relax.", icon: <MapPin size={32} /> },
            ].map((step, i) => (
              <div key={i} className="relative z-10 text-center">
                <div className="w-20 h-20 bg-navy text-yellow rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl border-4 border-white">
                  {step.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-4">Our Recent Work</h2>
              <p className="text-gray-600">See the FELIZ difference for yourself.</p>
            </div>
            <Link to="/gallery" className="mt-6 md:mt-0 bg-navy text-white px-8 py-3 rounded-full font-bold hover:bg-yellow hover:text-navy transition-all">
              View Full Gallery
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="aspect-square rounded-2xl overflow-hidden group relative">
                <img
                  src={`https://picsum.photos/seed/work-${i}/600/600`}
                  alt={`Work ${i}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-navy/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white font-bold border-2 border-white px-6 py-2 rounded-full">View Project</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Area Map */}
      <section className="py-24 bg-light">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row">
            <div className="lg:w-1/2 p-12">
              <h2 className="text-4xl font-display font-extrabold mb-6">Service Areas</h2>
              <p className="text-gray-600 mb-8">We proudly serve San Francisco and the surrounding Bay Area. Check if we're in your neighborhood!</p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {SERVICE_AREAS.map((area) => (
                  <div key={area} className="flex items-center space-x-2 text-navy font-medium">
                    <MapPin size={16} className="text-yellow" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
              <Link to="/areas" className="text-navy font-bold flex items-center hover:text-yellow transition-colors">
                Check Your Area <ArrowRight className="ml-2" size={18} />
              </Link>
            </div>
            <div className="lg:w-1/2 h-[400px] lg:h-auto bg-gray-200 relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-gray-500 font-medium">Interactive Map Placeholder</p>
              </div>
              <img
                src="https://picsum.photos/seed/map/800/600"
                alt="Service Map"
                className="w-full h-full object-cover opacity-50"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 bg-navy relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-navy to-charcoal opacity-90" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-display font-extrabold text-white mb-8">Ready to Experience the <br /> FELIZ Difference?</h2>
          <p className="text-gray-300 text-xl mb-12 max-w-2xl mx-auto">Join thousands of satisfied customers and give your vehicle the premium treatment it deserves.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link
              to="/contact"
              className="bg-yellow text-navy px-12 py-5 rounded-full font-bold text-xl hover:bg-white transition-all transform hover:scale-105 shadow-2xl w-full sm:w-auto"
            >
              Request My Free Quote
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

export default Home;
