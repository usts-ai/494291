import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '../data/mockData';

const filters = ['Tous', 'Sacs', 'Montres', 'Bijoux', 'Mode', 'Chaussures', 'Parfums'];

const formatPrice = (n: number) =>
  new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(n);

const ProductShowcase: React.FC = () => {
  const [filter, setFilter] = useState('Tous');
  const filtered =
    filter === 'Tous' ? products : products.filter((p) => p.category === filter);

  return (
    <section id="selections" className="relative bg-[#111111] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 sm:mb-14"
        >
          <div>
            <p
              className="text-[#E60023] text-xs tracking-[0.35em] uppercase mb-3"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Coup de cœur
            </p>
            <h2
              className="text-white text-4xl sm:text-5xl md:text-6xl"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Sélection du moment
            </h2>
          </div>
          <p
            className="text-white/50 text-sm max-w-xs"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Pièces authentifiées, annonces modérées, paiement sécurisé.
          </p>
        </motion.div>

        <div className="flex gap-2 overflow-x-auto pb-4 mb-8 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`shrink-0 px-4 py-2 text-xs tracking-widest uppercase transition-all duration-300 ${
                filter === f
                  ? 'bg-[#E60023] text-white'
                  : 'bg-white/5 text-white/60 hover:text-white hover:bg-white/10 border border-white/10'
              }`}
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((product) => (
              <motion.article
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -8 }}
                className="group bg-[#1a1a1a] overflow-hidden cursor-pointer border border-white/5 hover:border-[#E60023]/40 transition-colors duration-400"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-3 left-3 px-2 py-1 bg-black/70 text-[10px] tracking-widest uppercase text-white/90"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    {product.condition}
                  </div>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-400 flex items-end justify-center pb-6 opacity-0 group-hover:opacity-100">
                    <span
                      className="px-5 py-2 bg-white text-black text-[10px] tracking-[0.2em] uppercase"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      Voir {"l'annonce"}
                    </span>
                  </div>
                </div>
                <div className="p-4 sm:p-5">
                  <p
                    className="text-[#FF6F00] text-[10px] tracking-[0.25em] uppercase mb-1"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    {product.brand}
                  </p>
                  <h3
                    className="text-white text-xl mb-2 leading-tight"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-white font-medium"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      {formatPrice(product.price)}
                    </span>
                    <span
                      className="text-white/40 text-xs truncate"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      {product.seller}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductShowcase;
