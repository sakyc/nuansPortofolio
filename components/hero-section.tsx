'use client';

import { motion } from 'framer-motion';
import { useTypewriter } from '@/hooks/useTypewriter';
import { staggerContainer, staggerItem, viewportConfig } from '@/lib/animations';

export function HeroSection() {
  const { displayedText, isDeleting } = useTypewriter({
    texts: ['Full-Stack Developer', 'Mobile Developer', 'UI Engineer', 'Problem Solver'],
    speed: 80,
    deleteSpeed: 40,
    delayBetweenTexts: 2000,
  });

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-24 pb-12">
      <div className="max-w-7xl w-full">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center"
        >
          {/* Left Column - Content (60%) */}
          <motion.div variants={staggerItem} className="lg:col-span-2 space-y-6">
            {/* Badge */}
            <motion.div
              variants={staggerItem}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(232,71,46,0.1)] border border-[#E8472E]"
            >
              <span className="w-2 h-2 rounded-full bg-[#E8472E]" />
              <span className="text-[#E8472E] text-sm font-medium">Welcome to my portfolio</span>
            </motion.div>

            {/* Headline with Typing Effect */}
            <motion.div variants={staggerItem}>
              <h1 className="text-5xl md:text-7xl font-bold text-[#1C1C1C] leading-tight">
                I&apos;m a{' '}
                <span className="bg-gradient-to-r from-[#E8472E] to-[#F5A623] bg-clip-text text-transparent">
                  {displayedText}
                  <span className={`ml-1 ${isDeleting ? 'opacity-50' : 'opacity-100'}`}>|</span>
                </span>
              </h1>
            </motion.div>

            {/* Subtext */}
            <motion.p variants={staggerItem} className="text-lg text-[#888888] max-w-2xl leading-relaxed">
              Full-stack developer from Cianjur, Indonesia. I specialize in building scalable web applications, mobile solutions, and creating exceptional digital experiences with modern technologies.
            </motion.p>

            {/* Stack Pills */}
            <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="flex flex-wrap gap-3">
              {['React', 'Next.js', 'Node.js', 'Flutter', 'UI/UX'].map((tech, idx) => (
                <motion.div
                  key={tech}
                  variants={staggerItem}
                  className="px-4 py-2 rounded-full bg-white border border-[#F0D5C0] text-[#1C1C1C] text-sm font-medium hover:border-[#E8472E] hover:bg-[rgba(232,71,46,0.02)] transition-all"
                >
                  {tech}
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={staggerItem} className="flex flex-col sm:flex-row gap-4 pt-4">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-[#E8472E] text-white font-semibold rounded-lg hover:bg-[#c73d27] transition-all shadow-lg hover:shadow-[#E8472E]/50 text-center"
              >
                Get In Touch
              </motion.a>
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-[#E8472E] font-semibold rounded-lg border border-[#F0D5C0] hover:border-[#E8472E] hover:bg-[rgba(232,71,46,0.02)] transition-all text-center"
              >
                View Work
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={staggerItem} className="flex items-center gap-4 pt-4">
              <span className="text-[#888888] text-sm">Follow:</span>
              <div className="flex gap-3">
                {[
                  { icon: '📘', link: 'https://www.linkedin.com/in/rifki-muhammad-fadhil-b366713a4/', label: 'LinkedIn' },
                  { icon: '🐙', link: 'https://github.com/sakyc', label: 'GitHub' },
                  { icon: '📷', link: 'https://www.instagram.com/_s4kyw/', label: 'Instagram' },
                ].map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.2, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-lg bg-white border border-[#F0D5C0] hover:border-[#E8472E] hover:bg-[rgba(232,71,46,0.08)] flex items-center justify-center text-lg hover:text-[#E8472E] transition-all"
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Avatar (40%) */}
          <motion.div variants={staggerItem} className="relative h-96 lg:h-full flex items-center justify-center">
            {/* Avatar Frame */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="relative w-64 h-64 rounded-3xl bg-[#F5E8DF] border-4 border-[#F0D5C0] shadow-2xl overflow-hidden flex items-center justify-center text-7xl"
            >
              👨‍💻
            </motion.div>

            {/* Floating Badges */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              {[
                { icon: '⚡', offset: 'top-0 left-8' },
                { icon: '🎨', offset: 'top-8 right-0' },
                { icon: '💡', offset: 'bottom-8 right-8' },
                { icon: '🚀', offset: 'bottom-0 left-12' },
              ].map((badge, idx) => (
                <motion.div
                  key={idx}
                  animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 3, repeat: Infinity, delay: idx * 0.5 }}
                  className={`absolute ${badge.offset} w-12 h-12 rounded-full bg-white border-2 border-[#E8472E] flex items-center justify-center text-lg shadow-lg`}
                >
                  {badge.icon}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={viewportConfig}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { label: 'Projects', value: '15+' },
            { label: 'Experience', value: '3+ yrs' },
            { label: 'Clients', value: '50+' },
            { label: 'Certificates', value: '10+' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white border border-[#F0D5C0] hover:border-[#E8472E] transition-colors"
            >
              <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#E8472E] to-[#F5A623] bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-[#888888] text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
