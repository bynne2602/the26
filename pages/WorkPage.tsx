import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Layout/Navbar';
import { Footer } from '../components/Layout/Footer';
import { PageTransition } from '../components/ui/PageTransition';
import { wpService } from '../services/wpService';
import { useData } from '../hooks/useData';
import { motion } from 'framer-motion';
import { RevealText } from '../components/ui/RevealText';

export const WorkPage: React.FC = () => {
  const { data: projects, loading } = useData(() => wpService.getProjects());

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-brand-black min-h-screen text-white">
      <Navbar />
      <PageTransition>
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="mb-24 pt-12">
            <RevealText>
                <h1 className="text-6xl md:text-9xl font-display font-bold mb-8">WORK</h1>
            </RevealText>
            <RevealText delay={0.2}>
                <p className="text-xl text-white/60 max-w-2xl">
                    A selection of projects where we pushed the boundaries of digital design and technology.
                </p>
            </RevealText>
          </div>

          {loading ? (
             <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-24 animate-pulse">
                {[1, 2, 3, 4].map(i => (
                    <div key={i}>
                        <div className="w-full aspect-[4/3] bg-white/5 rounded-sm mb-6" />
                        <div className="h-8 bg-white/5 w-2/3 mb-2" />
                        <div className="h-4 bg-white/5 w-1/3" />
                    </div>
                ))}
             </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-24">
              {projects?.map((project, index) => (
                <Link to={`/work/${project.slug}`} key={project.id} className="block group">
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ delay: index * 0.1, duration: 0.8 }}
                  >
                    <div className="relative overflow-hidden mb-6 aspect-[4/3] rounded-sm">
                      <div className="absolute inset-0 bg-brand-accent/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 mix-blend-overlay" />
                      <motion.img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                    <div className="flex justify-between items-baseline border-b border-white/20 pb-4 group-hover:border-white transition-colors">
                      <div>
                        <h2 className="text-3xl font-display font-bold uppercase mb-2 group-hover:text-brand-accent transition-colors">{project.title}</h2>
                        <p className="font-mono text-sm text-white/60">{project.category}</p>
                      </div>
                      <span className="font-mono text-sm text-white/40">{project.year}</span>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </PageTransition>
      <Footer />
    </div>
  );
};