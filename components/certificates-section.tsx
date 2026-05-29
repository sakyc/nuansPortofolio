'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { staggerContainer, staggerItem, viewportConfig } from '@/lib/animations';

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
}

const certificates: Certificate[] = [
  {
    id: '1',
    title: 'Full-Stack Web Development',
    issuer: 'Udemy',
    date: '2024',
    category: 'Web Dev',
  },
  {
    id: '2',
    title: 'React Advanced Patterns',
    issuer: 'Coursera',
    date: '2024',
    category: 'Web Dev',
  },
  {
    id: '3',
    title: 'Flutter Mobile Development',
    issuer: 'Google',
    date: '2023',
    category: 'Mobile',
  },
  {
    id: '4',
    title: 'UI/UX Design Fundamentals',
    issuer: 'Interaction Design Foundation',
    date: '2023',
    category: 'Design',
  },
  {
    id: '5',
    title: 'Node.js and Express.js',
    issuer: 'Udemy',
    date: '2023',
    category: 'Web Dev',
  },
  {
    id: '6',
    title: 'Database Design with SQL',
    issuer: 'DataCamp',
    date: '2023',
    category: 'Web Dev',
  },
];

const categories = ['All', 'Web Dev', 'Mobile', 'Design'];

interface CertificateCardProps {
  certificate: Certificate;
}

function CertificateCard({ certificate }: CertificateCardProps) {
  return (
    <motion.div
      layout
      variants={staggerItem}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className="bg-white border border-[#F0D5C0] rounded-xl p-6 hover:border-[#E8472E] hover:shadow-lg hover:shadow-[#E8472E]/10 transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-[#1C1C1C] mb-1">{certificate.title}</h3>
          <p className="text-[#888888] text-sm">{certificate.issuer}</p>
        </div>
        <div className="px-3 py-1 bg-gradient-to-r from-[#E8472E]/10 to-[#F5A623]/10 border border-[#E8472E]/30 rounded-full">
          <span className="text-xs font-medium text-[#E8472E]">{certificate.category}</span>
        </div>
      </div>
      <p className="text-[#888888] text-xs">{certificate.date}</p>
    </motion.div>
  );
}

export function CertificatesSection() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredCertificates = activeCategory === 'All'
    ? certificates
    : certificates.filter((cert) => cert.category === activeCategory);

  return (
    <section id="certificates" className="py-20 px-4 md:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={viewportConfig}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#1C1C1C] mb-4 text-balance">
            Certifications & Achievements
          </h2>
          <p className="text-[#888888] text-lg max-w-2xl mx-auto">
            Professional certifications and achievements that validate my expertise in full-stack development.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={viewportConfig}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`relative px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'text-white bg-gradient-to-r from-[#E8472E] to-[#F5A623]'
                  : 'text-[#1C1C1C] bg-white border border-[#F0D5C0] hover:border-[#E8472E]'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Certificates Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="wait">
            {filteredCertificates.map((certificate) => (
              <CertificateCard key={certificate.id} certificate={certificate} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredCertificates.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-[#888888] text-lg">No certificates in this category yet.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
