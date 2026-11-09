import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import '../styles/cn-college.css';

import { CollegeBaseProvider } from '../components/cn-college/CollegeContext';
import { SmoothScroll } from '../components/cn-college/SmoothScroll';
import { CustomCursor } from '../components/cn-college/CustomCursor';

// College Pages
import Index from './cn-college/Index';
import AboutPage from './cn-college/AboutPage';
import CampusPage from './cn-college/CampusPage';
import CoursesPage from './cn-college/CoursesPage';
import AdmissionPage from './cn-college/AdmissionPage';
import AcademicsPage from './cn-college/AcademicsPage';
import FacilitiesPage from './cn-college/FacilitiesPage';
import StudentsPage from './cn-college/StudentsPage';
import ManagementPage from './cn-college/ManagementPage';
import GalleryPage from './cn-college/GalleryPage';
import NewsPage from './cn-college/NewsPage';
import ContactPage from './cn-college/ContactPage';
import NotFound from './cn-college/NotFound';

export default function ChhotanagpurInterCollegePage() {
  const location = useLocation();
  const basePath = location.pathname.startsWith('/institutions/chhotanagpur-inter-college')
    ? '/institutions/chhotanagpur-inter-college'
    : '/inter-college';

  return (
    <div className="cn-college-portal min-h-screen bg-white">
      <CollegeBaseProvider base={basePath}>
        <SmoothScroll>
          <CustomCursor />
          <Routes>
            <Route index element={<Index />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="campuses" element={<CampusPage />} />
            <Route path="campuses/:slug" element={<CampusPage />} />
            <Route path="courses" element={<CoursesPage />} />
            <Route path="admission" element={<AdmissionPage />} />
            <Route path="academics" element={<AcademicsPage />} />
            <Route path="facilities" element={<FacilitiesPage />} />
            <Route path="students" element={<StudentsPage />} />
            <Route path="management" element={<ManagementPage />} />
            <Route path="gallery" element={<GalleryPage />} />
            <Route path="news" element={<NewsPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </SmoothScroll>
      </CollegeBaseProvider>
    </div>
  );
}
