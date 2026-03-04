import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe } from 'lucide-react';
import { useI18n } from '../context/i18n';
import AfricaLogo from './AfricaLogo';

const Navbar: React.FC = () => {
  const { t, lang, setLang } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/services', label: t.nav.services },
    { href: '/realisations', label: t.nav.portfolio },
    { href: '/equipe', label: t.nav.team },
    { href: '/about', label: t.nav.about },
    { href: '/contact', label: t.nav.contact },
  ];

  const isHome = location.pathname === '/';

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || !isHome
          ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-gray-200'
          : 'bg-gradient-to-r from-blue-900/90 to-blue-800/90 backdrop-blur-md border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <AfricaLogo size={42} />
            <div className="hidden sm:block">
              <div className="font-black text-lg leading-tight">
                <span className={(scrolled || !isHome) ? 'text-blue-800' : 'text-white'}>Africa</span>
                <span className="text-green-500"> Infotech</span>
              </div>
              <div className={`text-xs font-semibold tracking-wider ${
                (scrolled || !isHome) ? 'text-gray-600' : 'text-blue-200'
              }`}>
                INNOVATION
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  location.pathname === link.href
                    ? 'bg-blue-600 text-white shadow-md'
                    : (scrolled || !isHome)
                    ? 'text-gray-700 hover:bg-blue-50 hover:text-blue-700'
                    : 'text-white/95 hover:bg-white/15 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Lang Switcher */}
            <button
              onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold border transition-all duration-200 ${
                (scrolled || !isHome)
                  ? 'border-blue-300 text-blue-700 hover:bg-blue-50'
                  : 'border-white/30 text-white hover:bg-white/15'
              }`}
              aria-label="Switch language"
            >
              <Globe size={14} />
              {lang.toUpperCase()}
            </button>

            {/* CTA Button */}
            <Link
              to="/devis"
              className="hidden lg:flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 text-white rounded-lg text-sm font-bold transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              {t.nav.quote}
            </Link>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                (scrolled || !isHome) ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/15'
              }`}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 shadow-xl"
          >
            <div className="px-4 py-6 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`block px-4 py-3.5 rounded-xl text-sm font-semibold transition-colors ${
                    location.pathname === link.href
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-gray-700 hover:bg-blue-50 hover:text-blue-700'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/devis"
                className="block px-4 py-3.5 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl text-sm font-bold text-center mt-2 shadow-md"
              >
                {t.nav.quote}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
