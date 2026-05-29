'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useScrollListener } from '@/hooks/useScrollListener';
import { ArrowUp } from 'lucide-react';

export function BackToTopButton() {
  const { isVisible, scrollToTop } = useScrollListener({ threshold: 300 });

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-40 w-12 h-12 rounded-full bg-[#E8472E] text-white shadow-lg hover:shadow-xl flex items-center justify-center transition-all duration-300"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Back to top"
        >
          <ArrowUp size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
