import React from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { HomePage } from './pages/HomePage';
import { WorkPage } from './pages/WorkPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { AboutPage } from './pages/AboutPage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { ContactPage } from './pages/ContactPage';
import { ServicesPage } from './pages/ServicesPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { CustomCursor } from './components/ui/CustomCursor';
import { ScrollToTop } from './components/ui/ScrollToTop';

// 1. IMPORT RIÊNG CÁC THÀNH PHẦN CỦA REACT ROUTER TỪ THƯ VIỆN GỐC
import { HashRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';

// 2. IMPORT RIÊNG LANGUAGE CONTEXT CỦA BẠN
import { LanguageProvider } from './contexts/LanguageContext';


const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-brand-accent origin-left z-[100]"
      style={{ scaleX }}
    />
  );
};

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    // Đã sửa lỗi key={location.pathname}
    <AnimatePresence mode="wait" key={location.pathname}> 
      <Routes location={location}>
        <Route path="/" element={<HomePage />} />
        
        {/* MATCHING CONSTANTS.TS */}
        <Route path="/work" element={<WorkPage />} />
        <Route path="/work/:slug" element={<ProjectDetailPage />} />
        
        {/* Sửa đường dẫn để khớp với constants.ts (nếu bạn muốn dùng 'dich-vu') */}
        <Route path="/services" element={<ServicesPage />} /> 
        
        {/* /about là trang agency */}
        <Route path="/about" element={<AboutPage />} />
        
        {/* /journal (alias) và /blog (chi tiết) */}
        <Route path="/journal" element={<BlogPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        
        <Route path="/contact" element={<ContactPage />} />
        
        {/* 404 Handling (PHẢI LÀ CUỐI CÙNG) */}
        <Route path="/404" element={<NotFoundPage />} />
        {/* Tuyến đường bắt lỗi: Chuyển hướng đến /404 */}
        <Route path="*" element={<Navigate to="/404" replace />} /> 
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    // 3. ĐẢM BẢO LANGUAGE PROVIDER BAO BỌC HASHROUTER
    <LanguageProvider>
        <HashRouter>
          <CustomCursor />
          <ScrollProgress />
          <ScrollToTop />
          {/* NAV VÀ FOOTER CẦN ĐƯỢC ĐẶT Ở ĐÂY HOẶC BAO BỌC ANIMATEDROUTES */}
          <div className="relative mt-24 overflow-hidden"> 
              <AnimatedRoutes />
          </div>
          
        </HashRouter>
    </LanguageProvider>
  );
}

export default App;