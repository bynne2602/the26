import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Project } from '../../types';
import { ArrowRight } from 'lucide-react';
import { wpService } from '../../services/wpService';
import { useData } from '../../hooks/useData';
import { useLanguage } from '../../contexts/LanguageContext';

// CODE ĐÃ SỬA
const Card = ({ project, index, range, targetScale }: { key?: string | number; project: Project, index: number, range: number[], targetScale: number }) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'start start']
  });
  const { t, language } = useLanguage();

  const imageScale = useTransform(scrollYProgress, [0, 1], [2, 1]);
  const scale = useTransform(scrollYProgress, range, [1, targetScale]);

  return (
    <div ref={container} className="h-screen flex items-center justify-center sticky top-0">
      <motion.div 
        style={{ scale, top: `calc(-5vh + ${index * 25}px)` }} 
        className="relative flex flex-col items-center w-full max-w-5xl h-[70vh] bg-neutral-900 border border-white/10 rounded-2xl overflow-hidden origin-top shadow-2xl"
      >
        <div className="w-full h-full relative">
            <motion.div style={{ scale: imageScale }} className="w-full h-full">
                 <img src={project.image} alt={project.title} className="w-full h-full object-cover opacity-60" />
            </motion.div>
            
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent p-8 md:p-12 flex flex-col justify-end">
                <div className="flex flex-col md:flex-row justify-between items-end gap-6">
                    <div>
                         <span className="inline-block px-3 py-1 mb-4 border border-white/30 rounded-full text-xs uppercase tracking-wider bg-black/50 backdrop-blur-md">
                            {project.category}
                        </span>
                        <h3 className="text-4xl md:text-6xl font-display font-bold text-white mb-2">{project.title}</h3>
                        <p className="text-white/70 max-w-lg line-clamp-2">{project.description}</p>
                    </div>
                    <Link 
                        to={`/work/${project.slug}`}
                        className="group flex items-center gap-4 bg-white text-black px-6 py-3 rounded-full font-bold hover:bg-brand-accent hover:text-white transition-colors"
                    >
                        View Case Study 
                        <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </Link>
                </div>
            </div>
        </div>
      </motion.div>
    </div>
  );
};

export const ProjectStickyScroll: React.FC = () => {
  const { data: projects } = useData(() => wpService.getProjects());
  const { t } = useLanguage();
  
  // Only take top 4 projects for homepage
  const featuredProjects = projects?.slice(0, 4) || [];

  return (
    <section className="bg-brand-black text-white py-24 relative" id="work">
       <div className="container mx-auto px-6 mb-12">
           <h2 className="text-sm font-mono uppercase tracking-widest text-white/40 mb-2">Selected Works</h2>
           <p className="text-3xl font-display font-medium">Digital Landmarks</p>
       </div>

       <div className="px-4 md:px-6">
        {featuredProjects.map((project, i) => {
            const targetScale = 1 - ((featuredProjects.length - i) * 0.05);
            return (
                <Card 
                    key={project.id} 
                    project={project} 
                    index={i} 
                    range={[i * 0.25, 1]} 
                    targetScale={targetScale} 
                />
            );
        })}
       </div>
    </section>
  );
};