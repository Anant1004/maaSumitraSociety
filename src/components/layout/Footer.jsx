import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Building2, GraduationCap, Phone, Mail, 
  MapPin, ShieldCheck, ArrowUp, Clock, Award, BookOpen, Heart
} from 'lucide-react';
import { 
  FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaYoutube 
} from 'react-icons/fa';
import { collegeData } from '../../data/collegeData';
import { interCollegeData } from '../../data/interCollegeData';
import { pathshalaData } from '../../data/pathshalaData';

export default function Footer({ onOpenApplyModal, onOpenPortalModal, onOpenComplianceModal }) {
  const location = useLocation();
  const currentPath = (location.pathname || '').toLowerCase();
  const isDegreeCollege = currentPath.includes('/degree-college') || currentPath.includes('degree');
  const isInterCollege = currentPath.includes('/inter-college') || currentPath.includes('inter');
  const isPathshala = currentPath.includes('/pathshala') || currentPath.includes('pathshala');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B1028] text-slate-200 border-t border-white/10 relative overflow-hidden font-sans">
      
      {/* 1. Top Call-to-Action Banner */}
      <div className="bg-[#0e163856] py-8 px-4 sm:px-8 border-b border-white/5 relative">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6 relative z-10">
          
          <div className="space-y-1.5 text-center lg:text-left">
            <span className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider border ${
              isPathshala 
                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' 
                : isDegreeCollege 
                ? 'bg-red-500/15 text-red-300 border-red-500/30' 
                : isInterCollege 
                ? 'bg-blue-500/15 text-blue-300 border-blue-500/30' 
                : 'bg-amber-500/15 text-amber-300 border-amber-500/25'
            }`}>
              {isPathshala ? <Heart size={13} className="text-emerald-400" /> : <ShieldCheck size={13} className="text-amber-400" />}
              <span>
                {isDegreeCollege 
                  ? 'BBMKU Affiliated • UG Admissions Active 2026-27'
                  : isInterCollege
                  ? 'JAC Recognized • Class 11 Admissions Open 2026-27'
                  : isPathshala
                  ? '100% Free Child Literacy • Smart Digital Primary School'
                  : 'Social Welfare & Education • Bokaro, Jharkhand'}
              </span>
            </span>
            <h3 className="font-serif font-bold text-xl sm:text-2xl text-white tracking-tight">
              {isDegreeCollege 
                ? 'Begin Your Higher Education at Maa Sumitra Thakur Degree College'
                : isInterCollege
                ? 'Shape Your Career with Premier Intermediate (+2) Education'
                : isPathshala
                ? 'Empowering Young Minds at Maa Sumitra Ki Pathshala'
                : 'Empowering Society Through Education & Welfare'}
            </h3>
            <p className="text-xs text-slate-300 max-w-2xl">
              {isDegreeCollege 
                ? 'Apply online for B.A., B.Sc., B.Com., and Professional Degree programs with scholarships and comprehensive placement support.'
                : isInterCollege
                ? 'Apply for Intermediate in Science (I.Sc.), Commerce (I.Com.), and Arts (I.A.) under Jharkhand Academic Council (JAC).'
                : isPathshala
                ? 'Providing completely free primary schooling, smart audio-visual digital classrooms, books, uniform kits, and daily nutrition in Bokaro.'
                : 'Join hands with Manju Aryan Educational & Welfare Society in our mission to promote quality education, healthcare relief, and community welfare.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <button
              onClick={onOpenApplyModal}
              className={`font-bold px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider shadow-md flex items-center gap-2 cursor-pointer transition-transform hover:scale-105 ${
                isPathshala 
                  ? 'bg-emerald-400 hover:bg-emerald-300 text-slate-950' 
                  : isDegreeCollege 
                  ? 'bg-red-600 hover:bg-red-500 text-white' 
                  : isInterCollege 
                  ? 'bg-blue-600 hover:bg-blue-500 text-white' 
                  : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
              }`}
            >
              <GraduationCap size={15} />
              <span>
                {isDegreeCollege 
                  ? 'Apply for Degree' 
                  : isInterCollege 
                  ? 'Apply Class 11' 
                  : isPathshala 
                  ? 'Free Child Admission' 
                  : 'Support Society'}
              </span>
            </button>
            <button
              onClick={onOpenPortalModal}
              className="bg-white/10 hover:bg-white/20 text-white font-medium px-4 py-2.5 rounded-xl text-xs border border-white/20 flex items-center gap-2 transition-all cursor-pointer"
            >
              <Building2 size={14} className={isPathshala ? 'text-emerald-400' : 'text-amber-400'} />
              <span>{isPathshala ? 'Society Portal' : isDegreeCollege ? 'Applicant Login' : 'Admin Portal'}</span>
            </button>
          </div>

        </div>
      </div>

      {/* 2. Main 4-Column Footer Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
        
        {/* ========================================================================= */}
        {/* CASE A: DEGREE COLLEGE DEDICATED FOOTER                                    */}
        {/* ========================================================================= */}
        {isDegreeCollege ? (
          <>
            <div className="lg:col-span-4 space-y-4">
              <Link to="/degree-college" className="flex items-center gap-3.5 group">
                <div className="w-13 h-13 rounded-xl bg-white p-1 flex items-center justify-center shrink-0 border border-white/20 group-hover:border-amber-400 transition-colors shadow-md">
                  <img
                    src="/degree-clg.png"
                    alt="Maa Sumitra Thakur Degree College"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm sm:text-base text-white leading-tight uppercase tracking-tight">
                    MAA SUMITRA THAKUR DEGREE COLLEGE
                  </h4>
                  <p className="text-[11px] text-slate-400 font-medium tracking-wider uppercase mt-0.5">
                    DUGDA, BOKARO (JHARKHAND)
                  </p>
                </div>
              </Link>

              <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
                A premier undergraduate college affiliated to BBMKU, providing excellence in Arts, Science, Commerce, and professional education with modern laboratories and career placement mentoring.
              </p>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-950/40 border border-red-800/40 text-red-400 text-xs font-semibold whitespace-nowrap">
                <Award size={14} className="text-red-400 shrink-0" />
                <span>BBMKU Code: {collegeData.collegeCode} • {collegeData.naacGrade}</span>
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/5 hover:bg-amber-500 hover:text-slate-950 text-slate-300 flex items-center justify-center transition-all border border-white/10" aria-label="Facebook">
                  <FaFacebookF className="text-xs" />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/5 hover:bg-amber-500 hover:text-slate-950 text-slate-300 flex items-center justify-center transition-all border border-white/10" aria-label="Twitter">
                  <FaTwitter className="text-xs" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/5 hover:bg-amber-500 hover:text-slate-950 text-slate-300 flex items-center justify-center transition-all border border-white/10" aria-label="LinkedIn">
                  <FaLinkedinIn className="text-xs" />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/5 hover:bg-amber-500 hover:text-slate-950 text-slate-300 flex items-center justify-center transition-all border border-white/10" aria-label="Instagram">
                  <FaInstagram className="text-xs" />
                </a>
                <a href="https://youtube.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/5 hover:bg-amber-500 hover:text-slate-950 text-slate-300 flex items-center justify-center transition-all border border-white/10" aria-label="YouTube">
                  <FaYoutube className="text-xs" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-4">
              <div>
                <h4 className="font-serif font-bold text-sm text-white tracking-wide">
                  Quick Links
                </h4>
                <div className="w-8 h-0.5 bg-red-500 mt-1.5" />
              </div>

              <ul className="space-y-2.5 text-xs text-slate-300">
                <li><Link to="/degree-college" className="hover:text-amber-400 hover:translate-x-1 inline-block transition-all">College Home</Link></li>
                <li><a href="#principal" className="hover:text-amber-400 hover:translate-x-1 inline-block transition-all">About College &amp; Principal</a></li>
                <li><a href="#courses" className="hover:text-amber-400 hover:translate-x-1 inline-block transition-all">Degree Courses &amp; Fees</a></li>
                <li><a href="#admissions" className="hover:text-amber-400 hover:translate-x-1 inline-block transition-all">Admissions 2026-27</a></li>
                <li><a href="#facilities" className="hover:text-amber-400 hover:translate-x-1 inline-block transition-all">Laboratories &amp; Library</a></li>
                <li><a href="#governance" className="hover:text-amber-400 hover:translate-x-1 inline-block transition-all">Academic Cells &amp; Welfare</a></li>
                <li><a href="#gallery" className="hover:text-amber-400 hover:translate-x-1 inline-block transition-all">Campus Gallery</a></li>
                <li><Link to="/mandatory-disclosures" className="text-amber-400 hover:text-amber-300 font-semibold hover:translate-x-1 inline-block transition-all">NMC &amp; Statutory Disclosures</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-4">
              <div>
                <h4 className="font-serif font-bold text-sm text-white tracking-wide">
                  Useful Links
                </h4>
                <div className="w-8 h-0.5 bg-red-500 mt-1.5" />
              </div>

              <ul className="space-y-2.5 text-xs text-slate-300">
                <li>
                  <button 
                    onClick={onOpenPortalModal} 
                    className="hover:text-amber-400 hover:translate-x-1 inline-block transition-all text-left cursor-pointer font-medium text-white/90"
                  >
                    Student &amp; Applicant Login
                  </button>
                </li>
                <li><a href="#governance" className="hover:text-amber-400 hover:translate-x-1 inline-block transition-all">Examination &amp; University Cell</a></li>
                <li><a href="#governance" className="hover:text-amber-400 hover:translate-x-1 inline-block transition-all">Career Guidance &amp; Placements</a></li>
                <li><a href="#governance" className="hover:text-amber-400 hover:translate-x-1 inline-block transition-all">Anti-Ragging Committee</a></li>
                <li><a href="https://bbmku.ac.in" target="_blank" rel="noreferrer" className="hover:text-amber-400 hover:translate-x-1 inline-block transition-all">BBMKU Official Portal ↗</a></li>
                <li><Link to="/" className="hover:text-amber-400 hover:translate-x-1 inline-block transition-all text-amber-300/90 font-medium">← Society Main Portal</Link></li>
                <li><a href="#contact" className="hover:text-amber-400 hover:translate-x-1 inline-block transition-all">Contact College Desk</a></li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-4">
              <div>
                <h4 className="font-serif font-bold text-sm text-white tracking-wide">
                  Contact Us
                </h4>
                <div className="w-8 h-0.5 bg-red-500 mt-1.5" />
              </div>

              <div className="space-y-3 text-xs text-slate-300">
                <p className="flex items-start gap-2.5">
                  <MapPin size={15} className="text-amber-400 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">Maa Sumitra Thakur Degree College Campus, Dugda, Bokaro, Jharkhand - 828404</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone size={14} className="text-amber-400 shrink-0" />
                  <a href="tel:+919431125482" className="hover:text-white transition-colors">{collegeData.contact.phone} / {collegeData.contact.altPhone}</a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail size={14} className="text-amber-400 shrink-0" />
                  <a href={`mailto:${collegeData.contact.email}`} className="hover:text-white transition-colors">{collegeData.contact.email}</a>
                </p>
                <p className="flex items-center gap-2.5 text-slate-400">
                  <Clock size={14} className="text-amber-400 shrink-0" />
                  <span>College Hours: Mon - Sat (9:30 AM - 4:30 PM)</span>
                </p>
              </div>
            </div>
          </>
        ) : isInterCollege ? (
          /* ========================================================================= */
          /* CASE B: CHHOTANAGPUR INTER COLLEGE DEDICATED FOOTER                        */
          /* ========================================================================= */
          <>
            <div className="lg:col-span-4 space-y-4">
              <Link to="/inter-college" className="flex items-center gap-3.5 group">
                <div className="w-13 h-13 rounded-xl bg-white p-1 flex items-center justify-center shrink-0 border border-white/20 group-hover:border-amber-400 transition-colors shadow-md">
                  <img
                    src="/CN-logo.png"
                    alt="Chhotanagpur Inter College"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm sm:text-base text-white leading-tight uppercase tracking-tight">
                    CHHOTANAGPUR INTER COLLEGE
                  </h4>
                  <p className="text-[11px] text-slate-400 font-medium tracking-wider uppercase mt-0.5">
                    DUGDA (BOKARO)
                  </p>
                </div>
              </Link>

              <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
                A premier JAC-recognized institution empowering students with excellence in Class 11 &amp; 12 Intermediate education across Science, Commerce, and Arts.
              </p>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-950/40 border border-red-800/40 text-red-400 text-xs font-semibold whitespace-nowrap">
                <ShieldCheck size={14} className="text-red-400 shrink-0" />
                <span>JAC Code: {interCollegeData.jacCode} • Intermediate (+2)</span>
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/5 hover:bg-amber-500 hover:text-slate-950 text-slate-300 flex items-center justify-center transition-all border border-white/10" aria-label="Facebook">
                  <FaFacebookF className="text-xs" />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/5 hover:bg-amber-500 hover:text-slate-950 text-slate-300 flex items-center justify-center transition-all border border-white/10" aria-label="Twitter">
                  <FaTwitter className="text-xs" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/5 hover:bg-amber-500 hover:text-slate-950 text-slate-300 flex items-center justify-center transition-all border border-white/10" aria-label="LinkedIn">
                  <FaLinkedinIn className="text-xs" />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/5 hover:bg-amber-500 hover:text-slate-950 text-slate-300 flex items-center justify-center transition-all border border-white/10" aria-label="Instagram">
                  <FaInstagram className="text-xs" />
                </a>
                <a href="https://youtube.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/5 hover:bg-amber-500 hover:text-slate-950 text-slate-300 flex items-center justify-center transition-all border border-white/10" aria-label="YouTube">
                  <FaYoutube className="text-xs" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-4">
              <div>
                <h4 className="font-serif font-bold text-sm text-white tracking-wide">
                  Quick Links
                </h4>
                <div className="w-8 h-0.5 bg-red-500 mt-1.5" />
              </div>

              <ul className="space-y-2.5 text-xs text-slate-300">
                <li><Link to="/inter-college" className="hover:text-amber-400 hover:translate-x-1 inline-block transition-all">Inter Home</Link></li>
                <li><a href="#principal" className="hover:text-amber-400 hover:translate-x-1 inline-block transition-all">About College</a></li>
                <li><a href="#streams" className="hover:text-amber-400 hover:translate-x-1 inline-block transition-all">Streams (I.Sc / I.Com / I.A)</a></li>
                <li><a href="#admissions" className="hover:text-amber-400 hover:translate-x-1 inline-block transition-all">Class 11 Admissions</a></li>
                <li><a href="#facilities" className="hover:text-amber-400 hover:translate-x-1 inline-block transition-all">Labs &amp; Classrooms</a></li>
                <li><a href="#gallery" className="hover:text-amber-400 hover:translate-x-1 inline-block transition-all">Campus Gallery</a></li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-4">
              <div>
                <h4 className="font-serif font-bold text-sm text-white tracking-wide">
                  Useful Links
                </h4>
                <div className="w-8 h-0.5 bg-red-500 mt-1.5" />
              </div>

              <ul className="space-y-2.5 text-xs text-slate-300">
                <li><button onClick={onOpenPortalModal} className="hover:text-amber-400 hover:translate-x-1 inline-block transition-all text-left cursor-pointer font-medium text-white/90">Student Login</button></li>
                <li><a href="https://jac.jharkhand.gov.in" target="_blank" rel="noreferrer" className="hover:text-amber-400 hover:translate-x-1 inline-block transition-all">JAC Board Results ↗</a></li>
                <li><a href="#scholarships" className="hover:text-amber-400 hover:translate-x-1 inline-block transition-all">State Scholarships (e-Kalyan)</a></li>
                <li><a href="#anti-ragging" className="hover:text-amber-400 hover:translate-x-1 inline-block transition-all">Anti-Ragging Cell</a></li>
                <li><Link to="/" className="hover:text-amber-400 hover:translate-x-1 inline-block transition-all text-amber-300/90 font-medium">← Society Main Portal</Link></li>
                <li><a href="#contact" className="hover:text-amber-400 hover:translate-x-1 inline-block transition-all">Contact Us</a></li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-4">
              <div>
                <h4 className="font-serif font-bold text-sm text-white tracking-wide">
                  Contact Us
                </h4>
                <div className="w-8 h-0.5 bg-red-500 mt-1.5" />
              </div>

              <div className="space-y-3 text-xs text-slate-300">
                <p className="flex items-start gap-2.5">
                  <MapPin size={15} className="text-amber-400 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">Academic Block, CN Inter College, Dugda, Bokaro, Jharkhand - 828404</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone size={14} className="text-amber-400 shrink-0" />
                  <a href="tel:+919415012345" className="hover:text-white transition-colors">{interCollegeData.contact.phone}</a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail size={14} className="text-amber-400 shrink-0" />
                  <a href={`mailto:${interCollegeData.contact.email}`} className="hover:text-white transition-colors">{interCollegeData.contact.email}</a>
                </p>
                <p className="flex items-center gap-2.5 text-slate-400">
                  <Clock size={14} className="text-amber-400 shrink-0" />
                  <span>Office Hours: Mon - Sat (9:00 AM - 4:00 PM)</span>
                </p>
              </div>
            </div>
          </>
        ) : isPathshala ? (
          /* ========================================================================= */
          /* CASE C: MAA SUMITRA KI PATHSHALA DEDICATED FOOTER                          */
          /* ========================================================================= */
          <>
            <div className="lg:col-span-4 space-y-4">
              <Link to="/pathshala" className="flex items-center gap-3.5 group">
                <div className="w-13 h-13 rounded-full bg-white p-1 flex items-center justify-center shrink-0 border-2 border-emerald-500/40 group-hover:border-emerald-400 transition-colors shadow-md overflow-hidden">
                  <img
                    src="/paathshala.jpg"
                    alt="Maa Sumitra Ki Pathshala"
                    className="w-full h-full object-contain rounded-full"
                  />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm sm:text-base text-white leading-tight uppercase tracking-tight">
                    MAA SUMITRA KI PATHSHALA
                  </h4>
                  <p className="text-[11px] text-emerald-400 font-medium tracking-wider uppercase mt-0.5">
                    BOKARO (JHARKHAND) • SMART DIGITAL LEARNING
                  </p>
                </div>
              </Link>

              <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
                A grassroots child literacy mission by MAEWS providing 100% free value-based primary schooling, smart digital classrooms, textbooks, and nutrition for underprivileged children.
              </p>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-950/40 border border-emerald-800/40 text-emerald-400 text-xs font-semibold whitespace-nowrap">
                <BookOpen size={14} className="text-emerald-400 shrink-0" />
                <span>Code: {pathshalaData.code} • 100% Free Child Literacy</span>
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/5 hover:bg-emerald-500 hover:text-slate-950 text-slate-300 flex items-center justify-center transition-all border border-white/10" aria-label="Facebook">
                  <FaFacebookF className="text-xs" />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/5 hover:bg-emerald-500 hover:text-slate-950 text-slate-300 flex items-center justify-center transition-all border border-white/10" aria-label="Twitter">
                  <FaTwitter className="text-xs" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/5 hover:bg-emerald-500 hover:text-slate-950 text-slate-300 flex items-center justify-center transition-all border border-white/10" aria-label="LinkedIn">
                  <FaLinkedinIn className="text-xs" />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/5 hover:bg-emerald-500 hover:text-slate-950 text-slate-300 flex items-center justify-center transition-all border border-white/10" aria-label="Instagram">
                  <FaInstagram className="text-xs" />
                </a>
                <a href="https://youtube.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-white/5 hover:bg-emerald-500 hover:text-slate-950 text-slate-300 flex items-center justify-center transition-all border border-white/10" aria-label="YouTube">
                  <FaYoutube className="text-xs" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-4">
              <div>
                <h4 className="font-serif font-bold text-sm text-white tracking-wide">
                  Quick Links
                </h4>
                <div className="w-8 h-0.5 bg-emerald-500 mt-1.5" />
              </div>

              <ul className="space-y-2.5 text-xs text-slate-300">
                <li><Link to="/pathshala" className="hover:text-emerald-400 hover:translate-x-1 inline-block transition-all">Pathshala Home</Link></li>
                <li><a href="#mission" className="hover:text-emerald-400 hover:translate-x-1 inline-block transition-all">Our Sacred Mission</a></li>
                <li><a href="#programs" className="hover:text-emerald-400 hover:translate-x-1 inline-block transition-all">Learning Modules</a></li>
                <li><a href="#enrollment" className="hover:text-emerald-400 hover:translate-x-1 inline-block transition-all">Free Child Enrollment</a></li>
                <li><a href="#features" className="hover:text-emerald-400 hover:translate-x-1 inline-block transition-all">Smart Digital Classes</a></li>
                <li><a href="#gallery" className="hover:text-emerald-400 hover:translate-x-1 inline-block transition-all">Moments &amp; Gallery</a></li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-4">
              <div>
                <h4 className="font-serif font-bold text-sm text-white tracking-wide">
                  Useful Links
                </h4>
                <div className="w-8 h-0.5 bg-emerald-500 mt-1.5" />
              </div>

              <ul className="space-y-2.5 text-xs text-slate-300">
                <li>
                  <button 
                    onClick={onOpenApplyModal} 
                    className="hover:text-emerald-400 hover:translate-x-1 inline-block transition-all text-left cursor-pointer font-medium text-white/90"
                  >
                    Free Child Admission Form
                  </button>
                </li>
                <li><a href="#enrollment" className="hover:text-emerald-400 hover:translate-x-1 inline-block transition-all">Support / Donate for Kids</a></li>
                <li><a href="#features" className="hover:text-emerald-400 hover:translate-x-1 inline-block transition-all">Nutrition &amp; Health Camps</a></li>
                <li><Link to="/" className="hover:text-amber-400 hover:translate-x-1 inline-block transition-all text-amber-300/90 font-medium">← Society Main Portal</Link></li>
                <li><Link to="/degree-college" className="hover:text-amber-400 hover:translate-x-1 inline-block transition-all">MSTD Degree College</Link></li>
                <li><Link to="/inter-college" className="hover:text-amber-400 hover:translate-x-1 inline-block transition-all">Chhotanagpur Inter College</Link></li>
                <li><a href="#contact" className="hover:text-emerald-400 hover:translate-x-1 inline-block transition-all">Contact Pathshala Desk</a></li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-4">
              <div>
                <h4 className="font-serif font-bold text-sm text-white tracking-wide">
                  Contact Us
                </h4>
                <div className="w-8 h-0.5 bg-emerald-500 mt-1.5" />
              </div>

              <div className="space-y-3 text-xs text-slate-300">
                <p className="flex items-start gap-2.5">
                  <MapPin size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{pathshalaData.contact.address}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone size={14} className="text-emerald-400 shrink-0" />
                  <a href={`tel:${pathshalaData.contact.phone.replace(/[^0-9+]/g, '')}`} className="hover:text-white transition-colors">{pathshalaData.contact.phone}</a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail size={14} className="text-emerald-400 shrink-0" />
                  <a href={`mailto:${pathshalaData.contact.email}`} className="hover:text-white transition-colors">{pathshalaData.contact.email}</a>
                </p>
                <p className="flex items-center gap-2.5 text-slate-400">
                  <Clock size={14} className="text-emerald-400 shrink-0" />
                  <span>Class Timings: Mon - Sat (8:00 AM - 2:00 PM)</span>
                </p>
              </div>
            </div>
          </>
        ) : (
          /* ========================================================================= */
          /* CASE D: SOCIETY MAIN FOOTER                                               */
          /* ========================================================================= */
          <>
            {/* Column 1: Society Identity & Accreditation */}
            <div className="lg:col-span-4 space-y-4">
              <Link to="/" className="flex items-center gap-3.5 group">
                <div className="w-13 h-13 rounded-xl bg-white p-1 flex items-center justify-center shrink-0 border border-white/20 group-hover:border-amber-400 transition-colors shadow-md">
                  <img
                    src="/CN-logo.png"
                    alt="Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm sm:text-base text-white leading-tight uppercase tracking-tight">
                    MANJU ARYAN EDUCATIONAL &amp; WELFARE SOCIETY
                  </h4>
                  <p className="text-[11px] text-slate-400 font-medium tracking-wider uppercase mt-0.5">
                    DUGDA, BOKARO (JHARKHAND)
                  </p>
                </div>
              </Link>

              <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
                Registered educational and social welfare society advancing quality school &amp; higher education, student scholarships, and healthcare initiatives in Jharkhand since 2007.
              </p>

              {/* Clean Pill Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-950/40 border border-red-800/40 text-red-400 text-xs font-semibold whitespace-nowrap">
                <ShieldCheck size={14} className="text-red-400 shrink-0" />
                <span>Govt. Registered • Reg. No. 13 (2007-08)</span>
              </div>

              {/* Social Media Round Icons */}
              <div className="flex items-center gap-2.5 pt-1">
                <a 
                  href="https://facebook.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#B91C1C] hover:text-white text-slate-300 flex items-center justify-center transition-all border border-white/10"
                  aria-label="Facebook"
                >
                  <FaFacebookF className="text-xs" />
                </a>
                <a 
                  href="https://twitter.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#B91C1C] hover:text-white text-slate-300 flex items-center justify-center transition-all border border-white/10"
                  aria-label="Twitter"
                >
                  <FaTwitter className="text-xs" />
                </a>
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#B91C1C] hover:text-white text-slate-300 flex items-center justify-center transition-all border border-white/10"
                  aria-label="LinkedIn"
                >
                  <FaLinkedinIn className="text-xs" />
                </a>
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#B91C1C] hover:text-white text-slate-300 flex items-center justify-center transition-all border border-white/10"
                  aria-label="Instagram"
                >
                  <FaInstagram className="text-xs" />
                </a>
                <a 
                  href="https://youtube.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#B91C1C] hover:text-white text-slate-300 flex items-center justify-center transition-all border border-white/10"
                  aria-label="YouTube"
                >
                  <FaYoutube className="text-xs" />
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="lg:col-span-2 space-y-4">
              <div>
                <h4 className="font-serif font-bold text-sm text-white tracking-wide">
                  Quick Links
                </h4>
                <div className="w-8 h-0.5 bg-red-500 mt-1.5" />
              </div>

              <ul className="space-y-2.5 text-xs text-slate-300">
                <li>
                  <Link to="/about-society" className="hover:text-red-500 hover:translate-x-1 inline-block transition-all">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/vision-mission" className="hover:text-red-500 hover:translate-x-1 inline-block transition-all">
                    Vision &amp; Mission
                  </Link>
                </li>
                <li>
                  <Link to="/leadership-messages" className="hover:text-red-500 hover:translate-x-1 inline-block transition-all">
                    Leadership Messages
                  </Link>
                </li>
                {/* <li>
                  <Link to="/courses" className="hover:text-red-500 hover:translate-x-1 inline-block transition-all">
                    Courses &amp; Programs
                  </Link>
                </li> */}
                {/* <li>
                  <Link to="/admissions" className="hover:text-red-500 hover:translate-x-1 inline-block transition-all">
                    Admissions 2026-27
                  </Link>
                </li> */}
                <li>
                  <Link to="/facilities" className="hover:text-red-500 hover:translate-x-1 inline-block transition-all">
                    Facilities &amp; Campus
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className="hover:text-red-500 hover:translate-x-1 inline-block transition-all">
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link to="/mandatory-disclosures" className="text-amber-400 hover:text-amber-300 font-semibold hover:translate-x-1 inline-block transition-all">
                    NMC &amp; Statutory Disclosures
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Useful Links / Our Institutions */}
            <div className="lg:col-span-3 space-y-4">
              <div>
                <h4 className="font-serif font-bold text-sm text-white tracking-wide">
                  Useful Links
                </h4>
                <div className="w-8 h-0.5 bg-red-500 mt-1.5" />
              </div>

              <ul className="space-y-2.5 text-xs text-slate-300">
                <li>
                  <button 
                    onClick={onOpenPortalModal} 
                    className="hover:text-red-500 hover:translate-x-1 inline-block transition-all text-left cursor-pointer"
                  >
                    Student &amp; Applicant Login
                  </button>
                </li>
                <li>
                  <Link to="/degree-college" className="hover:text-red-500 hover:translate-x-1 inline-block transition-all">
                    MSTD Degree College (BBMKU)
                  </Link>
                </li>
                <li>
                  <Link to="/inter-college" className="hover:text-red-500 hover:translate-x-1 inline-block transition-all">
                    Chhotanagpur Inter College (+2)
                  </Link>
                </li>
                <li>
                  <Link to="/pathshala" className="hover:text-red-500 hover:translate-x-1 inline-block transition-all">
                    Maa Sumitra Ki Pathshala
                  </Link>
                </li>
                <li>
                  <Link to="/notices" className="hover:text-red-500 hover:translate-x-1 inline-block transition-all">
                    Exam Results &amp; Notices
                  </Link>
                </li>
                <li>
                  <a 
                    href="#anti-ragging" 
                    onClick={(e) => { e.preventDefault(); alert("Zero-tolerance anti-ragging policy strictly implemented across all campuses."); }} 
                    className="hover:text-red-500 hover:translate-x-1 inline-block transition-all"
                  >
                    Anti-Ragging &amp; Grievance
                  </a>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-red-500 hover:translate-x-1 inline-block transition-all">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Contact Us */}
            <div className="lg:col-span-3 space-y-4">
              <div>
                <h4 className="font-serif font-bold text-sm text-white tracking-wide">
                  Contact Us
                </h4>
                <div className="w-8 h-0.5 bg-red-500 mt-1.5" />
              </div>

              <div className="space-y-3 text-xs text-slate-300">
                <p className="flex items-start gap-2.5">
                  <MapPin size={15} className="text-[#B91C1C] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">Administrative Campus, Dugda, Bokaro, Jharkhand - 828404</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone size={14} className="text-[#B91C1C] shrink-0" />
                  <a href="tel:+919415012345" className="hover:text-red-400 transition-colors">
                    +91 94150 12345 / +91 94311 25482
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail size={14} className="text-[#B91C1C] shrink-0" />
                  <a href="mailto:info@maasumitrasociety.edu.in" className="hover:text-red-400 transition-colors">
                    info@maasumitrasociety.edu.in
                  </a>
                </p>
                <p className="flex items-center gap-2.5 text-slate-400">
                  <Clock size={14} className="text-[#B91C1C] shrink-0" />
                  <span>Mon - Sat: 10:00 AM - 5:00 PM</span>
                </p>
              </div>
            </div>
          </>
        )}

      </div>

      {/* 3. Bottom Legal & Copyright Bar */}
      <div className="bg-[#05091B] py-4 px-4 sm:px-8 border-t border-white/5 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
          <p>
            © {new Date().getFullYear()}{' '}
            {isDegreeCollege 
              ? 'MAA SUMITRA THAKUR DEGREE COLLEGE' 
              : isInterCollege 
              ? 'CHHOTANAGPUR INTER COLLEGE' 
              : isPathshala
              ? 'MAA SUMITRA KI PATHSHALA'
              : 'MANJU ARYAN EDUCATIONAL & WELFARE SOCIETY'}. All Rights Reserved.
          </p>
          
          <div className="flex items-center gap-4 text-xs">
            <span className="text-slate-400">
              {isDegreeCollege 
                ? 'Affiliated to BBMKU Dhanbad • Estd. by MAEWS' 
                : isInterCollege
                ? 'Recognized by JAC Ranchi • Intermediate'
                : isPathshala
                ? 'Smart Digital & Free Child Literacy Initiative • Estd. by MAEWS'
                : 'Designed for Academic Excellence'}
            </span>
            <span>•</span>
            <button
              onClick={scrollToTop}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-[#B91C1C] text-slate-300 hover:text-white transition-all flex items-center justify-center cursor-pointer"
              title="Back to Top"
              aria-label="Back to Top"
            >
              <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </div>

    </footer>
  );
}
