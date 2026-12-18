import React from 'react';
import { Eye, Target, Sparkles, BookOpen, Users, Award } from 'lucide-react';
import { pathshalaLmsData } from '../../data/pathshalaLmsData';

export default function PathshalaAboutView({ setActiveTab }) {
  const { stats, pillars } = pathshalaLmsData;

  const pillarIcons = [
    <BookOpen size={28} className="text-emerald-700" />,
    <Users size={28} className="text-blue-700" />,
    <Award size={28} className="text-amber-700" />
  ];

  return (
    <div className="bg-white">
      {/* 1. Page Title & Breadcrumb Header */}
      <section className="py-8 sm:py-12 bg-gradient-to-r from-emerald-50 via-teal-50 to-slate-50 border-b border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1b5e20] mb-2 font-serif tracking-tight">
            About Our Initiative
          </h1>
          <nav aria-label="breadcrumb">
            <ol className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 m-0 p-0 list-none">
              <li>
                <button
                  onClick={() => setActiveTab('home')}
                  className="text-emerald-700 hover:underline border-0 bg-transparent cursor-pointer p-0 font-medium"
                >
                  Home
                </button>
              </li>
              <li className="text-slate-400">/</li>
              <li className="text-slate-700 font-bold">
                About Us
              </li>
            </ol>
          </nav>
        </div>
      </section>

      {/* 2. Main Narrative & Background */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <section className="mb-12">
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-serif tracking-tight">
              Enhancing Education through Digital Transformation
            </h2>
            <div className="w-14 h-1 bg-[#00897B] mt-2 rounded-full"></div>
          </div>

          <div className="space-y-4 text-base sm:text-lg text-slate-700 leading-relaxed max-w-4xl text-justify">
            <p className="font-medium text-slate-800 text-lg sm:text-xl">
              Maa Sumitra Ki Pathshala (LMS) is a flagship digital initiative of <strong>Maa Sumitra Ki Pathshala</strong> under <strong>Manju Aryan Educational & Welfare Society</strong>, designed to democratize access to quality education and skill development.
            </p>
            <p>
              In an era where digital literacy is paramount, we recognized the need for a centralized, accessible, and robust platform that caters to students, educators, and lifelong learners across the district. Our initiative aims to bridge the rural-urban digital divide, providing every citizen with the tools they need to thrive in the modern economy.
            </p>
            <p>
              By integrating state-of-the-art technology with a human-centric approach, we facilitate seamless learning experiences—from foundation courses to advanced vocational training.
            </p>
          </div>
        </section>

        {/* 3. Vision & Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="p-6 sm:p-8 rounded-2xl bg-[#E8F5E9] border-l-4 border-l-[#2E7D32] border border-emerald-100 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-white text-emerald-700 flex items-center justify-center shadow-sm mb-4">
                <Eye size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2 font-serif">Our Vision</h3>
              <p className="text-slate-700 leading-relaxed text-sm sm:text-base text-justify">
                To establish Bokaro and Jharkhand as a hub for digital excellence and knowledge-based empowerment, ensuring 'Education at Every Doorstep' reaches every child and aspiring student.
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-[#FFF3E0] border-l-4 border-l-[#FF8F00] border border-amber-100 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-white text-amber-600 flex items-center justify-center shadow-sm mb-4">
                <Target size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2 font-serif">Our Mission</h3>
              <p className="text-slate-700 leading-relaxed text-sm sm:text-base text-justify">
                To provide a comprehensive, transparent, and user-friendly digital ecosystem for education, fostering continuous skill enhancement and preparing our youth for the challenges of tomorrow.
              </p>
            </div>
          </div>
        </div>

        {/* 4. Our Impact KPI Grid */}
        <section className="mb-14 pt-4">
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-slate-900 font-serif tracking-tight">
              Our Impact
            </h3>
            <div className="w-14 h-1 bg-[#00897B] mt-2 rounded-full"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((stat, idx) => (
              <div key={idx} className="p-6 border border-slate-200 rounded-2xl bg-white shadow-sm flex flex-col justify-center">
                <div className="font-extrabold text-3xl sm:text-4xl text-emerald-700 mb-1">
                  {stat.value}
                </div>
                <div className="text-slate-600 text-xs sm:text-sm font-semibold">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Three Pillars of Excellence */}
        <section className="pt-4 border-t border-slate-100">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-bold text-2xl sm:text-3xl text-slate-900 font-serif">
              Our Three Pillars
            </h2>
            <div className="w-14 h-1 bg-[#00897B] mx-auto mt-2 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((pillar, idx) => (
              <div key={idx} className="p-6 sm:p-8 text-center rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-lg transition-shadow flex flex-col items-center">
                <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-4 shadow-sm">
                  {pillarIcons[idx % pillarIcons.length]}
                </div>
                <h4 className="font-bold text-lg text-slate-900 mb-2 font-serif">{pillar.title}</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
