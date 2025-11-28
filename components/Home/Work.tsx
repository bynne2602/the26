import React from 'react';
import { motion } from 'framer-motion';
import { wpService } from '../../services/wpService';
import { useData } from '../../hooks/useData';
import { Button } from '../ui/Button';
import { RevealText } from '../ui/RevealText';
import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';

export const Work: React.FC = () => {
  // Use the service to fetch data
  const { data: projects, loading } = useData(() => wpService.getProjects());
  
  // Only show first 4 items on home
  const featuredProjects = projects ? projects.slice(0, 4) : [];

  return (
    <section className="py-32 px-6 bg-brand-white text-brand-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-24">
             <RevealText className="text-brand-black">
                <h2 className="text-4xl md:text-8xl font-display font-bold tracking-tighter text-brand-black">
                    SELECTED<br/>WORKS
                </h2>
             </RevealText>
             <div className="hidden md:block">
                <Link to="/work">
                    <Button variant="primary" className="bg-brand-black text-white hover:bg-neutral-800">
                        View All
                    </Button>
                </Link>
             </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
             <Loader2 className="w-8 h-8 animate-spin text-brand-black/20" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
              {featuredProjects.map((project, index) => (
                  <Link to={`/work/${project.slug}`} key={project.id}>
                      <motion.div 
                          initial={{ opacity: 0, y: 50 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, margin: "-10%" }}
                          transition={{ delay: index * 0.1, duration: 0.8 }}
                          className={`group cursor-pointer ${index % 2 === 1 ? 'md:mt-24' : ''}`}
                      >
                          <div className="overflow-hidden mb-6 aspect-[4/5] md:aspect-[3/4] rounded-sm relative">
                              <motion.img 
                                  src={project.image} 
                                  alt={project.title}
                                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                              />
                              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                          </div>
                          <div className="flex justify-between items-start border-b border-brand-black/10 pb-4 group-hover:border-brand-black/50 transition-colors">
                              <div>
                                  <h3 className="text-2xl font-display font-bold uppercase mb-1">{project.title}</h3>
                                  <span className="text-sm font-mono text-neutral-500">{project.category}</span>
                              </div>
                              <span className="text-sm font-mono text-neutral-500">{project.year}</span>
                          </div>
                      </motion.div>
                  </Link>
              ))}
          </div>
        )}

        <div className="md:hidden mt-12 flex justify-center">
             <Link to="/work">
                 <Button variant="primary" className="bg-brand-black text-white hover:bg-neutral-800">
                    View All Works
                </Button>
             </Link>
        </div>
      </div>
    </section>
  );
};