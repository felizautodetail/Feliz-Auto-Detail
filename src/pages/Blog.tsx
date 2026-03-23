import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Calendar, User, ArrowRight } from 'lucide-react';

const Blog = () => {
  const posts = [
    {
      id: 1,
      title: 'How Often Should You Detail Your Car?',
      excerpt: 'Regular detailing is key to maintaining your vehicle\'s value and appearance. Learn the ideal schedule for your car.',
      date: 'March 15, 2026',
      author: 'Feliz Team',
      image: 'https://picsum.photos/seed/blog-1/800/600',
      category: 'Car Care',
    },
    {
      id: 2,
      title: 'Ceramic Coating vs. Wax: Which Is Right for You?',
      excerpt: 'Understand the differences between these two popular protection methods and choose the best one for your vehicle.',
      date: 'March 10, 2026',
      author: 'Feliz Team',
      image: 'https://picsum.photos/seed/blog-2/800/600',
      category: 'Protection',
    },
    {
      id: 3,
      title: 'Interior Detailing Tips for Pet Owners',
      excerpt: 'Love your pets but hate the hair? Here are our professional tips for keeping your interior clean with furry friends.',
      date: 'March 5, 2026',
      author: 'Feliz Team',
      image: 'https://picsum.photos/seed/blog-3/800/600',
      category: 'Tips',
    },
    {
      id: 4,
      title: 'The Benefits of Paint Correction',
      excerpt: 'Restore your car\'s showroom shine by removing swirls and scratches. Learn how paint correction works.',
      date: 'February 28, 2026',
      author: 'Feliz Team',
      image: 'https://picsum.photos/seed/blog-4/800/600',
      category: 'Services',
    },
  ];

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="bg-navy py-20 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy to-charcoal opacity-90" />
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-extrabold mb-6">Car Care Blog</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Expert tips, guides, and news from the Feliz Auto Detail team.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {posts.map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group flex flex-col h-full bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition-all"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-yellow text-navy font-bold text-xs uppercase tracking-widest px-3 py-1 rounded-full">
                    {post.category}
                  </div>
                </div>
                <div className="p-8 flex-grow flex flex-col">
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-1">
                      <Calendar size={14} />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <User size={14} />
                      <span>{post.author}</span>
                    </div>
                  </div>
                  <h2 className="text-2xl font-display font-bold mb-4 group-hover:text-navy transition-colors">{post.title}</h2>
                  <p className="text-gray-600 mb-8 flex-grow leading-relaxed">{post.excerpt}</p>
                  <Link to={`/blog/${post.id}`} className="text-navy font-bold flex items-center group-hover:text-yellow transition-colors">
                    Read More <ArrowRight className="ml-2" size={18} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-light text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-display font-extrabold mb-8">Ready to Experience the Difference?</h2>
          <p className="text-gray-600 text-xl mb-12 max-w-2xl mx-auto">Don't just read about it – see the results on your own vehicle.</p>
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

export default Blog;
