import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ChevronDown,
  Award,
  GraduationCap,
  BookOpen,
  Menu,
  X,
  Search,
  ShieldCheck
} from 'lucide-react';

export default function Hero({
  onOpenSearchModal,
  onOpenComplianceModal
}) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [institutionsOpen, setInstitutionsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const institutionsRef = useRef(null);
  const touchStartX = useRef(null);
  const location = useLocation();

  // Close dropdowns on route changes
  useEffect(() => {
    setInstitutionsOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Click outside listener for Institutions dropdown
  useEffect(() => {
    function handleClickOutside(event) {
      if (institutionsRef.current && !institutionsRef.current.contains(event.target)) {
        setInstitutionsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // 3 Society-focused slides featuring Society mandate, healthcare, and women empowerment
  const slides = [
    {
      id: 1,
      name: "Manju Aryan Educational & Welfare Society",
      subTitle: "Bokaro, Jharkhand",
      slogan: "Registered Society • Reg. No. 13 (2007–08)",
      tagline: "A premier educational and social welfare society advancing quality school & higher education, student scholarships, and healthcare initiatives across Jharkhand.",
      badge: "पंजीकरण संख्या: 13 (वर्ष: 2007-08) • बोकारो, झारखंड",
      image: "/profileHero1.jpg",
      cardTitle: "Manju Aryan Educational & Welfare Society",
      cardSubtitle: "Registered Society • Bokaro, Jharkhand"
    },
    {
      id: 2,
      name: "Healthcare, Medical Camps & Disease Awareness",
      subTitle: "Bokaro & Across Jharkhand",
      slogan: "Public Health Relief • Preventive Care",
      tagline: "Dedicated to holistic public health through free medical checkups, diagnostic camps, and active awareness drives for TB, Cancer, and Leprosy.",
      badge: "जन-स्वास्थ्य एवं चिकित्सा सेवा अभियान • झारखंड",
      image: "/profileHero4.jpg",
      cardTitle: "Healthcare & Medical Camps",
      cardSubtitle: "Free Health Checkups & Community Relief"
    },
    {
      id: 3,
      name: "Women Empowerment & Skill Development",
      subTitle: "Bokaro, Jharkhand",
      slogan: "Self-Reliance • Inclusive Growth",
      tagline: "Empowering rural women and youth through vocational training programs, digital literacy, and self-help initiatives for lasting economic self-reliance.",
      badge: "महिला सशक्तिकरण एवं स्वावलंबन • बोकारो",
      image: "/profileHero3.jpg",
      cardTitle: "Women Empowerment & Skills",
      cardSubtitle: "Vocational Training & Self-Reliance"
    }
  ];

  // Auto-advance slides every 7 seconds unless hovered
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [isPaused, slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (!touchStartX.current) return;
    const diffX = touchStartX.current - e.changedTouches[0].clientX;
    if (diffX > 50) nextSlide();
    if (diffX < -50) prevSlide();
    touchStartX.current = null;
  };

  const activeSlide = slides[currentSlide] || slides[0];

    const navLinkClass = ({ isActive }) =>
    `px-2.5 xl:px-4 py-1.5 xl:py-2 text-[11px] xl:text-[11.5px] font-medium xl:font-semibold transition-all flex items-center gap-1 whitespace-nowrap cursor-pointer rounded-full border-[1px] border-white/15 ${isActive
      ? 'bg-[#2B3A8C] text-white shadow-sm font-bold'
      : 'text-white/90 hover:text-white hover:bg-white/10'
    }`;

  return (
    <section
      id="hero"
      aria-label="Hero Section"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative text-white overflow-hidden select-none min-h-[500px] sm:min-h-[540px] lg:min-h-[580px] flex flex-col"
    >
      {/* 1. CONTINUOUS BACKGROUND VIDEO (Covers Navbar & Hero Seamlessly) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-105"
        >
          <source src="/slider1.mp4" type="video/mp4" />
        </video>

        {/* Cinematic gradient overlays for crystal-clear readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#060D1E]/22 via-[#08152D]/80 to-[#050C1A]/45" />
        <div className="absolute inset-0 bg-[#0A1326]/10 backdrop-blur-[0.5px]" />
      </div>

      {/* Subtle warm orange / amber radial glow on bottom-left */}
      <div
        className="absolute -bottom-24 -left-24 w-[520px] h-[520px] rounded-full pointer-events-none blur-[140px] opacity-25"
        style={{
          background: 'radial-gradient(circle, #ea580c 0%, #f97316 40%, transparent 75%)'
        }}
      />

      {/* Subtle blue ambient glow behind the right card */}
      <div
        className="absolute top-1/4 right-0 w-[480px] h-[480px] rounded-full pointer-events-none blur-[160px] opacity-15"
        style={{
          background: 'radial-gradient(circle, #38bdf8 0%, #1e40af 50%, transparent 80%)'
        }}
      />

      {/* 2. UNIFIED SOCIETY HEADER (Navbar Inside Hero Over Background Video) */}
      <div className="relative z-30 w-full">

        {/* A. Branding & Navigation Header Row */}
        <div className="w-full border-b border-white/10 shadow-sm bg-black/15 backdrop-blur-[2px]">
          <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-2 sm:py-2.5 flex items-center justify-between gap-4">

            {/* Logo & Society Identity */}
            <Link to="/" className="flex items-center gap-2.5 sm:gap-3.5 shrink-0 group">
              <img
                src="/CN-logo.png"
                alt="Manju Aryan Educational and Welfare Society"
                className="w-12 h-12 sm:w-15 sm:h-15 lg:w-20 lg:h-20 shrink-0 object-contain transition-transform group-hover:scale-105 drop-shadow-md"
              />
              {/* <div className="flex flex-col min-w-0">
                <span className="text-xs sm:text-sm lg:text-[15px] font-bold text-white leading-tight font-serif tracking-tight truncate drop-shadow-sm">
                  Manju Aryan Educational &amp; Welfare Society
                </span>
                <span className="text-[9.5px] sm:text-[10.5px] text-white/70 tracking-wide truncate">
                  Bokaro, Jharkhand • Reg. No. 13 (2007-08)
                </span>
              </div> */}
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden xl:flex items-center justify-end flex-1 min-w-0">
              <nav className="flex items-center gap-0.5 xl:gap-1 text-[11px] xl:text-[11.5px]">
                <NavLink to="/" end className={navLinkClass}>
                  Home
                </NavLink>

                <NavLink to="/about-society" className={navLinkClass}>
                  About Us
                </NavLink>

                <NavLink to="/vision-mission" className={navLinkClass}>
                  Vision &amp; Mission
                </NavLink>

                <div className="relative" ref={institutionsRef}>
                  <button
                    onClick={() => setInstitutionsOpen(!institutionsOpen)}
                    className={`px-2.5 xl:px-4 py-1.5 xl:py-2 text-[11px] xl:text-[11.5px] font-medium xl:font-semibold transition-colors flex items-center gap-1 whitespace-nowrap cursor-pointer rounded-full border-[1px] border-white/15 ${institutionsOpen
                      ? 'bg-[#2B3A8C] text-white shadow-sm font-bold'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                      }`}
                  >
                    Institutions <ChevronDown size={12} className={institutionsOpen ? 'rotate-180 transition-transform' : 'transition-transform'} />
                  </button>

                  {institutionsOpen && (
                    <div className="absolute top-full left-0 w-84 sm:w-96 bg-white rounded-xl shadow-2xl border border-slate-200 py-2.5 mt-1 z-50 text-slate-800 space-y-1 animate-fadeIn">
                      <div className="px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-600 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                        <span>Institutions (संस्थान)</span>
                        <span className="text-[10px] text-slate-500 font-normal">3 Campuses</span>
                      </div>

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

                      <Link
                        to="/inter-college"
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

                      <Link
                        to="/pathshala"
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

                <NavLink to="/facilities" className={navLinkClass}>
                  Facilities
                </NavLink>

                <NavLink to="/gallery" className={navLinkClass}>
                  Gallery
                </NavLink>

                <NavLink to="/notices" className={navLinkClass}>
                  News &amp; Events
                </NavLink>

                <NavLink to="/contact" className={navLinkClass}>
                  Contact
                </NavLink>

                {/* <NavLink to="/mandatory-disclosures" className={navLinkClass}>
                  NMC &amp; Disclosures
                </NavLink> */}
              </nav>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="xl:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-white hover:bg-white/10 rounded-xl cursor-pointer transition-colors"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>

          </div>
        </div>

        {/* C. Mobile Navigation Drawer (Integrated Inside Hero Header) */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-[#0A1326]/95 backdrop-blur-xl border-b border-white/10 py-4 px-4 space-y-2.5 text-xs shadow-2xl animate-fadeIn">
            <NavLink
              to="/"
              end
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-white/10 font-semibold text-white"
            >
              Home
            </NavLink>
            <NavLink
              to="/about-society"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-white/10 font-semibold text-white/90"
            >
              About Us
            </NavLink>
            <NavLink
              to="/vision-mission"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-white/10 font-semibold text-white/90"
            >
              Vision &amp; Mission
            </NavLink>

            <div className="pt-2 pb-1 border-y border-white/10 space-y-1">
              <span className="text-[10px] uppercase font-bold text-gold-400 block px-3">Campuses</span>
              <Link
                to="/degree-college"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-1.5 rounded-lg hover:bg-white/10 text-white/80"
              >
                MSTD Degree College (BBMKU)
              </Link>
              <Link
                to="/inter-college"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-1.5 rounded-lg hover:bg-white/10 text-white/80"
              >
                Chhotanagpur Inter College (+2)
              </Link>
              <Link
                to="/pathshala"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-1.5 rounded-lg hover:bg-white/10 text-white/80"
              >
                Maa Sumitra Ki Pathshala
              </Link>
            </div>

            <NavLink
              to="/facilities"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-white/10 font-semibold text-white/90"
            >
              Facilities
            </NavLink>
            <NavLink
              to="/gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-white/10 font-semibold text-white/90"
            >
              Gallery
            </NavLink>
            <NavLink
              to="/notices"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-white/10 font-semibold text-white/90"
            >
              News &amp; Events
            </NavLink>
            <NavLink
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-white/10 font-semibold text-white/90"
            >
              Contact
            </NavLink>
            {/* <NavLink
              to="/mandatory-disclosures"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg hover:bg-white/10 font-bold text-amber-400"
            >
              NMC &amp; Statutory Disclosures
            </NavLink> */}
          </div>
        )}

      </div>

            {/* 3. HERO CONTENT ROW (Slider & Content Over Background Video) */}
      <div className="relative z-10 w-full flex-1 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        <div className="max-w-5xl mx-auto space-y-2.5 sm:space-y-3.5 text-center flex flex-col items-center">

          {/* Top Badge */}
          <div className="flex justify-center w-full">
            <div className="inline-flex items-center gap-2 rounded-full text-xl sm:text-lg font-medium text-amber-400 drop-shadow-sm">
              <span>{activeSlide.badge}</span>
            </div>
          </div>

          {/* Slogan / Location Sub-kicker */}
          <div>
            <p className="text-[#dc2626] font-bold text-xl sm:text-lg md:text-base tracking-wide drop-shadow-sm">
              {activeSlide.slogan} • {activeSlide.subTitle}
            </p>
          </div>

          {/* Main Title */}
          <div>
            <h1 className="text-white font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-[50px] tracking-tight leading-[1.2] drop-shadow-md">
              {activeSlide.name}
            </h1>
          </div>

          {/* Description Paragraph */}
          <div className="max-w-2xl mx-auto">
            <p className="text-slate-200/90 text-xs sm:text-sm md:text-base leading-relaxed font-normal drop-shadow-sm">
              {activeSlide.tagline}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-1 sm:pt-2">
            <Link
              to="/about-society"
              className="px-5 sm:px-6 py-2.5 sm:py-3 bg-[#990000] hover:bg-[#b91c1c] active:scale-[0.98] text-white font-bold text-xs sm:text-sm rounded-xl shadow-lg shadow-red-900/40 hover:shadow-red-800/60 transition-all duration-200 flex items-center gap-2 cursor-pointer border border-red-500/30 uppercase tracking-wider"
            >
              <span>About Us</span>
              <ArrowRight size={15} />
            </Link>

            <Link
              to="/support-us"
              className="px-5 sm:px-6 py-2.5 sm:py-3 bg-[#142137]/80 hover:bg-[#1C2C48] active:scale-[0.98] text-slate-100 font-semibold text-xs sm:text-sm rounded-xl border border-slate-600/80 hover:border-slate-400 backdrop-blur-md transition-all duration-200 flex items-center gap-2 cursor-pointer shadow-md uppercase tracking-wider"
            >
              <span>Support Us</span>
            </Link>
          </div>

          {/* Carousel Indicators Centered */}
          <div className="pt-2 sm:pt-3 flex items-center justify-center gap-2">
            {slides.map((_, index) => {
                const isActive = index === currentSlide;
                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setCurrentSlide(index)}
                    aria-label={`Switch to slide ${index + 1}`}
                    className={`transition-all duration-300 rounded-full cursor-pointer ${isActive
                        ? 'w-7 sm:w-8 h-2 bg-[#dc2626] shadow-sm shadow-red-500/50'
                        : 'w-2 h-2 bg-slate-500 hover:bg-slate-300'
                      }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Right Column: Leader Portrait Card */}
          {/* <div className="lg:col-span-5 xl:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[360px] sm:max-w-[390px] lg:max-w-[420px]">

              <div className="rounded-[26px] bg-[#0C162A]/90 border border-slate-700/80 p-3 sm:p-3.5 shadow-2xl shadow-black/80 backdrop-blur-md overflow-hidden transition-all duration-300 hover:border-slate-500/90">

                <div className="relative w-full h-[330px] sm:h-[380px] lg:h-[410px] rounded-[20px] overflow-hidden bg-slate-900">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeSlide.id}
                      src={activeSlide.image}
                      alt={activeSlide.name}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.02 }}
                      transition={{ duration: 0.45, ease: 'easeOut' }}
                      className="w-full h-full object-cover object-[50%_25%]"
                      onError={(e) => {
                        if (e.target.src.endsWith('.jpg')) {
                          e.target.src = e.target.src.replace('.jpg', '.jpeg');
                        }
                      }}
                    />
                  </AnimatePresence>

                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0C162A]/90 to-transparent pointer-events-none" />
                </div>

                <div className="pt-3.5 pb-2 px-2.5 space-y-0.5 text-left">
                  <h3 className="text-white font-bold text-base sm:text-lg tracking-tight leading-snug">
                    {activeSlide.cardTitle}
                  </h3>
                  <p className="text-[#dc2626] text-xs sm:text-sm font-semibold tracking-wide">
                    {activeSlide.cardSubtitle}
                  </p>
                </div>
              </div>

              <div className="hidden sm:flex items-center justify-between absolute -bottom-12 right-2 gap-2">
                <button
                  type="button"
                  onClick={prevSlide}
                  className="w-8 h-8 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center border border-slate-700 transition-all cursor-pointer"
                  aria-label="Previous Slide"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  className="w-8 h-8 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center border border-slate-700 transition-all cursor-pointer"
                  aria-label="Next Slide"
                >
                  <ChevronRight size={16} />
                </button>
              </div>

            </div>
          </div> */}

      </div>
    </section>
  );
}
