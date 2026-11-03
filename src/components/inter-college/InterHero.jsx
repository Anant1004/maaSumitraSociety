import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, Award, ChevronRight, ChevronLeft, 
  Sparkles, PhoneCall, BookOpen, CheckCircle
} from 'lucide-react';

// Inlined inter hero metadata
const interCollegeData = {
  jacCode: "CNIC-BK",
  contact: {
  "phone": "+91 94150 12345",
  "altPhone": "+91 98390 67890",
  "email": "cnic.bokaro@gmail.com",
  "address": "Chhotanagpur Inter College Campus, Dugda, Bokaro, Jharkhand - 828404"
},
  stats: [
  {
    "label": "JAC Board Pass Rate",
    "value": "97.8%",
    "suffix": "Annual Average"
  },
  {
    "label": "Intermediate Students",
    "value": "1,800+",
    "suffix": "Class 11 & 12"
  },
  {
    "label": "State Rankers Produced",
    "value": "25+",
    "suffix": "Top 100 in JAC"
  },
  {
    "label": "Dedicated Lecturers",
    "value": "45+",
    "suffix": "Post-Graduate Teachers"
  },
  {
    "label": "Practical Science Labs",
    "value": "3",
    "suffix": "Physics, Chem, Bio"
  },
  {
    "label": "Years of Excellence",
    "value": "18+",
    "suffix": "In Bokaro District"
  }
]
};

export default function InterHero({ onOpenApplyModal }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      id: 1,
      tag: "Recognized by JAC Ranchi • Code: " + interCollegeData.jacCode,
      title: "Chhotanagpur Inter College",
      subtitle: "Dugda, Bokaro (Jharkhand)",
      description: "A premier intermediate institution providing rigorous +2 education in Arts, Science, and Commerce with outstanding JAC board results and competitive entrance foundations.",
      badge: "97.8% JAC Pass Rate • Over 1,800+ Active Students",
      image: "/profileHero1.jpg"
    },
    {
      id: 2,
      tag: "Admissions Open 2026-27 • Class 11th (I.Sc., I.Com., I.A.)",
      title: "Your Gateway to Premier Higher Studies",
      subtitle: "Arts, Science & Commerce Streams",
      description: "Well-equipped practical laboratories, experienced postgraduate lecturers, digital smart classrooms, and personalized attention for every student in Bokaro.",
      badge: "State Rankers in JAC • Dedicated JEE / NEET Mentoring",
      image: "/assets/programme.jpg"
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
      <div className="relative w-full min-h-[440px] sm:min-h-[480px] lg:min-h-[520px] flex items-center">
        {heroSlides.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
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
        <div className="relative z-20 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 w-full">
          <div className="max-w-5xl space-y-5">
            
            {/* Top Tag */}
            {/* <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold uppercase tracking-widest backdrop-blur-sm animate-fadeIn">
              <Sparkles size={14} className="text-amber-400" />
              <span>{active.tag}</span>
            </div> */}

            {/* Title */}
            <div className="space-y-2">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-extrabold text-white tracking-tight leading-tight drop-shadow-md break-words">
                {active.title}
              </h1>
              <p className="text-amber-400 text-base sm:text-lg font-semibold tracking-wide">
                {active.subtitle}
              </p>
            </div>

            {/* Description */}
            <p className="text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed line-clamp-3">
              {active.description}
            </p>

            {/* Feature Highlights */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-200 pt-1">
              <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-lg backdrop-blur-xs border border-white/10">
                <CheckCircle size={14} className="text-emerald-400" /> JAC Approved Code: {interCollegeData.jacCode}
              </span>
              <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-lg backdrop-blur-xs border border-white/10">
                <CheckCircle size={14} className="text-amber-400" /> Managed by MAEWS
              </span>
              <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-lg backdrop-blur-xs border border-white/10">
                <Award size={14} className="text-blue-400" /> {active.badge}
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <button
                onClick={onOpenApplyModal}
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition-all shadow-lg shadow-amber-500/20 flex items-center gap-2 cursor-pointer hover:scale-105"
              >
                <GraduationCap size={16} /> Apply for Class 11 (2026-27)
              </button>
              <a
                href="#streams"
                className="bg-white/10 hover:bg-white/20 text-white font-bold px-5 py-3 rounded-xl text-xs flex items-center gap-2 border border-white/20 transition-colors"
              >
                <BookOpen size={15} /> Explore Streams &amp; Subjects
              </a>
              <a
                href={`tel:${interCollegeData.contact.phone.replace(/[^0-9+]/g, '')}`}
                className="hidden sm:flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white px-3 py-3"
              >
                <PhoneCall size={14} className="text-amber-400" />
                <span>Admission Helpline</span>
              </a>
            </div>

          </div>
        </div>

        {/* Carousel controls */}
        <div className="absolute bottom-6 right-6 z-20 hidden sm:flex items-center gap-2">
          <button
            onClick={() => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
            className="w-9 h-9 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center border border-white/20 transition-colors cursor-pointer"
            aria-label="Previous Slide"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
            className="w-9 h-9 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center border border-white/20 transition-colors cursor-pointer"
            aria-label="Next Slide"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* College Highlights Strip */}
      <div className="bg-[#0C1A38] border-t border-b border-white/10 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
            {interCollegeData.stats.map((item, idx) => (
              <div key={idx} className="p-2 border-r border-white/5 last:border-0">
                <div className="text-2xl sm:text-3xl font-extrabold text-amber-400 font-serif">
                  {item.value}
                </div>
                <div className="text-xs font-semibold text-white tracking-wide">
                  {item.label}
                </div>
                <div className="text-[10px] text-slate-400">
                  {item.suffix}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
