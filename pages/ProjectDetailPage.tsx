import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Navbar } from '../components/Layout/Navbar';
import { Footer } from '../components/Layout/Footer';
import { PageTransition } from '../components/ui/PageTransition';
import { wpService } from '../services/wpService';
import { useData } from '../hooks/useData';
import { motion } from 'framer-motion';
import { ArrowLeft, Loader2 } from 'lucide-react';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: project, loading } = useData(() => wpService.getProjectBySlug(slug || ''), [slug]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (loading) {
     return (
        <div className="bg-brand-black min-h-screen text-white flex items-center justify-center">
            <Loader2 className="w-10 h-10 animate-spin text-brand-accent" />
        </div>
     );
  }

  if (!project) {
    return (
      <div className="bg-brand-black min-h-screen text-white flex items-center justify-center">
        <Navbar />
        <div className="text-center">
            <h1 className="text-4xl font-display font-bold mb-4">Project Not Found</h1>
            <Link to="/work" className="text-brand-accent hover:underline">Back to Work</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-brand-black min-h-screen text-white">
      <Navbar />
      <PageTransition>
        <div className="w-full h-[60vh] md:h-[80vh] relative overflow-hidden">
             <motion.img 
                initial={{ scale: 1.1, opacity: 0.5 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1.5 }}
                src={project.image} 
                className="w-full h-full object-cover opacity-60" 
                alt={project.title} 
             />
             <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent" />
             <div className="absolute bottom-0 left-0 p-6 md:p-12 w-full max-w-7xl mx-auto">
                 <motion.h1 
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    className="text-5xl md:text-8xl font-display font-bold uppercase"
                >
                    {project.title}
                 </motion.h1>
             </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-24">
            <div className="grid md:grid-cols-3 gap-12">
                <div className="md:col-span-1 space-y-8">
                    <div>
                        <h3 className="text-sm font-mono text-white/40 uppercase mb-2">Client</h3>
                        <p className="text-xl">{project.client}</p>
                    </div>
                    <div>
                        <h3 className="text-sm font-mono text-white/40 uppercase mb-2">Services</h3>
                        <p className="text-xl">{project.category}</p>
                    </div>
                    <div>
                        <h3 className="text-sm font-mono text-white/40 uppercase mb-2">Year</h3>
                        <p className="text-xl">{project.year}</p>
                    </div>
                </div>
                
                <div className="md:col-span-2">
                    <h3 className="text-2xl md:text-3xl font-light leading-relaxed mb-12">
                        {project.description}
                    </h3>
                    <div className="space-y-12">
                        {project.images.map((img, i) => (
                            <motion.img 
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                src={img} 
                                alt={`${project.title} detail ${i+1}`}
                                className="w-full h-auto rounded-sm"
                            />
                        ))}
                    </div>
                </div>
            </div>

            <div className="mt-24 pt-12 border-t border-white/10 flex justify-between items-center">
                <Link to="/work" className="group flex items-center gap-2 text-white/60 hover:text-white transition-colors">
                    <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                    Back to All Works
                </Link>
            </div>
        </div>
      </PageTransition>
      <Footer />
    </div>
  );
};