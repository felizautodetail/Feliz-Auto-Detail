import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Shield, Star, MapPin, CheckCircle2, Phone } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="bg-navy py-20 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy to-charcoal opacity-90" />
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-extrabold mb-6">About Feliz Auto Detail</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Experience the FELIZ difference. We're more than just a detailing service – we're car enthusiasts dedicated to perfection.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://picsum.photos/seed/team/800/1000"
                  alt="Our Team"
                  className="w-full h-auto"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-4xl font-display font-extrabold mb-6">Our Story</h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Founded with a passion for automotive excellence, Feliz Auto Detail started with a simple mission: to provide the highest quality detailing services with the ultimate convenience of a mobile model.
              </p>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                We believe that every car deserves to look its best, and every owner deserves a hassle-free experience. That's why we bring our professional-grade equipment and premium products directly to you, whether you're at home or at work.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="text-navy font-display font-extrabold text-4xl mb-1">5+</p>
                  <p className="text-gray-500 font-bold uppercase tracking-wider text-sm">Years Experience</p>
                </div>
                <div>
                  <p className="text-navy font-display font-extrabold text-4xl mb-1">1k+</p>
                  <p className="text-gray-500 font-bold uppercase tracking-wider text-sm">Happy Clients</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-light">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-extrabold mb-4">Our Core Values</h2>
            <div className="w-24 h-1 bg-yellow mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Quality", desc: "We never compromise on the quality of our work or the products we use.", icon: <Shield className="text-yellow" /> },
              { title: "Convenience", desc: "We value your time. Our mobile service is designed to fit your busy schedule.", icon: <MapPin className="text-yellow" /> },
              { title: "Integrity", desc: "Honest pricing and professional service you can trust every time.", icon: <CheckCircle2 className="text-yellow" /> },
              { title: "Satisfaction", desc: "We're not finished until you're absolutely thrilled with the results.", icon: <Star className="text-yellow" /> },
            ].map((value, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-lg text-center border border-gray-100">
                <div className="w-16 h-16 bg-navy rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                <p className="text-gray-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-navy text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-display font-extrabold mb-8">Ready to Meet Us?</h2>
          <p className="text-gray-300 text-xl mb-12 max-w-2xl mx-auto">Experience the FELIZ difference for yourself. Schedule your detail today.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link
              to="/contact"
              className="bg-yellow text-navy px-12 py-5 rounded-full font-bold text-xl hover:bg-white transition-all transform hover:scale-105 shadow-2xl w-full sm:w-auto"
            >
              Schedule My Detail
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

export default About;
