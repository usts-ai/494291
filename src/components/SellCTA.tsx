import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const SellCTA: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);

  return (
    <section
      id="vendre"
      ref={ref}
      className="relative min-h-[70vh] sm:min-h-[80vh] overflow-hidden flex items-center"
    >
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1600&q=85"
          alt="Vendre sur Vestige"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#E60023]/40 via-transparent to-[#FF6F00]/20" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <p
            className="text-[#FFC0CB] text-xs tracking-[0.35em] uppercase mb-4"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Espace vendeur
          </p>
          <h2
            className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6 leading-[1.05]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Transformez vos pièces rares en ventes premium
          </h2>
          <p
            className="text-white/70 text-base sm:text-lg mb-10 max-w-lg leading-relaxed"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Publiez vos annonces, bénéficiez {"d'une"} modération experte, {"d'un"} paiement sécurisé et {"d'un"} reversement automatique après confirmation.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <button
              type="button"
              className="px-8 py-4 bg-white text-black text-xs tracking-[0.2em] uppercase hover:bg-[#E60023] hover:text-white transition-all duration-400"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Créer mon compte vendeur
            </button>
            <button
              type="button"
              className="px-8 py-4 border border-white/40 text-white text-xs tracking-[0.2em] uppercase hover:bg-white/10 transition-all duration-300"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Estimer ma pièce
            </button>
          </div>

          <div className="mt-14 grid grid-cols-3 gap-4 sm:gap-8 max-w-md">
            {[
              { value: '12k+', label: 'Annonces' },
              { value: '98%', label: 'Satisfaction' },
              { value: '24h', label: 'Modération' },
            ].map((stat) => (
              <div key={stat.label}>
                <p
                  className="text-white text-2xl sm:text-3xl"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {stat.value}
                </p>
                <p
                  className="text-white/45 text-[10px] sm:text-xs tracking-widest uppercase mt-1"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SellCTA;
