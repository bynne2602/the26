import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { RevealText } from '../ui/RevealText';
import { useLanguage } from '../../contexts/LanguageContext';

const PROCESS_STEPS = [
  {
    id: "01",
    title: "Discovery",
    description: "We don't guess; we excavate. We dig deep into your brand DNA, market position, and audience psychology before drawing a single pixel.",
    tags: ["Audit", "Research", "Workshops"]
  },
  {
    id: "02",
    title: "Strategy",
    description: "The blueprint. We define the user journey, information architecture, and technical stack to ensure scalability and performance.",
    tags: ["UX Flows", "Tech Stack", "Roadmap"]
  },
  {
    id: "03",
    title: "Craft",
    description: "Where magic happens. We merge high-fidelity design with motion graphics and clean code to build a product that breathes.",
    tags: ["UI Design", "Development", "Motion"]
  },
  {
    id: "04",
    title: "Launch",
    description: "The beginning, not the end. We deploy, monitor, and optimize. We ensure your digital legacy stands the test of time.",
    tags: ["QA", "Deployment", "Analytics"]
  }
];

export const ProcessHorizontal: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });
  const { t } = useLanguage();

  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-75%"]);

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-brand-black">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        
        {/* Background Text */}
        <div className="absolute top-10 left-10 z-0 pointer-events-none opacity-10">
            <h2 className="text-[20vw] font-display font-bold leading-none text-white">PROCESS</h2>
        </div>

        <motion.div style={{ x }} className="flex gap-24 pl-24 pr-24 relative z-10">
            {/* Intro Card */}
            <div className="w-[80vw] md:w-[40vw] flex-shrink-0 flex flex-col justify-center">
                 <RevealText>
                    <h2 className="text-6xl md:text-8xl font-display font-bold text-white mb-8">
                        HOW WE<br/>BUILD
                    </h2>
                 </RevealText>
                 <RevealText delay={0.2}>
                    <p className="text-xl text-white/60 max-w-md">
                        Our methodology is a blend of scientific rigor and artistic chaos. We break things down to build them better.
                    </p>
                 </RevealText>
            </div>

            {/* Steps */}
            {PROCESS_STEPS.map((step) => (
                <div key={step.id} className="w-[85vw] md:w-[50vw] flex-shrink-0 flex flex-col justify-center border-l border-white/10 pl-12">
                    <span className="text-brand-accent font-mono text-xl mb-6 block">{step.id}</span>
                    <h3 className="text-5xl md:text-7xl font-display font-bold text-white mb-8">{step.title}</h3>
                    <p className="text-2xl text-white/70 font-light leading-relaxed mb-8 max-w-xl">
                        {step.description}
                    </p>
                    <div className="flex gap-4">
                        {step.tags.map(tag => (
                            <span key={tag} className="px-4 py-2 border border-white/20 rounded-full text-sm font-mono text-white/60 uppercase tracking-wider">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            ))}
        </motion.div>
      </div>
    </section>
  );
};