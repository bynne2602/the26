import React, { useEffect, useState } from 'react';
import { Link } from '../contexts/LanguageContext';
import { Navbar } from '../components/Layout/Navbar';
import { Footer } from '../components/Layout/Footer';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { RefreshCw } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  const { t } = useLanguage();
  const [logs, setLogs] = useState<string[]>([]);

  // Generate random system logs
  useEffect(() => {
    const generateLog = () => {
      const hex = Math.random().toString(16).substring(2, 10).toUpperCase();
      const codes = ['ERR_NULL_PTR', 'MEM_LEAK', 'SEG_FAULT', '404_NOT_FOUND', 'SYSTEM_HALT', 'STACK_OVERFLOW', 'KERNEL_PANIC'];
      const code = codes[Math.floor(Math.random() * codes.length)];
      const time = new Date().toISOString().split('T')[1].replace('Z', '');
      return `[${time}] :: 0x${hex} >> ${code}`;
    };

    const interval = setInterval(() => {
      setLogs(prev => [generateLog(), ...prev].slice(0, 20));
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-brand-black min-h-screen text-white flex flex-col relative overflow-hidden font-mono">
      {/* Noise Overlay */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none z-10 mix-blend-overlay"
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
      />

      {/* System Logs Background (Left Side) */}
      <div className="absolute top-0 left-0 h-full w-full md:w-1/3 p-6 pt-32 text-[10px] md:text-xs text-brand-accent/30 overflow-hidden pointer-events-none select-none hidden md:block font-mono leading-tight">
        <div className="flex flex-col gap-1">
          {logs.map((log, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1 - (i * 0.05), x: 0 }}
              className="whitespace-nowrap"
            >
              {log}
            </motion.div>
          ))}
        </div>
      </div>

      <Navbar />

      <main className="flex-grow flex flex-col items-center justify-center px-6 text-center relative z-20">
         <div className="relative mb-12">
            {/* Glitching 404 */}
            <h1 className="text-[25vw] leading-[0.8] font-display font-bold relative mix-blend-difference select-none">
               <span className="relative z-10 text-white">404</span>
               <motion.span
                 className="absolute top-0 left-0 text-brand-accent opacity-60 z-0 mix-blend-screen"
                 animate={{ x: [-3, 3, -1, 4, 0], y: [1, -1, 3, -2, 0] }}
                 transition={{ repeat: Infinity, duration: 0.15, repeatType: "mirror", repeatDelay: 0.5 }}
               >
                 404
               </motion.span>
               <motion.span
                 className="absolute top-0 left-0 text-cyan-500 opacity-60 z-0 mix-blend-screen"
                 animate={{ x: [3, -3, 1, -4, 0], y: [-1, 1, -3, 2, 0] }}
                 transition={{ repeat: Infinity, duration: 0.2, repeatType: "mirror", repeatDelay: 0.3 }}
               >
                 404
               </motion.span>
            </h1>
         </div>

         <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-xl mx-auto space-y-8"
         >
            <div className="border border-white/20 bg-black/50 backdrop-blur-md p-6 rounded-sm text-left font-mono text-sm relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-brand-accent via-purple-500 to-transparent group-hover:h-1 transition-all" />
                
                <div className="flex items-center gap-2 mb-4 text-brand-accent text-xs uppercase tracking-widest border-b border-white/10 pb-2">
                    <span className="w-2 h-2 bg-brand-accent rounded-full animate-pulse" />
                    System_Alert // 0x404
                </div>

                <p className="text-white mb-2 font-bold"> FATAL_ERROR: DESTINATION_UNREACHABLE</p>
                <p className="text-white/60 mb-4 leading-relaxed">{t.not_found?.desc || "The requested route does not exist in this reality."}</p>
                
                <div className="flex gap-2 text-xs text-white/30">
                    <span>Trace:</span>
                    <span className="animate-pulse">_</span>
                </div>
            </div>

            <Link to="/" className="inline-flex items-center gap-3 bg-white text-black px-10 py-5 rounded-sm font-bold tracking-wider hover:bg-brand-accent hover:text-white transition-all duration-300 group shadow-lg shadow-white/5">
                <RefreshCw className="w-5 h-5 transition-transform duration-700 group-hover:rotate-180" />
                <span>{t.not_found?.button || "REBOOT SYSTEM"}</span>
            </Link>
         </motion.div>
      </main>

      <Footer />
    </div>
  );
};