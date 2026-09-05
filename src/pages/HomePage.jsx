import React from 'react';
import Hero from '../components/home/Hero';
import AboutSocietySection from '../components/home/AboutSocietySection';
import VisionMissionSection from '../components/home/VisionMissionSection';
import OurInstitutionsSection from '../components/home/OurInstitutionsSection';
import LeadershipMessagesSection from '../components/home/LeadershipMessagesSection';
import ProgramsSection from '../components/home/ProgramsSection';
import EducationalInitiativesSection from '../components/home/EducationalInitiativesSection';
import HealthcareSection from '../components/home/HealthcareSection';
import WomenEmpowermentSection from '../components/home/WomenEmpowermentSection';
import FutureProjectsSection from '../components/home/FutureProjectsSection';
import GallerySection from '../components/home/GallerySection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import DonationSection from '../components/home/DonationSection';
import ContactSection from '../components/home/ContactSection';
import SecretaryMessageSection from '../components/home/SecretaryMessageSection';
import PresidentMessageSection from '../components/home/PresidentMessageSection';

export default function HomePage({ onOpenApplyModal }) {
  return (
    <div className="space-y-0 overflow-x-hidden">
      {/* 1. Hero Showcase */}
      <Hero onOpenApplyModal={onOpenApplyModal} />

      {/* 2. About Society */}
      <AboutSocietySection />

      {/* 2.5. Secretary Message */}
      <SecretaryMessageSection />

      {/* 2.6. President Message */}
      <PresidentMessageSection />

      {/* 3. Vision & Mission */}
      <VisionMissionSection />

      {/* 4. Our Institutions */}
      {/* <OurInstitutionsSection onOpenApplyModal={onOpenApplyModal} /> */}

      {/* 5. Leadership Messages */}
      {/* <LeadershipMessagesSection /> */}

      {/* 6. Programs Explorer */}
      {/* <ProgramsSection onOpenApplyModal={onOpenApplyModal} /> */}

      {/* 7. Educational Initiatives */}
      {/* <EducationalInitiativesSection /> */}

      {/* 8. Healthcare Initiatives */}
      {/* <HealthcareSection /> */}

      {/* 9. Women Empowerment */}
      {/* <WomenEmpowermentSection /> */}

      {/* 10. Future Projects */}
      {/* <FutureProjectsSection /> */}

      {/* 11. Gallery with Pinterest Masonry & Lightbox */}
      <GallerySection />

      {/* 12. Testimonials Slider with Swiper.js */}
      {/* <TestimonialsSection /> */}

      {/* 13. Donation Hub (80G Exemption) */}
      <DonationSection />

      {/* 14. Contact Section */}
      <ContactSection />
    </div>
  );
}
