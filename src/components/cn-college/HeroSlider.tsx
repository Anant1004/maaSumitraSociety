import { useState, useEffect, useCallback } from "react";
import { CollegeLink as Link } from "./CollegeContext";
import { ChevronLeft, ChevronRight } from "lucide-react";
import hero4 from "@/assets/banner/awards_principal.jpeg";
import hero5 from "@/assets/banner/full_logo.jpeg";
import hero6 from "@/assets/banner/tree_planting-campaign.jpeg";
import hero7 from "@/assets/banner/tree_planting-campaign1.jpeg";
import hero8 from "@/assets/banner/Principal_Inaguration.jpeg";

const slides = [
  {
    image: hero8,
    title: "Welcome to Chhotanagpur Inter College, Dugda",
    desc: "Chhotanagpur Inter College, Dugda, Bokaro is established & managed by Manju Aryan Educational and Welfare Society, Bokaro (Jharkhand).",
    ctaLabel: "ABOUT US",
    ctaLink: "/about"
  },
  {
    image: hero5,
    title: "Empowering Students for Academic Excellence",
    desc: "Providing quality intermediate education in Science, Commerce, and Arts with a focus on discipline and holistic development.",
    ctaLabel: "ABOUT US",
    ctaLink: "/about"
  },
  {
    image: hero6,
    title: "Nurturing the Leaders of Tomorrow",
    desc: "Our institution promotes co-curricular activities, sports, and cultural programs for the comprehensive growth of our students.",
    ctaLabel: "ABOUT US",
    ctaLink: "/about"
  },
  {
    image: hero7,
    title: "A Center of Learning and Achievement",
    desc: "With a dedicated faculty team and modern facilities, we pave the way for a successful future for every intermediate student.",
    ctaLabel: "ABOUT US",
    ctaLink: "/about"
  },
  {
    image: hero4,
    title: "Celebrating Student Accomplishments",
    desc: "Recognizing academic and co-curricular milestones as we strive to shape balanced, responsible, and capable citizens.",
    ctaLabel: "ABOUT US",
    ctaLink: "/about"
  }
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + slides.length) % slides.length);
  }, []);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative w-full h-[380px] sm:h-[450px] md:h-[500px] lg:h-[550px] flex items-center overflow-hidden bg-gray-500">
      {/* Background Images Slider */}
      {slides.map((slide, i) => (
        <div
          key={`bg-${i}`}
          className={`absolute inset-0 transition-opacity duration-1000 ${i === current ? "opacity-100" : "opacity-0"}`}
        >
          <img 
            src={slide.image} 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-85 filter brightness-[0.75]" 
          />
        </div>
      ))}

      {/* Dark Overlay for visual consistency */}
      <div className="absolute inset-0 bg-black/30 z-10 pointer-events-none" />

      {/* Content Container */}
      <div className="container mx-auto px-6 sm:px-12 md:px-16 lg:px-24 z-20 relative text-white">
        <div className="max-w-3xl flex flex-col items-start text-left">
          {slides.map((slide, i) => (
            <div
              key={`content-${i}`}
              className={`transition-all duration-700 transform ${
                i === current 
                  ? "opacity-100 translate-y-0 relative block" 
                  : "opacity-0 translate-y-8 absolute hidden pointer-events-none"
              }`}
            >
              {/* Title */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold leading-tight tracking-normal mb-3 sm:mb-4 text-white drop-shadow-md">
                {slide.title}
              </h1>

              {/* Subtitle / Description */}
              <p className="text-sm sm:text-base md:text-lg text-white/90 font-medium leading-relaxed max-w-2xl mb-6 sm:mb-8 drop-shadow-sm">
                {slide.desc}
              </p>

              {/* Orange CTA Button */}
              <Link
                to={slide.ctaLink}
                className="inline-block bg-[#ff4500] hover:bg-[#ff5722] text-white px-8 py-3 text-xs sm:text-sm font-bold tracking-wider transition-all duration-300 transform active:scale-95 shadow-md hover:shadow-lg rounded-none"
              >
                {slide.ctaLabel}
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Left Slider Arrow */}
      <button
        onClick={prev}
        className="absolute left-4 sm:left-6 md:left-8 z-30 w-11 h-11 rounded-full bg-[#022140] hover:bg-[#002d5a] flex items-center justify-center text-white transition-all transform active:scale-90 hover:scale-105 shadow-md border border-white/10"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 stroke-[2]" />
      </button>

      {/* Right Slider Arrow */}
      <button
        onClick={next}
        className="absolute right-4 sm:right-6 md:right-8 z-30 w-11 h-11 rounded-full bg-[#022140] hover:bg-[#002d5a] flex items-center justify-center text-white transition-all transform active:scale-90 hover:scale-105 shadow-md border border-white/10"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 stroke-[2]" />
      </button>
    </section>
  );
}
