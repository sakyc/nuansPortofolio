'use client';

import { HeroSection } from '@/components/hero-section';
import { Navbar } from '@/components/navbar';
import { AboutSection } from '@/components/about-section';
import { SkillsSection } from '@/components/skills-section';
import { ProjectsSection } from '@/components/projects-section';
import { CertificatesSection } from '@/components/certificates-section';
import { ContactSection } from '@/components/contact-section';
import { BackToTopButton } from '@/components/back-to-top-button';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <HeroSection />

      {/* About Section */}
      <AboutSection />

      {/* Skills Section */}
      <SkillsSection />

      {/* Projects Section */}
      <ProjectsSection />

      {/* Certificates Section */}
      <CertificatesSection />

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-[#F0D5C0] text-center text-[#888888] text-sm">
        <p>© 2024 Rifki Muhammad Fadhil. All rights reserved.</p>
      </footer>

      {/* Back to Top Button */}
      <BackToTopButton />
    </main>
  );
}

