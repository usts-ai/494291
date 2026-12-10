import React from 'react';
import { motion } from 'framer-motion';
import { steps } from '../data/mockData';

const Process: React.FC = () => {
  return (
    <section id="processus" className="relative bg-[#0a0a0a] py-20 sm:py-28 overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(#E60023 1px, transparent 1px), linear-gradient(90deg, #E60023 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14 sm:mb-20"
        >
          <p
            className="text-[#E60023] text-xs tracking-[0.35em] uppercase mb-3"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Parcours
          </p>
          <h2
            className="text-white text-4xl sm:text-5xl md:text-6xl mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Comment ça marche
          </h2>
          <p
            className="text-white/50 text-sm sm:text-base max-w-lg mx-auto"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            De la publication au reversement, chaque étape est sécurisée et transparente.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="relative group"
            >
              <div className="relative p-6 sm:p-7 border border-white/10 bg-white/[0.02] hover:border-[#E60023]/50 hover:bg-[#E60023]/5 transition-all duration-500 h-full">
                <span
                  className="block text-6xl sm:text-7xl text-white/10 group-hover:text-[#E60023]/30 transition-colors duration-500 mb-4 leading-none"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  0{step.id}
                </span>
                <h3
                  className="text-white text-2xl mb-3"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-white/55 text-sm leading-relaxed"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {step.text}
                </p>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-px bg-gradient-to-r from-[#E60023]/60 to-transparent z-10" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
