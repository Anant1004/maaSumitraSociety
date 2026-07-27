import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { 
  Phone, Mail, Award, BookOpen, GraduationCap, Menu, X, 
  Search, UserCheck, ShieldCheck, ChevronDown, Bell, Landmark, Home, Image, MapPin
} from 'lucide-react';
import { societyData } from '../../data/societyData';
import { collegeData } from '../../data/collegeData';

export default function Navbar({ 
  onOpenApplyModal, 
  onOpenPortalModal, 
  onOpenSearchModal 
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
      isActive 
        ? 'bg-navy-700 text-gold-400 font-semibold border-b-2 border-gold-400' 
        : 'text-slate-200 hover:text-white hover:bg-navy-700/50 font-medium'
    }`;

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Announcement Ticker */}
      <div className="bg-navy-900 text-slate-200 text-xs py-1.5 px-4 border-b border-navy-700/50 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 overflow-hidden max-w-full md:max-w-3xl">
          <span className="bg-gold-500 text-navy-900 font-bold px-2 py-0.5 rounded text-[10px] uppercase tracking-wider animate-pulse flex items-center gap-1 shrink-0">
            <Bell size={12} /> Admission Alert
          </span>
          <p className="truncate text-slate-300 text-xs">
            <span className="text-gold-400 font-semibold">Admissions Open 2026-27:</span> B.A., B.Sc., B.Com., B.Ed., M.A., M.Sc., M.Com. | NAAC Grade 'A' Accredited Campus
          </p>
        </div>
        <div className="hidden lg:flex items-center gap-4 text-xs font-medium text-slate-300">
          <a href={`tel:${societyData.phone.split('/')[0]}`} className="flex items-center gap-1 hover:text-gold-400 transition-colors">
            <Phone size={13} className="text-gold-400" /> {societyData.phone.split('/')[0]}
          </a>
          <a href={`mailto:${societyData.email}`} className="flex items-center gap-1 hover:text-gold-400 transition-colors">
            <Mail size={13} className="text-gold-400" /> {societyData.email}
          </a>
          <button 
            onClick={onOpenPortalModal}
            className="flex items-center gap-1 text-gold-400 hover:text-white transition-colors bg-navy-800 hover:bg-navy-700 px-2.5 py-0.5 rounded border border-gold-500/30"
          >
            <UserCheck size={13} /> Student Portal
          </button>
        </div>
      </div>

      {/* Main Bar */}
      <div className={`bg-navy-800 text-white shadow-xl transition-all duration-300 ${isScrolled ? 'py-2.5 bg-navy-800/95 backdrop-blur-md border-b border-navy-700' : 'py-4'}`}>
        <div className="sm:px-6 flex items-center justify-between">
          
          {/* Logo & Branding */}
          <Link to="/" className="flex items-center gap-3 cursor-pointer group">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-white/95 p-1 shadow-gold-glow group-hover:scale-105 transition-transform duration-300 flex items-center justify-center border border-gold-500/40 overflow-hidden shrink-0">
              <img 
                src="/CN-logo.png" 
                alt="Maa Sumitra Educational Society Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <span className="text-[10px] sm:text-xs font-semibold tracking-widest text-gold-400 uppercase block">
                Educational Society
              </span>
              <h1 className="font-serif font-bold text-base sm:text-xl lg:text-2xl text-white leading-tight tracking-tight group-hover:text-gold-300 transition-colors">
                Maa Sumitra Educational Society
              </h1>
              <p className="text-[11px] sm:text-xs text-slate-300 flex items-center gap-1 font-sans">
                <span className="text-gold-400 font-semibold">Managing:</span> {collegeData.name}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1 font-medium text-sm">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>

            {/* Society Dropdown */}
            <div className="relative group">
              <NavLink to="/about-society" className={navLinkClass}>
                About Society <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-200" />
              </NavLink>
              <div className="absolute left-0 top-full mt-1 w-56 bg-navy-900 border border-navy-700 rounded-xl shadow-2xl p-2 hidden group-hover:block animate-fade-in backdrop-blur-xl z-50">
                <Link to="/about-society" className="w-full text-left px-3 py-2 text-xs text-slate-200 hover:bg-navy-800 hover:text-gold-400 rounded-lg flex items-center gap-2">
                  <ShieldCheck size={14} className="text-gold-400" /> Society Profile & History
                </Link>
                <Link to="/about-society#leadership" className="w-full text-left px-3 py-2 text-xs text-slate-200 hover:bg-navy-800 hover:text-gold-400 rounded-lg flex items-center gap-2">
                  <Award size={14} className="text-gold-400" /> President & Management
                </Link>
                <Link to="/about-society#institutions" className="w-full text-left px-3 py-2 text-xs text-slate-200 hover:bg-navy-800 hover:text-gold-400 rounded-lg flex items-center gap-2">
                  <GraduationCap size={14} className="text-gold-400" /> Managed Institutions
                </Link>
              </div>
            </div>

            {/* Flagship Spotlight Direct Nav Link */}
            <NavLink 
              to="/degree-college" 
              className={({ isActive }) => 
                `px-3 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
                  isActive 
                    ? 'bg-gold-500 text-navy-950 font-bold shadow-gold-glow' 
                    : 'text-gold-400 hover:bg-gold-500/10 font-semibold'
                }`
              }
            >
              <GraduationCap size={16} /> Degree College
            </NavLink>

            <NavLink to="/courses" className={navLinkClass}>
              Courses
            </NavLink>

            <NavLink to="/admissions" className={navLinkClass}>
              Admissions
            </NavLink>

            <NavLink to="/facilities" className={navLinkClass}>
              Campus Life
            </NavLink>

            <NavLink to="/notices" className={navLinkClass}>
              Notices
            </NavLink>

            <NavLink to="/gallery" className={navLinkClass}>
              Gallery
            </NavLink>

            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          {/* Desktop Header Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button 
              onClick={onOpenSearchModal}
              title="Search Site"
              className="p-2 rounded-lg bg-navy-700 text-slate-200 hover:text-gold-400 hover:bg-navy-600 transition-colors border border-navy-600"
            >
              <Search size={18} />
            </button>

            <button 
              onClick={onOpenApplyModal}
              className="bg-gradient-to-r from-gold-500 via-gold-400 to-amber-500 text-navy-950 font-bold px-4 py-2 rounded-lg shadow-gold-glow hover:brightness-110 active:scale-95 transition-all text-xs sm:text-sm flex items-center gap-2 border border-gold-300"
            >
              <GraduationCap size={16} className="text-navy-950" />
              <span>Apply Online 2026-27</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 xl:hidden">
            <button 
              onClick={onOpenSearchModal}
              className="p-2 rounded-lg bg-navy-700 text-slate-200 hover:text-gold-400"
            >
              <Search size={18} />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-navy-700 text-slate-100 hover:bg-navy-600 focus:outline-none"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-navy-900 border-b border-navy-700 px-4 pt-3 pb-6 space-y-3 shadow-2xl animate-fade-in">
          <div className="grid grid-cols-2 gap-2 mb-2">
            <button 
              onClick={() => { setMobileMenuOpen(false); onOpenApplyModal(); }}
              className="w-full bg-gradient-to-r from-gold-400 to-gold-500 text-navy-950 font-bold py-2 px-3 rounded-lg text-xs flex items-center justify-center gap-1.5 shadow"
            >
              <GraduationCap size={15} /> Apply Admission
            </button>
            <button 
              onClick={() => { setMobileMenuOpen(false); onOpenPortalModal(); }}
              className="w-full bg-navy-800 text-gold-400 font-semibold py-2 px-3 rounded-lg text-xs border border-gold-500/30 flex items-center justify-center gap-1.5"
            >
              <UserCheck size={15} /> Student Login
            </button>
          </div>

          <nav className="flex flex-col space-y-1 text-sm font-medium">
            <NavLink to="/" end className={({ isActive }) => `py-2 px-3 rounded ${isActive ? 'bg-navy-800 text-gold-400 font-bold' : 'text-slate-200 hover:bg-navy-800'}`}>Home</NavLink>
            <NavLink to="/about-society" className={({ isActive }) => `py-2 px-3 rounded ${isActive ? 'bg-navy-800 text-gold-400 font-bold' : 'text-slate-200 hover:bg-navy-800'}`}>About Society</NavLink>
            <NavLink to="/degree-college" className={({ isActive }) => `py-2 px-3 rounded flex items-center justify-between ${isActive ? 'bg-gold-500 text-navy-950 font-bold' : 'text-gold-400 bg-navy-800/80'}`}>
              <span>Maa Sumitra Degree College</span>
              <span className="text-[10px] bg-gold-500 text-navy-950 px-2 py-0.5 rounded font-bold">Featured Page</span>
            </NavLink>
            <NavLink to="/courses" className={({ isActive }) => `py-2 px-3 rounded ${isActive ? 'bg-navy-800 text-gold-400 font-bold' : 'text-slate-200 hover:bg-navy-800'}`}>Degree Programs & Fees</NavLink>
            <NavLink to="/admissions" className={({ isActive }) => `py-2 px-3 rounded ${isActive ? 'bg-navy-800 text-gold-400 font-bold' : 'text-slate-200 hover:bg-navy-800'}`}>Admission Process</NavLink>
            <NavLink to="/facilities" className={({ isActive }) => `py-2 px-3 rounded ${isActive ? 'bg-navy-800 text-gold-400 font-bold' : 'text-slate-200 hover:bg-navy-800'}`}>Campus Facilities</NavLink>
            <NavLink to="/notices" className={({ isActive }) => `py-2 px-3 rounded ${isActive ? 'bg-navy-800 text-gold-400 font-bold' : 'text-slate-200 hover:bg-navy-800'}`}>Notices & Circulars</NavLink>
            <NavLink to="/gallery" className={({ isActive }) => `py-2 px-3 rounded ${isActive ? 'bg-navy-800 text-gold-400 font-bold' : 'text-slate-200 hover:bg-navy-800'}`}>Photo Gallery</NavLink>
            <NavLink to="/contact" className={({ isActive }) => `py-2 px-3 rounded ${isActive ? 'bg-navy-800 text-gold-400 font-bold' : 'text-slate-200 hover:bg-navy-800'}`}>Contact Us</NavLink>
          </nav>
        </div>
      )}
    </header>
  );
}
