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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  const navLinkClass = ({ isActive }) =>
    `px-2.5 py-2 rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap ${isActive
      ? 'bg-navy-100 text-navy-800 font-bold border-b-2 border-navy-800'
      : 'text-slate-700 hover:text-gold-500 hover:bg-slate-100 font-medium'
    }`;

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300 bg-[#090D16] shadow-lg">
      {/* Top Announcement Ticker */}
      <div className="bg-[#090D16] text-yellow-400 text-xs py-1.5 px-4 sm:px-8 border-b border-navy-700/50 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 overflow-hidden max-w-full">
          <span className="bg-gold-500 text-navy-900 font-bold px-2 py-0.5 rounded text-[10px] uppercase tracking-wider animate-pulse flex items-center gap-1 shrink-0">
            <Bell size={12} /> पंजीकृत संस्था • 13
          </span>
          <p className="truncate text-slate-300 text-xs">
            <span className="text-gold-400 font-semibold">वर्ष: 2007-08</span>
          </p>
        </div>
        <div className="hidden lg:flex items-center gap-4 text-xs font-medium text-slate-300 shrink-0">
          <a href={`tel:${societyData.phone.split('/')[0]}`} className="flex items-center gap-1 hover:text-gold-400 transition-colors">
            <Phone size={13} className="text-gold-400" /> {societyData.phone.split('/')[0]}
          </a>
          <a href={`mailto:${societyData.email}`} className="flex items-center gap-1 hover:text-gold-400 transition-colors">
            <Mail size={13} className="text-gold-400" /> {societyData.email}
          </a>
          <button
            onClick={onOpenPortalModal}
            className="flex items-center gap-1 text-gold-400 hover:text-white transition-colors bg-navy-800 hover:bg-navy-700 px-2.5 py-0.5 rounded border border-gold-500/30 cursor-pointer"
          >
            <UserCheck size={13} /> Student Portal
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-full mx-auto px-4 sm:px-6 xl:px-8 bg-white shadow-md border-b border-slate-200">
        <div className="flex items-center justify-between min-h-[72px] py-2 gap-4">

          {/* Institutional Branding Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0 group">
            <img
              src="/CN-logo.png"
              alt="Logo"
              className="w-9 h-9 sm:w-11 sm:h-11 object-contain transition-transform group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="text-xs sm:text-sm lg:text-base font-extrabold text-[#990000] leading-tight font-serif tracking-tight whitespace-nowrap">
                मंजू आर्यन एजुकेशनल एंड वेल्फेयर सोसाइटी
              </span>
              <span className="text-[9px] sm:text-[10px] lg:text-[11px] font-semibold text-slate-600 tracking-wide whitespace-nowrap">
                बोकारो, झारखंड • पंजी संख्या: 13 (2007-08)
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 text-xs">
            <NavLink to="/" className={navLinkClass}>
              <Home size={14} /> Home
            </NavLink>

            {/* About & Governance Dropdown */}
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="px-2 py-1.5 rounded-lg text-slate-700 hover:text-gold-600 hover:bg-slate-100 font-semibold transition-colors flex items-center gap-1 whitespace-nowrap cursor-pointer text-xs"
              >
                <Landmark size={14} /> Institutions <ChevronDown size={12} />
              </button>

              {/* Dropdown Menu Container */}
              {dropdownOpen && (
                <div className="absolute top-full left-0 w-72 bg-white rounded-2xl shadow-2xl border border-slate-200 py-2 mt-1 z-50 space-y-1">
                  <Link
                    to="/about-society"
                    onClick={() => setDropdownOpen(false)}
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
                    onClick={() => setDropdownOpen(false)}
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
                    onClick={() => setDropdownOpen(false)}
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
                    onClick={() => setDropdownOpen(false)}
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
                    onClick={() => setDropdownOpen(false)}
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

            <NavLink to="/degree-college" className={navLinkClass}>
              <Award size={14} /> Degree College
            </NavLink>

            <NavLink to="/courses" className={navLinkClass}>
              <BookOpen size={14} /> Courses
            </NavLink>

            <NavLink to="/admissions" className={navLinkClass}>
              <GraduationCap size={14} /> Admissions
            </NavLink>

            <NavLink to="/gallery" className={navLinkClass}>
              <Image size={14} /> Gallery
            </NavLink>

            <NavLink to="/contact" className={navLinkClass}>
              <Phone size={14} /> Contact
            </NavLink>
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <button
              onClick={onOpenSearchModal}
              className="p-1.5 text-slate-600 hover:text-navy-950 hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
              title="Search Portal"
            >
              <Search size={17} />
            </button>

            <button
              onClick={() => onOpenApplyModal()}
              className="px-3.5 py-1.5 bg-[#1E40AF] hover:bg-[#1d3894] text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-1 whitespace-nowrap cursor-pointer"
            >
              <GraduationCap size={14} /> Apply Online
            </button>
          </div>

          {/* Mobile & Tablet Toggle (shown below lg) */}
          <div className="flex lg:hidden items-center gap-1.5 shrink-0">
            <button
              onClick={onOpenSearchModal}
              className="p-1.5 text-slate-600 hover:text-navy-950 hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
              title="Search Portal"
            >
              <Search size={18} />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-slate-800 hover:bg-slate-100 rounded-xl cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

        </div>

        {/* Mobile & Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-slate-200 py-4 px-2 space-y-3 bg-white shadow-xl max-h-[85vh] overflow-y-auto animate-fadeIn">
            <div className="flex flex-col gap-1 text-sm">
              <NavLink 
                to="/" 
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-slate-100 hover:text-navy-900 flex items-center gap-2"
              >
                <Home size={18} className="text-[#1E40AF]" /> Home
              </NavLink>

              <div className="border-y border-slate-100 my-1 py-2 space-y-1">
                <span className="px-4 text-[11px] font-extrabold uppercase tracking-wider text-gold-600 block">
                  Institutions & Governance
                </span>
                <Link
                  to="/about-society"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-800 hover:bg-slate-50 flex items-center gap-2"
                >
                  <Landmark size={15} className="text-[#1E40AF]" />
                  <span>About Society (हमारा परिचय)</span>
                </Link>
                <Link
                  to="/leadership-messages"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-800 hover:bg-slate-50 flex items-center gap-2"
                >
                  <UserCheck size={15} className="text-[#F59E0B]" />
                  <span>Leadership Messages (अध्यक्ष व सचिव संदेश)</span>
                </Link>
                <Link
                  to="/vision-mission"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-800 hover:bg-slate-50 flex items-center gap-2"
                >
                  <BookOpen size={15} className="text-red-600" />
                  <span>Vision & Mission (विज़न एवं लक्ष्य)</span>
                </Link>
                <Link
                  to="/about-society#institutions"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-800 hover:bg-slate-50 flex items-center gap-2"
                >
                  <GraduationCap size={15} className="text-slate-700" />
                  <span>1. Chhotanagpur Inter College</span>
                </Link>
                <Link
                  to="/degree-college"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-800 hover:bg-slate-50 flex items-center gap-2"
                >
                  <Award size={15} className="text-[#F59E0B]" />
                  <span>2. Maa Sumitra Thakur Degree College</span>
                </Link>
              </div>

              <NavLink 
                to="/vision-mission" 
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-slate-100 flex items-center gap-2"
              >
                <BookOpen size={18} className="text-[#1E40AF]" /> Vision & Mission
              </NavLink>

              <NavLink 
                to="/degree-college" 
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-slate-100 flex items-center gap-2"
              >
                <Award size={18} className="text-[#F59E0B]" /> Degree College
              </NavLink>

              <NavLink 
                to="/courses" 
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-slate-100 flex items-center gap-2"
              >
                <BookOpen size={18} className="text-[#1E40AF]" /> Programs & Courses
              </NavLink>

              <NavLink 
                to="/admissions" 
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-slate-100 flex items-center gap-2"
              >
                <GraduationCap size={18} className="text-[#1E40AF]" /> Admissions 2026
              </NavLink>

              <NavLink 
                to="/gallery" 
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-slate-100 flex items-center gap-2"
              >
                <Image size={18} className="text-[#1E40AF]" /> Gallery
              </NavLink>

              <NavLink 
                to="/contact" 
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl font-medium text-slate-700 hover:bg-slate-100 flex items-center gap-2"
              >
                <Phone size={18} className="text-[#1E40AF]" /> Contact Us
              </NavLink>
            </div>

            <div className="pt-3 border-t border-slate-200 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenApplyModal();
                }}
                className="w-full py-3 bg-[#1E40AF] hover:bg-[#1d3894] text-white font-extrabold text-xs rounded-xl shadow flex items-center justify-center gap-2 cursor-pointer"
              >
                <GraduationCap size={16} /> Apply Online 2026-27
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenPortalModal();
                }}
                className="w-full py-2.5 bg-slate-800 text-gold-400 font-bold text-xs rounded-xl flex items-center justify-center gap-2 border border-slate-700 cursor-pointer"
              >
                <UserCheck size={16} /> Student Portal Login
              </button>
            </div>
          </div>
        )}

      </div>
    </header>
  );
}
