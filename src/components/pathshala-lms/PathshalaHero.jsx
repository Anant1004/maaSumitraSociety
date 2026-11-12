import React from 'react';
import { GraduationCap } from 'lucide-react';

export default function PathshalaHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#E8F5E9] via-[#DCEDC8] to-[#C8E6C9] py-8 sm:py-12 min-h-[340px] flex items-center border-b border-emerald-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
          {/* Left Hero Content with Animated Badge */}
          <div className="flex-1 text-center lg:text-left">
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5 sm:gap-7">
              {/* Animated Emblem Circle */}
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white shadow-[0_12px_30px_rgba(0,0,0,0.1)] flex items-center justify-center shrink-0">
                <GraduationCap className="w-12 h-12 sm:w-14 sm:h-14 text-[#2e7d32]" />
                {/* Rotating / Static Glowing Arc */}
                <div className="absolute -inset-2 rounded-full border-[3px] border-[#FF8F00] border-r-transparent border-b-transparent rotate-45 pointer-events-none"></div>
              </div>

              {/* Headings */}
              <div>
                <h1 className="text-2xl sm:text-4xl lg:text-[40px] font-extrabold text-[#1b5e20] leading-tight tracking-tight">
                  Maa Sumitra Ki Pathshala
                </h1>
                <p className="text-base sm:text-xl font-bold text-[#2e7d32] mt-1 sm:mt-1.5 tracking-wide">
                  Digital Learning Wing • Education at Every Doorstep
                </p>
                <div className="inline-flex items-center gap-2 mt-2 px-3 py-1 rounded-full bg-emerald-700/10 text-emerald-900 text-xs font-semibold">
                  <span>Digital Initiative of Manju Aryan Educational & Welfare Society</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Hero Image */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <img
              src="/assets/img/lms_students_heroo.png"
              alt="Happy Students - Digital Gyan Kendra"
              className="max-h-[260px] sm:max-h-[300px] w-auto object-contain drop-shadow-md"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "/about1.png";
              }}
            />
          </div>
        </div>
      </div>

      {/* Decorative Wave Circles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute w-[600px] h-[600px] -top-32 -left-32 rounded-full border-2 border-emerald-600/10 animate-[pulseWave_6s_infinite_ease-in-out]"></div>
        <div className="absolute w-[800px] h-[800px] -top-48 -left-48 rounded-full border-2 border-emerald-600/10 animate-[pulseWave_8s_infinite_ease-in-out_1s]"></div>
        <div className="absolute w-[1000px] h-[1000px] -top-64 -left-64 rounded-full border-2 border-emerald-600/5 animate-[pulseWave_10s_infinite_ease-in-out_2s]"></div>
      </div>
    </section>
  );
}
