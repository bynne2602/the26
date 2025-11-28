import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SERVICES } from '../../constants';
import { Plus, Minus } from 'lucide-react';
import { RevealText } from '../ui/RevealText';

export const Services: React.FC = () => {
  const [activeId, setActiveId] = useState<string | null>(SERVICES[0].id);

  return (
    <section id="services" className="py-32 px-6 bg-brand-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start mb-24">
            <RevealText>
                <h2 className="text-4xl md:text-6xl font-display font-bold">OUR<br/>EXPERTISE</h2>
            </RevealText>
            <RevealText delay={0.2}>
                <p className="max-w-sm mt-8 md:mt-0 text-white/60">
                    Comprehensive design solutions for brands ready to define the future.
                </p>
            </RevealText>
        </div>

        <div className="w-full border-t border-white/10">
          {SERVICES.map((service) => (
            <div 
                key={service.id} 
                className="group border-b border-white/10 cursor-pointer"
                onClick={() => setActiveId(activeId === service.id ? null : service.id)}
            >
              <div className="py-10 flex justify-between items-center group-hover:px-4 transition-all duration-300">
                <span className="text-2xl md:text-4xl font-display font-medium text-white group-hover:text-brand-accent transition-colors">
                    {service.title}
                </span>
                <span className="text-white/40 group-hover:text-white transition-colors">
                    {activeId === service.id ? <Minus /> : <Plus />}
                </span>
              </div>
              
              <AnimatePresence>
                {activeId === service.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-10 pl-0 md:pl-10 grid md:grid-cols-2 gap-8">
                        <p className="text-lg text-white/70 leading-relaxed">
                            {service.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {service.tags.map(tag => (
                                <span key={tag} className="px-3 py-1 text-xs border border-white/20 rounded-full text-white/60 uppercase tracking-wider">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};