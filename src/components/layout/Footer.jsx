import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, GraduationCap, Award, BookOpen, Phone, Mail, 
  MapPin, Send, ShieldCheck, ChevronRight, ArrowUp, 
  Heart, CheckCircle2, Clock
} from 'lucide-react';
import { 
  FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaYoutube 
} from 'react-icons/fa';
import { societyData } from '../../data/societyData';

export default function Footer({ onOpenApplyModal, onOpenPortalModal }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setEmail('');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050B1A] text-slate-200 border-t border-amber-500/20 relative overflow-hidden font-sans">
      
      {/* 1. Top Call-to-Action Banner */}
      <div className="bg-gradient-to-r from-[#07132B] via-[#0E2046] to-[#07132B] py-10 px-4 sm:px-8 border-b border-white/10 relative">
        <div className="absolute inset-0 bg-radial from-amber-500/5 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6 relative z-10">
          
          <div className="space-y-2 text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 uppercase tracking-widest">
              <ShieldCheck size={14} className="text-amber-400" />
              <span>Admissions Active 2026-27</span>
            </span>
            <h3 className="font-serif font-bold text-2xl sm:text-3xl text-white tracking-tight">
              Begin Your Educational Journey with Our Institutions
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              Apply online for Degree College, Intermediate (+2) JAC Board, or Primary Smart Digital Education under Manju Aryan Educational &amp; Welfare Society.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <button
              onClick={onOpenApplyModal}
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold px-6 py-3 rounded-xl text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20 flex items-center gap-2 cursor-pointer transition-transform hover:scale-105"
            >
              <GraduationCap size={16} />
              <span>Apply Online Now</span>
            </button>
            <button
              onClick={onOpenPortalModal}
              className="bg-white/10 hover:bg-white/20 text-white font-semibold px-5 py-3 rounded-xl text-xs border border-white/20 flex items-center gap-2 transition-all cursor-pointer"
            >
              <Building2 size={15} className="text-amber-400" />
              <span>Admin Portal</span>
            </button>
          </div>

        </div>
      </div>

      {/* 2. Main 4-Column Footer Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
        
        {/* Column 1: Branding & Accreditation (lg:col-span-4) */}
        <div className="lg:col-span-4 space-y-4">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 p-1 flex items-center justify-center shrink-0 group-hover:border-amber-400/50 transition-colors">
              <img
                src="/CN-logo.png"
                alt="Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <span className="text-[10px] font-bold tracking-widest text-amber-400 uppercase block">
                Educational &amp; Welfare Society
              </span>
              <h4 className="font-serif font-extrabold text-base sm:text-lg text-white leading-tight">
                मंजू आर्यन एजुकेशनल एंड वेल्फेयर सोसाइटी
              </h4>
              <p className="text-[11px] text-amber-200/80 font-serif mt-0.5">
                शिक्षा, चिकित्सा और जनकल्याण को समर्पित एक नाम
              </p>
            </div>
          </Link>

          <p className="text-xs text-slate-300 leading-relaxed">
            Registered non-governmental educational and welfare society operating premier institutions, community healthcare drives, and digital learning centers in Bokaro, Jharkhand since 2007.
          </p>

          <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-1.5">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-xs">
              <ShieldCheck size={15} />
              <span>Registration &amp; Governance</span>
            </div>
            <p className="text-[11px] text-slate-300">
              Registered under Societies Registration Act XXI of 1860 • Reg. No. <strong className="text-white">13 (Year: 2007-08)</strong>
            </p>
            <p className="text-[10px] text-slate-400">Jurisdiction: Entire Jharkhand State • Head Office: Bokaro</p>
          </div>

          <div className="flex items-center gap-2.5 pt-1">
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noreferrer" 
              className="w-9 h-9 rounded-xl bg-white/5 hover:bg-amber-500 hover:text-slate-950 text-slate-300 flex items-center justify-center transition-all border border-white/10"
              aria-label="Facebook"
            >
              <FaFacebookF className="text-sm" />
            </a>
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noreferrer" 
              className="w-9 h-9 rounded-xl bg-white/5 hover:bg-amber-500 hover:text-slate-950 text-slate-300 flex items-center justify-center transition-all border border-white/10"
              aria-label="Twitter"
            >
              <FaTwitter className="text-sm" />
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noreferrer" 
              className="w-9 h-9 rounded-xl bg-white/5 hover:bg-amber-500 hover:text-slate-950 text-slate-300 flex items-center justify-center transition-all border border-white/10"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn className="text-sm" />
            </a>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noreferrer" 
              className="w-9 h-9 rounded-xl bg-white/5 hover:bg-amber-500 hover:text-slate-950 text-slate-300 flex items-center justify-center transition-all border border-white/10"
              aria-label="Instagram"
            >
              <FaInstagram className="text-sm" />
            </a>
            <a 
              href="https://youtube.com" 
              target="_blank" 
              rel="noreferrer" 
              className="w-9 h-9 rounded-xl bg-white/5 hover:bg-amber-500 hover:text-slate-950 text-slate-300 flex items-center justify-center transition-all border border-white/10"
              aria-label="YouTube"
            >
              <FaYoutube className="text-sm" />
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links (lg:col-span-2) */}
        <div className="lg:col-span-2 space-y-4">
          <div>
            <h4 className="font-serif font-bold text-sm text-white tracking-wide">
              Quick Links
            </h4>
            <div className="w-8 h-0.5 bg-gradient-to-r from-amber-400 to-transparent mt-1.5" />
          </div>

          <ul className="space-y-2.5 text-xs text-slate-300">
            <li>
              <Link to="/about-society" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                <ChevronRight size={13} className="text-amber-400/80" />
                <span>About Society</span>
              </Link>
            </li>
            <li>
              <Link to="/vision-mission" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                <ChevronRight size={13} className="text-amber-400/80" />
                <span>Vision &amp; Mission</span>
              </Link>
            </li>
            <li>
              <Link to="/leadership-messages" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                <ChevronRight size={13} className="text-amber-400/80" />
                <span>President Message</span>
              </Link>
            </li>
            <li>
              <Link to="/courses" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                <ChevronRight size={13} className="text-amber-400/80" />
                <span>Degree Courses</span>
              </Link>
            </li>
            <li>
              <Link to="/admissions" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                <ChevronRight size={13} className="text-amber-400/80" />
                <span>Admissions 2026-27</span>
              </Link>
            </li>
            <li>
              <Link to="/facilities" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                <ChevronRight size={13} className="text-amber-400/80" />
                <span>Campus Facilities</span>
              </Link>
            </li>
            <li>
              <Link to="/gallery" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                <ChevronRight size={13} className="text-amber-400/80" />
                <span>Photo Gallery</span>
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                <ChevronRight size={13} className="text-amber-400/80" />
                <span>Contact &amp; Campus Map</span>
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: The 3 Managed Institutions (lg:col-span-3) */}
        <div className="lg:col-span-3 space-y-4">
          <div>
            <h4 className="font-serif font-bold text-sm text-white tracking-wide">
              Our Institutions
            </h4>
            <div className="w-8 h-0.5 bg-gradient-to-r from-amber-400 to-transparent mt-1.5" />
          </div>

          <div className="space-y-3">
            {/* Institution 1: Degree College */}
            <Link
              to="/degree-college"
              className="p-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-amber-400/40 transition-all flex items-start gap-3 group block"
            >
              <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                <Award size={18} className="text-amber-400" />
              </div>
              <div className="min-w-0">
                <h5 className="font-serif font-bold text-white group-hover:text-amber-400 text-xs transition-colors truncate">
                  Degree College
                </h5>
                <p className="text-[11px] text-slate-400 truncate">
                  Maa Sumitra Thakur Degree College
                </p>
                <span className="text-[10px] text-amber-300/80 block mt-0.5">
                  BBMKU Affiliated • Dugda, Bokaro
                </span>
              </div>
            </Link>

            {/* Institution 2: Inter College */}
            <Link
              to="/inter-college"
              className="p-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-amber-400/40 transition-all flex items-start gap-3 group block"
            >
              <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                <GraduationCap size={18} className="text-blue-400" />
              </div>
              <div className="min-w-0">
                <h5 className="font-serif font-bold text-white group-hover:text-amber-400 text-xs transition-colors truncate">
                  Chhotanagpur Inter College
                </h5>
                <p className="text-[11px] text-slate-400 truncate">
                  JAC Code: CNIC-BK • Intermediate
                </p>
                <span className="text-[10px] text-blue-300/80 block mt-0.5">
                  Science, Commerce &amp; Arts (+2)
                </span>
              </div>
            </Link>

            {/* Institution 3: Pathshala */}
            <Link
              to="/pathshala"
              className="p-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-amber-400/40 transition-all flex items-start gap-3 group block"
            >
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                <BookOpen size={18} className="text-emerald-400" />
              </div>
              <div className="min-w-0">
                <h5 className="font-serif font-bold text-white group-hover:text-amber-400 text-xs transition-colors truncate">
                  Maa Sumitra Ki Pathshala
                </h5>
                <p className="text-[11px] text-slate-400 truncate">
                  Smart Digital Classes &amp; Primary School
                </p>
                <span className="text-[10px] text-emerald-300/80 block mt-0.5">
                  100% Free Child Education Initiative
                </span>
              </div>
            </Link>
          </div>
        </div>

        {/* Column 4: Contact & Newsletter (lg:col-span-3) */}
        <div className="lg:col-span-3 space-y-4">
          <div>
            <h4 className="font-serif font-bold text-sm text-white tracking-wide">
              Contact &amp; Helpdesk
            </h4>
            <div className="w-8 h-0.5 bg-gradient-to-r from-amber-400 to-transparent mt-1.5" />
          </div>

          <div className="space-y-2.5 text-xs text-slate-300">
            <p className="flex items-start gap-2.5">
              <MapPin size={15} className="text-amber-400 shrink-0 mt-0.5" />
              <span>Dugda, Bokaro, Jharkhand - 828404</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone size={14} className="text-amber-400 shrink-0" />
              <a href="tel:+919415012345" className="hover:text-white transition-colors">
                +91 94150 12345 / 98390 67890
              </a>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail size={14} className="text-amber-400 shrink-0" />
              <a href="mailto:info@maasumitrasociety.edu.in" className="hover:text-white transition-colors">
                info@maasumitrasociety.edu.in
              </a>
            </p>
            <p className="flex items-center gap-2.5 text-slate-400">
              <Clock size={14} className="text-amber-400 shrink-0" />
              <span>Mon - Sat: 10:00 AM - 5:00 PM</span>
            </p>
          </div>

          {/* Status Badge */}
          <div className="flex items-center gap-2 text-[11px] text-emerald-400 font-semibold bg-emerald-950/40 px-3 py-1.5 rounded-xl border border-emerald-800/60">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Central Office Open • Bokaro Campus</span>
          </div>

          {/* Newsletter Form */}
          <form onSubmit={handleSubscribe} className="space-y-2 pt-1">
            <label className="text-[11px] text-slate-400 block font-medium">Subscribe to Society Bulletin</label>
            <div className="flex items-center">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full bg-white/[0.07] text-white placeholder-slate-400 px-3.5 py-2.5 rounded-l-xl text-xs focus:outline-none focus:ring-1 focus:ring-amber-400 border border-white/10"
              />
              <button
                type="submit"
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-4 py-2.5 rounded-r-xl text-xs font-bold shrink-0 transition-colors cursor-pointer"
                aria-label="Subscribe"
              >
                <Send size={14} />
              </button>
            </div>
            {subscribed && (
              <span className="text-[11px] text-amber-300 font-semibold block animate-fadeIn">
                Thank you for subscribing!
              </span>
            )}
          </form>
        </div>

      </div>

      {/* 3. Bottom Legal & Copyright Bar */}
      <div className="bg-[#030712] py-5 px-4 sm:px-8 border-t border-white/10 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
          <div className="space-y-0.5">
            <p>© {new Date().getFullYear()} Manju Aryan Educational &amp; Welfare Society. All Rights Reserved.</p>
            <p className="text-[11px] text-slate-500">
              Registered under Societies Registration Act XXI of 1860 • Reg No. 13 (2007-08) • Bokaro, Jharkhand
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <Link to="/about-society" className="hover:text-amber-400 transition-colors">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link to="/about-society" className="hover:text-amber-400 transition-colors">
              Terms &amp; Regulations
            </Link>
            <span>•</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-white/10 hover:bg-amber-500 text-slate-300 hover:text-slate-950 transition-all flex items-center justify-center cursor-pointer shadow"
              title="Back to Top"
              aria-label="Back to Top"
            >
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>

    </footer>
  );
}
