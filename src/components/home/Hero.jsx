import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap, ChevronRight, ChevronLeft
} from 'lucide-react';
import { societyData } from '../../data/societyData';

export default function Hero({ onOpenApplyModal, onScrollToSection }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      name: "Welcome to Chhotanagpur Inter College, Dugda",
      subTitle: "Dugda, Bokaro (Jharkhand)",
      slogan: "Affiliated to JAC, Ranchi • Code: 25014",
      tagline: "Chhotanagpur Inter College, Dugda, Bokaro is established & managed by Manju Aryan Educational and Welfare Society, Bokaro (Jharkhand).",
      badge: "पंजीकरण संख्या: 13 (वर्ष: 2007-08) • बोकारो, झारखंड",
      image: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1600&q=80"
    },
    {
      id: 2,
      name: "Welcome to Maa Sumitra Thakur Degree College",
      subTitle: "Bokaro, Jharkhand",
      slogan: "Affiliated to BBMKU Dhanbad • UG Degrees",
      tagline: "Maa Sumitra Thakur Degree College is established & managed by Manju Aryan Educational and Welfare Society, dedicated to academic excellence across Jharkhand.",
      badge: "Reg. No. 13 (Year: 2007-08) • Bokaro, Jharkhand",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1600&q=80"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const activeSlide = slides[currentSlide] || slides[0];

  return (
    <section id="hero" className="relative bg-[#0A1128] text-white overflow-hidden">
      {/* Background Images Slider */}
      <div className="relative w-full min-h-[350px] sm:min-h-[390px] lg:min-h-[430px] flex items-center">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
          >
            <img
              src={slide.image}
              alt={slide.name}
              className="w-full h-full object-cover object-center"
            />
            {/* Elegant dark overlay for contrast like reference */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#070D1E]/90 via-[#0A1430]/75 to-black/40" />
            <div className="absolute inset-0 bg-black/20" />
          </div>
        ))}

        {/* Clean, Simple Hero Content matching reference image */}
        <div className="relative z-20 w-full max-w-8xl mx-auto px-4 sm:px-8 lg:px-16 py-8 sm:py-10 lg:py-14">
          <div key={activeSlide.id} className="max-w-4xl xl:max-w-5xl space-y-3 animate-fade-in text-left">

            {/* Main Title - Clean responsive wrap */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-sans py-2 sm:py-3 font-extrabold text-white tracking-tight leading-tight drop-shadow-md break-words">
              {activeSlide.name}
            </h1>

            {/* Subtext matching reference image */}
            <div className="space-y-1 max-w-2xl sm:max-w-3xl">
              <p className="text-xs sm:text-sm md:text-base text-white/95 leading-relaxed font-normal drop-shadow-sm">
                {activeSlide.tagline}
              </p>
            </div>

            {/* Action Buttons matching reference styling */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {/* Primary Vibrant Orange-Red Button matching Chhotanagpur image */}
              <Link
                to="/about-society"
                className="px-6 py-2.5 bg-[#B91C1C] hover:bg-[#991B1B] text-white font-extrabold text-xs sm:text-sm rounded shadow hover:shadow-lg transition-all flex items-center gap-1.5 cursor-pointer uppercase tracking-wider"
              >
                About Us
              </Link>

              <button
                onClick={onOpenApplyModal}
                className="px-5 py-2.5 bg-white/15 hover:bg-white/25 text-white font-bold text-xs sm:text-sm rounded border border-white/30 backdrop-blur-sm transition-all flex items-center gap-1.5 cursor-pointer uppercase tracking-wider"
              >
                <GraduationCap size={16} />
                <span>Apply Online</span>
              </button>
            </div>
          </div>
        </div>

        {/* Slider Navigation Controls matching dark circular buttons in reference */}
        <button
          onClick={prevSlide}
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#07132B]/85 hover:bg-[#07132B] text-white transition-all flex items-center justify-center border border-white/20 shadow-xl cursor-pointer"
          aria-label="Previous Slide"
        >
          <ChevronLeft size={22} />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#07132B]/85 hover:bg-[#07132B] text-white transition-all flex items-center justify-center border border-white/20 shadow-xl cursor-pointer"
          aria-label="Next Slide"
        >
          <ChevronRight size={22} />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${i === currentSlide ? 'w-7 bg-white' : 'w-2 bg-white/40 hover:bg-white/70'
                }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
