'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, staggerItem, viewportConfig } from '@/lib/animations';

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section id="contact" className="py-20 px-4 md:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={viewportConfig}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#1C1C1C] mb-4 text-balance">
            Let&apos;s Work Together
          </h2>
          <p className="text-[#888888] text-lg max-w-2xl mx-auto">
            Ready to bring your ideas to life? Get in touch and let&apos;s create something amazing together.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
        >
          {/* Contact Info Cards */}
          {[
            {
              icon: '📧',
              label: 'Email',
              value: 'suadirection01@gmail.com',
              link: 'mailto:suadirection01@gmail.com',
            },
            {
              icon: '📱',
              label: 'Phone',
              value: '+62 822-9578-7012',
              link: 'tel:+6282295787012',
            },
            {
              icon: '📍',
              label: 'Location',
              value: 'Cianjur, Indonesia',
              link: '#',
            },
          ].map((contact) => (
            <motion.a
              key={contact.label}
              href={contact.link}
              variants={staggerItem}
              className="group backdrop-blur-md bg-white border border-[#F0D5C0] rounded-2xl p-6 hover:border-[#E8472E] hover:shadow-lg hover:shadow-[#E8472E]/10 transition-all duration-300 text-center cursor-pointer"
            >
              <div className="text-4xl mb-4">{contact.icon}</div>
              <h3 className="text-xl font-semibold text-[#1C1C1C] mb-2">{contact.label}</h3>
              <p className="text-[#888888] group-hover:text-[#E8472E] transition-colors">
                {contact.value}
              </p>
            </motion.a>
          ))}
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={viewportConfig}
          className="max-w-2xl mx-auto backdrop-blur-md bg-white border border-[#F0D5C0] rounded-3xl p-8 md:p-12"
        >
          {submitted ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-8"
            >
              <div className="text-5xl mb-4">✨</div>
              <h3 className="text-2xl font-bold text-[#1C1C1C] mb-2">Message Sent!</h3>
              <p className="text-[#888888]">Thank you for reaching out. I&apos;ll get back to you soon!</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-[#1C1C1C] mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-[#FDF6F0] border border-[#F0D5C0] text-[#1C1C1C] placeholder-[#888888] focus:outline-none focus:border-[#E8472E] focus:ring-1 focus:ring-[#E8472E] transition-all"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#1C1C1C] mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-[#FDF6F0] border border-[#F0D5C0] text-[#1C1C1C] placeholder-[#888888] focus:outline-none focus:border-[#E8472E] focus:ring-1 focus:ring-[#E8472E] transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-[#1C1C1C] mb-2">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg bg-[#FDF6F0] border border-[#F0D5C0] text-[#1C1C1C] placeholder-[#888888] focus:outline-none focus:border-[#E8472E] focus:ring-1 focus:ring-[#E8472E] transition-all resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full px-6 py-3 bg-gradient-to-r from-[#E8472E] to-[#F5A623] text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-[#E8472E]/50 transition-all duration-300"
              >
                Send Message
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
