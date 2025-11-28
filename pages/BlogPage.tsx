import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Layout/Navbar';
import { Footer } from '../components/Layout/Footer';
import { PageTransition } from '../components/ui/PageTransition';
import { wpService } from '../services/wpService';
import { useData } from '../hooks/useData';
import { motion } from 'framer-motion';
import { RevealText } from '../components/ui/RevealText';
import { ArrowUpRight } from 'lucide-react';

export const BlogPage: React.FC = () => {
  const { data: posts, loading } = useData(() => wpService.getPosts());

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
                <h1 className="text-6xl md:text-9xl font-display font-bold mb-8">INSIGHTS</h1>
            </RevealText>
            <RevealText delay={0.2}>
                <p className="text-xl text-white/60 max-w-2xl">
                   Thoughts, theories, and experiments from the cutting edge of digital design.
                </p>
            </RevealText>
          </div>

          <div className="grid gap-12">
            {loading ? (
                // Loading Skeletons
                [1, 2, 3].map(i => (
                    <div key={i} className="grid md:grid-cols-12 gap-8 items-center border-t border-white/10 pt-12 animate-pulse">
                        <div className="md:col-span-4 h-64 bg-white/5 rounded-sm" />
                        <div className="md:col-span-8 space-y-4">
                            <div className="h-4 bg-white/5 w-32" />
                            <div className="h-10 bg-white/5 w-3/4" />
                            <div className="h-4 bg-white/5 w-full" />
                            <div className="h-4 bg-white/5 w-1/2" />
                        </div>
                    </div>
                ))
            ) : (
                posts?.map((post, index) => (
                <Link to={`/blog/${post.slug}`} key={post.id} className="group">
                    <motion.article 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.6 }}
                        className="grid md:grid-cols-12 gap-8 items-center border-t border-white/10 pt-12"
                    >
                        <div className="md:col-span-4 overflow-hidden rounded-sm">
                            <img src={post.image} alt={post.title} className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-700" />
                        </div>
                        <div className="md:col-span-8">
                            <div className="flex items-center gap-4 mb-4 text-sm font-mono text-white/40">
                                <span>{post.date}</span>
                                <span>/</span>
                                <span className="text-brand-accent">{post.category}</span>
                            </div>
                            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 group-hover:text-white/80 transition-colors">
                                {post.title}
                            </h2>
                            <p className="text-lg text-white/60 mb-6 max-w-2xl">
                                {post.excerpt}
                            </p>
                            <span className="inline-flex items-center gap-2 text-brand-accent font-medium uppercase tracking-wide text-sm">
                                Read Article <ArrowUpRight className="w-4 h-4" />
                            </span>
                        </div>
                    </motion.article>
                </Link>
                ))
            )}
          </div>
        </div>
      </PageTransition>
      <Footer />
    </div>
  );
};