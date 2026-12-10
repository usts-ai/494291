import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative h-[100svh] min-h-[620px] overflow-hidden bg-black"
    >
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=85"
          alt="Selection luxe Vestige"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-16 sm:pb-24"
      >
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-[#E60023] text-xs sm:text-sm tracking-[0.35em] uppercase mb-4"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          Marketplace du luxe & vintage
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] max-w-3xl mb-6"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Luxe authentique,
          <br />
          <span className="italic text-white/90">seconde vie</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.8 }}
          className="text-white/70 text-base sm:text-lg max-w-md mb-8 leading-relaxed"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          Achetez et vendez des pièces premium, vintage et marques iconiques entre particuliers, en toute confiance.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.7 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4"
        >
          <a
            href="#selections"
            className="inline-flex items-center justify-center px-8 py-4 bg-[#E60023] text-white text-xs tracking-[0.2em] uppercase hover:bg-[#c4001d] transition-all duration-300 hover:shadow-[0_0_40px_rgba(230,0,35,0.35)]"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Explorer la sélection
          </a>
          <a
            href="#vendre"
            className="inline-flex items-center justify-center px-8 py-4 border border-white/40 text-white text-xs tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-all duration-300"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Devenir vendeur
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2"
      >
        <span
          className="text-[10px] tracking-[0.3em] uppercase text-white/50"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-[#E60023] to-transparent"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
