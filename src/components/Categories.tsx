import React from 'react';
import { motion } from 'framer-motion';
import { categories } from '../data/mockData';

const Categories: React.FC = () => {
  return (
    <section id="collections" className="relative bg-[#0a0a0a] py-20 sm:py-28 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#E60023]/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-12 sm:mb-16"
        >
          <p
            className="text-[#E60023] text-xs tracking-[0.35em] uppercase mb-3"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Univers
          </p>
          <h2
            className="text-white text-4xl sm:text-5xl md:text-6xl"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Collections signature
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {categories.map((cat, i) => (
            <motion.a
              key={cat.id}
              href="#selections"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative aspect-[4/5] sm:aspect-[3/4] overflow-hidden cursor-pointer"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
              <div className="absolute inset-0 border border-transparent group-hover:border-[#E60023]/60 transition-colors duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                <h3
                  className="text-white text-2xl sm:text-3xl mb-1"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {cat.name}
                </h3>
                <p
                  className="text-white/60 text-xs tracking-widest uppercase group-hover:text-[#FFC0CB] transition-colors duration-300"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {cat.count.toLocaleString('fr-FR')} pièces
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
