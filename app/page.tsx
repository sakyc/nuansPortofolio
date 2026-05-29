'use client';

import { motion } from 'framer-motion';
import { Navbar } from '@/components/navbar';
import { Spotlight } from '@/components/spotlight';
import { ProjectCard } from '@/components/project-card';
import { TypingEffect } from '@/components/typing-effect';
import { SkillsSection } from '@/components/skills-section';
import { AboutSection } from '@/components/about-section';
import { ContactSection } from '@/components/contact-section';
import { CertificatesSection } from '@/components/certificates-section';
import { BackToTopButton } from '@/components/back-to-top-button';
import { sectionVariants, staggerContainer, staggerItem, viewportConfig } from '@/lib/animations';

const projects = [
  {
    id: 1,
    title: 'NuansPresens',
    description: 'Engineered a secure attendance system featuring Dynamic QR Anti-Fraud & Role-Based Access Control (RBAC). Real-time notifications, points system, and performance analytics.',
    image: '/nuans-presens.png',
    deviceType: 'iphone' as const,
    technologies: ['Express.js', 'Next.js', 'MySQL', 'TypeScript'],
    link: 'https://nuans-presens-fe.vercel.app/',
    className: 'md:col-span-1',
  },
  {
    id: 2,
    title: 'Al-Quran Digital',
    description: 'A modern Quran web application with daily verses, chapter listings, and personalized spiritual content. Built with responsive design and smooth user experience.',
    image: '/alquran.png',
    deviceType: 'iphone' as const,
    technologies: ['React.js', 'TypeScript', 'Tailwind CSS', 'REST API'],
    link: 'https://alqurann-web.vercel.app/',
    className: 'md:col-span-1',
  },
  {
    id: 3,
    title: 'LarisKas',
    description: 'A real-time mobile POS system for retail and business management. Includes sales tracking, inventory management, reports, and integrated payment processing.',
    image: '/lariskas.png',
    deviceType: 'iphone' as const,
    technologies: ['Flutter', 'Laravel API', 'Firebase', 'PostgreSQL'],
    link: 'https://lariskas.vercel.app/',
    className: 'md:col-span-2',
  },
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' as const },
  },
};

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background overflow-x-hidden">
      {/* Navbar */}
      <Navbar />

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <section id="home" className="min-h-screen flex flex-col items-center justify-center px-4 pt-24 pb-12">
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center mb-12 max-w-4xl mx-auto"
          >
            <p className="text-[#E8472E] text-lg font-semibold mb-4">Welcome to my portfolio</p>
            <h1 className="text-5xl md:text-7xl font-bold text-[#1C1C1C] mb-6 text-balance">
              I&apos;m a{' '}
              <span className="bg-gradient-to-r from-[#E8472E] to-[#F5A623] bg-clip-text text-transparent">
                <TypingEffect
                  texts={['Full-Stack Developer', 'Creative Coder', 'Problem Solver']}
                  speed={50}
                  delayBetweenTexts={2000}
                />
              </span>
            </h1>
            <p className="text-lg md:text-xl text-[#888888] text-balance max-w-3xl mx-auto leading-relaxed">
              Let me introduce myself, my name is Rifki Muhammad Fadhil, a full-stack developer from Cianjur, Indonesia. I specialize in building scalable web applications, mobile solutions, and creating exceptional digital experiences with modern technologies.
            </p>

            {/* CTA and Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-10"
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-[#E8472E] text-white font-semibold rounded-lg hover:bg-[#c73d27] transition-all duration-300 shadow-lg hover:shadow-[#E8472E]/50"
              >
                Hire Me
              </motion.a>

              <div className="flex items-center gap-4">
                <span className="text-[#888888] text-sm">Follow me:</span>
                <div className="flex gap-3">
                  {[
                    {
                      icon: (
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0m3.6 12c0 1.99-1.61 3.6-3.6 3.6s-3.6-1.61-3.6-3.6 1.61-3.6 3.6-3.6 3.6 1.61 3.6 3.6" />
                        </svg>
                      ),
                      link: 'https://www.instagram.com/_s4kyw/',
                      label: 'Instagram',
                    },
                    {
                      icon: (
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.6.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                        </svg>
                      ),
                      link: 'https://github.com/sakyc',
                      label: 'GitHub',
                    },
                    {
                      icon: (
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                        </svg>
                      ),
                      link: 'https://www.linkedin.com/in/rifki-muhammad-fadhil-b366713a4/',
                      label: 'LinkedIn',
                    },
                  ].map((social) => (
                    <motion.a
                      key={social.label}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.2, y: -3 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-3 rounded-lg bg-white border border-[#F0D5C0] hover:border-[#E8472E] hover:bg-[rgba(232,71,46,0.08)] text-[#1C1C1C] hover:text-[#E8472E] transition-all duration-300"
                    >
                      {social.icon}
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-12"
          >
            <div className="flex flex-col items-center gap-2">
              <span className="text-sm text-[#888888]">Scroll to explore</span>
              <svg
                className="w-6 h-6 text-[#888888]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </div>
          </motion.div>
        </section>

        {/* About Section */}
        <AboutSection />

        {/* Skills Section */}
        <SkillsSection />

        {/* Projects Section */}
        <section id="projects" className="py-20 px-4 md:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={viewportConfig}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-[#1C1C1C] mb-4 text-balance">
                Featured Projects
              </h2>
              <p className="text-[#888888] text-lg max-w-2xl mx-auto">
                A selection of innovative projects built with cutting-edge technologies and modern development practices.
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {projects.map((project) => (
                <motion.div key={project.id} variants={staggerItem}>
                  <ProjectCard
                    title={project.title}
                    description={project.description}
                    image={project.image}
                    deviceType={project.deviceType}
                    technologies={project.technologies}
                    link={project.link}
                    className={project.className}
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Certificates Section */}
        <CertificatesSection />

        {/* Contact Section */}
        <ContactSection />

        {/* Footer */}
        <footer className="py-8 px-4 border-t border-[#F0D5C0] text-center text-[#888888] text-sm">
          <p>© 2024 Rifki Muhammad Fadhil. All rights reserved.</p>
        </footer>
      </div>

      {/* Back to Top Button */}
      <BackToTopButton />
    </main>
  );
}

