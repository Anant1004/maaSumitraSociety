import React from 'react';
import { 
  GraduationCap, Award, CheckCircle2, ShieldCheck, BookOpen, 
  ArrowRight, Users, Sparkles, Building, FileText, ChevronRight, UserCheck
} from 'lucide-react';

const collegeData = {
  name: "Maa Sumitra Thakur Degree College",
  shortName: "MSTDC",
  affiliation: "Affiliated to BBMKU Dhanbad",
  ugcStatus: "Recognized by UGC under Section 2(f) & 12(B)",
  naacGrade: "Accredited Grade 'A' Institution",
  collegeCode: "25014",
  principal: {
    name: "Prof. (Dr.) Harish Chandra Tripathi",
    designation: "Principal, Maa Sumitra Degree College",
    qualification: "M.Sc., Ph.D., Post-Doc (CSIR Fellow)",
    experience: "26+ Years in Higher Education & Academic Governance",
    image: "/assets/teacher-t1.jpeg",
    welcomeText: "Welcome to Maa Sumitra Degree College. Our goal is to provide a transformative educational experience that combines rigorous academic learning, state-of-the-art laboratory practice, and vibrant co-curricular growth. We nurture our students to become confident professionals, ethical thinkers, and dynamic global citizens."
  }
};

export default function DegreeCollegeSpotlight({ onOpenApplyModal, onScrollToSection }) {
  return (
    <section id="degree-college" className="py-20 bg-gradient-to-b from-navy-900 via-navy-950 to-navy-900 text-white relative overflow-hidden">
      
      {/* Background Glows & Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-royal-700/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Banner Badge & Section Title */}
        <div className="text-center space-y-4 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/15 border border-gold-500/40 text-gold-400 text-xs sm:text-sm font-bold uppercase tracking-widest backdrop-blur-md">
            <Sparkles size={16} className="text-gold-400" /> Flagship Higher Education College
          </div>
          
          <h2 className="text-3xl sm:text-5xl font-serif font-extrabold text-white tracking-tight leading-tight">
            {collegeData.name}
          </h2>
          
          <p className="text-slate-300 text-sm sm:text-lg max-w-2xl mx-auto font-light">
            A premier seat of learning accredited with <span className="text-gold-400 font-semibold">{collegeData.naacGrade}</span> and <span className="text-emerald-400 font-semibold">{collegeData.ugcStatus}</span>. Offering UGC recognized Undergraduate & Postgraduate degree programs.
          </p>

          {/* Accreditation Badges Grid */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <span className="bg-navy-800/90 text-gold-400 border border-gold-500/30 px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow">
              <ShieldCheck size={16} className="text-gold-400" /> NAAC Grade 'A'
            </span>
            <span className="bg-navy-800/90 text-white border border-navy-700 px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5">
              <CheckCircle2 size={16} className="text-emerald-400" /> UGC 2(f) & 12(B)
            </span>
            <span className="bg-navy-800/90 text-white border border-navy-700 px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5">
              <Award size={16} className="text-gold-400" /> State University Affiliated
            </span>
            <span className="bg-navy-800/90 text-white border border-navy-700 px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5">
              <GraduationCap size={16} className="text-gold-400" /> NCTE Approved B.Ed.
            </span>
          </div>
        </div>

        {/* Principal's Desk & Key College Highlights Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          
          {/* Left: Principal's Card */}
          <div className="lg:col-span-5 bg-navy-800/80 p-8 rounded-3xl border border-gold-500/30 shadow-2xl space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gold-500/10 rounded-bl-full pointer-events-none" />

            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-gold-400 shadow-md shrink-0">
                <img 
                  src={collegeData.principal.image} 
                  alt={collegeData.principal.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="text-[10px] text-gold-400 font-bold uppercase tracking-widest block">Leadership Desk</span>
                <h3 className="font-serif font-bold text-lg text-white">{collegeData.principal.name}</h3>
                <p className="text-xs text-slate-300">{collegeData.principal.designation}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">{collegeData.principal.qualification}</p>
              </div>
            </div>

            <div className="bg-navy-950/70 p-4 rounded-2xl border border-navy-700/80">
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-serif italic">
                "{collegeData.principal.welcomeText}"
              </p>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-300 pt-2 border-t border-navy-700">
              <span className="flex items-center gap-1"><Users size={14} className="text-gold-400" /> {collegeData.principal.experience}</span>
              <span className="text-gold-400 font-semibold flex items-center gap-1">College Code: {collegeData.collegeCode}</span>
            </div>
          </div>

          {/* Right: Academic Faculties & Stats */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-gold-400 uppercase tracking-wider">Diverse Academic Streams</span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">Undergraduate & Postgraduate Faculties</h3>
              <p className="text-slate-300 text-xs sm:text-sm">Explore our specialized faculties equipped with high-tech laboratories and experienced teaching staff.</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              
              {/* Faculty of Arts */}
              <div className="bg-navy-800/60 p-5 rounded-2xl border border-navy-700 hover:border-gold-500/40 transition-all space-y-2 group">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gold-400 uppercase">Faculty of Arts</span>
                  <BookOpen size={18} className="text-gold-400 group-hover:scale-110 transition-transform" />
                </div>
                <h4 className="font-serif font-bold text-base text-white">B.A. & M.A. Programs</h4>
                <p className="text-xs text-slate-300">Literature, Political Science, History, Sociology, Economics, Geography.</p>
                <div className="text-[11px] text-gold-300 font-semibold pt-1">Intake: 420+ Seats • 3 Years</div>
              </div>

              {/* Faculty of Science */}
              <div className="bg-navy-800/60 p-5 rounded-2xl border border-navy-700 hover:border-gold-500/40 transition-all space-y-2 group">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-400 uppercase">Faculty of Science</span>
                  <Building size={18} className="text-emerald-400 group-hover:scale-110 transition-transform" />
                </div>
                <h4 className="font-serif font-bold text-base text-white">B.Sc. (PCM/ZBC) & M.Sc.</h4>
                <p className="text-xs text-slate-300">Physics, Chemistry, Maths, Zoology, Botany, Computer Science.</p>
                <div className="text-[11px] text-emerald-300 font-semibold pt-1">Advanced Research Labs • 3 Years</div>
              </div>

              {/* Faculty of Commerce */}
              <div className="bg-navy-800/60 p-5 rounded-2xl border border-navy-700 hover:border-gold-500/40 transition-all space-y-2 group">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gold-400 uppercase">Faculty of Commerce</span>
                  <Award size={18} className="text-gold-400 group-hover:scale-110 transition-transform" />
                </div>
                <h4 className="font-serif font-bold text-base text-white">B.Com. & M.Com.</h4>
                <p className="text-xs text-slate-300">Corporate Accounting, Income Tax, GST, Banking, Tally Certification.</p>
                <div className="text-[11px] text-gold-300 font-semibold pt-1">Industry Oriented • 3 Years</div>
              </div>

              {/* Faculty of Teacher Education */}
              <div className="bg-navy-800/60 p-5 rounded-2xl border border-navy-700 hover:border-gold-500/40 transition-all space-y-2 group">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-400 uppercase">NCTE Approved</span>
                  <GraduationCap size={18} className="text-amber-400 group-hover:scale-110 transition-transform" />
                </div>
                <h4 className="font-serif font-bold text-base text-white">Bachelor of Education (B.Ed.)</h4>
                <p className="text-xs text-slate-300">NCTE approved 2-year professional teacher training degree.</p>
                <div className="text-[11px] text-amber-300 font-semibold pt-1">State CET Counseling • 2 Years</div>
              </div>

            </div>

            {/* Quick Action bar */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button 
                onClick={onOpenApplyModal}
                className="bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold px-6 py-3 rounded-xl text-sm flex items-center gap-2 shadow-gold-glow transition-all"
              >
                <GraduationCap size={18} /> Apply for Degree College Admissions
              </button>

              <button 
                onClick={() => onScrollToSection('courses')}
                className="bg-navy-800 hover:bg-navy-700 text-white font-medium px-5 py-3 rounded-xl text-sm border border-navy-600 flex items-center gap-2 transition-all"
              >
                <span>View Full Course Syllabus & Fees</span>
                <ArrowRight size={16} className="text-gold-400" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
