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
            <span className="text-gold-400 font-semibold">वर्ष: 2007-08</span>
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

      {/* Main Navbar */}
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-12 bg-white shadow-md border-b border-slate-200">
        <div className="flex items-center justify-between h-20">

          {/* Institutional Branding Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src="/CN-logo.png"
              alt="Logo"
              className="w-14 h-14 object-contain transition-transform group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="text-lg font-extrabold text-[#990000] leading-snug font-serif tracking-tight">
                मंजू आर्यन एजुकेशनल एंड वेल्फेयर सोसाइटी
              </span>
              <span className="text-[11px] font-semibold text-slate-700 tracking-wide">
                बोकारो, झारखंड • पंजी संख्या: 13 (2007-08)
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 text-sm">
            <NavLink to="/" className={navLinkClass}>
              <Home size={16} /> Home
            </NavLink>

            {/* About & Governance Dropdown */}
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="px-3 py-2 rounded-lg text-slate-600 hover:text-gold-400 hover:bg-navy-100 font-medium transition-colors flex items-center gap-1.5"
              >
                <Landmark size={16} /> Institutions & Governance <ChevronDown size={14} />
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
                    to="/leadership-messages"
                    className="flex items-center gap-2.5 px-4 py-2.5 text-xs text-slate-800 hover:bg-slate-50 font-semibold border-b border-slate-100"
                  >
                    <UserCheck size={15} className="text-[#F59E0B]" />
                    <div>
                      <div className="font-bold">Leadership Messages (अध्यक्ष व सचिव संदेश)</div>
                      <div className="text-[10px] text-slate-500 font-normal">President & General Secretary Addresses</div>
                    </div>
                  </Link>

                  <Link
                    to="/vision-mission"
                    className="flex items-center gap-2.5 px-4 py-2.5 text-xs text-slate-800 hover:bg-slate-50 font-semibold border-b border-slate-100"
                  >
                    <BookOpen size={15} className="text-red-600" />
                    <div>
                      <div className="font-bold">Vision & Mission (विज़न एवं लक्ष्य)</div>
                      <div className="text-[10px] text-slate-500 font-normal">Core Mandates & Upcoming Projects</div>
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
                </div>
              )}
            </div>

            <NavLink to="/vision-mission" className={navLinkClass}>
              <BookOpen size={16} /> Vision & Mission
            </NavLink>

            <NavLink to="/degree-college" className={navLinkClass}>
              <Award size={16} /> Degree College
            </NavLink>

            <NavLink to="/courses" className={navLinkClass}>
              <BookOpen size={16} /> Programs & Courses
            </NavLink>

            <NavLink to="/admissions" className={navLinkClass}>
              <GraduationCap size={16} /> Admissions 2026
            </NavLink>

            <NavLink to="/gallery" className={navLinkClass}>
              <Image size={16} /> Gallery
            </NavLink>

            <NavLink to="/contact" className={navLinkClass}>
              <Phone size={16} /> Contact Us
            </NavLink>
          </nav>

          {/* Header Action Buttons */}
          <div className="hidden xl:flex items-center gap-3">
            <button
              onClick={onOpenSearchModal}
              className="p-2 text-slate-600 hover:text-navy-950 hover:bg-slate-100 rounded-full transition-colors"
              title="Search Portal"
            >
              <Search size={18} />
            </button>

            <button
              onClick={() => onOpenApplyModal()}
              className="px-4 py-2 bg-[#1E40AF] hover:bg-[#1d3894] text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5"
            >
              <GraduationCap size={15} /> Apply Online
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-800 hover:bg-slate-100 rounded-xl"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}
