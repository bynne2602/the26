import React, { useEffect } from 'react';
import { Navbar } from '../components/Layout/Navbar';
import { Footer } from '../components/Layout/Footer';
import { PageTransition } from '../components/ui/PageTransition';
import { RevealText } from '../components/ui/RevealText';
import { BriefGenerator } from '../components/Contact/BriefGenerator';

export const ContactPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-brand-black min-h-screen text-white">
      <Navbar />
      <PageTransition>
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="mb-16 pt-12 text-center md:text-left">
            <RevealText>
                <h1 className="text-6xl md:text-9xl font-display font-bold mb-8">CONTACT</h1>
            </RevealText>
            <RevealText delay={0.2}>
                <p className="text-xl text-white/60 max-w-2xl">
                    Ready to start something huge? Let's talk.
                </p>
            </RevealText>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
             <div>
                <div className="bg-white/5 p-8 rounded-2xl border border-white/10 mb-8">
                    <h3 className="text-xl font-bold mb-6">General Inquiries</h3>
                    <div className="space-y-4 text-white/70">
                        <p className="flex items-center gap-4">
                            <span className="w-20 text-white/40 uppercase text-xs font-bold tracking-widest">Email</span>
                            <a href="mailto:hello@the26creative.com" className="hover:text-brand-accent transition-colors">hello@the26creative.com</a>
                        </p>
                        <p className="flex items-center gap-4">
                            <span className="w-20 text-white/40 uppercase text-xs font-bold tracking-widest">Phone</span>
                            <span>+1 (555) 000-0000</span>
                        </p>
                        <p className="flex items-center gap-4">
                            <span className="w-20 text-white/40 uppercase text-xs font-bold tracking-widest">Address</span>
                            <span>123 Innovation Dr, Tech City, CA</span>
                        </p>
                    </div>
                </div>
                
                <div className="bg-gradient-to-br from-brand-accent to-purple-700 p-8 rounded-2xl">
                    <h3 className="text-xl font-bold mb-2">Join the Team</h3>
                    <p className="text-white/80 text-sm mb-6">We are always looking for exceptional talent.</p>
                    <a href="#" className="inline-block bg-white text-black px-6 py-3 rounded-full font-bold text-sm hover:bg-neutral-200 transition-colors">
                        View Openings
                    </a>
                </div>
             </div>

             <div className="lg:sticky lg:top-32">
                <h2 className="text-2xl font-display font-bold mb-6">Start a Project</h2>
                <BriefGenerator />
             </div>
          </div>
        </div>
      </PageTransition>
      <Footer />
    </div>
  );
};