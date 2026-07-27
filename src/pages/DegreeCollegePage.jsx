import React from 'react';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, Award, ShieldCheck, BookOpen, 
  Sparkles, FileText
} from 'lucide-react';
import DegreeCollegeSpotlight from '../components/home/DegreeCollegeSpotlight';
import { collegeData } from '../data/collegeData';

export default function DegreeCollegePage({ onOpenApplyModal }) {
  return (
    <div className="space-y-0">
      {/* Page Header Banner */}
      <div className="bg-navy-950 text-white py-16 px-4 border-b border-navy-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto space-y-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-500/20 text-gold-400 text-xs font-bold uppercase tracking-widest border border-gold-500/30">
            <Sparkles size={14} /> Flagship College • Code: {collegeData.collegeCode}
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-white tracking-tight">
            {collegeData.name}
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl mx-auto">
            {collegeData.naacGrade} • {collegeData.ugcStatus} • {collegeData.affiliation}
          </p>
          <div className="flex items-center justify-center gap-2 text-xs text-slate-400 pt-2">
            <Link to="/" className="hover:text-gold-400">Home</Link>
            <span>/</span>
            <span className="text-gold-400 font-semibold">Maa Sumitra Degree College</span>
          </div>
        </div>
      </div>

      {/* Main Spotlight Component */}
      <DegreeCollegeSpotlight 
        onOpenApplyModal={onOpenApplyModal}
        onScrollToSection={() => {}}
      />

      {/* Detailed Campus Academic Ecosystem & Governance */}
      <section className="py-20 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-navy-900 tracking-tight">
              Academic Governance & Student Support
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-gold-400 to-navy-700 mx-auto rounded-full" />
            <p className="text-slate-600 text-sm">
              Comprehensive academic cells ensuring rigorous evaluation, student welfare, and career mentoring.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-md space-y-3">
              <div className="w-12 h-12 rounded-xl bg-navy-800 text-gold-400 flex items-center justify-center font-bold">
                <FileText size={24} />
              </div>
              <h3 className="font-serif font-bold text-lg text-navy-900">Examination & Evaluation Cell</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Conducts mid-term sessional exams, internal practical tests, and manages semester university exam form submissions seamlessly via student portal.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-md space-y-3">
              <div className="w-12 h-12 rounded-xl bg-gold-500 text-navy-950 flex items-center justify-center font-bold">
                <Award size={24} />
              </div>
              <h3 className="font-serif font-bold text-lg text-navy-900">Career Placement & Guidance Cell</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Organizes resume workshops, campus interview drives, computer tally certifications, and competitive exam coaching for civil & teaching services.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-md space-y-3">
              <div className="w-12 h-12 rounded-xl bg-navy-800 text-emerald-400 flex items-center justify-center font-bold">
                <ShieldCheck size={24} />
              </div>
              <h3 className="font-serif font-bold text-lg text-navy-900">Anti-Ragging & Women Grievance Cell</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Strict zero-tolerance anti-ragging policy with 24/7 security supervision, CCTV monitoring, and dedicated female counselor staff.
              </p>
            </div>

          </div>

          {/* Action Banner */}
          <div className="bg-navy-900 text-white rounded-3xl p-8 text-center space-y-4 border border-gold-500/30 shadow-2xl">
            <h3 className="font-serif font-bold text-2xl text-white">Enroll at Maa Sumitra Degree College</h3>
            <p className="text-xs text-slate-300 max-w-xl mx-auto">
              Admissions open for B.A., B.Sc., B.Com., B.Ed., M.A., M.Sc., M.Com. for the session 2026-27.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button 
                onClick={onOpenApplyModal}
                className="bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold px-6 py-3 rounded-xl text-xs shadow-gold-glow flex items-center gap-2"
              >
                <GraduationCap size={16} /> Fill Online Admission Form
              </button>
              <Link 
                to="/courses"
                className="bg-navy-800 hover:bg-navy-700 text-white font-semibold px-6 py-3 rounded-xl text-xs border border-navy-700 flex items-center gap-2"
              >
                <BookOpen size={16} className="text-gold-400" /> View All Courses & Fees
              </Link>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
