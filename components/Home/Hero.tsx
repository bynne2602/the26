import React from 'react';
import { motion } from 'framer-motion';
import { RevealText } from '../ui/RevealText';
import { HERO_TEXT } from '../../constants';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
         <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600 rounded-full blur-[120px] mix-blend-screen animate-pulse" />
         <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600 rounded-full blur-[120px] mix-blend-screen animate-pulse" />
      </div>

      <div className="relative z-10 max-w-7xl w-full flex flex-col items-start justify-center">
        <div className="mb-8">
             <motion.div 
              initial={{ width: 0 }} 
              animate={{ width: "100px" }} 
              transition={{ duration: 1, delay: 0.5 }}
              className="h-[1px] bg-white/50 mb-6"
            />
            <RevealText>
                <span className="text-sm font-mono text-white/60 tracking-[0.2em] uppercase">
                    Est. 2024 / Digital Agency
                </span>
            </RevealText>
        </div>

        <h1 className="font-display text-6xl md:text-8xl lg:text-[10rem] font-bold leading-[0.9] tracking-tighter text-white mb-12">
    <RevealText delay={0.1}>WE CRAFT</RevealText>
    <RevealText delay={0.2}>DIGITAL</RevealText>
    <RevealText delay={0.3}>LEGACIES</RevealText>
        </h1>

        <div className="w-full flex flex-col md:flex-row justify-between items-end gap-8">
            <div className="max-w-md">
                <RevealText delay={0.5}>
                    <p className="text-lg text-white/70 leading-relaxed">
                        {HERO_TEXT.subheadline}
                    </p>
                </RevealText>
            </div>
            
            <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 }}
                className="hidden md:block"
            >
                <div className="w-24 h-24 border border-white/20 rounded-full flex items-center justify-center animate-spin-slow">
                    <svg viewBox="0 0 100 100" width="100" height="100" className="w-full h-full p-2 fill-white">
                        <path id="curve" d="M 50 50 m -37 0 a 37 37 0 1 1 74 0 a 37 37 0 1 1 -74 0" fill="transparent" />
                        <text>
                            <textPath href="#curve" className="text-[10px] tracking-[0.1em] uppercase">
                                The26creative • Elevate the brand •
                            </textPath>
                        </text>
                    </svg>
                </div>
            </motion.div>
        </div>
      </div>
    </section>
  );
};