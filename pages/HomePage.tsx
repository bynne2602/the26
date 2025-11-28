import React, { useEffect } from 'react';
import { Navbar } from '../components/Layout/Navbar';
import { Footer } from '../components/Layout/Footer';
import { motion } from 'framer-motion';

// Special Homepage Components
import { SpecialHero } from '../components/Home/SpecialHero';
import { HomeIntro } from '../components/Home/HomeIntro';
import { ProjectStickyScroll } from '../components/Home/ProjectStickyScroll';
import { ProcessHorizontal } from '../components/Home/ProcessHorizontal';
import { ServicesHoverReveal } from '../components/Home/ServicesHoverReveal';

export const HomePage: React.FC = () => {
  useEffect(() => {
    // SEO: Set Meta Data
    document.title = "The 26 Creative | Premium Design Agency";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
        metaDescription.setAttribute('content', "We are The 26 Creative. We build immersive digital experiences, websites, and brands that define the future.");
    }
    
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-brand-black min-h-screen">
      <Navbar />
      
      <motion.main
         initial={{ opacity: 0 }}
         animate={{ opacity: 1 }}
         exit={{ opacity: 0 }}
         transition={{ duration: 0.8 }}
      >
        <SpecialHero />
        
        {/* Intro - White Background for Contrast */}
        <HomeIntro />
        <ServicesHoverReveal />
        
        {/* Sticky Projects Showcase */}
        <ProjectStickyScroll />
        <ProcessHorizontal />
        
      </motion.main>

      <Footer />
    </div>
  );
};