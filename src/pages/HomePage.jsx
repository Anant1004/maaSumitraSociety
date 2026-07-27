import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/home/Hero';
import SocietyOverview from '../components/home/SocietyOverview';
import DegreeCollegeSpotlight from '../components/home/DegreeCollegeSpotlight';
import CourseCatalog from '../components/courses/CourseCatalog';
import AdmissionProcess from '../components/admissions/AdmissionProcess';
import FacilitiesShowcase from '../components/facilities/FacilitiesShowcase';
import NoticeBoard from '../components/notices/NoticeBoard';
import PhotoGallery from '../components/gallery/PhotoGallery';
import ContactSection from '../components/contact/ContactSection';

export default function HomePage({ onOpenApplyModal }) {
  return (
    <div className="space-y-0">
      {/* Hero Banner Showcase */}
      <Hero 
        onOpenApplyModal={onOpenApplyModal}
        onScrollToSection={() => {}}
      />

      {/* Society Overview */}
      <SocietyOverview />

      {/* Flagship Spotlight: Maa Sumitra Degree College */}
      <DegreeCollegeSpotlight 
        onOpenApplyModal={onOpenApplyModal}
        onScrollToSection={() => {}}
      />

      {/* Academic Courses Explorer */}
      <CourseCatalog 
        onOpenApplyModal={onOpenApplyModal}
      />

      {/* Admission Process & Fees */}
      <AdmissionProcess 
        onOpenApplyModal={onOpenApplyModal}
      />

      {/* Campus Facilities */}
      <FacilitiesShowcase />

      {/* Official Bulletins */}
      <NoticeBoard />

      {/* Media Gallery */}
      <PhotoGallery />

      {/* Contact Section */}
      <ContactSection />
    </div>
  );
}
