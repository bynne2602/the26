import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../../constants';
import { useLanguage } from '../../contexts/LanguageContext';

// Mapping distinct images for visual impact
const SERVICE_IMAGES: Record<string, string> = {
  "s1": "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=1200", // Brand
  "s2": "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200", // Digital
  "s3": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200", // Content
};

export const ServicesHoverReveal: React.FC = () => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const { t, language } = useLanguage();

  const handleMouseMove = (e: React.MouseEvent) => {
    // Calculate position relative to the section
    if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePos({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        });
    }
  };

  return (
    <section 
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setActiveId(null)}
        className="relative py-32 px-6 bg-white text-brand-black overflow-hidden cursor-crosshair" 
        id="services"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-16">
            <h2 className="text-sm font-mono uppercase tracking-widest text-neutral-500 mb-2">Our Expertise</h2>
            <h3 className="text-4xl font-display font-bold">CORE CAPABILITIES</h3>
        </div>

        <div className="flex flex-col">
            {SERVICES.map((service) => (
                <div 
                    key={service.id}
                    onMouseEnter={() => setActiveId(service.id)}
                    className="group border-t border-brand-black/10 py-12 flex flex-col md:flex-row justify-between items-start md:items-center transition-all duration-300 hover:px-6"
                >
                    <h4 className="text-4xl md:text-7xl font-display font-bold uppercase group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-brand-accent group-hover:to-purple-600 transition-all">
                        {service.title}
                    </h4>
                    <div className="mt-4 md:mt-0 flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                         <span className="text-sm font-mono uppercase">Explore</span>
                         <ArrowUpRight className="w-6 h-6" />
                    </div>
                </div>
            ))}
            <div className="border-t border-brand-black/10" />
        </div>
      </div>

      {/* Floating Reveal Image */}
      <AnimatePresence>
        {activeId && (
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ 
                    opacity: 1, 
                    scale: 1,
                    x: mousePos.x - 200, // Center the image on cursor (width/2)
                    y: mousePos.y - 150  // Center the image on cursor (height/2)
                }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
                className="pointer-events-none absolute top-0 left-0 z-0 hidden md:block w-[400px] h-[300px] rounded-lg overflow-hidden shadow-2xl"
            >
                <img 
                    src={SERVICE_IMAGES[activeId] || SERVICE_IMAGES['s1']} 
                    alt="Service Preview" 
                    className="w-full h-full object-cover"
                />
            </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};