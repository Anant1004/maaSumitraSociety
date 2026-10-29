import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layout & Global Components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/common/ScrollToTop';
import FloatingActions from './components/common/FloatingActions';

// Multi-page Views
import HomePage from './pages/HomePage';
import AboutSocietyPage from './pages/AboutSocietyPage';
import DegreeCollegePage from './pages/DegreeCollegePage';
import InterCollegePage from './pages/InterCollegePage';
import PathshalaPage from './pages/PathshalaPage';
// import CoursesPage from './pages/CoursesPage';
// import AdmissionsPage from './pages/AdmissionsPage';
import FacilitiesPage from './pages/FacilitiesPage';
import NoticesPage from './pages/NoticesPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import SupportUsPage from './pages/SupportUsPage';
import LeadershipMessagesPage from './pages/LeadershipMessagesPage';
import VisionMissionPage from './pages/VisionMissionPage';
import MandatoryDisclosuresPage from './pages/MandatoryDisclosuresPage';

// Modals
import AdmissionWizard from './components/admissions/AdmissionWizard';
import StudentPortalModal from './components/common/StudentPortalModal';
import SearchModal from './components/common/SearchModal';
import MandatoryDisclosuresModal from './components/compliance/MandatoryDisclosuresModal';

export default function App() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isPortalModalOpen, setIsPortalModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isComplianceModalOpen, setIsComplianceModalOpen] = useState(false);
  const [initialCourse, setInitialCourse] = useState('');

  const handleOpenApplyModal = (courseTitle = '') => {
    setInitialCourse(courseTitle);
    setIsApplyModalOpen(true);
  };

  return (
    <Router>
      {/* Reset Scroll position on route navigation */}
      <ScrollToTop />

      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-gold-500 selection:text-navy-950 flex flex-col justify-between">
        
        {/* Navigation Header */}
        <Navbar 
          onOpenApplyModal={() => handleOpenApplyModal()}
          onOpenPortalModal={() => setIsPortalModalOpen(true)}
          onOpenSearchModal={() => setIsSearchModalOpen(true)}
          onOpenComplianceModal={() => setIsComplianceModalOpen(true)}
        />

        {/* Multi-Page Routes */}
        <main className="flex-grow">
          <Routes>
            <Route 
              path="/" 
              element={
                <HomePage 
                  onOpenApplyModal={(c) => handleOpenApplyModal(c)} 
                  onOpenPortalModal={() => setIsPortalModalOpen(true)}
                  onOpenSearchModal={() => setIsSearchModalOpen(true)}
                  onOpenComplianceModal={() => setIsComplianceModalOpen(true)}
                />
              } 
            />
            <Route 
              path="/about-society" 
              element={<AboutSocietyPage />} 
            />
            <Route 
              path="/leadership-messages" 
              element={<LeadershipMessagesPage />} 
            />
            <Route 
              path="/vision-mission" 
              element={<VisionMissionPage />} 
            />
            <Route 
              path="/mandatory-disclosures" 
              element={<MandatoryDisclosuresPage />} 
            />
            <Route 
              path="/degree-college" 
              element={<DegreeCollegePage onOpenApplyModal={(c) => handleOpenApplyModal(c)} />} 
            />
            <Route 
              path="/inter-college" 
              element={<InterCollegePage onOpenApplyModal={(c) => handleOpenApplyModal(c)} />} 
            />
            <Route 
              path="/pathshala" 
              element={<PathshalaPage onOpenApplyModal={(c) => handleOpenApplyModal(c)} />} 
            />
            {/* <Route 
              path="/courses" 
              element={<CoursesPage onOpenApplyModal={(c) => handleOpenApplyModal(c)} />} 
            /> */}
            {/* <Route 
              path="/admissions" 
              element={<AdmissionsPage onOpenApplyModal={(c) => handleOpenApplyModal(c)} />} 
            /> */}
            <Route 
              path="/facilities" 
              element={<FacilitiesPage />} 
            />
            <Route 
              path="/notices" 
              element={<NoticesPage />} 
            />
            <Route 
              path="/gallery" 
              element={<GalleryPage />} 
            />
            <Route 
              path="/contact" 
              element={<ContactPage />} 
            />
            <Route 
              path="/support-us" 
              element={<SupportUsPage />} 
            />
          </Routes>
        </main>

        {/* Global Institutional Footer */}
        <Footer 
          onOpenApplyModal={() => handleOpenApplyModal()}
          onOpenPortalModal={() => setIsPortalModalOpen(true)}
          onOpenComplianceModal={() => setIsComplianceModalOpen(true)}
        />

        {/* Global Interactive Modals */}
        <AdmissionWizard 
          isOpen={isApplyModalOpen}
          onClose={() => setIsApplyModalOpen(false)}
          initialCourse={initialCourse}
        />

        <StudentPortalModal 
          isOpen={isPortalModalOpen}
          onClose={() => setIsPortalModalOpen(false)}
          onOpenApplyModal={(course) => handleOpenApplyModal(course)}
        />

        <SearchModal 
          isOpen={isSearchModalOpen}
          onClose={() => setIsSearchModalOpen(false)}
          onScrollToSection={() => {}}
          onOpenApplyModal={(course) => handleOpenApplyModal(course)}
        />

        <MandatoryDisclosuresModal 
          isOpen={isComplianceModalOpen}
          onClose={() => setIsComplianceModalOpen(false)}
        />

        {/* Global Floating Action Bar */}
        <FloatingActions />

      </div>
    </Router>
  );
}
