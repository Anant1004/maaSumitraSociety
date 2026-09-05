import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaUniversity, FaGraduationCap, FaSchool, FaHeartbeat, FaPhoneAlt, FaEnvelope, 
  FaMapMarkerAlt, FaPaperPlane, FaShieldAlt, FaChevronRight, FaArrowUp, FaFacebookF, 
  FaTwitter, FaLinkedinIn, FaInstagram, FaYoutube, FaHeart 
} from 'react-icons/fa';
import { SOCIETY_INFO, INSTITUTIONS } from '../../constants/societyData';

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
    <footer className="bg-[#0F172A] text-white border-t border-white/10 relative overflow-hidden">
      {/* Top Action Banner Strip */}
      <div className="bg-gradient-to-r from-[#1E40AF] via-[#0F172A] to-[#1E40AF] py-12 px-6 border-b border-white/10">
        <div className="max-w-full mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-[#F59E0B]/20 text-[#F59E0B] border border-[#F59E0B]/30 uppercase tracking-wider">
              <FaShieldAlt /> <span>Admissions Active 2026-27</span>
            </span>
            <h3 className="font-heading font-bold text-2xl md:text-3xl text-white">
              Embark on a World-Class Academic & Social Journey
            </h3>
            <p className="text-sm text-slate-300 max-w-2xl">
              Apply online for Degree, Paramedical, Vocational, or Schooling admissions under Manju Aryan Educational & Welfare Society.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onOpenApplyModal}
              className="btn-accent-gradient text-[#0F172A] font-extrabold px-7 py-3.5 rounded-2xl text-sm shadow-xl flex items-center space-x-2"
            >
              <FaGraduationCap className="text-lg" />
              <span>Apply Online Now</span>
            </button>
            <button
              onClick={onOpenPortalModal}
              className="bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3.5 rounded-2xl text-sm border border-white/20 flex items-center space-x-2 transition-all"
            >
              <FaUniversity className="text-lg" />
              <span>Student Portal Login</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main 4-Column Section */}
      <div className="max-w-full mx-auto px-4 sm:px-8 lg:px-12 py-12 md:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
        
        {/* Column 1: Branding & Mission */}
        <div className="space-y-5">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-16 h-16 p-1 flex items-center justify-center overflow-hidden shrink-0">
              <img
                src="/CN-logo.png"
                alt="Maa Sumitra Educational Society Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <span className="text-[10px] font-semibold tracking-widest text-[#F59E0B] uppercase block">
                Educational Society
              </span>
              <h4 className="font-serif font-bold text-base text-white leading-tight">
                मंजू आर्यन एजुकेशनल एंड वेल्फेयर सोसाइटी
              </h4>
              <p className="text-[11px] text-slate-300 font-sans mt-0.5">
                <span className="text-red-400 font-semibold text-[10px]">शिक्षा, चिकित्सा और जनकल्याण को समर्पित एक नाम एवं गौरवशाली सफर</span>
              </p>
            </div>
          </Link>

          <p className="text-xs text-slate-300 leading-relaxed">
            Registered educational and social welfare organization dedicated to providing high-quality higher education, healthcare, and rural empowerment since {SOCIETY_INFO.established}.
          </p>

          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1">
            <div className="flex items-center space-x-2 text-[#F59E0B] font-semibold text-xs">
              <FaShieldAlt /> <span>Tax Exemption Status</span>
            </div>
            <p className="text-[11px] text-slate-300">
              Contributions qualify for 50% tax deduction under <strong className="text-white">Section 80G</strong> of the Income Tax Act.
            </p>
            <p className="text-[10px] text-slate-400">Ref: {SOCIETY_INFO.taxExemptionNo}</p>
          </div>

          <div className="flex items-center space-x-3 pt-2">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-xl bg-white/5 hover:bg-[#1E40AF] text-slate-300 hover:text-white flex items-center justify-center transition-all border border-white/10">
              <FaFacebookF className="text-sm" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-xl bg-white/5 hover:bg-[#1E40AF] text-slate-300 hover:text-white flex items-center justify-center transition-all border border-white/10">
              <FaTwitter className="text-sm" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-xl bg-white/5 hover:bg-[#1E40AF] text-slate-300 hover:text-white flex items-center justify-center transition-all border border-white/10">
              <FaLinkedinIn className="text-sm" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-xl bg-white/5 hover:bg-[#1E40AF] text-slate-300 hover:text-white flex items-center justify-center transition-all border border-white/10">
              <FaInstagram className="text-sm" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-xl bg-white/5 hover:bg-[#1E40AF] text-slate-300 hover:text-white flex items-center justify-center transition-all border border-white/10">
              <FaYoutube className="text-sm" />
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="space-y-4">
          <h4 className="font-heading font-bold text-sm text-[#F59E0B] uppercase tracking-wider border-b border-white/10 pb-2">
            Quick Navigation
          </h4>
          <ul className="space-y-2.5 text-xs text-slate-300">
            <li>
              <Link to="/about-society" className="hover:text-[#F59E0B] transition-colors flex items-center space-x-2">
                <FaChevronRight className="text-[10px] text-[#F59E0B]" />
                <span>About Society & Leadership</span>
              </Link>
            </li>
            <li>
              <Link to="/degree-college" className="hover:text-[#F59E0B] transition-colors flex items-center space-x-2">
                <FaChevronRight className="text-[10px] text-[#F59E0B]" />
                <span>Maa Sumitra Degree College</span>
              </Link>
            </li>
            <li>
              <Link to="/courses" className="hover:text-[#F59E0B] transition-colors flex items-center space-x-2">
                <FaChevronRight className="text-[10px] text-[#F59E0B]" />
                <span>Academic Degree Programs</span>
              </Link>
            </li>
            <li>
              <Link to="/facilities" className="hover:text-[#F59E0B] transition-colors flex items-center space-x-2">
                <FaChevronRight className="text-[10px] text-[#F59E0B]" />
                <span>Campus Infrastructure & Labs</span>
              </Link>
            </li>
            <li>
              <Link to="/gallery" className="hover:text-[#F59E0B] transition-colors flex items-center space-x-2">
                <FaChevronRight className="text-[10px] text-[#F59E0B]" />
                <span>Photo & Media Gallery</span>
              </Link>
            </li>
            <li>
              <Link to="/support-us" className="hover:text-[#F59E0B] transition-colors flex items-center space-x-2">
                <FaChevronRight className="text-[10px] text-[#F59E0B]" />
                <span>Support & Donation Causes</span>
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-[#F59E0B] transition-colors flex items-center space-x-2">
                <FaChevronRight className="text-[10px] text-[#F59E0B]" />
                <span>Contact & Campus Map</span>
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Society Institutions */}
        <div className="space-y-4">
          <h4 className="font-heading font-bold text-sm text-[#F59E0B] uppercase tracking-wider border-b border-white/10 pb-2">
            Our Institutions
          </h4>
          <div className="space-y-3">
            {INSTITUTIONS.map((inst) => (
              <Link
                key={inst.id}
                to={inst.link}
                className="group p-2.5 rounded-xl bg-white/5 hover:bg-[#1E40AF]/30 border border-white/5 hover:border-white/20 transition-all flex items-center space-x-3"
              >
                <div className="w-8 h-8 rounded-lg bg-[#0F172A] border border-white/20 flex items-center justify-center shrink-0">
                  {inst.id === 'msdc' && <FaUniversity className="text-[#F59E0B] text-xs" />}
                  {inst.id === 'maps' && <FaSchool className="text-[#F59E0B] text-xs" />}
                  {inst.id === 'manp' && <FaHeartbeat className="text-[#F59E0B] text-xs" />}
                  {inst.id === 'sdvtc' && <FaGraduationCap className="text-[#F59E0B] text-xs" />}
                </div>
                <div>
                  <h5 className="font-heading font-semibold text-white group-hover:text-[#F59E0B] text-xs transition-colors">
                    {inst.name}
                  </h5>
                  <span className="text-[10px] text-slate-400 block">{inst.category}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Column 4: Contact & Newsletter */}
        <div className="space-y-4">
          <h4 className="font-heading font-bold text-sm text-[#F59E0B] uppercase tracking-wider border-b border-white/10 pb-2">
            Contact & Newsletter
          </h4>
          
          <div className="space-y-2 text-xs text-slate-300">
            <p className="flex items-start space-x-2">
              <FaMapMarkerAlt className="text-[#F59E0B] shrink-0 mt-0.5" />
              <span>{SOCIETY_INFO.address}</span>
            </p>
            <p className="flex items-center space-x-2">
              <FaPhoneAlt className="text-[#F59E0B] shrink-0" />
              <span>{SOCIETY_INFO.helpline}</span>
            </p>
            <p className="flex items-center space-x-2">
              <FaEnvelope className="text-[#F59E0B] shrink-0" />
              <span>{SOCIETY_INFO.email}</span>
            </p>
          </div>

          {/* Live Status Badge */}
          <div className="flex items-center space-x-2 text-[11px] text-emerald-400 font-semibold bg-emerald-950/60 px-3 py-1.5 rounded-xl border border-emerald-800">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>Central Office Open • {SOCIETY_INFO.workingHours}</span>
          </div>

          {/* Newsletter Form */}
          <form onSubmit={handleSubscribe} className="space-y-2 pt-1">
            <label className="text-[11px] text-slate-400 block">Subscribe to Quarterly Bulletin</label>
            <div className="flex items-center">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full bg-white/10 text-white placeholder-slate-400 px-3.5 py-2 rounded-l-xl text-xs focus:outline-none focus:ring-1 focus:ring-[#F59E0B] border border-white/10"
              />
              <button
                type="submit"
                className="btn-accent-gradient text-[#0F172A] px-4 py-2 rounded-r-xl text-xs font-bold shrink-0"
              >
                <FaPaperPlane />
              </button>
            </div>
            {subscribed && (
              <span className="text-[11px] text-[#F59E0B] font-semibold block">Thank you for subscribing!</span>
            )}
          </form>
        </div>

      </div>

      {/* Interactive Map Embed Section */}
      {/* <div className="max-w-7xl mx-auto px-6 pb-12">
        <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative h-64">
          <iframe
            title="Society Campus Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114000.0!2d82.7!3d26.8!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDQ4JzAwLjAiTiA4MsKwNDInMDAuMCJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "brightness(0.85) contrast(1.1)" }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
          <div className="absolute bottom-4 left-4 bg-[#0F172A]/90 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20 text-xs font-semibold text-white flex items-center space-x-2 shadow-lg">
            <FaMapMarkerAlt className="text-[#F59E0B]" />
            <span>Manju Aryan Educational & Welfare Society Campus Enclave</span>
          </div>
        </div>
      </div> */}

      {/* Bottom Legal Bar */}
      <div className="bg-[#020617] py-6 px-6 border-t border-white/10 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p>© {new Date().getFullYear()} Manju Aryan Educational & Welfare Society. All Rights Reserved.</p>
            <p className="text-[11px] text-slate-500">Registered under Societies Registration Act XXI of 1860 • 80G Certified NGO</p>
          </div>

          <div className="flex items-center space-x-4">
            <button onClick={() => alert("Society Privacy & Data Protection Policy.")} className="hover:text-[#F59E0B] transition-colors">
              Privacy Policy
            </button>
            <span>•</span>
            <button onClick={() => alert("Institutional Terms & Academic Regulations.")} className="hover:text-[#F59E0B] transition-colors">
              Terms of Service
            </button>
            <span>•</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-white/10 hover:bg-[#F59E0B] text-white hover:text-[#0F172A] transition-all flex items-center space-x-1"
              title="Back to Top"
            >
              <FaArrowUp className="text-xs" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
