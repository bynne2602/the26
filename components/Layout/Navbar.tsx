import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe } from 'lucide-react';
import { Link, useLocation } from '../../contexts/LanguageContext';
import { NAV_ITEMS } from '../../constants';
import { useLanguage } from '../../contexts/LanguageContext';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, toggleLanguage } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = location.pathname === '/';

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 px-6 py-6 flex justify-between items-center transition-all duration-300 mix-blend-difference text-white ${scrolled ? 'py-4 backdrop-blur-md' : 'py-6'}`}>
        <Link to="/" className="text-2xl font-display font-bold tracking-tighter hover:opacity-80 transition-opacity z-50">
          THE26
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
             <Link 
               key={item.label} 
               to={item.href}
               className={`text-sm font-medium uppercase tracking-widest hover:underline decoration-1 underline-offset-4 transition-all ${location.pathname === item.href ? 'text-brand-accent' : ''}`}
             >
               {language === 'vi' && item.label_vi ? item.label_vi : item.label}
             </Link>
          ))}
          
          <button 
            onClick={toggleLanguage}
            className="flex items-center gap-2 text-sm font-medium uppercase tracking-widest hover:text-brand-accent transition-colors ml-4"
          >
            <Globe className="w-4 h-4" />
            <span>{language === 'en' ? 'VI' : 'EN'}</span>
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden z-50">
            <button 
                onClick={toggleLanguage}
                className="text-sm font-bold uppercase tracking-widest"
            >
                {language === 'en' ? 'VI' : 'EN'}
            </button>
            <button 
            className="relative"
            onClick={() => setIsOpen(!isOpen)}
            >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-brand-black flex flex-col justify-center items-center gap-8 md:hidden"
          >
            {NAV_ITEMS.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + (i * 0.1) }}
              >
                 <Link
                    to={item.href}
                    onClick={() => setIsOpen(false)}
                    className="text-4xl font-display font-bold text-white hover:text-brand-accent transition-colors block text-center"
                 >
                    {language === 'vi' && item.label_vi ? item.label_vi : item.label}
                 </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
