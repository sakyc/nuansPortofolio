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
  const [tiltStyle, setTiltStyle] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const rotateY = ((mouseX - centerX) / centerX) * 8;
    const rotateX = ((centerY - mouseY) / centerY) * 8;

    setTiltStyle({ rotateX, rotateY });
  };

  const handleMouseLeave = () => {
    setTiltStyle({ rotateX: 0, rotateY: 0 });
    setIsHovered(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`relative group cursor-pointer perspective ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => link && window.open(link, '_blank')}
      style={{
        transformStyle: 'preserve-3d' as const,
        transform: `perspective(1000px) rotateX(${tiltStyle.rotateX}deg) rotateY(${tiltStyle.rotateY}deg)`,
        transition: isHovered ? 'none' : 'transform 500ms ease-out',
      }}
    >
      {/* Card Background */}
      <motion.div
        className="absolute inset-0 bg-white rounded-2xl border border-[#F0D5C0] group-hover:border-[#E8472E] transition-colors duration-300"
        animate={{
          boxShadow: isHovered
            ? '0 20px 60px rgba(232, 71, 46, 0.2)'
            : '0 10px 30px rgba(0, 0, 0, 0.05)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 p-6 h-full flex flex-col">
        {/* Text Section */}
        <div className="mb-6">
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-2xl font-bold text-[#1C1C1C] mb-2"
          >
            {title}
          </motion.h3>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-[#888888] text-sm leading-relaxed"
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
