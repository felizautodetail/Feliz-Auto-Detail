import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Plus, Minus, Phone, Mail, MessageSquare } from 'lucide-react';

const FAQ = () => {
  const categories = [
    {
      name: 'Booking Questions',
      questions: [
        { q: 'How do I schedule a detail?', a: 'You can schedule by filling out our free quote form, calling us at (555) 123-4567, or sending us a message on social media. We will confirm your appointment within 2 hours.' },
        { q: 'How far in advance should I book?', a: 'We typically recommend booking 3-5 days in advance, especially for weekends. However, we sometimes have last-minute openings, so feel free to check!' },
        { q: 'What if I need to reschedule?', a: 'No problem! We just ask for at least 24 hours notice. You can reschedule by calling or emailing us directly.' },
      ],
    },
    {
      name: 'Service Questions',
      questions: [
        { q: 'How long does detailing take?', a: 'A standard interior or exterior detail takes about 2-3 hours. Full detail packages can take 4-6 hours depending on the vehicle size and condition.' },
        { q: 'What products do you use?', a: 'We use only premium, professional-grade, and eco-friendly products from brands like Meguiar\'s, Chemical Guys, and Gtechniq to ensure the best results and safety for your vehicle.' },
        { q: 'Do I need to be home?', a: 'Not necessarily! As long as we have access to the vehicle and a way to return the keys, you don\'t need to be present. Many of our clients are at work while we detail their cars.' },
        { q: 'What do you need from me?', a: 'Our mobile units are fully self-contained with their own water and power. We just need enough space to work around your vehicle safely.' },
      ],
    },
    {
      name: 'Results Questions',
      questions: [
        { q: 'How long do results last?', a: 'With proper maintenance, a good wax can last 2-3 months, while a ceramic coating can last 2-5 years. We provide maintenance tips after every service.' },
        { q: 'What\'s the difference between wax and ceramic?', a: 'Wax provides a deep shine and basic protection for a few months. Ceramic coating is a semi-permanent liquid polymer that bonds to the paint, providing superior protection, gloss, and hydrophobicity for years.' },
        { q: 'Can you remove deep scratches?', a: 'Surface-level swirls and light scratches can often be removed with our paint correction service. Deep scratches that have gone through the clear coat may require touch-up paint or body work.' },
      ],
    },
  ];

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="bg-navy py-20 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy to-charcoal opacity-90" />
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-6xl font-display font-extrabold mb-6">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Everything you need to know about our mobile detailing services.
          </p>
        </div>
      </section>

      {/* FAQ Accordions */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          {categories.map((cat, i) => (
            <div key={i} className="mb-16 last:mb-0">
              <h2 className="text-3xl font-display font-bold mb-8 text-navy border-l-4 border-yellow pl-6">{cat.name}</h2>
              <div className="space-y-4">
                {cat.questions.map((faq, j) => (
                  <details key={j} className="group bg-light rounded-2xl shadow-sm overflow-hidden border border-gray-100 transition-all hover:shadow-md">
                    <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                      <h4 className="font-bold text-lg pr-8">{faq.q}</h4>
                      <span className="text-yellow group-open:rotate-180 transition-transform shrink-0">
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
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-light text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-display font-extrabold mb-8">Still Have Questions?</h2>
          <p className="text-gray-600 text-xl mb-12 max-w-2xl mx-auto">We're here to help. Reach out to us through any of these channels.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
              <Phone className="text-yellow mx-auto mb-4" size={32} />
              <h4 className="font-bold mb-2">Call Us</h4>
              <a href="tel:5551234567" className="text-navy font-bold hover:text-yellow transition-colors">(555) 123-4567</a>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
              <Mail className="text-yellow mx-auto mb-4" size={32} />
              <h4 className="font-bold mb-2">Email Us</h4>
              <a href="mailto:info@felizautodetail.com" className="text-navy font-bold hover:text-yellow transition-colors">info@felizautodetail.com</a>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
              <MessageSquare className="text-yellow mx-auto mb-4" size={32} />
              <h4 className="font-bold mb-2">Live Chat</h4>
              <button className="text-navy font-bold hover:text-yellow transition-colors">Start Chatting</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
