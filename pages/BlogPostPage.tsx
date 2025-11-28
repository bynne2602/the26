import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Navbar } from '../components/Layout/Navbar';
import { Footer } from '../components/Layout/Footer';
import { PageTransition } from '../components/ui/PageTransition';
import { wpService } from '../services/wpService';
import { useData } from '../hooks/useData';
import { motion } from 'framer-motion';
import { ArrowLeft, Loader2 } from 'lucide-react';

export const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: post, loading } = useData(() => wpService.getPostBySlug(slug || ''), [slug]);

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

  if (!post) {
    return (
      <div className="bg-brand-black min-h-screen text-white flex items-center justify-center">
        <Navbar />
        <div className="text-center">
            <h1 className="text-4xl font-display font-bold mb-4">Article Not Found</h1>
            <Link to="/blog" className="text-brand-accent hover:underline">Back to Insights</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-brand-black min-h-screen text-white">
      <Navbar />
      <PageTransition>
        <div className="max-w-4xl mx-auto px-6 py-32">
            <div className="mb-12 text-center">
                <span className="inline-block px-4 py-1 mb-6 border border-brand-accent rounded-full text-brand-accent text-sm font-mono uppercase tracking-widest">
                    {post.category}
                </span>
                <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 leading-tight">
                    {post.title}
                </h1>
                <p className="text-white/40 font-mono text-sm">{post.date}</p>
            </div>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-12"
            >
                <img src={post.image} alt={post.title} className="w-full h-auto rounded-xl shadow-2xl shadow-brand-accent/10" />
            </motion.div>

            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="prose prose-invert prose-lg max-w-none text-white/80 leading-loose"
            >
                <p className="text-xl font-light text-white mb-8">{post.excerpt}</p>
                {/* Simulated content block. In real WP, use dangerouslySetInnerHTML with clean content */}
                <p>{post.content}</p>
            </motion.div>

            <div className="mt-24 pt-12 border-t border-white/10">
                <Link to="/blog" className="group flex items-center gap-2 text-white/60 hover:text-white transition-colors">
                    <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                    Back to All Insights
                </Link>
            </div>
        </div>
      </PageTransition>
      <Footer />
    </div>
  );
};