import React from 'react';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, Phone, Mail, MapPin, Award, ShieldCheck, 
  ChevronRight, ArrowUp, Heart, ExternalLink, BookOpen, Landmark
} from 'lucide-react';
import { societyData } from '../../data/societyData';
import { collegeData } from '../../data/collegeData';

export default function Footer({ onOpenApplyModal, onOpenPortalModal }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy-950 text-white border-t border-navy-800 relative">
      
      {/* Top CTA Strip */}
      <div className="bg-navy-900 border-b border-navy-800 py-10 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <span className="bg-yellow-500/20 text-yellow-400 text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded border border-yellow-500/30">
              Admissions Active 2026-27
            </span>
            <h3 className="font-serif font-bold text-2xl text-white">
              Ready to begin your higher education journey?
            </h3>
            <p className="text-xs text-slate-300">
              Apply online for B.A., B.Sc., B.Com., B.Ed., M.A., M.Sc., M.Com. at Maa Sumitra Degree College.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button 
              onClick={onOpenApplyModal}
              className="bg-gradient-to-r from-yellow-400 to-gold-500 hover:brightness-110 text-navy-950 font-extrabold px-6 py-3 rounded-xl text-xs shadow-gold-glow flex items-center gap-2 transition-all border border-yellow-300"
            >
              <GraduationCap size={18} /> Apply Online Now
            </button>
            <button 
              onClick={onOpenPortalModal}
              className="bg-red-600 hover:bg-red-700 text-white font-bold px-5 py-3 rounded-xl text-xs border border-red-500 flex items-center gap-2 transition-all shadow-md"
            >
              <ShieldCheck size={16} className="text-white" /> Student Portal
            </button>
          </div>
        </div>
      </div>

      {/* Main Multi-Column Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        
        {/* Col 1: Branding & Accreditation */}
        <div className="lg:col-span-2 space-y-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white/95 p-1 flex items-center justify-center border border-gold-500/40 overflow-hidden shrink-0">
              <img 
                src="/CN-logo.png" 
                alt="Maa Sumitra Educational Society Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <span className="text-[10px] text-gold-400 font-bold uppercase tracking-widest block">Educational Society</span>
              <h4 className="font-serif font-bold text-lg text-white leading-snug">
                Maa Sumitra Educational Society
              </h4>
            </div>
          </Link>

          <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
            Registered educational body established in {societyData.establishedYear} dedicated to providing accessible, high-quality higher education, scientific research, and teacher training.
          </p>

          {/* Affiliation Badges */}
          <div className="pt-2 space-y-2">
            <div className="bg-navy-900 p-3 rounded-xl border border-navy-800 text-xs text-slate-300 space-y-1">
              <div className="flex items-center gap-1.5 text-gold-400 font-bold text-[11px]">
                <ShieldCheck size={14} /> Flagship: {collegeData.name}
              </div>
              <p className="text-[11px] text-slate-400">• {collegeData.affiliation}</p>
              <p className="text-[11px] text-slate-400">• {collegeData.ugcStatus}</p>
              <p className="text-[11px] text-slate-400">• {collegeData.naacGrade}</p>
            </div>
          </div>
        </div>

        {/* Col 2: Degree College Page Links */}
        <div className="space-y-3">
          <h4 className="font-serif font-bold text-sm text-gold-400 uppercase tracking-wider border-b border-navy-800 pb-2">
            Degree College
          </h4>
          <ul className="space-y-2 text-xs text-slate-300">
            <li>
              <Link to="/degree-college" className="hover:text-gold-400 transition-colors flex items-center gap-1">
                <ChevronRight size={12} className="text-gold-500" /> Principal's Message
              </Link>
            </li>
            <li>
              <Link to="/courses" className="hover:text-gold-400 transition-colors flex items-center gap-1">
                <ChevronRight size={12} className="text-gold-500" /> B.A., B.Sc., B.Com. Courses
              </Link>
            </li>
            <li>
              <Link to="/courses" className="hover:text-gold-400 transition-colors flex items-center gap-1">
                <ChevronRight size={12} className="text-gold-500" /> B.Ed. Teacher Training
              </Link>
            </li>
            <li>
              <Link to="/courses" className="hover:text-gold-400 transition-colors flex items-center gap-1">
                <ChevronRight size={12} className="text-gold-500" /> M.A., M.Sc., M.Com. Masters
              </Link>
            </li>
            <li>
              <Link to="/admissions" className="hover:text-gold-400 transition-colors flex items-center gap-1">
                <ChevronRight size={12} className="text-gold-500" /> Fee Structure Overview
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Society Network */}
        <div className="space-y-3">
          <h4 className="font-serif font-bold text-sm text-gold-400 uppercase tracking-wider border-b border-navy-800 pb-2">
            Society Pages
          </h4>
          <ul className="space-y-2 text-xs text-slate-300">
            <li>
              <Link to="/about-society" className="hover:text-gold-400 transition-colors flex items-center gap-1">
                <ChevronRight size={12} className="text-gold-500" /> Governing Board
              </Link>
            </li>
            <li>
              <Link to="/facilities" className="hover:text-gold-400 transition-colors flex items-center gap-1">
                <ChevronRight size={12} className="text-gold-500" /> Science & Digital Labs
              </Link>
            </li>
            <li>
              <Link to="/facilities" className="hover:text-gold-400 transition-colors flex items-center gap-1">
                <ChevronRight size={12} className="text-gold-500" /> Central Digital Library
              </Link>
            </li>
            <li>
              <Link to="/notices" className="hover:text-gold-400 transition-colors flex items-center gap-1">
                <ChevronRight size={12} className="text-gold-500" /> University Notices
              </Link>
            </li>
            <li>
              <Link to="/gallery" className="hover:text-gold-400 transition-colors flex items-center gap-1">
                <ChevronRight size={12} className="text-gold-500" /> Campus Media Gallery
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 4: Contact & Welfare */}
        <div className="space-y-3">
          <h4 className="font-serif font-bold text-sm text-gold-400 uppercase tracking-wider border-b border-navy-800 pb-2">
            Helplines & Welfare
          </h4>
          <div className="space-y-2 text-xs text-slate-300">
            <p className="flex items-start gap-2">
              <MapPin size={14} className="text-gold-500 shrink-0 mt-0.5" />
              <span>Campus Zone, District Headquarters - 284001</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone size={14} className="text-gold-500 shrink-0" />
              <span>{societyData.phone.split('/')[0]}</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail size={14} className="text-gold-500 shrink-0" />
              <span>{societyData.email}</span>
            </p>
            <div className="pt-2">
              <span className="bg-red-900/60 text-red-300 text-[10px] font-bold px-2 py-1 rounded border border-red-700 block text-center">
                Anti-Ragging Helpline: 1800-180-5522
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Bar Disclaimers */}
      <div className="bg-navy-950 border-t border-navy-900 py-6 px-4 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          
          <div>
            <p>© {new Date().getFullYear()} Maa Sumitra Educational Society. All Rights Reserved.</p>
            <p className="text-[11px] text-slate-500">Managing Maa Sumitra Degree College • UGC 2(f) & 12(B) Recognized • NAAC Accredited</p>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <a href="#privacy" onClick={(e) => { e.preventDefault(); alert("Maa Sumitra Educational Society Privacy & Data Protection Policy."); }} className="hover:text-gold-400">Privacy Policy</a>
            <span>•</span>
            <a href="#terms" onClick={(e) => { e.preventDefault(); alert("Institutional Terms & Academic Disclaimers."); }} className="hover:text-gold-400">Terms of Service</a>
            <span>•</span>
            <button 
              onClick={scrollToTop}
              className="bg-navy-800 text-gold-400 p-2 rounded-lg hover:bg-gold-500 hover:text-navy-950 transition-all flex items-center gap-1 font-semibold"
              title="Back to Top"
            >
              <ArrowUp size={14} /> Top
            </button>
          </div>

        </div>
      </div>

    </footer>
  );
}
