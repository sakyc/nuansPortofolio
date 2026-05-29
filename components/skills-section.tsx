'use client';

import { motion } from 'framer-motion';
import { staggerContainer, staggerItem, viewportConfig } from '@/lib/animations';

const skillCategories = [
  {
    title: 'Frontend',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Vue.js', 'Next.js', 'Tailwind CSS'],
    color: 'from-[#E8472E] to-[#F5A623]',
  },
  {
    title: 'Backend',
    skills: ['PHP/Laravel', 'Express.js', 'Node.js', 'Python', 'MySQL', 'Sequelize'],
    color: 'from-[#F5A623] to-[#E8472E]',
  },
  {
    title: 'Others',
    skills: ['Flutter (Mobile)', 'Video Editing', 'UI/UX Design'],
    color: 'from-[#E8472E] to-[#F5A623]',
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 px-4 md:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={viewportConfig}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#1C1C1C] mb-4 text-balance">
            Technical Skills
          </h2>
          <p className="text-[#888888] text-lg max-w-2xl mx-auto">
            A diverse tech stack covering full-stack development, mobile apps, and creative design.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={staggerItem}
              className="backdrop-blur-md bg-white border border-[#F0D5C0] rounded-2xl p-8 hover:border-[#E8472E] hover:shadow-lg hover:shadow-[#E8472E]/10 transition-all duration-300 hover:bg-[rgba(232,71,46,0.02)]"
            >
              <h3 className={`text-2xl font-bold bg-gradient-to-r ${category.color} bg-clip-text text-transparent mb-6`}>
                {category.title}
              </h3>
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                className="space-y-3"
              >
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill}
                    variants={staggerItem}
                    className="flex items-center gap-3"
                  >
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.color}`} />
                    <span className="text-[#1C1C1C] font-medium">{skill}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
