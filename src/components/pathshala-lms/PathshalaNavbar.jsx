import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Landmark, GraduationCap, Award, BookOpen, 
  Globe, Home, Info, Phone, LogIn, Shield, Menu, X, ArrowRight, ChevronDown, Languages
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { pathshalaLmsData } from '../../data/pathshalaLmsData';

export default function PathshalaNavbar({
  activeTab,
  setActiveTab,
  onOpenLoginModal,
  onOpenAdminModal
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { lang, setLang } = useLanguage();
  const [isInstitutionsOpen, setIsInstitutionsOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleNavClick = (tab) => {
    setActiveTab(tab);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="w-full relative z-40">
      {/* 0. Top Society Institutional Bridge Bar */}
      {/* <div className="bg-[#081120] text-slate-200 text-xs py-2 px-4 sm:px-8 border-b border-white/10 flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          <span className="font-semibold text-slate-300 flex items-center gap-1.5">
            <Landmark size={13} className="text-amber-400" />
            <span className="hidden sm:inline">Manju Aryan Educational &amp; Welfare Society •</span>
            <span>Institutions:</span>
          </span>
          <Link
            to="/degree-college"
            className="text-slate-300 hover:text-white hover:underline transition-colors text-[11px] flex items-center gap-1"
          >
            <Award size={12} className="text-amber-400" />
            <span>Degree College</span>
          </Link>
          <span className="text-slate-600">•</span>
          <Link
            to="/institutions/chhotanagpur-inter-college"
            className="text-slate-300 hover:text-white hover:underline transition-colors text-[11px] flex items-center gap-1"
          >
            <GraduationCap size={12} className="text-blue-400" />
            <span>Chhotanagpur Inter College</span>
          </Link>
          <span className="text-slate-600">•</span>
          <span className="text-emerald-400 font-bold flex items-center gap-1 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/60">
            <BookOpen size={11} />
            <span>Maa Sumitra Ki Pathshala</span>
          </span>
        </div>

        <Link
          to="/"
          className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-300 hover:text-amber-200 bg-amber-500/15 border border-amber-500/30 px-2.5 py-1 rounded transition-colors"
          title="Return to Society Main Portal"
        >
          <span>← Society Portal</span>
        </Link>
      </div> */}

      {/* 1. Official Government Top Bar */}
      <div className="bg-[#0f432b] text-white py-1.5 px-4 sm:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs sm:text-[13px]">
          <div className="flex items-center gap-2.5 font-semibold tracking-wide">
            <img
              src="/assets/img"
              alt="Gov Seal"
              className="h-5 w-auto brightness-0 invert"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "/paathshala.jpeg";
              }}
            />
            <span>{pathshalaLmsData.portalInfo.district}</span>
          </div>

          {/* Google Translate & Language Switcher in Header (Saved to LocalStorage) */}
          <div className="flex items-center gap-1.5 pl-2 border-l border-white/20">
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
                    : 'text-slate-200 hover:text-white'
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
                    : 'text-slate-200 hover:text-white'
                }`}
                title="Translate to English (Google Translate)"
              >
                <span>English</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Header (Sticky) */}
      <div className="sticky top-0 z-40 bg-white border-b border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between gap-4">
            {/* Left: Branding & Logos */}
            <div
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-3 sm:gap-4 cursor-pointer select-none group min-w-0"
            >
              <img
                src="/assets/img"
                alt="LMS Logo"
                className="h-11 sm:h-13 w-auto object-contain transition-transform group-hover:scale-105 shrink-0"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "/paathshala.jpeg";
                }}
              />
              <div className="hidden min-[420px]:block w-[1px] h-9 bg-slate-200 shrink-0"></div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs sm:text-base font-extrabold text-slate-900 leading-tight font-serif tracking-tight truncate">
                  {pathshalaLmsData.portalInfo.hindiTitle}
                </span>
                <span className="text-[11px] sm:text-xs font-bold text-emerald-700 tracking-wider truncate uppercase">
                  {pathshalaLmsData.portalInfo.englishTitle}
                </span>
              </div>
            </div>

            {/* Center: Desktop Navigation Bar */}
            <nav className="hidden lg:flex items-center gap-7">
              <button
                onClick={() => handleNavClick('home')}
                className={`py-1.5 font-semibold text-sm transition-colors border-b-2 flex items-center gap-1.5 cursor-pointer bg-transparent border-t-0 border-l-0 border-r-0 ${
                  activeTab === 'home'
                    ? 'text-[#0f432b] border-[#0f432b] font-bold'
                    : 'text-slate-600 border-transparent hover:text-[#0f432b]'
                }`}
              >
                <Home size={16} />
                <span>Home</span>
              </button>

              <button
                onClick={() => handleNavClick('about')}
                className={`py-1.5 font-semibold text-sm transition-colors border-b-2 flex items-center gap-1.5 cursor-pointer bg-transparent border-t-0 border-l-0 border-r-0 ${
                  activeTab === 'about'
                    ? 'text-[#0f432b] border-[#0f432b] font-bold'
                    : 'text-slate-600 border-transparent hover:text-[#0f432b]'
                }`}
              >
                <span>About Us</span>
              </button>

              {/* Institutions Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setIsInstitutionsOpen(true)}
                onMouseLeave={() => setIsInstitutionsOpen(false)}
              >
                <button
                  onClick={() => setIsInstitutionsOpen(!isInstitutionsOpen)}
                  className="py-1.5 font-semibold text-sm transition-colors border-b-2 flex items-center gap-1.5 cursor-pointer bg-transparent border-t-0 border-l-0 border-r-0 text-slate-700 hover:text-[#0f432b] border-transparent"
                >
                  <span className="font-bold text-amber-700">Institution</span>
                  <ChevronDown size={14} className={isInstitutionsOpen ? "rotate-180 transition-transform text-amber-700" : "transition-transform text-amber-700"} />
                </button>

                {isInstitutionsOpen && (
                  <div className="absolute top-full left-0 w-84 bg-white rounded-xl shadow-2xl border border-slate-200 py-2 mt-0.5 z-50 text-slate-800 space-y-1">
                    <div className="px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-700 bg-amber-50/80 border-b border-amber-100 flex items-center justify-between">
                      <span>Institutions</span>
                      <span className="text-[10px] text-slate-500 font-semibold">3 Campuses</span>
                    </div>

                    <div className="p-1 space-y-1">
                      {/* 1. Maa Sumitra Ki Pathshala (Current) */}
                      <Link
                        to="/institution/maa-sumitra-ki-pathshala"
                        onClick={() => setIsInstitutionsOpen(false)}
                        className="flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium bg-emerald-50/80 border border-emerald-200"
                      >
                        <div className="w-8 h-8 rounded-lg bg-emerald-100 border border-emerald-200 flex items-center justify-center shrink-0">
                          <BookOpen size={16} className="text-emerald-700" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <span className="font-bold text-emerald-900 text-xs sm:text-[13px] truncate">Maa Sumitra Ki Pathshala</span>
                            <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-emerald-700 text-white shrink-0">Active</span>
                          </div>
                          <div className="text-[11px] text-slate-500 truncate">Code: MSKP-DIGI • Primary Smart School</div>
                        </div>
                      </Link>

                      {/* 2. Chhotanagpur Inter College */}
                      <Link
                        to="/institutions/chhotanagpur-inter-college"
                        onClick={() => setIsInstitutionsOpen(false)}
                        className="flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium hover:bg-slate-50 text-slate-800 border border-transparent group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-blue-100 border border-blue-200 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                          <GraduationCap size={16} className="text-blue-700" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-slate-900 text-xs sm:text-[13px] group-hover:text-blue-600 transition-colors truncate">Chhotanagpur Inter College</div>
                          <div className="text-[11px] text-slate-500 truncate">JAC Code: CNIC-BK • Intermediate (+2)</div>
                        </div>
                      </Link>

                      {/* 3. Degree College */}
                      <Link
                        to="/degree-college"
                        onClick={() => setIsInstitutionsOpen(false)}
                        className="flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium hover:bg-slate-50 text-slate-800 border border-transparent group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-amber-100 border border-amber-200 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                          <Award size={16} className="text-amber-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-slate-900 text-xs sm:text-[13px] group-hover:text-amber-600 transition-colors truncate">Degree College</div>
                          <div className="text-[11px] text-slate-500 truncate">Maa Sumitra Thakur Degree College • BBMKU</div>
                        </div>
                      </Link>
                    </div>

                    <div className="pt-1.5 border-t border-slate-100 px-2 pb-1">
                      <Link
                        to="/"
                        onClick={() => setIsInstitutionsOpen(false)}
                        className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:text-red-700 hover:bg-red-50 transition-colors group"
                      >
                        <Landmark size={14} className="text-red-700 shrink-0" />
                        <span className="truncate">← Return to Society Main Portal</span>
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={() => handleNavClick('catalog')}
                className={`py-1.5 font-semibold text-sm transition-colors border-b-2 flex items-center gap-1.5 cursor-pointer bg-transparent border-t-0 border-l-0 border-r-0 ${
                  activeTab === 'catalog'
                    ? 'text-[#0f432b] border-[#0f432b] font-bold'
                    : 'text-slate-600 border-transparent hover:text-[#0f432b]'
                }`}
              >
                <span>LMS Initiatives</span>
              </button>

              <button
                onClick={() => handleNavClick('contact')}
                className={`py-1.5 font-semibold text-sm transition-colors border-b-2 flex items-center gap-1.5 cursor-pointer bg-transparent border-t-0 border-l-0 border-r-0 ${
                  activeTab === 'contact'
                    ? 'text-[#0f432b] border-[#0f432b] font-bold'
                    : 'text-slate-600 border-transparent hover:text-[#0f432b]'
                }`}
              >
                <span>Contact Us</span>
              </button>
            </nav>

            {/* Right: Auth Action Buttons */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <button
                onClick={onOpenLoginModal}
                className="px-5 py-1.5 rounded-full border-2 border-[#2e7d32] text-[#2e7d32] hover:bg-[#2e7d32] hover:text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5"
              >
                <LogIn size={14} />
                <span>Login</span>
              </button>
              <button
                onClick={onOpenAdminModal}
                className="px-5 py-2 rounded-full bg-[#ff8f00] hover:bg-[#e65100] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-sm cursor-pointer flex items-center gap-1.5"
              >
                <Shield size={14} />
                <span>Access</span>
              </button>
            </div>

            {/* Mobile Hamburger Toggle Button */}
            <button
              onClick={toggleMenu}
              className="lg:hidden p-2 text-slate-800 hover:bg-slate-100 rounded-xl cursor-pointer"
              aria-label="Toggle navigation"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* 3. Mobile Navigation Drawer */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 lg:hidden flex justify-end" onClick={toggleMenu}>
          <div
            className="w-80 max-w-[85vw] h-full bg-white p-6 shadow-2xl flex flex-col justify-between overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                <img
                  src="/assets/img/logo1.png"
                  alt="LMS Logo"
                  className="h-10 w-auto object-contain"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/paathshala.jpeg";
                  }}
                />
                <button
                  onClick={toggleMenu}
                  className="p-1 rounded-full text-slate-500 hover:bg-slate-100"
                >
                  <X size={22} />
                </button>
              </div>

              {/* Institutions Mobile Switcher */}
              <div className="mb-4 p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700 block mb-2">
                  Institutions
                </span>
                <div className="space-y-1">
                  <Link
                    to="/institution/maa-sumitra-ki-pathshala"
                    onClick={toggleMenu}
                    className="flex items-center gap-2 p-1.5 rounded-lg text-xs font-bold text-emerald-800 bg-emerald-100/60"
                  >
                    <BookOpen size={14} className="text-emerald-700" />
                    <span>Maa Sumitra Ki Pathshala</span>
                    <span className="ml-auto text-[9px] bg-emerald-700 text-white px-1.5 py-0.2 rounded font-bold">Active</span>
                  </Link>
                  <Link
                    to="/institutions/chhotanagpur-inter-college"
                    onClick={toggleMenu}
                    className="flex items-center gap-2 p-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:bg-white"
                  >
                    <GraduationCap size={14} className="text-blue-700" />
                    <span>Chhotanagpur Inter College</span>
                  </Link>
                  <Link
                    to="/degree-college"
                    onClick={toggleMenu}
                    className="flex items-center gap-2 p-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:bg-white"
                  >
                    <Award size={14} className="text-amber-600" />
                    <span>Degree College</span>
                  </Link>
                </div>
              </div>

              {/* Mobile Language Switcher */}
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-100 border border-slate-200 mb-4">
                <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <Languages size={14} className="text-emerald-700" />
                  <span>Language</span>
                </span>
                <div className="inline-flex items-center bg-white p-0.5 rounded-full border border-slate-200 text-xs font-bold shadow-sm">
                  <button
                    type="button"
                    onClick={() => {
                      setLang('hi');
                      toggleMenu();
                    }}
                    className={`px-3 py-1 rounded-full transition-all ${
                      lang === 'hi'
                        ? 'bg-amber-400 text-slate-950 font-black shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Hindi
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLang('en');
                      toggleMenu();
                    }}
                    className={`px-3 py-1 rounded-full transition-all ${
                      lang === 'en'
                        ? 'bg-amber-400 text-slate-950 font-black shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    English
                  </button>
                </div>
              </div>

              <nav className="flex flex-col gap-3">
                <button
                  onClick={() => handleNavClick('home')}
                  className={`text-left px-3 py-2 rounded-lg font-semibold text-sm transition-colors flex items-center gap-2 ${
                    activeTab === 'home' ? 'bg-emerald-50 text-emerald-800 font-bold' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Home size={18} className="text-emerald-700" />
                  <span>Home</span>
                </button>
                <button
                  onClick={() => handleNavClick('about')}
                  className={`text-left px-3 py-2 rounded-lg font-semibold text-sm transition-colors flex items-center gap-2 ${
                    activeTab === 'about' ? 'bg-emerald-50 text-emerald-800 font-bold' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Info size={18} className="text-emerald-700" />
                  <span>About Us</span>
                </button>
                <button
                  onClick={() => handleNavClick('catalog')}
                  className={`text-left px-3 py-2 rounded-lg font-semibold text-sm transition-colors flex items-center gap-2 ${
                    activeTab === 'catalog' ? 'bg-emerald-50 text-emerald-800 font-bold' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <BookOpen size={18} className="text-emerald-700" />
                  <span>LMS Initiatives</span>
                </button>
                <button
                  onClick={() => handleNavClick('contact')}
                  className={`text-left px-3 py-2 rounded-lg font-semibold text-sm transition-colors flex items-center gap-2 ${
                    activeTab === 'contact' ? 'bg-emerald-50 text-emerald-800 font-bold' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Phone size={18} className="text-emerald-700" />
                  <span>Contact Us</span>
                </button>
              </nav>

              <hr className="my-6 border-slate-200" />

              <div className="space-y-3">
                <button
                  onClick={() => {
                    toggleMenu();
                    onOpenLoginModal();
                  }}
                  className="w-full py-2.5 rounded-xl bg-[#0f432b] text-white font-bold text-xs uppercase tracking-wider shadow"
                >
                  Student Portal Login
                </button>
                <button
                  onClick={() => {
                    toggleMenu();
                    onOpenAdminModal();
                  }}
                  className="w-full py-2.5 rounded-xl bg-[#ff8f00] text-white font-bold text-xs uppercase tracking-wider shadow"
                >
                  Staff / Admin Access
                </button>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 text-xs text-slate-500">
              <Link to="/" onClick={toggleMenu} className="text-emerald-700 font-bold block mb-1">
                ← Return to Society Portal
              </Link>
              <span>© 2026 Maa Sumitra Ki Pathshala</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
