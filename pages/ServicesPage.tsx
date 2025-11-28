import React, { useEffect } from 'react';
import { Navbar } from '../components/Layout/Navbar';
import { Footer } from '../components/Layout/Footer';
import { PageTransition } from '../components/ui/PageTransition';
import { motion, useScroll, useTransform } from 'framer-motion';
import { RevealText } from '../components/ui/RevealText';
import { useLanguage } from '../contexts/LanguageContext';
import { ArrowDownLeft, Code2, Layers, Cpu, PenTool } from 'lucide-react';

// --- Detailed Data Specific to Services Page ---
const DETAILED_SERVICES = [
  {
    id: "strategy",
    icon: <Layers className="w-6 h-6" />,
    title: "Strategy & Discovery",
    title_vi: "Chiến Lược & Khám Phá",
    description: "Before we design, we define. We build the foundation for digital products that last.",
    description_vi: "Trước khi thiết kế, chúng tôi định nghĩa. Xây dựng nền tảng cho các sản phẩm số bền vững.",
    items: [
      { name: "Brand Audit", name_vi: "Kiểm Toán Thương Hiệu", desc: "Analyzing your current market position." },
      { name: "User Research", name_vi: "Nghiên Cứu Người Dùng", desc: "Understanding who we are building for." },
      { name: "Information Architecture", name_vi: "Kiến Trúc Thông Tin", desc: "Structuring data for clarity and flow." },
      { name: "Content Strategy", name_vi: "Chiến Lược Nội Dung", desc: "Defining the voice and tone of your story." }
    ]
  },
  {
    id: "design",
    icon: <PenTool className="w-6 h-6" />,
    title: "UI/UX Design",
    title_vi: "Thiết Kế UI/UX",
    description: "We craft interfaces that feel inevitable. Beautiful, functional, and obsessively detailed.",
    description_vi: "Chúng tôi tạo ra các giao diện mang tính tất yếu. Đẹp, công năng và chi tiết đến ám ảnh.",
    items: [
      { name: "Art Direction", name_vi: "Chỉ Đạo Nghệ Thuật", desc: "Setting the visual mood and atmosphere." },
      { name: "Design Systems", name_vi: "Hệ Thống Thiết Kế", desc: "Scalable component libraries for consistency." },
      { name: "Prototyping", name_vi: "Tạo Mẫu", desc: "Interactive mockups to test flows early." },
      { name: "Motion Design", name_vi: "Thiết Kế Chuyển Động", desc: "Adding life and physics to interactions." }
    ]
  },
  {
    id: "development",
    icon: <Code2 className="w-6 h-6" />,
    title: "Development",
    title_vi: "Lập Trình",
    description: "Clean code, high performance, and scalability. We build for the modern web.",
    description_vi: "Mã sạch, hiệu suất cao và khả năng mở rộng. Chúng tôi xây dựng cho web hiện đại.",
    items: [
      { name: "Frontend Development", name_vi: "Lập Trình Frontend", desc: "React, Vue, Next.js, WebGL." },
      { name: "Backend Architecture", name_vi: "Kiến Trúc Backend", desc: "Node.js, Python, Headless CMS." },
      { name: "Creative Coding", name_vi: "Lập Trình Sáng Tạo", desc: "Three.js, GLSL shaders, canvas interactions." },
      { name: "E-Commerce", name_vi: "Thương Mại Điện Tử", desc: "Shopify, WooCommerce, Custom carts." }
    ]
  },
  {
    id: "production",
    icon: <Cpu className="w-6 h-6" />,
    title: "Content Production",
    title_vi: "Sản Xuất Nội Dung",
    description: "Visual assets that elevate your brand narrative to cinematic levels.",
    description_vi: "Tài sản hình ảnh nâng tầm câu chuyện thương hiệu lên đẳng cấp điện ảnh.",
    items: [
      { name: "3D Modeling", name_vi: "Dựng Hình 3D", desc: "Product renders and abstract environments." },
      { name: "Photography", name_vi: "Nhiếp Ảnh", desc: "Art direction and editorial shoots." },
      { name: "Video Editing", name_vi: "Biên Tập Video", desc: "Post-production and color grading." },
      { name: "Copywriting", name_vi: "Viết Nội Dung", desc: "Compelling narratives that convert." }
    ]
  }
];

