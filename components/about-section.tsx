'use client';

import { motion } from 'framer-motion';
import { sectionVariants, staggerContainer, staggerItem, viewportConfig } from '@/lib/animations';

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          {/* Left - Content */}
          <motion.div variants={staggerItem}>
            <h2 className="text-4xl md:text-5xl font-bold text-[#1C1C1C] mb-6 text-balance">
              About Me
            </h2>
            <div className="space-y-4 text-[#888888] text-lg leading-relaxed">
              <p>
                I&apos;m Rifki Muhammad Fadhil, a full-stack developer from Cianjur, Indonesia, currently studying Software Engineering at SMKN 1 Cianjur. With a passion for creating elegant, user-centric digital solutions, I specialize in building scalable web and mobile applications.
              </p>
              <p>
                My journey in tech began with curiosity about how things work online, evolving into a deep commitment to mastering full-stack development. I combine technical expertise with creative problem-solving to deliver projects that not only meet requirements but exceed expectations.
              </p>
              <p>
                Beyond coding, I&apos;m passionate about volleyball, which has taught me teamwork and discipline—values I bring into every collaborative project. I believe great software is built through continuous learning, innovation, and attention to detail.
              </p>
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={viewportConfig}
              className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-[#F0D5C0]"
            >
              {[
                { number: '15+', label: 'Projects' },
                { number: '3yrs+', label: 'Experience' },
                { number: '50+', label: 'Happy Clients' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#E8472E] to-[#F5A623] bg-clip-text text-transparent">
                    {stat.number}
                  </div>
                  <div className="text-[#888888] text-sm mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right - Visual Element */}
          <motion.div
            variants={staggerItem}
            className="backdrop-blur-md bg-gradient-to-br from-[#E8472E]/5 to-[#F5A623]/5 border border-[#F0D5C0] rounded-3xl p-8 md:p-12 flex items-center justify-center min-h-96"
          >
            <div className="text-center">
              <div className="mb-6">
                <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-r from-[#E8472E] to-[#F5A623] p-1">
                  <div className="w-full h-full rounded-full bg-background flex items-center justify-center text-5xl">
                    👨‍💻
                  </div>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-[#1C1C1C] mb-2">Rifki Muhammad Fadhil</h3>
              <p className="text-[#888888] mb-4">Full-Stack Developer & Problem Solver</p>
              <div className="flex justify-center gap-4">
                <a
                  href="https://www.instagram.com/_s4kyw/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-white border border-[#F0D5C0] hover:border-[#E8472E] hover:bg-[rgba(232,71,46,0.08)] text-[#1C1C1C] hover:text-[#E8472E] transition-all"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0m3.6 12c0 1.99-1.61 3.6-3.6 3.6s-3.6-1.61-3.6-3.6 1.61-3.6 3.6-3.6 3.6 1.61 3.6 3.6" />
                  </svg>
                </a>
                <a
                  href="https://github.com/sakyc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-white border border-[#F0D5C0] hover:border-[#E8472E] hover:bg-[rgba(232,71,46,0.08)] text-[#1C1C1C] hover:text-[#E8472E] transition-all"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.6.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/in/rifki-muhammad-fadhil-b366713a4/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-white border border-[#F0D5C0] hover:border-[#E8472E] hover:bg-[rgba(232,71,46,0.08)] text-[#1C1C1C] hover:text-[#E8472E] transition-all"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
