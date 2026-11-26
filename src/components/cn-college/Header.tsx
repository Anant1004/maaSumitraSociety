import { useState, useEffect, useRef } from "react";
import { Link as RouterLink, useLocation } from "react-router-dom";
import { Phone, Mail, User, ChevronDown, ChevronRight, Menu, X, Landmark, Award, GraduationCap, BookOpen, Languages } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import naac from "@/assets/naac.png";
import { CollegeLink as Link, useCollegeBase, resolveCollegeRoute } from "./CollegeContext";
import { useLanguage } from "../../context/LanguageContext";

type NavItem = {
  label: string;
  path: string;
  children?: NavItem[];
};

const navItems: NavItem[] = [
  { label: "Home", path: "/" },
  {
    label: "About Us", path: "/about", children: [
      { label: "Vision & Mission", path: "/about#vision" },
      { label: "Leadership", path: "/about#leadership" },
      { label: "Governance", path: "/about#governance" },
    ]
  },
  {
    label: "Courses", path: "/courses", children: [
      {
        label: "Undergraduate", path: "/courses#ug", children: [
          { label: "B.A. (Hons)", path: "/courses/ba" },
          { label: "B.Sc (Hons)", path: "/courses/bsc" },
          { label: "B.Com (Hons)", path: "/courses/bcom" },
        ]
      },
      {
        label: "Postgraduate", path: "/courses#pg", children: [
          { label: "M.A.", path: "/courses/ma" },
          { label: "M.Sc", path: "/courses/msc" },
          { label: "M.Com", path: "/courses/mcom" },
        ]
      },
      { label: "Doctoral", path: "/courses#phd" },
      {
        label: "Diplomas", path: "/courses#diploma", children: [
          { label: "Computer Applications", path: "/courses/dca" },
          { label: "Business Management", path: "/courses/dbm" },
        ]
      },
    ]
  },
  { label: "Admission", path: "/admission" },
  { label: "Academics", path: "/academics" },
  { label: "Facilities", path: "/facilities" },
  { label: "Management", path: "/management" },
  { label: "Gallery", path: "/gallery" },
  { label: "News & Events", path: "/news" },
  { label: "Contact", path: "/contact" },
];

const INSTITUTIONS = [
  {
    name: "Chhotanagpur Inter College",
    subtitle: "JAC Code: CNIC-BK • Intermediate (+2)",
    path: "/institutions/chhotanagpur-inter-college",
    icon: GraduationCap,
    iconColor: "text-blue-700",
    iconBg: "bg-blue-100",
    border: "border-blue-200",
    isActive: true,
    badge: "Current Campus"
  },
  {
    name: "Degree College",
    subtitle: "Maa Sumitra Thakur Degree College • BBMKU",
    path: "/degree-college",
    icon: Award,
    iconColor: "text-amber-600",
    iconBg: "bg-amber-100",
    border: "border-amber-200",
    isActive: false
  },
  {
    name: "Maa Sumitra Ki Pathshala",
    subtitle: "Code: MSKP-DIGI • Primary Smart School",
    path: "/institution/maa-sumitra-ki-pathshala",
    icon: BookOpen,
    iconColor: "text-emerald-700",
    iconBg: "bg-emerald-100",
    border: "border-emerald-200",
    isActive: false
  }
];

const InstitutionNavDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout>();

  const handleMouseEnter = () => {
    clearTimeout(timeoutRef.current);
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setIsOpen(false), 150);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      ref={dropdownRef}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-1 transition-all px-2.5 xl:px-3.5 py-3 text-xs xl:text-[13px] font-bold text-amber-300 hover:text-white hover:bg-white/10 cursor-pointer whitespace-nowrap ${
          isOpen ? "bg-white/20 text-white" : ""
        }`}
      >
        <span>Institution</span>
        <ChevronDown
          className="w-3.5 h-3.5 ml-0.5 transition-transform duration-200 text-amber-400"
          style={{ transform: isOpen ? 'rotate(180deg)' : '' }}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute top-full left-0 bg-white shadow-2xl border border-slate-200 w-84 sm:w-96 py-2 z-[70] rounded-b-xl overflow-hidden text-left"
          >
            <div className="px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-700 bg-amber-50/80 border-b border-amber-100 flex items-center justify-between">
              <span>Institutions</span>
              <span className="text-[10px] text-slate-500 font-semibold">3 Campuses</span>
            </div>

            <div className="p-1.5 space-y-1">
              {INSTITUTIONS.map((inst) => {
                const Icon = inst.icon;
                return (
                  <RouterLink
                    key={inst.path}
                    to={inst.path}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-3.5 px-3.5 py-2.5 rounded-lg text-xs font-medium transition-colors group ${
                      inst.isActive
                        ? "bg-blue-50/80 border border-blue-200"
                        : "hover:bg-slate-50 text-slate-800 border border-transparent"
                    }`}
                  >
                    <div className={`w-8.5 h-8.5 rounded-lg ${inst.iconBg} border ${inst.border} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}>
                      <Icon size={18} className={inst.iconColor} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <span className={`font-bold text-xs sm:text-[13px] truncate ${inst.isActive ? "text-blue-900" : "text-slate-900 group-hover:text-blue-600"} transition-colors`}>
                          {inst.name}
                        </span>
                        {inst.badge && (
                          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-blue-600 text-white shrink-0">
                            {inst.badge}
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500 truncate">
                        {inst.subtitle}
                      </div>
                    </div>
                  </RouterLink>
                );
              })}
            </div>

            {/* Society Main Portal Link */}
            <div className="mt-1 pt-1.5 border-t border-slate-100 px-2 pb-1">
              <RouterLink
                to="/"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-slate-700 hover:text-red-700 hover:bg-red-50/60 transition-colors group"
              >
                <div className="w-7 h-7 rounded-md bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0">
                  <Landmark size={14} className="text-[#990000]" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="block text-xs font-bold text-slate-900 group-hover:text-red-700 truncate">
                    ← Society Main Portal
                  </span>
                  <span className="block text-[10px] text-slate-500 truncate">
                    Manju Aryan Educational &amp; Welfare Society
                  </span>
                </div>
              </RouterLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const MobileInstitutionDropdown = ({ onClose }: { onClose: () => void }) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="border-b border-primary-light/40 bg-primary-dark/40 mb-1">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-amber-300 hover:text-white transition-colors cursor-pointer"
      >
        <span className="flex items-center gap-2">
          <Landmark size={14} className="text-amber-400" />
          <span>Institutions</span>
        </span>
        <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden px-4 pb-3 space-y-1"
          >
            {INSTITUTIONS.map((inst) => {
              const Icon = inst.icon;
              return (
                <RouterLink
                  key={inst.path}
                  to={inst.path}
                  onClick={onClose}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs transition-colors ${
                    inst.isActive
                      ? "bg-white/20 text-white font-bold border border-white/30"
                      : "text-white/85 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon size={15} className={inst.isActive ? "text-amber-300" : "text-white/70"} />
                  <span className="truncate">{inst.name}</span>
                  {inst.badge && (
                    <span className="ml-auto text-[9px] bg-amber-400 text-slate-900 font-extrabold px-1.5 py-0.5 rounded">
                      Active
                    </span>
                  )}
                </RouterLink>
              );
            })}

            <RouterLink
              to="/"
              onClick={onClose}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-[11px] font-bold text-amber-300 hover:text-white hover:bg-white/10 transition-colors mt-1 pt-1.5 border-t border-white/10"
            >
              <Landmark size={13} />
              <span>← Return to Society Portal</span>
            </RouterLink>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const DesktopNavDropdown = ({ item, depth = 0 }: { item: NavItem, depth?: number }) => {
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout>();
  const location = useLocation();
  const base = useCollegeBase();

  const handleMouseEnter = () => {
    clearTimeout(timeoutRef.current);
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setIsOpen(false), 150);
  };

  const isTopLevel = depth === 0;
  const fullPath = resolveCollegeRoute(item.path, base);
  const isCurrentActive = location.pathname === fullPath || (item.path === '/' && location.pathname === base);

  return (
    <div
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Link
        to={item.path}
        className={`flex items-center justify-between gap-1 transition-all ${isTopLevel
          ? `px-2.5 xl:px-3.5 py-3 text-xs xl:text-[13px] font-semibold text-primary-foreground hover:bg-white/10 whitespace-nowrap ${isCurrentActive ? "bg-white/20" : ""
          }`
          : "px-5 py-2.5 text-sm text-gray-800 hover:bg-primary hover:text-white border-l-4 border-transparent hover:border-accent w-full"
          }`}
      >
        {item.label}
        {item.children && (
          isTopLevel
            ? <ChevronDown className="w-3 h-3 ml-1 transition-transform duration-200" style={{ transform: isOpen ? 'rotate(180deg)' : '' }} />
            : <ChevronRight className="w-3 h-3 ml-2 text-gray-400" />
        )}
      </Link>

      <AnimatePresence>
        {isOpen && item.children && (
          <motion.div
            initial={{ opacity: 0, y: isTopLevel ? 10 : 0, x: isTopLevel ? 0 : -10 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: isTopLevel ? 10 : 0, x: isTopLevel ? 0 : -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={`absolute ${isTopLevel ? "top-full left-0 mt-0" : "top-0 left-full ml-0 -mt-2"
              } bg-white shadow-2xl border border-gray-100 min-w-[240px] py-2 z-[60] rounded-md ${isTopLevel ? "rounded-t-none" : ""
              }`}
          >
            {item.children.map((child) => (
              <DesktopNavDropdown key={child.label} item={child} depth={depth + 1} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const MobileNavDropdown = ({ item, depth = 0 }: { item: NavItem, depth?: number }) => {
  const [isOpen, setIsOpen] = useState(false);

  if (!item.children) {
    return (
      <Link
        to={item.path}
        className={`block text-primary-foreground/80 hover:text-white hover:bg-white/5 transition-colors border-l-2 border-transparent hover:border-accent ${depth === 0 ? "px-6 py-4 text-sm font-semibold" : depth === 1 ? "px-10 py-3 text-sm" : "px-14 py-2 text-xs"
          }`}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex w-full items-center justify-between text-primary-foreground/80 hover:text-white hover:bg-white/5 transition-colors border-l-2 border-transparent hover:border-accent ${depth === 0 ? "px-6 py-4 text-sm font-semibold" : depth === 1 ? "px-10 py-3 text-sm" : "px-14 py-2 text-xs"
          }`}
      >
        {item.label}
        <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden bg-primary-dark/30"
          >
            {item.children.map((child) => (
              <MobileNavDropdown key={child.label} item={child} depth={depth + 1} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, setLang } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 shadow-md">
      {/* 1. College Utility Bar */}
      <div className={`bg-primary-dark text-primary-foreground text-xs transition-all duration-300 overflow-hidden hidden md:block ${scrolled ? "max-h-0 py-0" : "max-h-20 py-2.5"}`}>
        <div className="container mx-auto flex justify-between items-center px-4">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5"><Phone className="w-3 h-3" /> +91 6549-291150</span>
            <span className="flex items-center gap-1.5"><Mail className="w-3 h-3" /> cnintercollege13@gmail.com</span>
          </div>
          <div className="flex items-center gap-4">
            {/* Google Translate Switcher in Header */}
            <div className="flex items-center gap-1.5">
              <Languages size={13} className="text-amber-400 shrink-0" />
              <div className="inline-flex items-center bg-white/10 p-0.5 rounded-full border border-white/20 text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => setLang('hi')}
                  className={`px-2.5 py-0.5 rounded-full transition-all cursor-pointer flex items-center gap-1 ${
                    lang === 'hi'
                      ? 'bg-amber-400 text-slate-950 shadow-sm font-black'
                      : 'text-slate-200 hover:text-white'
                  }`}
                  title="Translate to Hindi (Google Translate)"
                >
                  <span>Hindi</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-2.5 py-0.5 rounded-full transition-all cursor-pointer flex items-center gap-1 ${
                    lang === 'en'
                      ? 'bg-amber-400 text-slate-950 shadow-sm font-black'
                      : 'text-slate-200 hover:text-white'
                  }`}
                  title="Translate to English (Google Translate)"
                >
                  <span>English</span>
                </button>
              </div>
            </div>

            <Link to="/students" className="flex items-center gap-1 hover:text-accent transition-colors">
              <User className="w-3 h-3" /> Admin Login
            </Link>
          </div>
        </div>
      </div>

      {/* 2. College Branding Row */}
      <div className={`bg-white transition-all duration-300 ${scrolled ? "py-1 border-b" : "py-1.5"}`}>
        <div className="container mx-auto flex items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-4">
            <img src="/CN-logoo.png" alt="CN Inter College Logo" className={`${scrolled ? "w-12 h-12" : "w-16 h-16 sm:w-20 sm:h-20"} object-contain transition-all duration-300`} />
            <div className="flex flex-col justify-center leading-tight">
              <div className="font-bold text-[11px] sm:text-base lg:text-lg text-[#006400]">CHHOTANAGPUR INTER COLLEGE</div>
              <div className="text-[9px] sm:text-xs lg:text-sm font-bold text-[#006400] -mt-0.5">Dugda, Bokaro (Jharkhand)</div>
              <div className="text-[8px] sm:text-[10px] lg:text-[8px] text-[#e11d48] font-bold">Affiliated to JAC, Ranchi, Jharkhand, Code:25014</div>
              <div className="text-[8px] sm:text-[10px] lg:text-[8px] text-[#1e3a8a] font-bold">Established & Managed by Manju Aryan Educational and Welfare Society, Bokaro (Jharkhand)</div>
            </div>
          </Link>
          <img
            src={naac}
            alt="College Accreditation"
            className="hidden sm:block h-14 lg:h-18 w-auto object-contain"
          />
        </div>
      </div>

      {/* 3. Main Nav */}
      <nav className={`transition-all duration-500 overflow-visible ${scrolled ? "max-h-0 opacity-0 pointer-events-none" : "max-h-[100px] opacity-100 bg-primary/95"}`}>
        <div className="container mx-auto flex items-center justify-center">
          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-0.5">
            <DesktopNavDropdown item={navItems[0]} />
            <DesktopNavDropdown item={navItems[1]} />
            <InstitutionNavDropdown />
            {navItems.slice(2).map((item) => (
              <DesktopNavDropdown key={item.label} item={item} />
            ))}
          </div>

          <div className="lg:hidden flex items-center justify-between w-full py-2">
            <span className="text-primary-foreground font-bold text-sm tracking-widest px-4">MENU</span>
            <button className="text-primary-foreground p-2 mr-2 cursor-pointer" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar Backdrop */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] transition-opacity duration-300 lg:hidden ${mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        onClick={() => setMobileOpen(false)}
      />

      {/* Mobile Sidebar */}
      <div className={`fixed top-0 right-0 h-full w-[300px] bg-primary z-[70] shadow-2xl transition-transform duration-300 transform lg:hidden flex flex-col ${mobileOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="p-4 border-b border-primary-light flex items-center justify-between shrink-0">
          <img src="/CN-logoo.png" alt="Logo" className="w-10 h-10 object-contain bg-white rounded-full p-1" />
          <button className="text-primary-foreground p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors cursor-pointer" onClick={() => setMobileOpen(false)} aria-label="Close menu">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-2">
          {/* Mobile Language Switcher */}
          <div className="flex items-center justify-between px-4 py-2.5 mx-3 mb-2 rounded-xl bg-white/10 border border-white/20">
            <span className="text-xs font-bold text-white flex items-center gap-1.5">
              <Languages size={14} className="text-amber-400" />
              <span>Language</span>
            </span>
            <div className="inline-flex items-center bg-white/20 p-0.5 rounded-full border border-white/25 text-xs font-bold shadow-sm">
              <button
                type="button"
                onClick={() => {
                  setLang('hi');
                  setMobileOpen(false);
                }}
                className={`px-3 py-1 rounded-full transition-all ${
                  lang === 'hi'
                    ? 'bg-amber-400 text-slate-950 font-black shadow-sm'
                    : 'text-white hover:text-amber-200'
                }`}
              >
                Hindi
              </button>
              <button
                type="button"
                onClick={() => {
                  setLang('en');
                  setMobileOpen(false);
                }}
                className={`px-3 py-1 rounded-full transition-all ${
                  lang === 'en'
                    ? 'bg-amber-400 text-slate-950 font-black shadow-sm'
                    : 'text-white hover:text-amber-200'
                }`}
              >
                English
              </button>
            </div>
          </div>

          <MobileInstitutionDropdown onClose={() => setMobileOpen(false)} />
          {navItems.map((item) => (
            <div key={item.label} className="border-b border-primary-light/30 last:border-0">
              <MobileNavDropdown item={item} />
            </div>
          ))}
        </div>

        <div className="p-6 bg-primary-dark/80 shrink-0 border-t border-primary-light">
          <Link to="/admission" className="block text-center bg-accent text-accent-foreground px-5 py-4 rounded-md text-sm font-bold shadow-lg hover:bg-accent-dark active:scale-95 transition-all">
            APPLY NOW
          </Link>
          <div className="mt-6 flex flex-col gap-3 text-primary-foreground/60 text-xs">
            <a href="tel:+916549291150" className="flex items-center gap-2 hover:text-white transition-colors">
              <Phone className="w-3 h-3" /> +91 6549-291150
            </a>
            <a href="mailto:cnintercollege13@gmail.com" className="flex items-center gap-2 hover:text-white transition-colors">
              <Mail className="w-3 h-3" /> cnintercollege13@gmail.com
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
