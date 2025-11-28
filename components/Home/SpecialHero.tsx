import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { RevealText } from '../ui/RevealText';
import { useLanguage } from '../../contexts/LanguageContext';

export const SpecialHero: React.FC = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const { t } = useLanguage();

  return (
    <header className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-brand-black text-white">
      {/* Background Abstract Art */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-brand-accent/20 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] bg-blue-900/20 rounded-full blur-[150px] animate-pulse" />
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div style={{ y, opacity }}>
          <RevealText width="100%" className="flex justify-center mb-6">
            <span className="text-sm md:text-base font-mono uppercase tracking-[0.3em] text-brand-accent">
              Premium Digital Experiences
            </span>
          </RevealText>

          {/* H1 for SEO */}
          <h1 className="font-display font-bold text-[12vw] leading-[0.8] tracking-tighter uppercase mix-blend-difference text-white">
            <div className="overflow-hidden">
              <motion.span 
                initial={{ y: "100%" }} 
                animate={{ y: 0 }} 
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                Beyond
              </motion.span>
            </div>
            <div className="overflow-hidden">
              <motion.span 
                initial={{ y: "100%" }} 
                animate={{ y: 0 }} 
                transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="block text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40"
              >
                Ordinary
              </motion.span>
            </div>
          </h1>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-12 max-w-2xl mx-auto"
          >
            <p className="text-lg md:text-xl text-white/60 font-light leading-relaxed">
              The 26 Creative is an award-winning agency bridging the gap between <strong className="text-white font-normal">aesthetic mastery</strong> and <strong className="text-white font-normal">technical performance</strong>.
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-[10px] uppercase tracking-widest text-white/40">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
      </motion.div>
    </header>
  );
};