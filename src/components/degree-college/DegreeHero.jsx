import React, { useState, useEffect } from 'react';
import {
  GraduationCap, BookOpen, Award, CheckCircle,
  ChevronRight, ChevronLeft, Sparkles, Download, PhoneCall
} from 'lucide-react';

// Inlined degree hero metadata
const collegeData = {
  collegeCode: "MSDC-104",
  stats: [
  {
    "label": "Academic Programs",
    "value": "15+",
    "suffix": "Degree Courses"
  },
  {
    "label": "Enrolled Students",
    "value": "4,500+",
    "suffix": "Active Learners"
  },
  {
    "label": "Pass Percentage",
    "value": "98.4%",
    "suffix": "University Results"
  },
  {
    "label": "Faculty Members",
    "value": "120+",
    "suffix": "Ph.D. & UGC-NET Qualified"
  },
  {
    "label": "Campus Area",
    "value": "15+",
    "suffix": "Acres Lush Green"
  },
  {
    "label": "Central Library Books",
    "value": "25,000+",
    "suffix": "Volumes & e-Resources"
  }
]
};

export default function DegreeHero({ onOpenApplyModal }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      id: 1,
      tag: "Affiliated to BBMKU Dhanbad • Code: " + collegeData.collegeCode,
      title: "Maa Sumitra Thakur Degree College",
      subtitle: "Dugda, Bokaro (Jharkhand)",
      description: "A premier institution of higher learning dedicated to quality undergraduate and postgraduate education, scientific research, and holistic career mentoring.",
      badge: "UGC 2(f) & 12(B) Recognized • NAAC Grade 'A'",
      image: "/degree-clg.png"
    },
    {
      id: 2,
      tag: "Admissions Open 2026-27 • B.A., B.Sc., B.Com, B.Ed.",
      title: "Shape Your Future with Academic Excellence",
      subtitle: "Comprehensive Higher Education Ecosystem",
      description: "State-of-the-art laboratories, modern central library, experienced doctorate faculty, and dynamic campus placement training in Bokaro.",
      badge: "15+ Degree Programs • 98.4% University Pass Rate",
      image: "/profileHero2.jpg"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const active = heroSlides[currentSlide] || heroSlides[0];

  return (
    <section className="relative bg-[#071126] text-white overflow-hidden">
      {/* Slider Background with Overlay */}
      <div className="relative w-full min-h-[440px] sm:min-h-[480px] lg:min-h-[520px] flex items-center">
        {heroSlides.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#040918]/95 via-[#07132B]/85 to-black/50" />
            <div className="absolute inset-0 bg-black/25" />
          </div>
        ))}

        {/* Content Container */}
        <div className="relative z-20 w-full max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="max-w-6xl space-y-4 animate-fade-in text-left">

            {/* Accreditation Badge */}
            {/* <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30 text-xs font-bold tracking-wider uppercase">
              <Sparkles size={14} className="text-amber-400" />
              <span>{active.tag}</span>
            </div> */}

            {/* Main Title */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-serif font-extrabold text-white tracking-tight leading-tight drop-shadow-md break-words">
              {active.title}
            </h1>

            {/* College Subtitle */}
            <p className="text-base sm:text-lg text-amber-300 font-semibold tracking-wide">
              {active.subtitle}
            </p>

            {/* Description */}
            <p className="text-xs sm:text-sm md:text-base text-slate-200 leading-relaxed font-normal max-w-2xl">
              {active.description}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <button
                onClick={() => onOpenApplyModal()}
                className="px-6 py-3 bg-[#B91C1C] hover:bg-[#991B1B] text-white font-extrabold text-xs sm:text-sm rounded shadow-lg hover:shadow-xl transition-all flex items-center gap-2 uppercase tracking-wider cursor-pointer"
              >
                <GraduationCap size={18} />
                <span>Apply for Admission 2026-27</span>
              </button>

              <a
                href="#courses"
                className="px-5 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm rounded border border-white/25 backdrop-blur-sm transition-all flex items-center gap-2 uppercase tracking-wider"
              >
                <BookOpen size={16} />
                <span>Browse Courses</span>
              </a>

              <a
                href="#principal"
                className="px-4 py-3 text-slate-300 hover:text-white font-medium text-xs sm:text-sm flex items-center gap-1 transition-colors"
              >
                <span>Principal Message</span>
                <ChevronRight size={15} />
              </a>
            </div>
          </div>
        </div>

        {/* Slide Controls */}
        <button
          onClick={() => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-[#07132B]/85 hover:bg-[#07132B] text-white flex items-center justify-center border border-white/20 shadow-xl cursor-pointer"
          aria-label="Previous Slide"
        >
          <ChevronLeft size={20} />
        </button>

        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-[#07132B]/85 hover:bg-[#07132B] text-white flex items-center justify-center border border-white/20 shadow-xl cursor-pointer"
          aria-label="Next Slide"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* College Quick Highlights Bar */}
      <div className="bg-[#0E1B38] border-y border-white/10 py-4 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {collegeData.stats.slice(0, 4).map((stat, idx) => (
            <div key={idx} className="space-y-0.5 border-r last:border-r-0 border-white/10 pr-2">
              <div className="text-xl sm:text-2xl md:text-3xl font-black text-amber-400 font-sans tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs font-bold text-white tracking-wide">
                {stat.label}
              </div>
              <div className="text-[11px] text-slate-400 hidden sm:block">
                {stat.suffix}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
