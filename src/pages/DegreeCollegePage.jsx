import React from 'react';
import { 
  GraduationCap, Award, ShieldCheck, BookOpen, 
  Sparkles, FileText, Phone, Mail, MapPin, ExternalLink,
  Users, CheckCircle
} from 'lucide-react';
import DegreeHero from '../components/degree-college/DegreeHero';
import DegreeAbout from '../components/degree-college/DegreeAbout';
import DegreePrograms from '../components/degree-college/DegreePrograms';
import DegreeFacilities from '../components/degree-college/DegreeFacilities';
import DegreeAdmissionsSection from '../components/degree-college/DegreeAdmissionsSection';
import DegreeGallery from '../components/degree-college/DegreeGallery';
import DegreeContact from '../components/degree-college/DegreeContact';

// Inlined college contact metadata
const collegeData = {
  shortName: 'MSTDC',
  contact: { phone: '+91 94311 25482', email: 'mstdc.bokaro@gmail.com' }
};

export default function DegreeCollegePage({ onOpenApplyModal }) {
  return (
    <div className="space-y-0 bg-white">
      {/* 1. Dedicated Degree College Hero Banner with Slider & Affiliation Badges */}
      <DegreeHero onOpenApplyModal={onOpenApplyModal} />

      {/* 2. College About, Principal's Message & Leadership */}
      <DegreeAbout />

      {/* 3. Comprehensive Undergraduate & Professional Degree Programs */}
      <DegreePrograms onOpenApplyModal={onOpenApplyModal} />

      {/* 4. Campus Infrastructure & Facilities */}
      <DegreeFacilities />

      {/* 5. Academic Governance & Student Support Cells */}
      <section id="governance" className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#161F4C] border border-blue-200 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck size={14} className="text-[#161F4C]" />
              <span>Campus Governance &amp; Welfare (प्रशासन एवं प्रकोष्ठ)</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-serif font-extrabold text-slate-900 tracking-tight">
              Academic Cells &amp; Student Welfare Units
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-amber-400 to-[#161F4C] mx-auto rounded-full" />
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Empowering students through structured mentoring, grievance redressal, competitive examination coaching, and seamless university evaluation.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            
            {/* Examination Cell */}
            <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all space-y-3 group">
              <div className="w-12 h-12 rounded-xl bg-[#161F4C] text-amber-400 flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
                <FileText size={22} />
              </div>
              <h3 className="font-serif font-bold text-lg text-slate-900">
                Examination &amp; University Evaluation Cell
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Manages continuous internal assessments, mid-semester exams, university admit cards, BBMKU semester results, and degree provisional verification.
              </p>
              <ul className="text-xs text-slate-500 space-y-1 pt-1">
                <li className="flex items-center gap-1.5"><CheckCircle size={13} className="text-emerald-500" /> BBMKU Exam Centre coordination</li>
                <li className="flex items-center gap-1.5"><CheckCircle size={13} className="text-emerald-500" /> Transparent marks moderation</li>
              </ul>
            </div>

            {/* Career Placement Cell */}
            <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all space-y-3 group">
              <div className="w-12 h-12 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
                <Award size={22} />
              </div>
              <h3 className="font-serif font-bold text-lg text-slate-900">
                Career Guidance &amp; Placement Cell
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Conducts pre-placement soft skills workshops, resume vetting, corporate internships, banking &amp; SSC competitive test mock series, and teacher recruitment drives.
              </p>
              <ul className="text-xs text-slate-500 space-y-1 pt-1">
                <li className="flex items-center gap-1.5"><CheckCircle size={13} className="text-emerald-500" /> 85%+ Placement support rate</li>
                <li className="flex items-center gap-1.5"><CheckCircle size={13} className="text-emerald-500" /> Industry expert guest lectures</li>
              </ul>
            </div>

            {/* Anti-Ragging & Women Cell */}
            <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all space-y-3 group">
              <div className="w-12 h-12 rounded-xl bg-[#161F4C] text-emerald-400 flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
                <ShieldCheck size={22} />
              </div>
              <h3 className="font-serif font-bold text-lg text-slate-900">
                Anti-Ragging &amp; Internal Grievance Cell
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Ensures zero-tolerance towards ragging and harassment with dedicated female faculty proctors, anonymous suggestion boxes, and round-the-clock security monitoring.
              </p>
              <ul className="text-xs text-slate-500 space-y-1 pt-1">
                <li className="flex items-center gap-1.5"><CheckCircle size={13} className="text-emerald-500" /> 100% Ragging-Free Campus</li>
                <li className="flex items-center gap-1.5"><CheckCircle size={13} className="text-emerald-500" /> Active Women Empowerment Cell</li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* 6. Step-by-Step Admission Procedure */}
      <DegreeAdmissionsSection onOpenApplyModal={onOpenApplyModal} />

      {/* 7. Dedicated Degree College Gallery Section */}
      <DegreeGallery />

      {/* 8. Dedicated Degree College Contact & Desk Directory */}
      <DegreeContact onOpenApplyModal={onOpenApplyModal} />

      {/* 9. Quick College Contact & Inquiry Banner */}
      <section className="bg-[#071126] text-white py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-[#0C1A38] to-[#12244E] rounded-3xl p-8 sm:p-10 border border-amber-500/30 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-2xl">
            <div className="space-y-2 text-center lg:text-left">
              <span className="text-amber-400 text-xs font-bold uppercase tracking-widest flex items-center gap-1.5 justify-center lg:justify-start">
                <Sparkles size={14} /> Direct College Admission Helpdesk
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-extrabold text-white">
                Have questions about {collegeData.shortName} admissions?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                Get in touch with our counselors for guidance on courses, subject combinations, scholarship eligibility, and fee concessions.
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2 text-xs text-slate-300">
                <span className="flex items-center gap-1"><Phone size={13} className="text-amber-400" /> {collegeData?.contact?.phone || '+91 94311 25482'}</span>
                <span className="flex items-center gap-1"><Mail size={13} className="text-amber-400" /> {collegeData?.contact?.email || 'mstdc.bokaro@gmail.com'}</span>
                <span className="flex items-center gap-1"><MapPin size={13} className="text-amber-400" /> Dugda, Bokaro, Jharkhand</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <button
                onClick={onOpenApplyModal}
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-transform hover:scale-105"
              >
                <GraduationCap size={16} /> Apply Online 2026-27
              </button>
              <a
                href={`tel:${(collegeData?.contact?.phone || '+919431125482').replace(/[^0-9+]/g, '')}`}
                className="bg-white/10 hover:bg-white/20 text-white font-bold px-5 py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 border border-white/20 transition-colors"
              >
                <Phone size={15} /> Call Admission Cell
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
