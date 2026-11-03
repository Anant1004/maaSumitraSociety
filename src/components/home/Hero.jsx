import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight
} from 'lucide-react';

export default function Hero({ onOpenApplyModal, onScrollToSection }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);

  // 3 Society-focused slides featuring Society mandate, healthcare, and women empowerment
  const slides = [
    // {
    //   id: 1,
    //   name: "Manju Aryan Educational & Welfare Society",
    //   slogan: "Registered Society • Reg. No. 13 (2007–08)",
    //   tagline: "A premier educational and social welfare society advancing quality school & higher education, student scholarships, and healthcare initiatives across Jharkhand.",
    //   badge: "पंजीकरण संख्या: 13 (वर्ष: 2007-08)",
    //   image: "/profileHero1.jpg",
    //   cardTitle: "Manju Aryan Educational & Welfare Society",
    //   cardSubtitle: "Registered Society"
    // },
    {
      id: 2,
      name: "Founder of the Society",
      slogan: "Dr. Kamlesh Thakur • संस्थापक एवं मुख्य संरक्षक",
      tagline: "Visionary educationist and founder of Manju Aryan Educational & Welfare Society, dedicated to expanding higher learning opportunities, student scholarships, and social welfare across Jharkhand.",
      badge: "संस्थापक • Founder of Society",
      image: "/kamleshthakur2.jpeg",
      cardTitle: "Dr. Kamlesh Thakur",
      cardSubtitle: "Founder"
    },
    {
      id: 3,
      name: "President of the Society",
      slogan: "Akhilanad Prasad • अध्यक्षीय विजन एवं मार्गदर्शन",
      tagline: "Steering academic governance, progressive institution building, and holistic education to empower students with knowledge, moral values, and future leadership skills.",
      badge: "अध्यक्ष • President of Society",
      image: "/akhilprasad3.jpeg",
      cardTitle: "Akhilanad Prasad",
      cardSubtitle: "President"
    },
    {
      id: 4,
      name: "Secretary of the Society",
      slogan: "Dhaneshwar Kumar Thakur • सचिव एवं प्रशासनिक नेतृत्व",
      tagline: "Leading grassroots administrative execution across degree colleges, intermediate schooling, free child literacy, and comprehensive community welfare programs across Jharkhand.",
      badge: "सचिव • Secretary of the Society",
      image: "/dhaneswarthakur.jpeg",
      cardTitle: "Dhaneshwar kumar Thakur",
      cardSubtitle: "Secretary"
    },
    {
      id: 5,
      name: "Director of the Society",
      slogan: "Manish Kumar Rishi • Director",
      tagline: "A premier educational and social welfare society advancing quality school & higher education, student scholarships, and healthcare initiatives across Jharkhand.",
      badge: "निदेशक • Director of Society",
      image: "/Mkrishi.jpeg",
      cardTitle: "Manish Kumar Rishi",
      cardSubtitle: "Director"
    },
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

  return (
    <section
      id="hero"
      aria-label="Hero Section"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative bg-[#091122] text-white overflow-hidden select-none min-h-[580px] sm:min-h-[620px] lg:min-h-[660px] flex items-center"
    >
      {/* Background Gradient & Ambient Warm Lighting Matching Reference Website */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#081020] via-[#0A1326] to-[#070D1B] pointer-events-none" />

      {/* Subtle warm orange / amber radial glow on bottom-left, matching reference UI */}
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

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-8xl mx-auto px-4 sm:px-8 lg:px-12 sm:pt-14  pb-16 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          {/* Left Column: Original Text Content with Reference UI Style */}
          <div className="lg:col-span-7 xl:col-span-7 space-y-4 sm:space-y-5 text-left">

            {/* Top Badge: Sparkles + Original Badge Content */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full text-xs sm:text-sm font-medium text-amber-400 shadow-sm">
                {/* <Sparkles size={14} className="text-amber-400 shrink-0" /> */}
                <span>{activeSlide.badge}</span>
              </div>
            </div>

            {/* Slogan / Location Sub-kicker in warm orange */}
            <div>
              <p className="text-blue-500 font-bold text-sm sm:text-base md:text-xl tracking-wide">
                {activeSlide.slogan}
              </p>
            </div>

            {/* Main Title - Original Name */}
            <div>
              <h1 className="text-white font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-tight leading-[1.18] drop-shadow-sm">
                {activeSlide.name}
              </h1>
            </div>

            {/* Description Paragraph - Original Tagline */}
            <div className="max-w-2xl">
              <p className="text-slate-300/90 text-sm sm:text-base leading-relaxed font-normal">
                {activeSlide.tagline}
              </p>
            </div>

            {/* Action Buttons with Reference UI Colors & Original Labels */}
            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 pt-2">
              {/* Primary Orange Button: About Us */}
              <Link
                to="/about-society"
                className="px-6 py-3 sm:py-3.5 bg-[#8e0604] hover:bg-[#e90f0b] active:scale-[0.98] text-white font-bold text-sm sm:text-base rounded-xl shadow-lg shadow-orange-600/25 hover:shadow-orange-600/40 transition-all duration-200 flex items-center gap-2 cursor-pointer border border-orange-400/20 uppercase tracking-wider"
              >
                <span>About Us</span>
                <ArrowRight size={16} />
              </Link>

              {/* Secondary Dark Outline Button: Support Us */}
              <Link
                to="/support-us"
                className="px-5 sm:px-6 py-3 sm:py-3.5 bg-[#142137]/80 hover:bg-[#1C2C48] active:scale-[0.98] text-slate-100 font-semibold text-sm sm:text-base rounded-xl border border-slate-700/80 hover:border-slate-500 backdrop-blur-sm transition-all duration-200 flex items-center gap-2 cursor-pointer shadow-md uppercase tracking-wider"
              >
                {/* <Sparkles size={18} className="text-amber-400" /> */}
                <span>Support Us</span>
              </Link>
            </div>

            {/* Carousel Indicators at Bottom Left */}
            <div className="pt-4 sm:pt-6 flex items-center gap-2.5">
              {slides.map((_, index) => {
                const isActive = index === currentSlide;
                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setCurrentSlide(index)}
                    aria-label={`Switch to slide ${index + 1}`}
                    className={`transition-all duration-300 rounded-full cursor-pointer ${isActive
                      ? 'w-7 sm:w-8 h-2 bg-[#8e0604] shadow-sm shadow-orange-500/50'
                      : 'w-2 h-2 bg-slate-600 hover:bg-slate-400'
                      }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Right Column: Leader / Feature Portrait Card in Reference Style */}
          <div className="lg:col-span-5 xl:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[360px] sm:max-w-[390px] lg:max-w-[420px]">

              {/* Outer Framed Card Container with dark navy tone, smooth border, and rounded corners */}
              <div className="rounded-[26px] bg-[#0C162A]/90 border border-slate-700/70 p-3 sm:p-3.5 shadow-2xl shadow-black/80 backdrop-blur-md overflow-hidden transition-all duration-300 hover:border-slate-600/90">

                {/* Inner Image Container with smooth rounded corners */}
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
                        // Fallback in case of extension difference
                        if (e.target.src.endsWith('.jpg')) {
                          e.target.src = e.target.src.replace('.jpg', '.jpeg');
                        }
                      }}
                    />
                  </AnimatePresence>

                  {/* Subtle inner dark gradient at the bottom edge of image */}
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0C162A]/90 to-transparent pointer-events-none" />
                </div>

                {/* Card Footer: Slide Title & Subtitle matching reference layout */}
                <div className="pt-3.5 pb-2 px-2.5 space-y-0.5 text-left">
                  <h3 className="text-white font-bold text-base sm:text-lg tracking-tight leading-snug">
                    {activeSlide.cardTitle}
                  </h3>
                  <p className="text-yellow-400 text-xs sm:text-sm font-medium tracking-wide">
                    {activeSlide.cardSubtitle}
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Slide Navigation Arrows centered in the whole slider */}
      <div className="absolute bottom-5 sm:bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={prevSlide}
          className="w-9 h-9 rounded-full bg-slate-800/90 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center border border-slate-700 transition-all cursor-pointer shadow-lg hover:border-slate-500"
          aria-label="Previous Slide"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          className="w-9 h-9 rounded-full bg-slate-800/90 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center border border-slate-700 transition-all cursor-pointer shadow-lg hover:border-slate-500"
          aria-label="Next Slide"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
}
