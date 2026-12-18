import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';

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
import ChhotanagpurInterCollegePage from './pages/ChhotanagpurInterCollegePage';
import PathshalaPage from './pages/PathshalaPage';
// import CoursesPage from './pages/CoursesPage';
// import AdmissionsPage from './pages/AdmissionsPage';
// import FacilitiesPage from './pages/FacilitiesPage';
import NoticesPage from './pages/NoticesPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import SupportUsPage from './pages/SupportUsPage';
import DonationPage from './pages/DonationPage';
import LeadershipMessagesPage from './pages/LeadershipMessagesPage';
import VisionMissionPage from './pages/VisionMissionPage';
import CommitteeMembersPage from './pages/CommitteeMembersPage';

// Modals
import AdmissionWizard from './components/admissions/AdmissionWizard';
import StudentPortalModal from './components/common/StudentPortalModal';
import SearchModal from './components/common/SearchModal';

function AppContent() {
  const location = useLocation();
  const isPathshala = location.pathname.startsWith('/institution/maa-sumitra-ki-pathshala') || location.pathname.startsWith('/pathshala');
  const isCollege = location.pathname.startsWith('/institutions/chhotanagpur-inter-college') || location.pathname.startsWith('/inter-college');
  const isStandalonePortal = isPathshala || isCollege;

  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isPortalModalOpen, setIsPortalModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [initialCourse, setInitialCourse] = useState('');

  const handleOpenApplyModal = (courseTitle = '') => {
    setInitialCourse(courseTitle);
    setIsApplyModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-gold-500 selection:text-navy-950 flex flex-col justify-between">
      {/* Reset Scroll position on route navigation */}
      <ScrollToTop />

      {/* Navigation Header (Only on standard Society pages; College & Pathshala have their own complete headers) */}
      {!isStandalonePortal && (
        <Navbar 
          onOpenApplyModal={() => handleOpenApplyModal()}
          onOpenPortalModal={() => setIsPortalModalOpen(true)}
          onOpenSearchModal={() => setIsSearchModalOpen(true)}
        />
      )}

      {/* Multi-Page Routes */}
      <main className="flex-grow">
        <Routes>
          <Route 
            path="/" 
            element={<HomePage onOpenApplyModal={(c) => handleOpenApplyModal(c)} />} 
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
            path="/committee-members" 
            element={<CommitteeMembersPage />} 
          />
          <Route 
            path="/committee" 
            element={<CommitteeMembersPage />} 
          />
          <Route 
            path="/degree-college" 
            element={<DegreeCollegePage onOpenApplyModal={(c) => handleOpenApplyModal(c)} />} 
          />

          {/* Chhotanagpur Inter College Dedicated Replicated Website */}
          <Route 
            path="/institutions/chhotanagpur-inter-college/*" 
            element={<ChhotanagpurInterCollegePage />} 
          />
          <Route 
            path="/inter-college/*" 
            element={<ChhotanagpurInterCollegePage />} 
          />

          {/* Maa Sumitra Ki Pathshala LMS */}
          <Route 
            path="/institution/maa-sumitra-ki-pathshala" 
            element={<PathshalaPage onOpenApplyModal={(c) => handleOpenApplyModal(c)} />} 
          />
          <Route 
            path="/institution/maa-sumitra-ki-pathshala/:subpage" 
            element={<PathshalaPage onOpenApplyModal={(c) => handleOpenApplyModal(c)} />} 
          />
          <Route 
            path="/pathshala" 
            element={<PathshalaPage onOpenApplyModal={(c) => handleOpenApplyModal(c)} />} 
          />
          <Route 
            path="/pathshala/:subpage" 
            element={<PathshalaPage onOpenApplyModal={(c) => handleOpenApplyModal(c)} />} 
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
          <Route 
            path="/donate" 
            element={<DonationPage />} 
          />
          <Route 
            path="/donation" 
            element={<DonationPage />} 
          />
        </Routes>
      </main>

      {/* Global Institutional Footer (Only on standard Society pages; College & Pathshala have their own complete footers) */}
      {!isStandalonePortal && (
        <Footer 
          onOpenApplyModal={() => handleOpenApplyModal()}
          onOpenPortalModal={() => setIsPortalModalOpen(true)}
        />
      )}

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

      {/* Global Floating Action Bar (Only on Society pages) */}
      {!isStandalonePortal && <FloatingActions />}
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Router>
        <AppContent />
      </Router>
    </LanguageProvider>
  );
}
