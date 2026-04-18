'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { DeviceFrame } from './device-frame';
import { TechStack } from './tech-stack';

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  deviceType: 'macbook' | 'iphone';
  technologies: string[];
  link?: string;
  className?: string;
}

export function ProjectCard({
  title,
  description,
  image,
  deviceType,
  technologies,
  link,
  className = '',
}: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`relative group cursor-pointer ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => link && window.open(link, '_blank')}
    >
      {/* Card Background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-slate-700/20 to-slate-900/40 rounded-2xl border border-white/10 group-hover:border-white/20 transition-colors duration-300"
        animate={{
          boxShadow: isHovered
            ? '0 20px 60px rgba(255, 255, 255, 0.15)'
            : '0 10px 30px rgba(0, 0, 0, 0.3)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 p-6 h-full flex flex-col">
        {/* Text Section */}
        <div className="mb-6">
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-2xl font-bold text-white mb-2"
          >
            {title}
          </motion.h3>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-slate-300 text-sm leading-relaxed"
          >
            {description}
          </motion.p>
        </div>

        {/* Device Frame */}
        <div className="relative flex-1 flex items-center justify-center mb-4">
          <motion.div
            animate={{
              scale: isHovered ? 1.05 : 1,
            }}
            transition={{ duration: 0.3 }}
            className="w-full"
          >
            <DeviceFrame type={deviceType} image={image} />
          </motion.div>

          {/* Tech Stack Overlay */}
          <TechStack technologies={technologies} isVisible={isHovered} />
        </div>
      </div>
    </motion.div>
  );
}
