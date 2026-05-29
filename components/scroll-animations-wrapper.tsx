'use client';

import { motion, MotionProps } from 'framer-motion';
import { ReactNode } from 'react';
import { staggerContainer, viewportConfig } from '@/lib/animations';

interface ScrollAnimationsWrapperProps extends MotionProps {
  children: ReactNode;
  className?: string;
}

export function ScrollAnimationsWrapper({
  children,
  className = '',
  ...props
}: ScrollAnimationsWrapperProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
