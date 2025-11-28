import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { generateSmartBrief } from '../../services/geminiService';
import { Sparkles, Loader2, Send } from 'lucide-react';
import { Button } from '../ui/Button';
import { useLanguage } from '../../contexts/LanguageContext';

export const BriefGenerator: React.FC = () => {
  const [idea, setIdea] = useState('');
  const [brief, setBrief] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { t, language } = useLanguage();

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!idea.trim()) return;

    setIsLoading(true);
    setBrief('');
    
    // Simulate a bit of "thinking" time for better UX if API is too fast, 
    // though Gemini is usually snappy.
    const result = await generateSmartBrief(idea);
    
    setBrief(result);
    setIsLoading(false);
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-neutral-900/50 p-8 rounded-2xl border border-white/10 backdrop-blur-sm">
      <div className="flex items-center gap-3 mb-6 text-brand-accent">
        <Sparkles className="w-5 h-5" />
        <h3 className="text-sm font-bold uppercase tracking-widest">AI Creative Assistant</h3>
      </div>

      <p className="text-white/70 mb-8">
        Not sure where to start? Tell our AI a rough idea, and we'll structure a creative brief for you to get the conversation started.
      </p>

      <form onSubmit={handleGenerate} className="relative mb-8">
        <input
          type="text"
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="e.g., 'I want a minimalist coffee brand for tech workers...'"
          className="w-full bg-black/50 border border-white/20 rounded-xl px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-brand-accent transition-colors"
        />
        <button 
            type="submit"
            disabled={isLoading || !idea}
            className="absolute right-2 top-2 bottom-2 bg-white text-black px-4 rounded-lg font-medium hover:bg-neutral-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-4 h-4" />}
        </button>
      </form>

      {brief && (
        <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="bg-black/30 rounded-xl p-6 border border-white/10"
        >
            <h4 className="font-display font-bold text-lg mb-4 text-white">Generated Brief</h4>
            <div className="text-white/80 whitespace-pre-wrap leading-relaxed text-sm font-mono">
                {brief}
            </div>
            <div className="mt-6 flex justify-end">
                <Button variant="outline" className="text-xs px-4 py-2 h-auto" onClick={() => alert("Brief sent to our team! (Demo)")}>
                    Use This Brief
                </Button>
            </div>
        </motion.div>
      )}
    </div>
  );
};