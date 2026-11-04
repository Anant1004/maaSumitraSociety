import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import '../styles/pathshala.css';

// Core Components
import PathshalaNavbar from '../components/pathshala-lms/PathshalaNavbar';
import PathshalaHero from '../components/pathshala-lms/PathshalaHero';
import PathshalaLeadership from '../components/pathshala-lms/PathshalaLeadership';
import PathshalaCourses from '../components/pathshala-lms/PathshalaCourses';
import PathshalaSidebar from '../components/pathshala-lms/PathshalaSidebar';
import PathshalaPathways from '../components/pathshala-lms/PathshalaPathways';
import PathshalaTestimonials from '../components/pathshala-lms/PathshalaTestimonials';
import PathshalaFooter from '../components/pathshala-lms/PathshalaFooter';

// Internal Views
import PathshalaAboutView from '../components/pathshala-lms/PathshalaAboutView';
import PathshalaCatalogView from '../components/pathshala-lms/PathshalaCatalogView';
import PathshalaContactView from '../components/pathshala-lms/PathshalaContactView';
import PathshalaGuidelinesView from '../components/pathshala-lms/PathshalaGuidelinesView';
import PathshalaTermsView from '../components/pathshala-lms/PathshalaTermsView';
import PathshalaPrivacyView from '../components/pathshala-lms/PathshalaPrivacyView';

// Interactive Modals
import PathshalaStudentPortalModal from '../components/pathshala-lms/PathshalaStudentPortalModal';
import PathshalaAdminLoginModal from '../components/pathshala-lms/PathshalaAdminLoginModal';
import PathshalaCourseDetailModal from '../components/pathshala-lms/PathshalaCourseDetailModal';
import PathshalaNoticeModal from '../components/pathshala-lms/PathshalaNoticeModal';

export default function PathshalaPage({ onOpenApplyModal }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { subpage } = useParams();

  // Tab State: 'home' | 'about' | 'catalog' | 'contact' | 'guidelines' | 'terms' | 'privacy'
  const [activeTab, setActiveTab] = useState('home');

  // Modal States
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedNotice, setSelectedNotice] = useState(null);

  // Sync tab with URL parameters or sub-routes
  useEffect(() => {
    // 1. Check URL path params
    if (subpage) {
      const validSubpages = ['about', 'catalog', 'contact', 'guidelines', 'terms', 'privacy'];
      if (validSubpages.includes(subpage)) {
        setActiveTab(subpage);
        return;
      }
    }

    // 2. Check query params (e.g. ?tab=about)
    const searchParams = new URLSearchParams(location.search);
    const tabParam = searchParams.get('tab');
    if (tabParam) {
      setActiveTab(tabParam);
      return;
    }

    // Default to home if on root pathshala route
    if (!subpage) {
      setActiveTab('home');
    }
  }, [subpage, location.search]);

  // Handle Tab Switch & URL Update
  const handleTabChange = (newTab) => {
    setActiveTab(newTab);
    const basePath = location.pathname.startsWith('/institution/maa-sumitra-ki-pathshala')
      ? '/institution/maa-sumitra-ki-pathshala'
      : '/pathshala';

    if (newTab === 'home') {
      navigate(basePath, { replace: true });
    } else {
      navigate(`${basePath}/${newTab}`, { replace: true });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="pathshala-wrapper">
      {/* 1. Header & Navigation (Replicated from Reference Website) */}
      <PathshalaNavbar
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        onOpenLoginModal={() => setIsLoginModalOpen(true)}
        onOpenAdminModal={() => setIsAdminModalOpen(true)}
      />

      {/* 2. Dynamic Content Views */}
      {activeTab === 'home' && (
        <div className="pathshala-home-view">
          {/* A. Hero Banner with Students & Waves */}
          <PathshalaHero />

          {/* B. Main 2-Column Content Grid */}
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Leadership Spotlight & Featured Courses */}
              <div className="lg:col-span-8 space-y-8">
                <PathshalaLeadership />
                <PathshalaCourses
                  onSelectCourse={(course) => setSelectedCourse(course)}
                />
              </div>

              {/* Right Column: Notices & Helpful Resources Sidebar */}
              <div className="lg:col-span-4">
                <PathshalaSidebar
                  onSelectNotice={(notice) => setSelectedNotice(notice)}
                  setActiveTab={handleTabChange}
                />
              </div>
            </div>
          </main>

          {/* C. Explore Pathways Grid */}
          <PathshalaPathways
            onSelectCategory={(category) => {
              handleTabChange('catalog');
            }}
          />

          {/* D. Voices of Students & Learners / Testimonials */}
          <PathshalaTestimonials />
        </div>
      )}

      {activeTab === 'about' && (
        <PathshalaAboutView setActiveTab={handleTabChange} />
      )}

      {activeTab === 'catalog' && (
        <PathshalaCatalogView
          setActiveTab={handleTabChange}
          onSelectCourse={(course) => setSelectedCourse(course)}
        />
      )}

      {activeTab === 'contact' && (
        <PathshalaContactView setActiveTab={handleTabChange} />
      )}

      {activeTab === 'guidelines' && (
        <PathshalaGuidelinesView setActiveTab={handleTabChange} />
      )}

      {activeTab === 'terms' && (
        <PathshalaTermsView setActiveTab={handleTabChange} />
      )}

      {activeTab === 'privacy' && (
        <PathshalaPrivacyView setActiveTab={handleTabChange} />
      )}

      {/* 3. Global Footer (Replicated from Reference Website) */}
      <PathshalaFooter
        setActiveTab={handleTabChange}
        onOpenLoginModal={() => setIsLoginModalOpen(true)}
      />

      {/* 4. Interactive Modals */}
      <PathshalaStudentPortalModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />

      <PathshalaAdminLoginModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
      />

      <PathshalaCourseDetailModal
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
      />

      <PathshalaNoticeModal
        notice={selectedNotice}
        onClose={() => setSelectedNotice(null)}
      />
    </div>
  );
}
