import React from 'react';
import { Award, ShieldCheck, BookOpen, Users, Compass, CheckCircle2 } from 'lucide-react';
import { collegeData } from '../../data/collegeData';

export default function DegreeAbout() {
  return (
    <section id="principal" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Principal Welcome Section */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-slate-50 p-6 sm:p-10 rounded-3xl border border-slate-200/80 shadow-md">
          {/* Principal Image & Badge */}
          <div className="lg:col-span-5 flex flex-col items-center text-center space-y-4">
            <div className="relative group">
              <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-2xl overflow-hidden border-4 border-white shadow-xl">
                <img
                  src={collegeData.principal.image}
                  alt={collegeData.principal.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute -bottom-3 bg-amber-500 text-[#07132B] font-extrabold text-[11px] uppercase tracking-wider py-1 px-4 rounded-full shadow-md">
                Principal &amp; Academic Head
              </div>
            </div>

            <div className="space-y-1 pt-2">
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-900">
                {collegeData.principal.name}
              </h3>
              <p className="text-xs font-semibold text-amber-700">
                {collegeData.principal.qualification}
              </p>
              <p className="text-xs text-slate-500">
                {collegeData.principal.experience}
              </p>
            </div>
          </div>

          {/* Principal Message Content */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#161F4C] border border-blue-200/60 text-xs font-bold uppercase tracking-wider">
              <Compass size={14} className="text-[#161F4C]" />
              <span>Leadership Message (प्राचार्य संदेश)</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-serif font-extrabold text-slate-900 tracking-tight leading-snug">
              &ldquo;Nurturing Excellence, Character, and Lifelong Intellectual Growth&rdquo;
            </h2>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed italic border-l-4 border-amber-500 pl-4 py-1">
              &ldquo;{collegeData.principal.welcomeText}&rdquo;
            </p>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Maa Sumitra Thakur Degree College stands as a beacon of academic enlightenment in Bokaro, Jharkhand. Under the stewardship of Manju Aryan Educational and Welfare Society, we blend time-tested ethical values with modern digital pedagogy, skill certifications, and university curriculum compliance.
            </p>

            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-start gap-2 text-xs text-slate-800">
                <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                <span>Affiliated to Binod Bihari Mahto Koyalanchal University (BBMKU)</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-800">
                <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                <span>UGC Recognised Institution under 2(f) &amp; 12(B)</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-800">
                <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                <span>High Placement Record in Education &amp; Corporate Sectors</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-800">
                <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                <span>State-of-the-Art Science &amp; Computer Laboratories</span>
              </div>
            </div>
          </div>
        </div>

        {/* College Core Pillars */}
        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-3">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#161F4C] flex items-center justify-center font-bold">
              <BookOpen size={24} />
            </div>
            <h4 className="font-serif font-bold text-base text-slate-900">Academic Rigor</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Regular university lectures, tutorial discussions, periodic internal assessments, and comprehensive syllabus coverage.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-3">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <Award size={24} />
            </div>
            <h4 className="font-serif font-bold text-base text-slate-900">Merit &amp; Scholarships</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Generous merit awards for university toppers and government fee assistance for reserved &amp; economically weaker students.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <ShieldCheck size={24} />
            </div>
            <h4 className="font-serif font-bold text-base text-slate-900">Safe &amp; Ragging-Free</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Strict discipline guidelines, active anti-ragging squad, 24/7 CCTV vigilance, and dedicated women grievance cell.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-3">
            <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
              <Users size={24} />
            </div>
            <h4 className="font-serif font-bold text-base text-slate-900">Holistic Personality</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Active National Service Scheme (NSS), youth festivals, sports tournaments, debating clubs, and cultural celebrations.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
