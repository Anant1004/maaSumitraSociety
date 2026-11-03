import React, { useState, useEffect } from 'react';
import {
  Sparkles, HeartHandshake, BookOpen, Monitor,
  ChevronRight, ChevronLeft, PhoneCall, CheckCircle, Smile
} from 'lucide-react';

// Inlined pathshala hero metadata
const pathshalaData = {
  code: "MSKP-DIGI",
  contact: {
  "phone": "+91 94150 12345",
  "altPhone": "+91 98390 67890",
  "email": "pathshala@maasumitrasociety.edu.in",
  "address": "Maa Sumitra Ki Pathshala Learning Center, Bokaro, Jharkhand - 827001"
},
  stats: [
  {
    "label": "Children Enrolled",
    "value": "650+",
    "suffix": "Primary Kids"
  },
  {
    "label": "Free Books & Kits Distributed",
    "value": "3,500+",
    "suffix": "Kits"
  },
  {
    "label": "Smart Digital Classrooms",
    "value": "4",
    "suffix": "Interactive Audio-Visual"
  },
  {
    "label": "Community Tutors",
    "value": "18",
    "suffix": "Dedicated Volunteers"
  },
  {
    "label": "Nutrition & Mid-Day Snacks",
    "value": "100%",
    "suffix": "Daily Free Supply"
  },
  {
    "label": "Transition to Middle School",
    "value": "99%",
    "suffix": "Formal Retention Rate"
  }
]
};

export default function PathshalaHero({ onOpenApplyModal }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      id: 1,
      tag: "Community Welfare Drive • Code: " + pathshalaData.code,
      title: "Maa Sumitra Ki Pathshala",
      subtitle: "Bokaro, Jharkhand",
      description: "A transformative community learning and smart digital classroom center by Manju Aryan Educational & Welfare Society, bringing quality primary education, moral values, and free learning kits to underprivileged children.",
      badge: "650+ Active Primary Learners • 100% Free Uniforms & Books",
      image: "/paathshala.jpeg"
    },
    {
      id: 2,
      tag: "Smart Digital e-Learning Classrooms",
      title: "Lighting the Spark of Knowledge",
      subtitle: "Foundational Literacy & Numeracy for Every Child",
      description: "Interactive audio-visual screens, phonics stories, mental math puzzles, safe nutritious snacks, and joyful learning that builds a lifelong love for school.",
      badge: "Solar-Powered Classrooms • 18 Dedicated Community Teachers",
      image: "/assets/gallery-01.jpeg"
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

        <div className="relative z-20 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 w-full">
          <div className="max-w-3xl space-y-5">

            {/* <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase tracking-widest backdrop-blur-sm animate-fadeIn">
              <Sparkles size={14} className="text-emerald-400" />
              <span>{active.tag}</span>
            </div> */}

            <div className="space-y-2">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-extrabold text-white tracking-tight leading-tight drop-shadow-md break-words">
                {active.title}
              </h1>
              <p className="text-amber-400 text-base sm:text-lg font-semibold tracking-wide">
                {active.subtitle}
              </p>
            </div>

            <p className="text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed line-clamp-3">
              {active.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-200 pt-1">
              <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-lg backdrop-blur-xs border border-white/10">
                <CheckCircle size={14} className="text-emerald-400" /> 100% Free Society Welfare Program
              </span>
              <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-lg backdrop-blur-xs border border-white/10">
                <Smile size={14} className="text-amber-400" /> Early Child Development
              </span>
              <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-lg backdrop-blur-xs border border-white/10">
                <Monitor size={14} className="text-blue-400" /> Smart e-Classrooms
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-3">
              <button
                onClick={onOpenApplyModal}
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition-all shadow-lg shadow-emerald-500/20 flex items-center gap-2 cursor-pointer hover:scale-105"
              >
                <HeartHandshake size={16} /> Enroll a Child / Free Admission
              </button>
              <a
                href="#programs"
                className="bg-white/10 hover:bg-white/20 text-white font-bold px-5 py-3 rounded-xl text-xs flex items-center gap-2 border border-white/20 transition-colors"
              >
                <BookOpen size={15} /> Learning Programs
              </a>
              <a
                href={`tel:${pathshalaData.contact.phone.replace(/[^0-9+]/g, '')}`}
                className="hidden sm:flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white px-3 py-3"
              >
                <PhoneCall size={14} className="text-emerald-400" />
                <span>Pathshala Helpdesk</span>
              </a>
            </div>

          </div>
        </div>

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

      {/* Pathshala Highlights Strip */}
      <div className="bg-[#0C1A38] border-t border-b border-white/10 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
            {pathshalaData.stats.map((item, idx) => (
              <div key={idx} className="p-2 border-r border-white/5 last:border-0">
                <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 font-serif">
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
