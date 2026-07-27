import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, Award, BookOpen, ChevronRight, ChevronLeft, 
  Sparkles, CheckCircle2, ShieldCheck, Download, ArrowUpRight, Play, Users
} from 'lucide-react';
import { societyData } from '../../data/societyData';
import { collegeData } from '../../data/collegeData';

export default function Hero({ onOpenApplyModal, onScrollToSection }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: "Maa Sumitra Educational Society",
      subtitle: "25+ Years of Academic Excellence & Moral Empowerment",
      badge: "Est. 1999 • Registered Educational Society",
      image: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1600&q=80",
      ctaText: "Explore Society Vision",
      ctaTarget: "society"
    },
    {
      id: 2,
      title: "Maa Sumitra Degree College",
      subtitle: "NAAC Grade 'A' Accredited • UGC Recognized 2(f) & 12(B)",
      badge: "Flagship Institution • Affiliated to State University",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1600&q=80",
      ctaText: "Discover Degree College",
      ctaTarget: "degree-college"
    },
    {
      id: 3,
      title: "Admissions Open 2026-27",
      subtitle: "B.A., B.Sc., B.Com., B.Ed., M.A., M.Sc., M.Com. Programs",
      badge: "Merit Scholarships & Digital Labs Available",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1600&q=80",
      ctaText: "Apply Online Now",
      ctaAction: () => onOpenApplyModal()
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section id="hero" className="relative bg-navy-950 text-white overflow-hidden">
      {/* Hero Background Slider */}
      <div className="relative min-h-[580px] lg:min-h-[640px] flex items-center justify-center">
        {slides.map((slide, index) => (
          <div 
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
          >
            {/* Background Image with Overlay */}
            <img 
              src={slide.image} 
              alt={slide.title}
              className="w-full h-full object-cover object-center scale-105 transition-transform duration-10000 ease-linear"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/80 to-navy-950/60" />
            <div className="absolute inset-0 bg-radial-at-c from-transparent via-navy-950/40 to-navy-950/90" />
          </div>
        ))}

        {/* Hero Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 text-center lg:text-left grid lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-8 space-y-6">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs sm:text-sm font-semibold tracking-wide backdrop-blur-md animate-fade-in">
              <Sparkles size={16} className="text-gold-400" />
              <span>{slides[currentSlide].badge}</span>
            </div>

            {/* Title */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-extrabold text-white tracking-tight leading-none drop-shadow-md">
              {slides[currentSlide].title}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-xl text-slate-300 max-w-2xl font-light leading-relaxed">
              {slides[currentSlide].subtitle}
            </p>

            {/* Feature Highlights Bullet Pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2 text-xs sm:text-sm font-medium text-slate-200">
              <span className="flex items-center gap-1.5 bg-navy-800/80 px-3 py-1.5 rounded-lg border border-navy-700">
                <CheckCircle2 size={15} className="text-gold-400" /> UGC 2(f) & 12(B) Recognized
              </span>
              <span className="flex items-center gap-1.5 bg-navy-800/80 px-3 py-1.5 rounded-lg border border-navy-700">
                <ShieldCheck size={15} className="text-emerald-400" /> NAAC Grade 'A' Accredited
              </span>
              <span className="flex items-center gap-1.5 bg-navy-800/80 px-3 py-1.5 rounded-lg border border-navy-700">
                <Award size={15} className="text-gold-400" /> State University Affiliated
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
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

          {/* Right Card: Quick Admission Desk & Prospectus */}
          <div className="lg:col-span-4 hidden lg:block">
            <div className="glass-card-dark p-6 rounded-2xl border border-gold-500/20 shadow-2xl space-y-5">
              <div className="flex items-center justify-between border-b border-navy-700 pb-3">
                <h3 className="font-serif font-bold text-lg text-white flex items-center gap-2">
                  <GraduationCap className="text-gold-400" size={22} />
                  <span>Admission Desk</span>
                </h3>
                <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[10px] uppercase font-bold px-2 py-0.5 rounded">
                  Open 2026-27
                </span>
              </div>

              <div className="space-y-3 text-xs text-slate-300">
                <div className="bg-navy-900/60 p-3 rounded-lg border border-navy-700/60 flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-gold-500/20 text-gold-400 flex items-center justify-center shrink-0">
                    <CheckCircle2 size={16} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Direct & Merit Admission</h4>
                    <p className="text-[11px] text-slate-400">Streamwise seat allocation for BA, BSc, BCom & PG courses.</p>
                  </div>
                </div>

                <div className="bg-navy-900/60 p-3 rounded-lg border border-navy-700/60 flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-gold-500/20 text-gold-400 flex items-center justify-center shrink-0">
                    <Award size={16} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">NCTE Approved B.Ed.</h4>
                    <p className="text-[11px] text-slate-400">Professional teacher education department with full lab facilities.</p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button 
                  onClick={onOpenApplyModal}
                  className="w-full bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <ArrowUpRight size={16} /> Fill Online Admission Form
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Slide Controls */}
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
          {slides.map((_, i) => (
            <button 
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`h-2 rounded-full transition-all ${i === currentSlide ? 'w-8 bg-gold-400' : 'w-2 bg-slate-500/60'}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Statistical Banner Counter Strip */}
      <div className="bg-gradient-to-r from-navy-900 via-navy-800 to-navy-900 border-y border-gold-500/20 py-8 px-4">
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
      </div>
    </section>
  );
}
