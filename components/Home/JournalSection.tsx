import React from 'react';
import { motion } from 'framer-motion';
import { RevealText } from '../ui/RevealText';
import { wpService } from '../../services/wpService';
import { useData } from '../../hooks/useData';
import { ArrowUpRight } from 'lucide-react';

export const JournalSection: React.FC = () => {
  const { data: posts, loading } = useData(() => wpService.getPosts());

  return (
    <section id="journal" className="py-32 px-6 bg-neutral-900 text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start mb-24">
            <RevealText>
                <h2 className="text-4xl md:text-6xl font-display font-bold">JOURNAL</h2>
            </RevealText>
            <RevealText delay={0.2}>
                <p className="max-w-sm mt-8 md:mt-0 text-white/60">
                    Insights from the cutting edge of design and technology.
                </p>
            </RevealText>
        </div>

        <div className="grid gap-12">
            {loading ? (
                <div className="h-64 bg-white/5 animate-pulse rounded-sm" />
            ) : (
                posts?.map((post, index) => (
                    <motion.article 
                        key={post.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.6 }}
                        className="group grid md:grid-cols-12 gap-8 items-center border-t border-white/10 pt-12 cursor-pointer"
                    >
                        <div className="md:col-span-4 overflow-hidden rounded-sm">
                            <img src={post.image} alt={post.title} className="w-full h-48 md:h-64 object-cover transform group-hover:scale-105 transition-transform duration-700" />
                        </div>
                        <div className="md:col-span-8">
                            <div className="flex items-center gap-4 mb-4 text-sm font-mono text-white/40">
                                <span>{post.date}</span>
                                <span>/</span>
                                <span className="text-brand-accent">{post.category}</span>
                            </div>
                            <h3 className="text-2xl md:text-4xl font-display font-bold mb-4 group-hover:text-white/80 transition-colors">
                                {post.title}
                            </h3>
                            <p className="text-lg text-white/60 mb-6 max-w-2xl">
                                {post.excerpt}
                            </p>
                            <span className="inline-flex items-center gap-2 text-brand-accent font-medium uppercase tracking-wide text-sm">
                                Read <ArrowUpRight className="w-4 h-4" />
                            </span>
                        </div>
                    </motion.article>
                ))
            )}
        </div>
      </div>
    </section>
  );
};