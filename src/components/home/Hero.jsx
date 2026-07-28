import React, { useState, useEffect } from 'react';
import {
  GraduationCap, Award, BookOpen, ChevronRight, ChevronLeft,
  Sparkles, CheckCircle2, ShieldCheck, Landmark, MapPin, Quote, FileText, HeartPulse, Building2
} from 'lucide-react';
import { societyData } from '../../data/societyData';
import { collegeData } from '../../data/collegeData';

export default function Hero({ onOpenApplyModal, onScrollToSection }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const defaultHindiLabels = {
    namePrefix: "पंजीकरण नाम: ",
    regPrefix: "पंजीकरण संख्या: ",
    yearPrefix: "वर्ष: ",
    jurisdictionPrefix: "कार्यक्षेत्र: ",
    domainsJoin: " • "
  };

  const manjuSocietyHindi = {
    name: societyData.manjuAryanSociety?.name || "मंजू आर्यन एजुकेशनल एंड वेल्फेयर सोसाइटी",
    registrationNo: societyData.manjuAryanSociety?.registrationNo || "13",
    registrationYear: societyData.manjuAryanSociety?.registrationYear || "2007-08",
    jurisdiction: societyData.manjuAryanSociety?.jurisdiction || "संपूर्ण झारखंड",
    location: societyData.manjuAryanSociety?.location || "बोकारो (झारखंड)",
    slogan: societyData.manjuAryanSociety?.slogan || "शिक्षित समाज, सशक्त राष्ट्र",
    tagline: societyData.manjuAryanSociety?.tagline || "शिक्षा, चिकित्सा और जनकल्याण को समर्पित एक नाम एवं गौरवशाली सफर",
    domains: societyData.manjuAryanSociety?.domains || ["शिक्षा", "चिकित्सा", "जनकल्याण"],
    labels: defaultHindiLabels
  };

  const manjuSocietyEnglish = {
    name: "Manju Aryan Educational and Welfare Society",
    registrationNo: "13",
    registrationYear: "2007-08",
    jurisdiction: "Entire Jharkhand",
    location: "Bokaro, Jharkhand",
    slogan: "An Educated Society, An Empowered Nation",
    tagline: "A Proud Journey Dedicated to Education, Healthcare, and Public Welfare",
    domains: ["Education", "Healthcare", "Public Welfare"],
    labels: {
      namePrefix: "Registered Name: ",
      regPrefix: "Registration No: ",
      yearPrefix: "Year: ",
      jurisdictionPrefix: "Jurisdiction: ",
      domainsJoin: " • "
    }
  };

  const slides = [
    {
      id: 1,
      data: manjuSocietyHindi,
      lang: "hi",
      subLabel: "Manju Aryan Educational & Welfare Society",
      image: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1600&q=80"
    },
    {
      id: 2,
      data: manjuSocietyEnglish,
      lang: "en",
      subLabel: "मंजू आर्यन एजुकेशनल एंड वेल्फेयर सोसाइटी",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1600&q=80"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const activeSlide = slides[currentSlide] || slides[0];

  const labels = activeSlide.data?.labels || defaultHindiLabels;
  const data = activeSlide.data || manjuSocietyHindi;

  return (
    <section id="hero" className="relative bg-navy-950 text-white overflow-hidden">

      {/* Background Images & Content Slider */}
      <div className="relative w-full h-[580px] sm:h-[620px] lg:h-[650px] flex flex-col justify-center items-center">

        {/* Background Image Carousel */}
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
          >
            <img
              src={slide.image}
              alt={slide.data?.name || "Society Campus"}
              className="w-full h-full object-cover object-center scale-105 transition-transform duration-10000 ease-linear"
            />
            {/* Horizontal & Vertical Overlay Gradients */}
            <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/70 to-navy-950/40" />
            <div className="absolute inset-0 bg-gradient-to-b from-navy-950/30 via-transparent to-navy-950/80" />
          </div>
        ))}

        {/* Hero Dynamic Content Overlay */}
        <div className="relative z-20 w-full h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">

          <div key={activeSlide.id} className="lg:col-span-11 xl:col-span-10 space-y-6 text-center lg:text-left animate-fade-in">

            {/* <div className="inline-flex flex-wrap items-center gap-2 px-4 py-2 rounded-full bg-gold-500/15 border border-gold-500/35 text-gold-300 text-xs sm:text-sm font-semibold tracking-wide backdrop-blur-md shadow-lg">
              <Sparkles size={16} className="text-gold-400 shrink-0" />
              <span>{labels.regPrefix}{data.registrationNo} • {labels.yearPrefix}{data.registrationYear} • {data.location}</span>
            </div> */}

            {/* Main Headline & Secondary Subtitle */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-extrabold text-white tracking-tight leading-tight drop-shadow-lg">
                {data.name}
              </h1>
              <p className="text-xs sm:text-sm text-gold-400/90 font-semibold tracking-widest uppercase">
                {activeSlide.subLabel}
              </p>
            </div>

            {/* Slogan Quote Box */}
            <div className="inline-block bg-gradient-to-r from-gold-500/25 via-amber-500/15 to-transparent px-4 py-2.5 rounded-r-xl border-l-4 border-gold-400 text-left">
              <p className="text-gold-300 font-serif font-bold text-base sm:text-xl italic flex items-center gap-2.5">
                <Quote size={20} className="text-gold-400 shrink-0 rotate-180" />
                <span>"{data.slogan}"</span>
              </p>
            </div>

            {/* Tagline / Subtitle */}
            <p className="text-base sm:text-xl text-slate-200 max-w-3xl font-light leading-relaxed drop-shadow">
              {data.tagline}
            </p>

            {/* Information Badges / Pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1 text-xs sm:text-sm font-medium text-slate-200">
              <span className="flex items-center gap-1.5 bg-navy-900/85 px-3.5 py-1.5 rounded-lg border border-navy-700/80 shadow">
                <Landmark size={15} className="text-gold-400 shrink-0" /> {labels.namePrefix}{data.name}
              </span>
              <span className="flex items-center gap-1.5 bg-navy-900/85 px-3.5 py-1.5 rounded-lg border border-navy-700/80 shadow">
                <FileText size={15} className="text-gold-400 shrink-0" /> {labels.regPrefix}{data.registrationNo} ({labels.yearPrefix}{data.registrationYear})
              </span>
              <span className="flex items-center gap-1.5 bg-navy-900/85 px-3.5 py-1.5 rounded-lg border border-navy-700/80 shadow">
                <MapPin size={15} className="text-rose-400 shrink-0" /> {data.location} • {labels.jurisdictionPrefix}{data.jurisdiction}
              </span>
              <span className="flex items-center gap-1.5 bg-navy-900/85 px-3.5 py-1.5 rounded-lg border border-navy-700/80 shadow">
                <ShieldCheck size={15} className="text-emerald-400 shrink-0" /> {data.domains ? data.domains.join(labels.domainsJoin) : "शिक्षा • चिकित्सा • जनकल्याण"}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-3">
              <button
                onClick={onOpenApplyModal}
                className="bg-gradient-to-r from-gold-400 via-gold-500 to-amber-500 text-navy-950 font-bold px-7 py-3.5 rounded-xl shadow-gold-glow hover:brightness-110 active:scale-95 transition-all text-sm sm:text-base flex items-center gap-2"
              >
                <GraduationCap size={20} />
                <span>Apply Online 2026-27</span>
              </button>

              <button
                onClick={() => onScrollToSection('courses')}
                className="bg-navy-800/90 text-white font-semibold px-6 py-3.5 rounded-xl hover:bg-navy-700 border border-navy-600 transition-all text-sm sm:text-base flex items-center gap-2 backdrop-blur-md"
              >
                <BookOpen size={18} className="text-gold-400" />
                <span>Browse Courses</span>
              </button>

              <button
                onClick={() => onScrollToSection('degree-college')}
                className="text-gold-400 hover:text-white font-medium text-sm flex items-center gap-1 py-2 px-3 transition-colors"
              >
                <span>Spotlight: Degree College</span>
                <ChevronRight size={16} />
              </button>
            </div>

          </div>

        </div>

        {/* Slider Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-navy-900/60 text-white hover:bg-gold-500 hover:text-navy-950 transition-all border border-navy-700"
          aria-label="Previous slide"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-navy-900/60 text-white hover:bg-gold-500 hover:text-navy-950 transition-all border border-navy-700"
          aria-label="Next slide"
        >
          <ChevronRight size={20} />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
          {slides.map((slide, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`h-2 rounded-full transition-all ${i === currentSlide ? 'w-8 bg-gold-400' : 'w-2 bg-slate-500/60'}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

      </div>

      {/* Statistical Counter Strip */}
      {/* <div className="bg-gradient-to-r from-navy-900 via-navy-800 to-navy-900 border-y border-gold-500/20 py-8 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
          {collegeData.stats.map((stat, idx) => (
            <div key={idx} className="space-y-1 border-r border-navy-700/50 last:border-0 pr-2">
              <div className="text-2xl sm:text-3xl font-display font-extrabold text-gold-400">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-white">
                {stat.label}
              </div>
              <div className="text-[11px] text-slate-400">
                {stat.suffix}
              </div>
            </div>
          ))}
        </div>
      </div> */}
    </section>
  );
}
