import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Phone, Mail, Award, BookOpen, GraduationCap, Menu, X,
  Search, UserCheck, ShieldCheck, ChevronDown, Bell, Landmark, Home, Image, MapPin, Heart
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
  const [dropdownOpen, setDropdownOpen] = useState(false);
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

  // Close mobile drawer & dropdown when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${isActive
      ? 'bg-navy-100 text-navy-800 font-semibold border-b-2 border-navy-800'
      : 'text-slate-600 hover:text-gold-400 hover:bg-navy-100 font-medium'
    }`;

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300 bg-[#090D16]">
      {/* Top Announcement Ticker */}
      <div className="bg-[#090D16] text-yellow-400 text-xs py-1.5 px-4 border-b border-navy-700/50 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 overflow-hidden max-w-full md:max-w-3xl">
          <span className="bg-gold-500 text-navy-900 font-bold px-2 py-0.5 rounded text-[10px] uppercase tracking-wider animate-pulse flex items-center gap-1 shrink-0">
            <Bell size={12} /> पंजीकृत संस्था • 13
          </span>
          <p className="truncate text-slate-300 text-xs">
            <span className="text-gold-400 font-semibold">वर्ष: 2007-08</span> </p>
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

      {/* Main Navigation Bar */}
      <div className={`bg-white text-navy-950 shadow-md transition-all duration-300 border-b border-slate-200 ${isScrolled ? 'py-2.5 bg-white/95 backdrop-blur-md' : 'py-3.5'}`}>
        <div className="w-full flex justify-between px-8 items-center">

          {/* Logo & Branding */}
          <Link to="/" className="flex items-center gap-3 cursor-pointer group">
            <div className="w-16 h-16 sm:w-18 sm:h-18 p-1  flex items-center justify-center overflow-hidden shrink-0">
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
              <h1 className="font-serif font-bold text-base sm:text-xl lg:text-2xl leading-tight tracking-tight text-navy-800 transition-colors">
                मंजू आर्यन एजुकेशनल एंड वेल्फेयर सोसाइटी
              </h1>
              <p className="text-[11px] sm:text-xs text-slate-300 flex items-center gap-1 font-sans">
                <span className="text-red-600 font-semibold">शिक्षा, चिकित्सा और जनकल्याण को समर्पित एक नाम एवं गौरवशाली सफर</span>
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 font-medium text-sm">
            <NavLink to="/" end className={navLinkClass}>
              <Home size={16} /> Home
            </NavLink>

            {/* About & Institutions Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className={`px-3 py-2 rounded-lg transition-colors flex items-center gap-1 font-medium ${
                  location.pathname === '/about-society'
                    ? 'bg-navy-100 text-navy-800 font-semibold border-b-2 border-navy-800'
                    : 'text-slate-600 hover:text-gold-400 hover:bg-navy-100'
                }`}
              >
                <Landmark size={16} />
                <span>About & Wings</span>
                <ChevronDown size={14} className={`transition-transform duration-200 ${dropdownOpen ? 'rotate-180 text-gold-600' : ''}`} />
              </button>

              {/* Dropdown Menu Container */}
              {dropdownOpen && (
                <div className="absolute top-full left-0 w-72 bg-white rounded-2xl shadow-2xl border border-slate-200 py-2 mt-1 z-50 space-y-1">
                  <Link
                    to="/about-society"
                    className="flex items-center gap-2.5 px-4 py-2.5 text-xs text-navy-950 hover:bg-slate-50 font-semibold border-b border-slate-100"
                  >
                    <Landmark size={15} className="text-[#1E40AF]" />
                    <div>
                      <div className="font-bold">About Society (हमारा परिचय)</div>
                      <div className="text-[10px] text-slate-500 font-normal">History, Registration & Governance</div>
                    </div>
                  </Link>

                  <Link
                    to="/about-society#institutions"
                    className="flex items-center gap-2.5 px-4 py-2 text-xs text-slate-800 hover:bg-slate-50 font-medium"
                  >
                    <GraduationCap size={15} className="text-slate-700" />
                    <div>
                      <div className="font-bold">1. Chhotanagpur Inter College</div>
                      <div className="text-[10px] text-slate-500">JAC Code: CNIC-BK • Intermediate 11 & 12</div>
                    </div>
                  </Link>

                  <Link
                    to="/degree-college"
                    className="flex items-center gap-2.5 px-4 py-2 text-xs text-slate-800 hover:bg-slate-50 font-medium"
                  >
                    <Award size={15} className="text-[#F59E0B]" />
                    <div>
                      <div className="font-bold">2. Maa Sumitra Thakur Degree College</div>
                      <div className="text-[10px] text-slate-500">JSOU Study Centre SCPA013 • UG Degrees</div>
                    </div>
                  </Link>

                  <Link
                    to="/about-society#institutions"
                    className="flex items-center gap-2.5 px-4 py-2 text-xs text-slate-800 hover:bg-slate-50 font-medium"
                  >
                    <BookOpen size={15} className="text-emerald-600" />
                    <div>
                      <div className="font-bold">3. Maa Sumitra Ki Pathshala</div>
                      <div className="text-[10px] text-slate-500">Digital Classes • Education at Every Doorstep</div>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            <NavLink to="/about-society#vision" className={navLinkClass}>
              <BookOpen size={16} /> Our Vision & Mission
            </NavLink>

            <NavLink to="/support-us" className={({ isActive }) =>
              `px-3 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${isActive
                ? 'bg-gold-500 text-navy-950 font-bold shadow-gold-glow'
                : 'text-gold-400 hover:bg-gold-500/10 font-semibold border border-gold-500/30'
              }`
            }>
              <Heart size={16} className="fill-gold-400 text-gold-400" /> Support Us
            </NavLink>

            <NavLink to="/contact" className={navLinkClass}>
              <Phone size={16} /> Contact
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

            {/* <button
              onClick={onOpenApplyModal}
              className="bg-gradient-to-r from-gold-500 via-gold-400 to-amber-500 text-navy-950 font-bold px-4 py-2 rounded-lg shadow-gold-glow hover:brightness-110 active:scale-95 transition-all text-xs sm:text-sm flex items-center gap-2 border border-gold-300"
            >
              <GraduationCap size={16} className="text-navy-950" />
              <span>Apply Online 2026-27</span>
            </button> */}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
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
        <div className="lg:hidden bg-navy-900 border-b border-navy-700 px-4 pt-3 pb-6 space-y-3 shadow-2xl animate-fade-in">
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

          <nav className="flex flex-col space-y-1.5 text-sm font-medium">
            <NavLink to="/" end className={({ isActive }) => `py-2.5 px-3.5 rounded-xl flex items-center gap-2.5 ${isActive ? 'bg-navy-800 text-gold-400 font-bold border-l-4 border-gold-400' : 'text-slate-200 hover:bg-navy-800'}`}>
              <Home size={16} /> Home
            </NavLink>
            <NavLink to="/about-society" className={({ isActive }) => `py-2.5 px-3.5 rounded-xl flex items-center gap-2.5 ${isActive ? 'bg-navy-800 text-gold-400 font-bold border-l-4 border-gold-400' : 'text-slate-200 hover:bg-navy-800'}`}>
              <Landmark size={16} /> About Us
            </NavLink>
            <NavLink to="/about-society#vision" className={({ isActive }) => `py-2.5 px-3.5 rounded-xl flex items-center gap-2.5 ${isActive ? 'bg-navy-800 text-gold-400 font-bold border-l-4 border-gold-400' : 'text-slate-200 hover:bg-navy-800'}`}>
              <BookOpen size={16} /> Our Vision & Mission
            </NavLink>
            <NavLink to="/support-us" className={({ isActive }) => `py-2.5 px-3.5 rounded-xl flex items-center justify-between ${isActive ? 'bg-gold-500 text-navy-950 font-bold shadow' : 'text-gold-400 bg-navy-800/80 border border-gold-500/30'}`}>
              <div className="flex items-center gap-2.5">
                <Heart size={16} className="fill-gold-400 text-gold-400" /> Support Us
              </div>
              <span className="text-[10px] bg-gold-400 text-navy-950 px-2 py-0.5 rounded font-bold uppercase">Donate / Support</span>
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => `py-2.5 px-3.5 rounded-xl flex items-center gap-2.5 ${isActive ? 'bg-navy-800 text-gold-400 font-bold border-l-4 border-gold-400' : 'text-slate-200 hover:bg-navy-800'}`}>
              <Phone size={16} /> Contact
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  );
}

