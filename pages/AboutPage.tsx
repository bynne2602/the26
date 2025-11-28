import React, { useEffect } from 'react';
import { Navbar } from '../components/Layout/Navbar';
import { Footer } from '../components/Layout/Footer';
import { PageTransition } from '../components/ui/PageTransition';
import { TEAM } from '../constants';
import { motion } from 'framer-motion';
import { RevealText } from '../components/ui/RevealText';

export const AboutPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-brand-black min-h-screen text-white">
      <Navbar />
      <PageTransition>
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="mb-24 pt-12">
            <RevealText>
                <h1 className="text-6xl md:text-9xl font-display font-bold mb-12">AGENCY</h1>
            </RevealText>
            <div className="grid md:grid-cols-2 gap-12">
                <RevealText delay={0.2}>
                    <p className="text-xl md:text-2xl font-light leading-relaxed">
                        The 26 Creative is more than a design studio. We are a collective of dreamers, coders, and artists united by a single purpose: to eliminate the boring from the internet.
                    </p>
                </RevealText>
                <RevealText delay={0.4}>
                    <p className="text-lg text-white/60 leading-relaxed">
                        Founded in 2024, we recognized that the digital landscape was becoming homogenized. Our mission is to re-inject personality, motion, and emotion into every pixel we render. We believe functionality and beauty are not mutually exclusive—they are force multipliers.
                    </p>
                </RevealText>
            </div>
          </div>

          <div className="mb-24">
            <h2 className="text-4xl font-display font-bold mb-12 border-b border-white/10 pb-6">THE TEAM</h2>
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
      </PageTransition>
      <Footer />
    </div>
  );
};