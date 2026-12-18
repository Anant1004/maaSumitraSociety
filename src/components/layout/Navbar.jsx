import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Phone, Mail, Award, BookOpen, GraduationCap, Menu, X, Globe, Languages,
  Search, UserCheck, ChevronDown, Bell, Landmark, Home, Image, User, Users, Info, Target, ShieldCheck, HeartHandshake, Atom, LogIn, Heart
} from 'lucide-react';

// Inlined institution contact & registration metadata
const collegeData = {
  collegeCode: '25014',
  naacGrade: "Grade 'B+'",
  ugcStatus: 'UGC Recognized 2(f) & 12(B)',
  contact: { phone: '+91 94311 25482', email: 'mstdc.bokaro@gmail.com' }
};
const interCollegeData = {
  jacCode: 'CNIC-BK',
  contact: { phone: '+91 94150 12345', email: 'cnic.bokaro@gmail.com' }
};
const pathshalaData = {
  code: 'MSKP-DIGI',
  contact: { phone: '+91 94150 12345', email: 'pathshala@maasumitrasociety.edu.in' }
};
const societyData = {
  phone: '+91 94311 25482',
  email: 'info@maasumitrasociety.edu.in'
};

export default function Navbar({
  onOpenApplyModal,
  onOpenPortalModal,
  onOpenSearchModal
}) {
  const { lang, setLang } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [institutionsOpen, setInstitutionsOpen] = useState(false);
  const institutionsRef = useRef(null);
  const [showNavRibbon, setShowNavRibbon] = useState(true);
  const lastScrollY = useRef(0);
  const location = useLocation();

  const isDegreeCollege = location.pathname.startsWith('/degree-college');
  const isInterCollege = location.pathname.startsWith('/inter-college');
  const isPathshala = location.pathname.startsWith('/pathshala') || location.pathname.startsWith('/institution/maa-sumitra-ki-pathshala');
  const isAnyInstitution = isDegreeCollege || isInterCollege || isPathshala;

  useEffect(() => {
    setMobileMenuOpen(false);
    setInstitutionsOpen(false);
  }, [location.pathname]);

  const isTransitioning = useRef(false);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (isTransitioning.current) {
        lastScrollY.current = window.pageYOffset || document.documentElement.scrollTop;
        return;
      }

      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.pageYOffset || document.documentElement.scrollTop;

          // Always show navbar at the top of the page
          if (currentScrollY <= 80) {
            if (!showNavRibbon) {
              setShowNavRibbon(true);
              isTransitioning.current = true;
              setTimeout(() => {
                isTransitioning.current = false;
                lastScrollY.current = window.pageYOffset || document.documentElement.scrollTop;
              }, 320);
            }
            lastScrollY.current = currentScrollY;
          } else {
            const diff = currentScrollY - lastScrollY.current;

            // Intentional scroll threshold to prevent micro-jitter
            if (Math.abs(diff) >= 15) {
              if (diff > 0 && currentScrollY > 150) {
                // Scrolling DOWN past header -> HIDE nav ribbon
                if (showNavRibbon) {
                  setShowNavRibbon(false);
                  setInstitutionsOpen(false);
                  isTransitioning.current = true;
                  setTimeout(() => {
                    isTransitioning.current = false;
                    lastScrollY.current = window.pageYOffset || document.documentElement.scrollTop;
                  }, 320);
                }
              } else if (diff < 0) {
                // Scrolling UP -> SHOW nav ribbon
                if (!showNavRibbon) {
                  setShowNavRibbon(true);
                  isTransitioning.current = true;
                  setTimeout(() => {
                    isTransitioning.current = false;
                    lastScrollY.current = window.pageYOffset || document.documentElement.scrollTop;
                  }, 320);
                }
              }
              lastScrollY.current = currentScrollY;
            }
          }

          ticking = false;
        });

        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [showNavRibbon]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (institutionsRef.current && !institutionsRef.current.contains(event.target)) {
        setInstitutionsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinkClass = ({ isActive }) =>
    `px-4 xl:px-4.5 py-2.5 text-xs xl:text-sm font-semibold transition-colors flex items-center gap-1 whitespace-nowrap ${isActive
      ? 'bg-[#2B3A8C] text-white shadow-sm'
      : 'text-white/90 hover:text-white hover:bg-[#202B6D]'
    }`;

  const isInstitutionsActive = ['/degree-college', '/inter-college', '/institutions/chhotanagpur-inter-college', '/pathshala', '/institution/maa-sumitra-ki-pathshala'].some(p => location.pathname.startsWith(p));

  // Dynamic Contact info
  const currentPhone = isDegreeCollege
    ? (collegeData?.contact?.phone || '+91 94311 25482')
    : isInterCollege
      ? (interCollegeData?.contact?.phone || '+91 94150 12345')
      : isPathshala
        ? (pathshalaData?.contact?.phone || '+91 94150 12345')
        : societyData?.phone?.split('/')[0];

  const currentEmail = isDegreeCollege
    ? (collegeData?.contact?.email || 'mstdc.bokaro@gmail.com')
    : isInterCollege
      ? (interCollegeData?.contact?.email || 'cnic.bokaro@gmail.com')
      : isPathshala
        ? (pathshalaData?.contact?.email || 'pathshala@maasumitrasociety.edu.in')
        : societyData?.email;

  return (
    <header className="sticky top-0 z-50 w-full shadow-md bg-white">
      {/* 1. Top Contact & Utility Bar */}
      <div className="bg-[#0A1128] text-slate-200 text-xs py-1.5 px-4 sm:px-8 border-b border-white/5 flex items-center justify-between gap-2">
        {/* Left: Registration Tag & Contact Info */}
        <div className="flex items-center gap-3 sm:gap-6 flex-wrap">
          {isDegreeCollege ? (
            <div className="flex items-center gap-2">
              <span className="bg-[#B91C1C] text-white font-bold px-2 py-0.5 rounded text-[11px] sm:text-xs uppercase tracking-wider flex items-center gap-1 shrink-0">
                <Award size={11} /> BBMKU Code: {collegeData.collegeCode}
              </span>
              <p className="truncate text-slate-300 text-xs hidden sm:block">
                <span className="text-amber-300 font-semibold">{collegeData.naacGrade}</span> • {collegeData.ugcStatus}
              </p>
            </div>
          ) : isInterCollege ? (
            <div className="flex items-center gap-2">
              <span className="bg-[#1D4ED8] text-white font-bold px-2 py-0.5 rounded text-[11px] sm:text-xs uppercase tracking-wider flex items-center gap-1 shrink-0">
                <GraduationCap size={11} /> JAC Code: {interCollegeData.jacCode}
              </span>
              <p className="truncate text-slate-300 text-xs hidden sm:block">
                <span className="text-amber-300 font-semibold">Class 11 &amp; 12</span> • Intermediate (+2)
              </p>
            </div>
          ) : isPathshala ? (
            <div className="flex items-center gap-2">
              <span className="bg-[#047857] text-white font-bold px-2 py-0.5 rounded text-[11px] sm:text-xs uppercase tracking-wider flex items-center gap-1 shrink-0">
                <BookOpen size={11} /> Code: {pathshalaData.code}
              </span>
              <p className="truncate text-slate-300 text-xs hidden sm:block">
                <span className="text-amber-300 font-semibold">Free Primary Education</span> • Smart Digital Classes
              </p>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <span className="bg-[#B91C1C] text-white font-bold px-2 py-0.5 rounded text-[11px] sm:text-xs uppercase tracking-wider flex items-center gap-1 shrink-0">
                <Bell size={11} /> Regd. No - 13
              </span>
              <p className="truncate text-slate-300 text-xs hidden sm:block">
                <span className="text-amber-300 font-semibold">Year: 2007-08</span>
              </p>
            </div>
          )}

          <a
            href={`tel:${currentPhone.replace(/[^0-9+]/g, '')}`}
            className="hidden md:flex items-center gap-1.5 text-xs text-slate-300 hover:text-amber-300 transition-colors"
          >
            <Phone size={13} className="text-white/80" />
            <span>{currentPhone}</span>
          </a>


        </div>

        {/* Right: Admin / Student Portal Login & Society Portal Link & Language Switcher */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {isAnyInstitution && (
            <Link
              to="/"
              className="flex items-center gap-1 text-amber-300 hover:text-white transition-colors text-xs font-semibold mr-1"
              title="Return to Main Society Portal"
            >
              <Landmark size={12} />
              <span className="hidden sm:inline">Society Portal</span>
            </Link>
          )}

          <a
            href={`mailto:${currentEmail}`}
            className="hidden lg:flex items-center gap-1.5 text-xs text-slate-300 hover:text-amber-300 transition-colors"
          >
            <Mail size={13} className="text-white/80" />
            <span>{currentEmail}</span>
          </a>

          {/* Google Translate & Language Switcher in Header (Saved to LocalStorage) */}
          <div className="flex items-center gap-1.5 pl-2 border-l border-white/15">
            <div className="flex items-center gap-1 text-[11px] text-amber-300 font-semibold hidden xs:flex">
              <Languages size={13} className="text-amber-400 shrink-0" />
            </div>
            <div className="inline-flex items-center bg-white/10 p-0.5 rounded-full border border-white/20 text-[11px] font-bold">
              <button
                type="button"
                onClick={() => setLang('hi')}
                className={`px-2.5 py-0.5 rounded-full transition-all cursor-pointer flex items-center gap-1 ${
                  lang === 'hi'
                    ? 'bg-amber-400 text-slate-950 shadow-sm font-black'
                    : 'text-slate-300 hover:text-white'
                }`}
                title="Translate to Hindi (Google Translate)"
              >
                <span>Hindi</span>
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-0.5 rounded-full transition-all cursor-pointer flex items-center gap-1 ${
                  lang === 'en'
                    ? 'bg-amber-400 text-slate-950 shadow-sm font-black'
                    : 'text-slate-300 hover:text-white'
                }`}
                title="Translate to English (Google Translate)"
              >
                <span>English</span>
              </button>
            </div>
          </div>

          {/* <button
            onClick={onOpenPortalModal}
            className="flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors text-xs sm:text-[13px] font-medium cursor-pointer"
          >
            <User size={13} className="text-white/80" />
            <span>Admin Login</span>
          </button> */}
        </div>
      </div>

      {/* 2. Main Institutional Branding Header (White Background) */}
      <div className="w-full bg-white relative z-30 border-b border-slate-100 shadow-sm">
        <div className="max-w-8xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3.5">
          <div className="flex items-center justify-between gap-2 sm:gap-4">

            {/* Dynamic Branding Header: Degree College vs Inter College vs Pathshala vs Society */}
            {isDegreeCollege ? (
              <Link to="/degree-college" className="flex items-center gap-3 sm:gap-4 md:gap-5 min-w-0 flex-1 group">
                <img
                  src="/degree-clg.png"
                  alt="Maa Sumitra Thakur Degree College"
                  className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 xl:w-28 xl:h-28 shrink-0 object-contain transition-transform group-hover:scale-105"
                />
                <div className="flex flex-col min-w-0">
                  <span className="text-sm sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-extrabold text-[#990000] leading-tight font-serif tracking-tight truncate sm:whitespace-normal">
                    Maa Sumitra Thakur Degree College
                  </span>
                  <span className="text-[11px] sm:text-xs md:text-sm lg:text-[15px] font-semibold text-slate-600 tracking-wide truncate sm:whitespace-normal pt-0.5">
                    Dugda, Bokaro (Jharkhand) • Affiliated to BBMKU • Est. by MAEWS
                  </span>
                </div>
              </Link>
            ) : isInterCollege ? (
              <Link to="/inter-college" className="flex items-center gap-3 sm:gap-4 md:gap-5 min-w-0 flex-1 group">
                <img
                  src="/CN-logo.png"
                  alt="Chhotanagpur Inter College"
                  className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 xl:w-28 xl:h-28 shrink-0 object-contain transition-transform group-hover:scale-105"
                />
                <div className="flex flex-col min-w-0">
                  <span className="text-sm sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-extrabold text-[#161F4C] leading-tight font-serif tracking-tight truncate sm:whitespace-normal">
                    Chhotanagpur Inter College
                  </span>
                  <span className="text-[11px] sm:text-xs md:text-sm lg:text-[15px] font-semibold text-slate-600 tracking-wide truncate sm:whitespace-normal pt-0.5">
                    Dugda, Bokaro (Jharkhand) • Recognized by JAC Ranchi • Code: CNIC-BK
                  </span>
                </div>
              </Link>
            ) : isPathshala ? (
              <Link to="/institution/maa-sumitra-ki-pathshala" className="flex items-center gap-3 sm:gap-4 md:gap-5 min-w-0 flex-1 group">
                <img
                  src="/paathshala.jpeg"
                  alt="Maa Sumitra Ki Pathshala"
                  className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 xl:w-28 xl:h-28 shrink-0 object-contain transition-transform group-hover:scale-105"
                />
                <div className="flex flex-col min-w-0">
                  <span className="text-sm sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-extrabold text-[#047857] leading-tight font-serif tracking-tight truncate sm:whitespace-normal">
                    Maa Sumitra Ki Pathshala
                  </span>
                  <span className="text-[11px] sm:text-xs md:text-sm lg:text-[15px] font-semibold text-slate-600 tracking-wide truncate sm:whitespace-normal pt-0.5">
                    Bokaro (Jharkhand) • Smart Digital &amp; Primary Education Center
                  </span>
                </div>
              </Link>
            ) : (
              <Link to="/" className="flex items-center gap-3 sm:gap-4 md:gap-5 min-w-0 flex-1 group">
                <img
                  src="/societyLogo.jpeg"
                  alt="Manju Aryan Educational and Welfare Society"
                  className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 xl:w-28 xl:h-28 shrink-0 object-contain transition-transform group-hover:scale-105"
                />
                <div className="flex flex-col min-w-0">
                  <span className="text-sm sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-extrabold text-[#990000] leading-tight font-serif tracking-tight truncate sm:whitespace-normal">
                    Manju Aryan Educational and Welfare Society
                  </span>
                  <span className="text-[11px] sm:text-xs md:text-sm lg:text-[15px] font-semibold text-slate-600 tracking-wide truncate sm:whitespace-normal pt-0.5">
                    Reg. No. 13 (2007-08)
                  </span>
                </div>
              </Link>
            )}

            {/* Right: Quick Switch to Society & Mobile Menu Toggle */}
            <div className="flex items-center gap-2 sm:gap-4 shrink-0">
              {isAnyInstitution && (
                <Link
                  to="/"
                  className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-slate-50 hover:bg-[#161F4C] text-slate-700 hover:text-white text-xs font-bold transition-all shadow-sm group"
                  title="Return to Manju Aryan Educational and Welfare Society Main Portal"
                >
                  <Landmark size={14} className="text-amber-600 group-hover:text-amber-400" />
                  <span className="hidden lg:inline">Society Main Portal</span>
                  <span className="lg:hidden">Society</span>
                </Link>
              )}

              {/* Mobile & Tablet Toggle */}
              <div className="flex xl:hidden items-center gap-1.5">
                <button
                  onClick={onOpenSearchModal}
                  className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-colors cursor-pointer sm:hidden"
                  title="Search Portal"
                >
                  <Search size={18} />
                </button>
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="p-2 text-slate-800 hover:bg-slate-100 rounded-xl cursor-pointer"
                  aria-label="Toggle menu"
                >
                  {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Navigation Bar (Full-Width Solid Dark Navy Ribbon UI) */}
      <div
        className={`bg-[#161F4C] hidden xl:block w-full shadow-md transition-all duration-300 ease-in-out relative z-20 ${showNavRibbon
            ? 'max-h-12 translate-y-0 overflow-visible'
            : 'max-h-0 -translate-y-full overflow-hidden pointer-events-none'
          }`}
      >
        <div className="max-w-8xl mx-auto px-3 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between text-xs xl:text-sm w-full">

            {/* A. Degree College Navigation */}
            {isDegreeCollege ? (
              <>
                <div className="flex items-center">
                  <NavLink to="/degree-college" end className={navLinkClass}>
                    Home
                  </NavLink>

                  {/* Institutions Dropdown (All 3 items) */}
                  <div className="relative" ref={institutionsRef}>
                    <button
                      onClick={() => setInstitutionsOpen(!institutionsOpen)}
                      className={`px-3.5 py-2.5 text-xs xl:text-sm font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${institutionsOpen
                          ? 'bg-[#2B3A8C] text-white'
                          : 'text-white/90 hover:text-white hover:bg-[#202B6D]'
                        }`}
                    >
                      Institutions <ChevronDown size={14} className={institutionsOpen ? 'rotate-180 transition-transform' : 'transition-transform'} />
                    </button>

                    {institutionsOpen && (
                      <div className="absolute top-full left-0 w-84 sm:w-96 bg-white rounded-xl shadow-2xl border border-slate-200 py-2.5 mt-0.5 z-50 text-slate-800 space-y-1">
                        <div className="px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-600 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                          <span>Institutions</span>
                          <span className="text-[10px] text-slate-500 font-normal">3 Campuses</span>
                        </div>

                        {/* 1. Welfare Society */}
                        <Link
                          to="/"
                          onClick={() => setInstitutionsOpen(false)}
                          className="flex items-center gap-3.5 px-4 py-2.5 text-xs text-slate-800 hover:bg-slate-50 font-medium transition-colors border-b border-slate-100 group"
                        >
                          <div className="w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                            <Landmark size={18} className="text-[#990000]" />
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 text-xs sm:text-[13px] group-hover:text-red-700 transition-colors">Welfare Society</div>
                            <div className="text-[11px] text-slate-500">Manju Aryan Educational &amp; Welfare Society</div>
                          </div>
                        </Link>

                        {/* 2. Chhotanagpur Inter College */}
                        <Link
                          to="/institutions/chhotanagpur-inter-college"
                          onClick={() => setInstitutionsOpen(false)}
                          className="flex items-center gap-3.5 px-4 py-2.5 text-xs text-slate-800 hover:bg-slate-50 font-medium transition-colors border-b border-slate-100 group"
                        >
                          <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                            <GraduationCap size={18} className="text-[#161F4C]" />
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 text-xs sm:text-[13px] group-hover:text-blue-600 transition-colors">Chhotanagpur Inter College</div>
                            <div className="text-[11px] text-slate-500">JAC Code: CNIC-BK • Intermediate (+2)</div>
                          </div>
                        </Link>

                        {/* 3. Maa Sumitra Ki Pathshala */}
                        <Link
                          to="/institution/maa-sumitra-ki-pathshala"
                          onClick={() => setInstitutionsOpen(false)}
                          className="flex items-center gap-3.5 px-4 py-2.5 text-xs text-slate-800 hover:bg-slate-50 font-medium transition-colors group"
                        >
                          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                            <BookOpen size={18} className="text-[#047857]" />
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 text-xs sm:text-[13px] group-hover:text-emerald-600 transition-colors">Maa Sumitra Ki Pathshala</div>
                            <div className="text-[11px] text-slate-500">Code: MSKP-DIGI • Primary Smart School</div>
                          </div>
                        </Link>
                      </div>
                    )}
                  </div>

                  <a
                    href="#principal"
                    className="px-3.5 py-2.5 text-xs xl:text-sm font-semibold transition-colors flex items-center gap-1 whitespace-nowrap text-white/90 hover:text-white hover:bg-[#202B6D]"
                  >
                    About College
                  </a>

                  <a
                    href="#courses"
                    className="px-3.5 py-2.5 text-xs xl:text-sm font-semibold transition-colors flex items-center gap-1 whitespace-nowrap text-white/90 hover:text-white hover:bg-[#202B6D]"
                  >
                    Courses &amp; Fees
                  </a>

                  <a
                    href="#admissions"
                    className="px-3.5 py-2.5 text-xs xl:text-sm font-semibold transition-colors flex items-center gap-1 whitespace-nowrap text-white/90 hover:text-white hover:bg-[#202B6D]"
                  >
                    Admissions
                  </a>

                  {/* <a
                  {/* <a
                    href="#facilities"
                    className="px-3.5 py-2.5 text-xs xl:text-sm font-semibold transition-colors flex items-center gap-1 whitespace-nowrap text-white/90 hover:text-white hover:bg-[#202B6D]"
                  >
                    Facilities
                  </a> */}

                  <a
                    href="#governance"
                    className="px-3.5 py-2.5 text-xs xl:text-sm font-semibold transition-colors flex items-center gap-1 whitespace-nowrap text-white/90 hover:text-white hover:bg-[#202B6D]"
                  >
                    Academic
                  </a>

                  <a
                    href="#gallery"
                    className="px-3.5 py-2.5 text-xs xl:text-sm font-semibold transition-colors flex items-center gap-1 whitespace-nowrap text-white/90 hover:text-white hover:bg-[#202B6D]"
                  >
                    Gallery
                  </a>

                  <a
                    href="#contact"
                    className="px-3.5 py-2.5 text-xs xl:text-sm font-semibold transition-colors flex items-center gap-1 whitespace-nowrap text-white/90 hover:text-white hover:bg-[#202B6D]"
                  >
                    Contact
                  </a>
                </div>

                <div className="flex items-center gap-2">
                  {/* <Link
                    to="/"
                    className="px-3 py-1.5 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-colors shadow-sm"
                  >
                    <Landmark size={13} />
                    <span>Society Portal</span>
                  </Link> */}

                  <button
                    onClick={onOpenApplyModal}
                    className="px-3.5 py-1.5 rounded bg-[#B91C1C] hover:bg-[#991B1B] text-white font-extrabold text-xs uppercase tracking-wider transition-colors shadow-sm flex items-center gap-1 cursor-pointer"
                  >
                    <GraduationCap size={14} />
                    <span>Apply Online</span>
                  </button>

                  <button
                    onClick={onOpenSearchModal}
                    className="p-2 text-white/80 hover:text-white hover:bg-[#202B6D] transition-colors rounded cursor-pointer"
                    title="Search Portal"
                  >
                    <Search size={16} />
                  </button>

                  <button
                    onClick={onOpenPortalModal}
                    className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm cursor-pointer whitespace-nowrap"
                    title="Applicant & Student Login"
                  >
                    <LogIn size={14} />
                    <span>Applicant Login</span>
                  </button>
                </div>
              </>
            ) : isInterCollege ? (
              /* B. Chhotanagpur Inter College Navigation */
              <>
                <div className="flex items-center">
                  <NavLink to="/inter-college" end className={navLinkClass}>
                    Home
                  </NavLink>

                  {/* Institutions Dropdown (Excludes Inter College, Includes Welfare Society + Degree College + Pathshala) */}
                  <div className="relative" ref={institutionsRef}>
                    <button
                      onClick={() => setInstitutionsOpen(!institutionsOpen)}
                      className={`px-3.5 py-2.5 text-xs xl:text-sm font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${institutionsOpen
                          ? 'bg-[#2B3A8C] text-white'
                          : 'text-white/90 hover:text-white hover:bg-[#202B6D]'
                        }`}
                    >
                      Institutions <ChevronDown size={14} className={institutionsOpen ? 'rotate-180 transition-transform' : 'transition-transform'} />
                    </button>

                    {institutionsOpen && (
                      <div className="absolute top-full left-0 w-84 sm:w-96 bg-white rounded-xl shadow-2xl border border-slate-200 py-2.5 mt-0.5 z-50 text-slate-800 space-y-1">
                        <div className="px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-600 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                          <span>Institutions</span>
                          <span className="text-[10px] text-slate-500 font-normal">3 Campuses</span>
                        </div>

                        {/* 1. Welfare Society */}
                        <Link
                          to="/"
                          onClick={() => setInstitutionsOpen(false)}
                          className="flex items-center gap-3.5 px-4 py-2.5 text-xs text-slate-800 hover:bg-slate-50 font-medium transition-colors border-b border-slate-100 group"
                        >
                          <div className="w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                            <Landmark size={18} className="text-[#990000]" />
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 text-xs sm:text-[13px] group-hover:text-red-700 transition-colors">Welfare Society</div>
                            <div className="text-[11px] text-slate-500">Manju Aryan Educational &amp; Welfare Society</div>
                          </div>
                        </Link>

                        {/* 2. Degree College */}
                        <Link
                          to="/degree-college"
                          onClick={() => setInstitutionsOpen(false)}
                          className="flex items-center gap-3.5 px-4 py-2.5 text-xs text-slate-800 hover:bg-slate-50 font-medium transition-colors border-b border-slate-100 group"
                        >
                          <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                            <Award size={18} className="text-[#F59E0B]" />
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 text-xs sm:text-[13px] group-hover:text-amber-600 transition-colors">Degree College</div>
                            <div className="text-[11px] text-slate-500">Maa Sumitra Thakur Degree College • BBMKU</div>
                          </div>
                        </Link>

                        {/* 3. Maa Sumitra Ki Pathshala */}
                        <Link
                          to="/institution/maa-sumitra-ki-pathshala"
                          onClick={() => setInstitutionsOpen(false)}
                          className="flex items-center gap-3.5 px-4 py-2.5 text-xs text-slate-800 hover:bg-slate-50 font-medium transition-colors group"
                        >
                          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                            <BookOpen size={18} className="text-[#047857]" />
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 text-xs sm:text-[13px] group-hover:text-emerald-600 transition-colors">Maa Sumitra Ki Pathshala</div>
                            <div className="text-[11px] text-slate-500">Code: MSKP-DIGI • Primary Smart School</div>
                          </div>
                        </Link>
                      </div>
                    )}
                  </div>

                  <a
                    href="#principal"
                    className="px-3.5 py-2.5 text-xs xl:text-sm font-semibold transition-colors flex items-center gap-1 whitespace-nowrap text-white/90 hover:text-white hover:bg-[#202B6D]"
                  >
                    About
                  </a>

                  <a
                    href="#streams"
                    className="px-3.5 py-2.5 text-xs xl:text-sm font-semibold transition-colors flex items-center gap-1 whitespace-nowrap text-white/90 hover:text-white hover:bg-[#202B6D]"
                  >
                    Streams
                  </a>

                  {/* <a
                    href="#facilities"
                    className="px-3.5 py-2.5 text-xs xl:text-sm font-semibold transition-colors flex items-center gap-1 whitespace-nowrap text-white/90 hover:text-white hover:bg-[#202B6D]"
                  >
                    Labs &amp; Facilities
                  </a> */}

                  <a
                    href="#admissions"
                    className="px-3.5 py-2.5 text-xs xl:text-sm font-semibold transition-colors flex items-center gap-1 whitespace-nowrap text-white/90 hover:text-white hover:bg-[#202B6D]"
                  >
                    Admissions 2026-27
                  </a>

                  <a
                    href="#gallery"
                    className="px-3.5 py-2.5 text-xs xl:text-sm font-semibold transition-colors flex items-center gap-1 whitespace-nowrap text-white/90 hover:text-white hover:bg-[#202B6D]"
                  >
                    Gallery
                  </a>

                  <a
                    href="#contact"
                    className="px-3.5 py-2.5 text-xs xl:text-sm font-semibold transition-colors flex items-center gap-1 whitespace-nowrap text-white/90 hover:text-white hover:bg-[#202B6D]"
                  >
                    Contact
                  </a>
                </div>

                <div className="flex items-center gap-2">
                  {/* <Link
                    to="/"
                    className="px-3 py-1.5 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-colors shadow-sm"
                  >
                    <Landmark size={13} />
                    <span>Society Portal</span>
                  </Link> */}

                  <button
                    onClick={onOpenApplyModal}
                    className="px-3.5 py-1.5 rounded bg-[#B91C1C] hover:bg-[#991B1B] text-white font-extrabold text-xs uppercase tracking-wider transition-colors shadow-sm flex items-center gap-1 cursor-pointer"
                  >
                    <GraduationCap size={14} />
                    <span>Apply Class 11</span>
                  </button>

                  <button
                    onClick={onOpenSearchModal}
                    className="p-2 text-white/80 hover:text-white hover:bg-[#202B6D] transition-colors rounded cursor-pointer"
                    title="Search Portal"
                  >
                    <Search size={16} />
                  </button>

                  <button
                    onClick={onOpenPortalModal}
                    className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm cursor-pointer whitespace-nowrap"
                    title="Applicant & Student Login"
                  >
                    <LogIn size={14} />
                    <span>Applicant Login</span>
                  </button>
                </div>
              </>
            ) : isPathshala ? (
              /* C. Maa Sumitra Ki Pathshala Navigation */
              <>
                <div className="flex items-center">
                  <NavLink to="/institution/maa-sumitra-ki-pathshala" end className={navLinkClass}>
                    Home
                  </NavLink>

                  {/* Institutions Dropdown (Excludes Pathshala, Includes Welfare Society + Degree College + Inter College) */}
                  <div className="relative" ref={institutionsRef}>
                    <button
                      onClick={() => setInstitutionsOpen(!institutionsOpen)}
                      className={`px-3.5 py-2.5 text-xs xl:text-sm font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${institutionsOpen
                          ? 'bg-[#2B3A8C] text-white'
                          : 'text-white/90 hover:text-white hover:bg-[#202B6D]'
                        }`}
                    >
                      Institutions <ChevronDown size={14} className={institutionsOpen ? 'rotate-180 transition-transform' : 'transition-transform'} />
                    </button>

                    {institutionsOpen && (
                      <div className="absolute top-full left-0 w-84 sm:w-96 bg-white rounded-xl shadow-2xl border border-slate-200 py-2.5 mt-0.5 z-50 text-slate-800 space-y-1">
                        <div className="px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-600 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                          <span>Institutions</span>
                          <span className="text-[10px] text-slate-500 font-normal">3 Campuses</span>
                        </div>

                        {/* 1. Welfare Society */}
                        <Link
                          to="/"
                          onClick={() => setInstitutionsOpen(false)}
                          className="flex items-center gap-3.5 px-4 py-2.5 text-xs text-slate-800 hover:bg-slate-50 font-medium transition-colors border-b border-slate-100 group"
                        >
                          <div className="w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                            <Landmark size={18} className="text-[#990000]" />
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 text-xs sm:text-[13px] group-hover:text-red-700 transition-colors">Welfare Society</div>
                            <div className="text-[11px] text-slate-500">Manju Aryan Educational &amp; Welfare Society</div>
                          </div>
                        </Link>

                        {/* 2. Chhotanagpur Inter College */}
                        <Link
                          to="/institutions/chhotanagpur-inter-college"
                          onClick={() => setInstitutionsOpen(false)}
                          className="flex items-center gap-3.5 px-4 py-2.5 text-xs text-slate-800 hover:bg-slate-50 font-medium transition-colors border-b border-slate-100 group"
                        >
                          <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                            <GraduationCap size={18} className="text-[#161F4C]" />
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 text-xs sm:text-[13px] group-hover:text-blue-600 transition-colors">Chhotanagpur Inter College</div>
                            <div className="text-[11px] text-slate-500">JAC Code: CNIC-BK • Intermediate (+2)</div>
                          </div>
                        </Link>

                        {/* 3. Degree College */}
                        <Link
                          to="/degree-college"
                          onClick={() => setInstitutionsOpen(false)}
                          className="flex items-center gap-3.5 px-4 py-2.5 text-xs text-slate-800 hover:bg-slate-50 font-medium transition-colors group"
                        >
                          <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                            <Award size={18} className="text-[#F59E0B]" />
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 text-xs sm:text-[13px] group-hover:text-amber-600 transition-colors">Degree College</div>
                            <div className="text-[11px] text-slate-500">Maa Sumitra Thakur Degree College • BBMKU</div>
                          </div>
                        </Link>
                      </div>
                    )}
                  </div>

                  <a
                    href="#mission"
                    className="px-3.5 py-2.5 text-xs xl:text-sm font-semibold transition-colors flex items-center gap-1 whitespace-nowrap text-white/90 hover:text-white hover:bg-[#202B6D]"
                  >
                    Our Mission
                  </a>

                  <a
                    href="#programs"
                    className="px-3.5 py-2.5 text-xs xl:text-sm font-semibold transition-colors flex items-center gap-1 whitespace-nowrap text-white/90 hover:text-white hover:bg-[#202B6D]"
                  >
                    Modules
                  </a>

                  <a
                    href="#enrollment"
                    className="px-3.5 py-2.5 text-xs xl:text-sm font-semibold transition-colors flex items-center gap-1 whitespace-nowrap text-white/90 hover:text-white hover:bg-[#202B6D]"
                  >
                    Enrollment
                  </a>

                  <a
                    href="#gallery"
                    className="px-3.5 py-2.5 text-xs xl:text-sm font-semibold transition-colors flex items-center gap-1 whitespace-nowrap text-white/90 hover:text-white hover:bg-[#202B6D]"
                  >
                    Gallery
                  </a>

                  <a
                    href="#contact"
                    className="px-3.5 py-2.5 text-xs xl:text-sm font-semibold transition-colors flex items-center gap-1 whitespace-nowrap text-white/90 hover:text-white hover:bg-[#202B6D]"
                  >
                    Contact
                  </a>
                </div>

                <div className="flex items-center gap-2">
                  {/* <Link
                    to="/"
                    className="px-3 py-1.5 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-colors shadow-sm"
                  >
                    <Landmark size={13} />
                    <span>Society Portal</span>
                  </Link> */}

                  <button
                    onClick={onOpenApplyModal}
                    className="px-3.5 py-1.5 rounded bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider transition-colors shadow-sm flex items-center gap-1 cursor-pointer"
                  >
                    <HeartHandshake size={14} />
                    <span>Free Admission</span>
                  </button>

                  <button
                    onClick={onOpenSearchModal}
                    className="p-2 text-white/80 hover:text-white hover:bg-[#202B6D] transition-colors rounded cursor-pointer"
                    title="Search Portal"
                  >
                    <Search size={16} />
                  </button>

                  <button
                    onClick={onOpenPortalModal}
                    className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm cursor-pointer whitespace-nowrap"
                    title="Applicant & Student Login"
                  >
                    <LogIn size={14} />
                    <span>Applicant Login</span>
                  </button>
                </div>
              </>
            ) : (
              /* D. Main Society Navigation */
              <>
                <div className="flex items-center">
                  <NavLink to="/" className={navLinkClass}>
                    Home
                  </NavLink>

                  <NavLink to="/about-society" className={navLinkClass}>
                    About Us
                  </NavLink>

                  <NavLink to="/vision-mission" className={navLinkClass}>
                    Vision &amp; Mission
                  </NavLink>

                  <NavLink to="/committee-members" className={navLinkClass}>
                    Committee Members
                  </NavLink>

                  {/* Institutions Dropdown (All 3 items) */}
                  <div className="relative" ref={institutionsRef}>
                    <button
                      onClick={() => setInstitutionsOpen(!institutionsOpen)}
                      className={`px-4 xl:px-4.5 py-2.5 text-xs xl:text-sm font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${institutionsOpen || isInstitutionsActive
                        ? 'bg-[#2B3A8C] text-white'
                        : 'text-white/90 hover:text-white hover:bg-[#202B6D]'
                        }`}
                    >
                      Institutions <ChevronDown size={14} className={institutionsOpen ? 'rotate-180 transition-transform' : 'transition-transform'} />
                    </button>

                    {institutionsOpen && (
                      <div className="absolute top-full left-0 w-84 sm:w-96 bg-white rounded-xl shadow-2xl border border-slate-200 py-2.5 mt-0.5 z-50 text-slate-800 space-y-1">
                        <div className="px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-600 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                          <span>Institutions</span>
                          <span className="text-[10px] text-slate-500 font-normal">3 Campuses</span>
                        </div>

                        {/* 1. Chhotanagpur Inter College */}
                        <Link
                          to="/institutions/chhotanagpur-inter-college"
                          onClick={() => setInstitutionsOpen(false)}
                          className="flex items-center gap-3.5 px-4 py-2.5 text-xs text-slate-800 hover:bg-slate-50 font-medium transition-colors border-b border-slate-100 group"
                        >
                          <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                            <GraduationCap size={18} className="text-[#161F4C]" />
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 text-xs sm:text-[13px] group-hover:text-blue-600 transition-colors">Chhotanagpur Inter College</div>
                            <div className="text-[11px] text-slate-500">JAC Code: CNIC-BK • Intermediate (+2)</div>
                          </div>
                        </Link>

                        {/* 2. Degree College */}
                        <Link
                          to="/degree-college"
                          onClick={() => setInstitutionsOpen(false)}
                          className="flex items-center gap-3.5 px-4 py-2.5 text-xs text-slate-800 hover:bg-slate-50 font-medium transition-colors border-b border-slate-100 group"
                        >
                          <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                            <Award size={18} className="text-[#F59E0B]" />
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 text-xs sm:text-[13px] group-hover:text-amber-600 transition-colors">Degree College</div>
                            <div className="text-[11px] text-slate-500">Maa Sumitra Thakur Degree College • BBMKU</div>
                          </div>
                        </Link>

                        {/* 3. Maa Sumitra Ki Pathshala */}
                        <Link
                          to="/institution/maa-sumitra-ki-pathshala"
                          onClick={() => setInstitutionsOpen(false)}
                          className="flex items-center gap-3.5 px-4 py-2.5 text-xs text-slate-800 hover:bg-slate-50 font-medium transition-colors group"
                        >
                          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                            <BookOpen size={18} className="text-[#047857]" />
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 text-xs sm:text-[13px] group-hover:text-emerald-600 transition-colors">Maa Sumitra Ki Pathshala</div>
                            <div className="text-[11px] text-slate-500">Code: MSKP-DIGI • Primary Smart School</div>
                          </div>
                        </Link>
                      </div>
                    )}
                  </div>

                  {/* <NavLink to="/courses" className={navLinkClass}>
                    Courses
                  </NavLink> */}

                  {/* <NavLink to="/admissions" className={navLinkClass}>
                    Admissions
                  </NavLink> */}

                  {/* <NavLink to="/facilities" className={navLinkClass}>
                    Facilities
                  </NavLink> */}

                  <NavLink to="/gallery" className={navLinkClass}>
                    Gallery
                  </NavLink>

                  <NavLink to="/notices" className={navLinkClass}>
                    News &amp; Events
                  </NavLink>

                  <NavLink to="/donate" className={navLinkClass}>
                    Donate
                  </NavLink>

                  <NavLink to="/contact" className={navLinkClass}>
                    Contact
                  </NavLink>
                </div>

                {/* <div className="flex items-center gap-2">
                  <button
                    onClick={onOpenSearchModal}
                    className="p-2 text-white/80 hover:text-white hover:bg-[#202B6D] transition-colors rounded cursor-pointer"
                    title="Search Portal"
                  >
                    <Search size={16} />
                  </button>

                  <button
                    onClick={onOpenPortalModal}
                    className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm cursor-pointer whitespace-nowrap"
                    title="Applicant & Student Login"
                  >
                    <LogIn size={14} />
                    <span>Applicant Login</span>
                  </button>
                </div> */}
              </>
            )}
          </nav>
        </div>
      </div>

      {/* 4. Mobile & Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-slate-200 py-4 px-3 space-y-3 bg-white shadow-xl max-h-[85vh] overflow-y-auto animate-fadeIn">

          {/* Mobile Language Switcher (Shared / LocalStorage) */}
          <div className="flex items-center justify-between p-2.5 bg-slate-100 rounded-xl mb-2 border border-slate-200">
            <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Languages size={15} className="text-amber-600" />
              <span>Google Translate</span>
            </span>
            <div className="inline-flex items-center bg-slate-200 p-0.5 rounded-full border border-slate-300 text-xs font-bold">
              <button
                type="button"
                onClick={() => setLang('hi')}
                className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                  lang === 'hi'
                    ? 'bg-[#161F4C] text-white shadow-sm font-bold'
                    : 'text-slate-700 hover:text-slate-900'
                }`}
              >
                Hindi
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#161F4C] text-white shadow-sm font-bold'
                    : 'text-slate-700 hover:text-slate-900'
                }`}
              >
                English
              </button>
            </div>
          </div>

          {isDegreeCollege ? (
            /* Degree College Mobile Drawer */
            <div className="flex flex-col gap-1 text-sm">
              <div className="p-3 bg-amber-50/80 rounded-xl border border-amber-200/80 mb-2">
                <div className="text-xs font-extrabold text-[#990000] font-serif">
                  Maa Sumitra Thakur Degree College
                </div>
                <div className="text-[11px] text-slate-600">
                  Affiliated to BBMKU Dhanbad • Code: {collegeData.collegeCode}
                </div>
              </div>

              <Link
                to="/degree-college"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-[#161F4C] hover:text-white flex items-center gap-2"
              >
                <Home size={18} className="text-[#161F4C]" /> College Home
              </Link>

              {/* Institutions in Degree College Mobile Drawer */}
              <div className="border-y border-slate-100 my-1 py-2 space-y-1">
                <span className="px-4 text-[11px] font-extrabold uppercase tracking-wider text-amber-600 block">
                  Institutions
                </span>

                {/* 1. Welfare Society */}
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-800 hover:bg-slate-50 flex items-center gap-2"
                >
                  <Landmark size={16} className="text-[#990000]" />
                  <span className="font-bold text-slate-900">Welfare Society (MAEWS Main Portal)</span>
                </Link>

                {/* 2. Chhotanagpur Inter College */}
                <Link
                  to="/institutions/chhotanagpur-inter-college"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-800 hover:bg-slate-50 flex items-center gap-2"
                >
                  <GraduationCap size={16} className="text-[#161F4C]" />
                  <span className="font-bold text-slate-900">Chhotanagpur Inter College (JAC Intermediate)</span>
                </Link>

                {/* 3. Maa Sumitra Ki Pathshala */}
                <Link
                  to="/institution/maa-sumitra-ki-pathshala"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-800 hover:bg-slate-50 flex items-center gap-2"
                >
                  <BookOpen size={16} className="text-[#047857]" />
                  <span className="font-bold text-slate-900">Maa Sumitra Ki Pathshala (Primary &amp; Digital)</span>
                </Link>
              </div>

              <a
                href="#principal"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-[#161F4C] hover:text-white flex items-center gap-2"
              >
                <Info size={18} className="text-[#161F4C]" /> About College &amp; Principal
              </a>

              <a
                href="#courses"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-[#161F4C] hover:text-white flex items-center gap-2"
              >
                <BookOpen size={18} className="text-[#161F4C]" /> Courses &amp; Programs
              </a>

              <a
                href="#admissions"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-[#161F4C] hover:text-white flex items-center gap-2"
              >
                <GraduationCap size={18} className="text-[#161F4C]" /> Admissions 2026-27
              </a>

              {/* <a
                href="#facilities"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-[#161F4C] hover:text-white flex items-center gap-2"
              >
                <Award size={18} className="text-[#161F4C]" /> Campus Facilities
              </a> */}

              <a
                href="#governance"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-[#161F4C] hover:text-white flex items-center gap-2"
              >
                <ShieldCheck size={18} className="text-[#161F4C]" /> Academic Governance &amp; Cells
              </a>

              <a
                href="#gallery"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-[#161F4C] hover:text-white flex items-center gap-2"
              >
                <Image size={18} className="text-[#161F4C]" /> Gallery
              </a>

              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-[#161F4C] hover:text-white flex items-center gap-2"
              >
                <Phone size={18} className="text-[#161F4C]" /> Contact College
              </a>

              <div className="my-2 border-t border-slate-200 pt-2">
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl font-bold text-slate-900 bg-amber-100/80 hover:bg-amber-200 flex items-center gap-2 border border-amber-300"
                >
                  <Landmark size={18} className="text-amber-700" />
                  <span>← Back to Society Main Portal</span>
                </Link>
              </div>
            </div>
          ) : isInterCollege ? (
            /* Inter College Mobile Drawer */
            <div className="flex flex-col gap-1 text-sm">
              <div className="p-3 bg-blue-50/80 rounded-xl border border-blue-200/80 mb-2">
                <div className="text-xs font-extrabold text-[#161F4C] font-serif">
                  Chhotanagpur Inter College
                </div>
                <div className="text-[11px] text-slate-600">
                  Recognized by JAC Ranchi • Code: {interCollegeData.jacCode}
                </div>
              </div>

              <Link
                to="/inter-college"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-[#161F4C] hover:text-white flex items-center gap-2"
              >
                <Home size={18} className="text-[#161F4C]" /> Inter Home
              </Link>

              {/* Institutions in Inter College Mobile Drawer */}
              <div className="border-y border-slate-100 my-1 py-2 space-y-1">
                <span className="px-4 text-[11px] font-extrabold uppercase tracking-wider text-amber-600 block">
                  Institutions
                </span>

                {/* 1. Welfare Society */}
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-800 hover:bg-slate-50 flex items-center gap-2"
                >
                  <Landmark size={16} className="text-[#990000]" />
                  <span className="font-bold text-slate-900">Welfare Society (MAEWS Main Portal)</span>
                </Link>

                {/* 2. Degree College */}
                <Link
                  to="/degree-college"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-800 hover:bg-slate-50 flex items-center gap-2"
                >
                  <Award size={16} className="text-[#F59E0B]" />
                  <span className="font-bold text-slate-900">Degree College (Maa Sumitra Thakur Degree College)</span>
                </Link>

                {/* 3. Maa Sumitra Ki Pathshala */}
                <Link
                  to="/institution/maa-sumitra-ki-pathshala"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-800 hover:bg-slate-50 flex items-center gap-2"
                >
                  <BookOpen size={16} className="text-[#047857]" />
                  <span className="font-bold text-slate-900">Maa Sumitra Ki Pathshala (Primary &amp; Digital)</span>
                </Link>
              </div>

              <a
                href="#principal"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-[#161F4C] hover:text-white flex items-center gap-2"
              >
                <Info size={18} className="text-[#161F4C]" /> About College &amp; Principal
              </a>

              <a
                href="#streams"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-[#161F4C] hover:text-white flex items-center gap-2"
              >
                <Atom size={18} className="text-[#161F4C]" /> Streams (I.Sc / I.Com / I.A)
              </a>

              {/* <a
                href="#facilities"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-[#161F4C] hover:text-white flex items-center gap-2"
              >
                <Award size={18} className="text-[#161F4C]" /> Practical Labs &amp; Facilities
              </a> */}

              <a
                href="#admissions"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-[#161F4C] hover:text-white flex items-center gap-2"
              >
                <GraduationCap size={18} className="text-[#161F4C]" /> Class 11 Admissions 2026-27
              </a>

              <a
                href="#gallery"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-[#161F4C] hover:text-white flex items-center gap-2"
              >
                <Image size={18} className="text-[#161F4C]" /> Gallery
              </a>

              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-[#161F4C] hover:text-white flex items-center gap-2"
              >
                <Phone size={18} className="text-[#161F4C]" /> Contact College
              </a>

              <div className="my-2 border-t border-slate-200 pt-2">
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl font-bold text-slate-900 bg-amber-100/80 hover:bg-amber-200 flex items-center gap-2 border border-amber-300"
                >
                  <Landmark size={18} className="text-amber-700" />
                  <span>← Back to Society Main Portal</span>
                </Link>
              </div>
            </div>
          ) : isPathshala ? (
            /* Pathshala Mobile Drawer */
            <div className="flex flex-col gap-1 text-sm">
              <div className="p-3 bg-emerald-50/80 rounded-xl border border-emerald-200/80 mb-2">
                <div className="text-xs font-extrabold text-[#047857] font-serif">
                  Maa Sumitra Ki Pathshala
                </div>
                <div className="text-[11px] text-slate-600">
                  Primary &amp; Smart Digital Learning • Code: {pathshalaData.code}
                </div>
              </div>

              <Link
                to="/institution/maa-sumitra-ki-pathshala"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-[#047857] hover:text-white flex items-center gap-2"
              >
                <Home size={18} className="text-[#047857]" /> Pathshala Home
              </Link>

              {/* Institutions in Pathshala Mobile Drawer */}
              <div className="border-y border-slate-100 my-1 py-2 space-y-1">
                <span className="px-4 text-[11px] font-extrabold uppercase tracking-wider text-amber-600 block">
                  Institutions
                </span>

                {/* 1. Welfare Society */}
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-800 hover:bg-slate-50 flex items-center gap-2"
                >
                  <Landmark size={16} className="text-[#990000]" />
                  <span className="font-bold text-slate-900">Welfare Society (MAEWS Main Portal)</span>
                </Link>

                {/* 2. Chhotanagpur Inter College */}
                <Link
                  to="/institutions/chhotanagpur-inter-college"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-800 hover:bg-slate-50 flex items-center gap-2"
                >
                  <GraduationCap size={16} className="text-[#161F4C]" />
                  <span className="font-bold text-slate-900">Chhotanagpur Inter College (JAC Intermediate)</span>
                </Link>

                {/* 3. Degree College */}
                <Link
                  to="/degree-college"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-800 hover:bg-slate-50 flex items-center gap-2"
                >
                  <Award size={16} className="text-[#F59E0B]" />
                  <span className="font-bold text-slate-900">Degree College (Maa Sumitra Thakur Degree College)</span>
                </Link>
              </div>

              <a
                href="#mission"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-[#047857] hover:text-white flex items-center gap-2"
              >
                <Info size={18} className="text-[#047857]" /> Our Sacred Mission
              </a>

              <a
                href="#programs"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-[#047857] hover:text-white flex items-center gap-2"
              >
                <BookOpen size={18} className="text-[#047857]" /> Learning Modules
              </a>

              <a
                href="#enrollment"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-[#047857] hover:text-white flex items-center gap-2"
              >
                <HeartHandshake size={18} className="text-[#047857]" /> Free Child Enrollment
              </a>

              <a
                href="#gallery"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-[#047857] hover:text-white flex items-center gap-2"
              >
                <Image size={18} className="text-[#047857]" /> Gallery
              </a>

              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-[#047857] hover:text-white flex items-center gap-2"
              >
                <Phone size={18} className="text-[#047857]" /> Contact
              </a>

              <div className="my-2 border-t border-slate-200 pt-2">
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl font-bold text-slate-900 bg-amber-100/80 hover:bg-amber-200 flex items-center gap-2 border border-amber-300"
                >
                  <Landmark size={18} className="text-amber-700" />
                  <span>← Back to Society Main Portal</span>
                </Link>
              </div>
            </div>
          ) : (
            /* Main Society Mobile Drawer */
            <div className="flex flex-col gap-1 text-sm">
              <NavLink
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-[#161F4C] hover:text-white flex items-center gap-2"
              >
                <Home size={18} className="text-[#161F4C]" /> Home
              </NavLink>

              <NavLink
                to="/about-society"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-[#161F4C] hover:text-white flex items-center gap-2"
              >
                <Info size={18} className="text-[#161F4C]" /> About Us
              </NavLink>

              <NavLink
                to="/vision-mission"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-[#161F4C] hover:text-white flex items-center gap-2"
              >
                <Target size={18} className="text-[#161F4C]" /> Vision &amp; Mission
              </NavLink>

              <NavLink
                to="/committee-members"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-[#161F4C] hover:text-white flex items-center gap-2"
              >
                <Users size={18} className="text-[#161F4C]" /> Committee Members
              </NavLink>

              <div className="border-y border-slate-100 my-1 py-2 space-y-1">
                <span className="px-4 text-[11px] font-extrabold uppercase tracking-wider text-amber-600 block">
                  Institutions
                </span>

                {/* 1. Chhotanagpur Inter College */}
                <Link
                  to="/institutions/chhotanagpur-inter-college"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-800 hover:bg-slate-50 flex items-center gap-2"
                >
                  <GraduationCap size={16} className="text-[#161F4C]" />
                  <span className="font-bold text-slate-900">Chhotanagpur Inter College (JAC Intermediate)</span>
                </Link>

                {/* 2. Degree College */}
                <Link
                  to="/degree-college"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-800 hover:bg-slate-50 flex items-center gap-2"
                >
                  <Award size={16} className="text-[#F59E0B]" />
                  <span className="font-bold text-slate-900">Degree College (Maa Sumitra Thakur Degree College)</span>
                </Link>

                {/* 3. Maa Sumitra Ki Pathshala */}
                <Link
                  to="/institution/maa-sumitra-ki-pathshala"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-800 hover:bg-slate-50 flex items-center gap-2"
                >
                  <BookOpen size={16} className="text-[#047857]" />
                  <span className="font-bold text-slate-900">Maa Sumitra Ki Pathshala (Primary &amp; Digital)</span>
                </Link>
              </div>

              {/* <NavLink
                to="/courses"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-[#161F4C] hover:text-white flex items-center gap-2"
              >
                <BookOpen size={18} className="text-[#161F4C]" /> Courses
              </NavLink>

              <NavLink
                to="/admissions"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-[#161F4C] hover:text-white flex items-center gap-2"
              >
                <GraduationCap size={18} className="text-[#161F4C]" /> Admissions
              </NavLink> */}

              {/* <NavLink
                to="/facilities"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-[#161F4C] hover:text-white flex items-center gap-2"
              >
                <Award size={18} className="text-[#161F4C]" /> Facilities
              </NavLink> */}

              <NavLink
                to="/gallery"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-[#161F4C] hover:text-white flex items-center gap-2"
              >
                <Image size={18} className="text-[#161F4C]" /> Gallery
              </NavLink>

              <NavLink
                to="/donate"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-[#161F4C] hover:text-white flex items-center gap-2"
              >
                <Heart size={18} className="text-[#8e0604]" /> Donate
              </NavLink>

              <NavLink
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-[#161F4C] hover:text-white flex items-center gap-2"
              >
                <Phone size={18} className="text-[#161F4C]" /> Contact
              </NavLink>
            </div>
          )}

          <div className="pt-3 border-t border-slate-200 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenApplyModal();
              }}
              className="w-full py-3 bg-[#B91C1C] hover:bg-[#991B1B] text-white font-extrabold text-xs rounded-xl shadow flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
            >
              <GraduationCap size={16} /> Apply Online
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPortalModal();
              }}
              className="w-full py-2.5 bg-[#0A1128] text-slate-200 font-bold text-xs rounded-xl flex items-center justify-center gap-2 border border-slate-700 cursor-pointer"
            >
              <UserCheck size={16} /> Applicant / Student Login
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
