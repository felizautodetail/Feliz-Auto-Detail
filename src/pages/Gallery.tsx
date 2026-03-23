import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

const Gallery = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Interior', 'Exterior', 'Ceramic Coating', 'Paint Correction', 'Before & After'];

  const images = [
    { id: 1, category: 'Interior', src: 'https://picsum.photos/seed/int-1/800/600', title: 'Deep Interior Clean' },
    { id: 2, category: 'Exterior', src: 'https://picsum.photos/seed/ext-1/800/600', title: 'Full Exterior Wash' },
    { id: 3, category: 'Ceramic Coating', src: 'https://picsum.photos/seed/cc-1/800/600', title: '9H Ceramic Protection' },
    { id: 4, category: 'Paint Correction', src: 'https://picsum.photos/seed/pc-1/800/600', title: 'Swirl Removal' },
    { id: 5, category: 'Before & After', src: 'https://picsum.photos/seed/ba-1/800/600', title: 'Transformation' },
    { id: 6, category: 'Interior', src: 'https://picsum.photos/seed/int-2/800/600', title: 'Leather Conditioning' },
    { id: 7, category: 'Exterior', src: 'https://picsum.photos/seed/ext-2/800/600', title: 'Wheel & Tire Detail' },
    { id: 8, category: 'Ceramic Coating', src: 'https://picsum.photos/seed/cc-2/800/600', title: 'Gloss Enhancement' },
    { id: 9, category: 'Before & After', src: 'https://picsum.photos/seed/ba-2/800/600', title: 'Paint Restoration' },
  ];

  const filteredImages = filter === 'All' ? images : images.filter(img => img.category === filter);

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="bg-navy py-20 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy to-charcoal opacity-90" />
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-extrabold mb-6">Our Work Gallery</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            See the FELIZ difference for yourself. Browse our recent projects and transformations.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  "px-6 py-2 rounded-full font-bold transition-all",
                  filter === cat ? "bg-yellow text-navy shadow-lg" : "bg-light text-gray-600 hover:bg-gray-200"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredImages.map((img) => (
                <motion.div
                  key={img.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group relative aspect-square rounded-3xl overflow-hidden shadow-xl"
                >
                  <img
                    src={img.src}
                    alt={img.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-navy/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-8 text-center">
                    <span className="text-yellow font-display font-bold text-sm uppercase tracking-widest mb-2">{img.category}</span>
                    <h3 className="text-white text-2xl font-display font-bold mb-4">{img.title}</h3>
                    <button className="bg-white text-navy px-6 py-2 rounded-full font-bold text-sm">View Details</button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-light text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-display font-extrabold mb-8">Want Results Like These?</h2>
          <p className="text-gray-600 text-xl mb-12 max-w-2xl mx-auto">Your vehicle deserves the premium treatment. Let us bring the shine to you.</p>
          <Link
            to="/contact"
            className="bg-yellow text-navy px-12 py-5 rounded-full font-bold text-xl hover:bg-navy hover:text-white transition-all transform hover:scale-105 shadow-2xl inline-block"
          >
            Get Your Free Quote
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
