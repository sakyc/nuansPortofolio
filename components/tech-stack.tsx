'use client';

import { motion } from 'framer-motion';

interface TechStackProps {
  technologies: string[];
  isVisible: boolean;
}

export function TechStack({ technologies, isVisible }: TechStackProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.3 }}
      className="absolute inset-0 flex items-end justify-center pb-6 pointer-events-none"
    >
      <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl px-4 py-3 flex gap-2 flex-wrap justify-center max-w-xs">
        {technologies.map((tech) => (
          <motion.span
            key={tech}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            className="px-3 py-1 bg-white/10 border border-white/20 rounded-lg text-xs font-medium text-white/90 whitespace-nowrap"
          >
            {tech}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}
