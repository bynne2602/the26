import React from 'react';
import { motion } from 'framer-motion';
import { RevealText } from '../ui/RevealText';
import { TEAM } from '../../constants';


export const AgencySection: React.FC = () => {
  return (
    <section id="agency" className="py-32 px-6 bg-brand-black text-white relative overflow-hidden">
        {/* Decorative BG */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-24">
            <RevealText>
                <h2 className="text-5xl md:text-8xl font-display font-bold mb-12">THE AGENCY</h2>
            </RevealText>
            
            <div className="grid md:grid-cols-2 gap-16">
                <div>
                    <RevealText delay={0.2}>
                        <p className="text-2xl md:text-3xl font-light leading-relaxed">
                            We eliminate the boring from the internet.
                        </p>
                    </RevealText>
                </div>
                <div>
                    <RevealText delay={0.4}>
                        <p className="text-lg text-white/60 leading-relaxed mb-8">
                            Founded in 2024, The 26 Creative is a collective of dreamers, coders, and artists. We believe functionality and beauty are force multipliers. The digital landscape is becoming homogenized—our mission is to re-inject personality, motion, and emotion into every pixel we render.
                        </p>
                    </RevealText>
                </div>
            </div>
        </div>

        <div className="pt-12 border-t border-white/10">
            <h3 className="text-sm font-mono uppercase tracking-widest text-white/40 mb-12">Our Minds</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {TEAM.map((member, i) => (
                    <motion.div 
                        key={member.name}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.6 }}
                        className="group"
                    >
                        <div className="overflow-hidden mb-4 rounded-sm grayscale group-hover:grayscale-0 transition-all duration-500">
                            <img src={member.image} alt={member.name} className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition-transform duration-700" />
                        </div>
                        <h3 className="text-xl font-bold">{member.name}</h3>
                        <p className="text-brand-accent font-mono text-sm">{member.role}</p>
                    </motion.div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
};