const TECH_STACK = [
  "React", "TypeScript", "Next.js", "Node.js", "WebGL", "Three.js", "GSAP", "Framer Motion", "TailwindCSS", "PostgreSQL", "GraphQL", "AWS", "Vercel", "Figma", "Blender"
];

export const ServicesPage: React.FC = () => {
  const { t, language } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-brand-black min-h-screen text-white relative overflow-hidden">
      {/* Background Ambience (Same as Homepage) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-brand-accent/15 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute top-[20%] right-[-10%] w-[50vw] h-[50vw] bg-blue-900/15 rounded-full blur-[150px] animate-pulse delay-1000" />
      </div>

      <Navbar />
      <PageTransition>
        <div className="max-w-7xl mx-auto px-6 py-24 relative z-10">
            {/* Header */}
            <div className="mb-32 pt-12 border-b border-white/10 pb-12">
                <RevealText>
                    <h1 className="text-6xl md:text-9xl font-display font-bold mb-8 uppercase text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-white/50">
                        {language === 'vi' ? 'DỊCH VỤ' : 'SERVICES'}
                    </h1>
                </RevealText>
                <div className="flex flex-col md:flex-row justify-between items-start gap-8">
                     <RevealText delay={0.2}>
                        <p className="text-xl text-white/60 max-w-2xl font-light leading-relaxed">
                            {language === 'vi' 
                             ? "Một cái nhìn sâu sắc vào năng lực của chúng tôi. Chúng tôi không chỉ cung cấp dịch vụ, chúng tôi cung cấp giải pháp toàn diện." 
                             : "A deep dive into our capabilities. We don't just provide services; we deliver comprehensive digital ecosystems."}
                        </p>
                    </RevealText>
                    <div className="hidden md:block">
                        <ArrowDownLeft className="w-12 h-12 text-brand-accent opacity-80" />
                    </div>
                </div>
            </div>

            {/* Detailed Services List - Sticky Layout */}
            <div className="space-y-32">
                {DETAILED_SERVICES.map((section, index) => (
                    <div key={section.id} className="grid md:grid-cols-12 gap-12">
                        {/* Sticky Title */}
                        <div className="md:col-span-4">
                            <div className="sticky top-32">
                                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-6 text-brand-accent border border-white/10 backdrop-blur-sm">
                                    {section.icon}
                                </div>
                                <h2 className="text-4xl font-display font-bold mb-4">
                                    {language === 'vi' ? section.title_vi : section.title}
                                </h2>
                                <p className="text-white/60 text-lg leading-relaxed">
                                    {language === 'vi' ? section.description_vi : section.description}
                                </p>
                            </div>
                        </div>

                        {/* Deliverables Grid */}
                        <div className="md:col-span-8">
                            <div className="grid sm:grid-cols-2 gap-4">
                                {section.items.map((item, idx) => (
                                    <motion.div 
                                        key={item.name}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="bg-neutral-900/40 border border-white/5 p-8 rounded-xl hover:bg-neutral-800/60 hover:border-brand-accent/30 transition-all duration-300 group backdrop-blur-sm"
                                    >
                                        <h3 className="text-xl font-bold mb-2 group-hover:text-brand-accent transition-colors">
                                            {language === 'vi' ? item.name_vi : item.name}
                                        </h3>
                                        <p className="text-sm text-white/40 font-mono">
                                            {item.desc}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Tech Stack Marquee */}
            <div className="mt-48 pt-24 border-t border-white/10 overflow-hidden">
                <p className="text-center text-sm font-mono uppercase tracking-widest text-white/40 mb-12">
                    {language === 'vi' ? 'Công Nghệ Sử Dụng' : 'Technology Stack'}
                </p>
                <div className="relative flex overflow-x-hidden group">
                    <motion.div 
                        className="flex gap-12 whitespace-nowrap"
                        animate={{ x: ["0%", "-50%"] }}
                        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                    >
                        {[...TECH_STACK, ...TECH_STACK].map((tech, i) => (
                            <span key={i} className="text-5xl md:text-7xl font-display font-bold text-white/10 uppercase hover:text-brand-accent/50 transition-colors cursor-default">
                                {tech}
                            </span>
                        ))}
                    </motion.div>
                </div>
            </div>

        </div>
      </PageTransition>
      <Footer />
    </div>
  );
};