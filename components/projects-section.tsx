'use client';

import { motion } from 'framer-motion';
import { ProjectCard } from '@/components/project-card';
import { staggerContainer, staggerItem, viewportConfig } from '@/lib/animations';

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

export function ProjectsSection() {
  return (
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
  );
}
