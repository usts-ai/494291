import React from 'react';
import { motion } from 'framer-motion';

const socials = [
  { name: 'Instagram', href: 'https://instagram.com' },
  { name: 'Pinterest', href: 'https://pinterest.com' },
  { name: 'LinkedIn', href: 'https://linkedin.com' },
  { name: 'TikTok', href: 'https://tiktok.com' },
];

const columns = [
  {
    title: 'Marketplace',
    links: [
      { label: 'Nouveautés', href: '#selections' },
      { label: 'Marques premium', href: '#collections' },
      { label: 'Vintage', href: '#collections' },
      { label: 'Coups de cœur', href: '#selections' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Vendre', href: '#vendre' },
      { label: 'Authentification', href: '#processus' },
      { label: 'Messagerie', href: '#processus' },
      { label: 'Suivi commandes', href: '#processus' },
    ],
  },
  {
    title: 'Aide',
    links: [
      { label: "Centre d'aide", href: '#processus' },
      { label: 'Paiement sécurisé', href: '#processus' },
      { label: 'Livraisons', href: '#processus' },
      { label: 'Litiges', href: '#processus' },
    ],
  },
];

const legalLinks = [
  { label: 'Mentions légales', href: '#top' },
  { label: 'Confidentialité', href: '#top' },
  { label: 'CGU', href: '#top' },
  { label: 'Cookies', href: '#top' },
  { label: 'RGPD', href: '#top' },
];

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-black border-t border-white/10 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-px bg-gradient-to-r from-transparent via-[#E60023] to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-16">
          <div className="lg:col-span-2">
            <motion.a
              href="#top"
              whileHover={{ letterSpacing: '0.35em' }}
              className="inline-block text-3xl tracking-[0.25em] text-white mb-5"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              VESTIGE
            </motion.a>
            <p
              className="text-white/50 text-sm leading-relaxed max-w-sm mb-8"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              La marketplace française du luxe, du vintage et des marques premium. Achetez et vendez en toute confiance.
            </p>
            <div className="flex flex-wrap gap-3">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative px-4 py-2 border border-white/15 text-white/60 text-[10px] tracking-[0.2em] uppercase overflow-hidden hover:text-white transition-colors duration-300"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  <span className="absolute inset-0 bg-[#E60023] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                  <span className="relative">{s.name}</span>
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4
                className="text-white text-sm tracking-widest uppercase mb-5"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="relative inline-block text-white/50 text-sm hover:text-[#FFC0CB] transition-colors duration-300 group"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      {link.label}
                      <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#E60023] group-hover:w-full transition-all duration-300" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p
            className="text-white/35 text-xs"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            © 2026 Vestige — Tous droits réservés. Lancement France.
          </p>
          <div className="flex flex-wrap gap-4 sm:gap-6">
            {legalLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-white/35 text-xs hover:text-white transition-colors duration-300"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
