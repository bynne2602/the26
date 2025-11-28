import React, { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const ScrollToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const scrollThreshold = 300; // Ngưỡng cuộn: Hiện nút khi cuộn xuống 300px

  // Logic để hiển thị/ẩn nút
  const toggleVisibility = () => {
    if (window.scrollY > scrollThreshold) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

// Logic cuộn lên đầu trang một cách mượt mà
  const scrollToTop = () => {
    // Sử dụng setTimeout để tách lệnh cuộn ra khỏi chuỗi sự kiện của React/Router
    setTimeout(() => {
        (document.scrollingElement || document.documentElement).scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    }, 1); // 1ms delay là đủ để lệnh được ưu tiên chạy trên event loop tiếp theo
  };

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    
    // Dọn dẹp listener khi component bị hủy
    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          onClick={scrollToTop}
          // Hiệu ứng xuất hiện/biến mất mượt mà
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          transition={{ duration: 0.3 }}
          aria-label="Scroll to top"
          
          // ĐÃ SỬA: Nền Đỏ (bg-red-500), chữ Trắng (text-white)
          className="fixed bottom-8 right-8 z-50 p-3 bg-red-500 text-white rounded-full shadow-lg hover:bg-red-600 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500"
        >
          {/* Mũi tên TRẮNG để nổi bật trên nền đỏ */}
          <ChevronUp className="w-6 h-6 text-white" /> 
        </motion.button>
      )}
    </AnimatePresence>
);
};