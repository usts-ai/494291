import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { navLinks } from '../data/mockData';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-black/90 backdrop-blur-md border-b border-white/10 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <a href="#top" className="group relative z-10">
          <span
            className="text-2xl sm:text-3xl tracking-[0.25em] font-semibold text-white"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            VESTIGE
          </span>
          <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#E60023] transition-all duration-400 group-hover:w-full" />
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm tracking-widest uppercase text-white/80 hover:text-white transition-colors duration-300 group"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#E60023] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <button
            type="button"
            className="px-5 py-2 text-xs tracking-widest uppercase text-white border border-white/30 hover:border-white hover:bg-white/5 transition-all duration-300"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Connexion
          </button>
          <button
            type="button"
            className="px-5 py-2 text-xs tracking-widest uppercase text-white bg-[#E60023] hover:bg-[#c4001d] transition-all duration-300"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Vendre
          </button>
        </div>

        <button
          type="button"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden relative z-10 w-10 h-10 flex flex-col items-center justify-center gap-1.5"
        >
          <span
            className={`block w-6 h-px bg-white transition-all duration-300 ${
              open ? 'rotate-45 translate-y-[4px]' : ''
            }`}
          />
          <span
            className={`block w-6 h-px bg-white transition-all duration-300 ${
              open ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block w-6 h-px bg-white transition-all duration-300 ${
              open ? '-rotate-45 -translate-y-[4px]' : ''
            }`}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:hidden bg-black/95 backdrop-blur-md border-t border-white/10 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.06 }}
                  className="text-lg tracking-widest uppercase text-white/90"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="flex flex-col gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  className="w-full py-3 text-xs tracking-widest uppercase text-white border border-white/30"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Connexion
                </button>
                <button
                  type="button"
                  className="w-full py-3 text-xs tracking-widest uppercase text-white bg-[#E60023]"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Vendre
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
