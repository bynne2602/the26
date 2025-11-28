import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';

export const HomeIntro: React.FC = () => {
  const { t } = useLanguage();
  return (
    <section className="py-24 bg-white text-brand-black overflow-hidden">
      {/* Marquee Effect */}
      <div className="w-full overflow-hidden mb-16 border-y border-brand-black/5 py-4">
        <motion.div 
          className="whitespace-nowrap flex gap-12"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        >
          {[...Array(4)].map((_, i) => (
            <span key={i} className="text-8xl md:text-[10rem] font-display font-bold uppercase text-transparent stroke-text opacity-20">
              Strategy • Design • Development • 
            </span>
          ))}
        </motion.div>
      </div>

      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl md:text-6xl font-display font-bold leading-tight mb-8">
            WE DON'T JUST BUILD WEBSITES. WE BUILD <span className="text-brand-accent">EMPIRES</span>.
          </h2>
        </div>
        <div>
          <p className="text-xl text-brand-black/70 leading-relaxed mb-8">
            In a world of templates, we are the architects. We combine data-driven strategy with avant-garde design to create digital products that don't just look good—they convert, perform, and leave a lasting mark.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
             <div className="flex flex-col">
                <span className="text-4xl font-bold font-display">150+</span>
                <span className="text-sm font-mono uppercase text-neutral-500">Projects Delivered</span>
             </div>
             <div className="w-px bg-brand-black/10 hidden sm:block"></div>
             <div className="flex flex-col">
                <span className="text-4xl font-bold font-display">25+</span>
                <span className="text-sm font-mono uppercase text-neutral-500">Design Awards</span>
             </div>
          </div>
          
          <Link to="/about" className="inline-flex items-center gap-2 mt-8 text-brand-black font-bold border-b-2 border-brand-black pb-1 hover:text-brand-accent hover:border-brand-accent transition-colors">
            Read Our Manifesto <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <style>{`
        .stroke-text {
          -webkit-text-stroke: 1px #0a0a0a;
        }
      `}</style>
    </section>
  );
};