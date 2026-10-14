import React from 'react';
import { Award, Compass, CheckCircle2, BookOpen, Users, Trophy } from 'lucide-react';
import { interCollegeData } from '../../data/interCollegeData';

export default function InterAbout() {
  return (
    <section id="principal" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Principal Message Section */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-slate-50 p-6 sm:p-10 rounded-3xl border border-slate-200/80 shadow-md">
          
          {/* Principal Image */}
          <div className="lg:col-span-5 flex flex-col items-center text-center space-y-4">
            <div className="relative group">
              <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-2xl overflow-hidden border-4 border-white shadow-xl">
                <img
                  src={interCollegeData.principal.image}
                  alt={interCollegeData.principal.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute -bottom-3 bg-amber-500 text-[#07132B] font-extrabold text-[11px] uppercase tracking-wider py-1 px-4 rounded-full shadow-md">
                Principal &amp; Academic In-Charge
              </div>
            </div>

            <div className="space-y-1 pt-2">
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-900">
                {interCollegeData.principal.name}
              </h3>
              <p className="text-xs font-semibold text-amber-700">
                {interCollegeData.principal.qualification}
              </p>
              <p className="text-xs text-slate-500">
                {interCollegeData.principal.experience}
              </p>
            </div>
          </div>

          {/* Principal Message Content */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#161F4C] border border-blue-200/60 text-xs font-bold uppercase tracking-wider">
              <Compass size={14} className="text-[#161F4C]" />
              <span>Principal’s Message (प्राचार्य संदेश)</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-serif font-extrabold text-slate-900 tracking-tight leading-snug">
              &ldquo;Transforming Intermediate Education into Life-Changing Success&rdquo;
            </h2>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed italic border-l-4 border-amber-500 pl-4 py-1">
              &ldquo;{interCollegeData.principal.welcomeText}&rdquo;
            </p>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Established in 2008 by Manju Aryan Educational &amp; Welfare Society, Chhotanagpur Inter College was founded to bridge the educational gap for rural and industrial youth in Dugda and Bokaro. We combine the official JAC syllabus with competitive foundation test series, regular parent-teacher interactions, and personalized student mentoring.
            </p>

            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-start gap-2 text-xs text-slate-800">
                <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Specialized JAC Exam Coaching</strong> with model question papers and evaluation rubrics.</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-800">
                <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Affordable Fee Structure</strong> with merit scholarships for girls and economically weaker students.</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-800">
                <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>State-of-the-Art Science Labs</strong> for Physics, Chemistry, and Biology practicals.</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-800">
                <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Seamless Progression</strong> to Maa Sumitra Thakur Degree College for higher graduation.</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
