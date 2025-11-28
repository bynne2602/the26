import React from 'react';
import { SOCIALS } from '../../constants';
import { BriefGenerator } from '../Contact/BriefGenerator';
import { useLanguage } from '../../contexts/LanguageContext';

export const Footer: React.FC = () => { 
    const { t } = useLanguage();
  return (
    <footer id="contact" className="relative bg-brand-black text-white pt-32 pb-12 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        
        <div className="grid lg:grid-cols-2 gap-16 mb-24">
            <div>
                <h2 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-8">
                    LET'S BUILD<br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-purple-600">THE UNSEEN.</span>
                </h2>
                <div className="space-y-2 text-lg text-white/60">
                    <p>contact@the26creative.com</p>
                    <p>+84 3734 91 922</p>
                </div>
            </div>

            <div>
                <BriefGenerator />
            </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-end pt-12 border-t border-white/10">
            <div className="flex gap-6 mb-8 md:mb-0">
                {SOCIALS.map(social => (
                    <a key={social.name} href={social.url} className="text-sm font-mono uppercase text-white/50 hover:text-white transition-colors">
                        {social.name}
                    </a>
                ))}
            </div>
            <div className="text-right">
                <p className="text-xs text-white/30 uppercase tracking-widest">
                    Copyright © 2024 The 26 Creative.
                </p>
            </div>
        </div>
      </div>
    </footer>
  );
};