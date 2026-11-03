import React from 'react';
import { Camera, Play, Users, Send } from 'lucide-react';
import { pathshalaLmsData } from '../../data/pathshalaLmsData';

export default function PathshalaFooter({ setActiveTab, onOpenLoginModal }) {
  const { portalInfo, footerCategories, footerTextSections } = pathshalaLmsData;

  const handleNav = (tab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#f8fafc] text-slate-700 border-t border-slate-200">
      {/* 1. Main Footer Top Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Col 1: Brand & App Badges */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/img/logo1.png"
                alt="Sahibganj LMS"
                className="h-12 w-auto object-contain"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "/paathshala.jpeg";
                }}
              />
              <h4 className="font-extrabold text-slate-900 text-base sm:text-lg font-serif">
                {portalInfo.libraryName}
              </h4>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-md">
              {portalInfo.brandDesc}
            </p>

            {/* App Store Buttons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Sahibganj Digital Library Mobile App is available via District Portal.");
                }}
                className="inline-block hover:opacity-85 transition-opacity"
                title="Google Play Store"
              >
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                  alt="Google Play"
                  className="h-9 w-auto"
                />
              </a>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Apple iOS version is coming soon. Please use the responsive web portal.");
                }}
                className="inline-block hover:opacity-85 transition-opacity"
                title="Apple App Store"
              >
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                  alt="App Store"
                  className="h-9 w-auto"
                />
              </a>
            </div>
          </div>

          {/* Col 2: Institutional Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h5 className="font-bold text-slate-900 text-sm tracking-wide uppercase">Initiative</h5>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <button
                  onClick={() => handleNav('about')}
                  className="text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer bg-transparent border-0 p-0"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('catalog')}
                  className="text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer bg-transparent border-0 p-0"
                >
                  LMS Catalog
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('guidelines')}
                  className="text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer bg-transparent border-0 p-0"
                >
                  User Guidelines
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('contact')}
                  className="text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer bg-transparent border-0 p-0"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenLoginModal}
                  className="text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer bg-transparent border-0 p-0"
                >
                  Student Portal
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Legal & Support */}
          <div className="lg:col-span-2 space-y-3">
            <h5 className="font-bold text-slate-900 text-sm tracking-wide uppercase">Governance</h5>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <button
                  onClick={() => handleNav('terms')}
                  className="text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer bg-transparent border-0 p-0"
                >
                  Terms &amp; Conditions
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('privacy')}
                  className="text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer bg-transparent border-0 p-0"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <a
                  href="https://sahibganj.nic.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-600 hover:text-emerald-700 transition-colors"
                >
                  Sahibganj Portal
                </a>
              </li>
              <li>
                <a
                  href="https://jharkhand.gov.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-600 hover:text-emerald-700 transition-colors"
                >
                  Govt of Jharkhand
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Connect & Social Channels */}
          <div className="lg:col-span-3 space-y-3">
            <h5 className="font-bold text-slate-900 text-sm tracking-wide uppercase">Let's Get Social</h5>
            <p className="text-xs text-slate-500 leading-relaxed">
              Follow Sahibganj Digital Library updates, examination notices, and special weekend lecture announcements.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href={portalInfo.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-pink-100 text-pink-700 flex items-center justify-center hover:bg-pink-600 hover:text-white transition-all shadow-sm"
                title="Instagram"
              >
                <Camera size={16} />
              </a>
              <a
                href={portalInfo.social.youtube}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-red-100 text-red-600 flex items-center justify-center hover:bg-red-600 hover:text-white transition-all shadow-sm"
                title="YouTube"
              >
                <Play size={16} className="fill-current" />
              </a>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                title="Facebook"
              >
                <Users size={16} />
              </a>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="w-9 h-9 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center hover:bg-sky-600 hover:text-white transition-all shadow-sm"
                title="Telegram Community"
              >
                <Send size={16} />
              </a>
            </div>

            <div className="pt-3 border-t border-slate-200 text-xs text-slate-500">
              <div className="font-bold text-slate-700">Digital Library Sahibganj</div>
              <div className="mt-0.5">{portalInfo.address}</div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Mega Menu / Learning Resources Directory */}
      <div className="bg-slate-100/70 border-t border-slate-200 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {footerCategories.map((cat, cIdx) => (
            <div key={cIdx} className="mb-8 last:mb-0">
              <h4 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider mb-4 font-serif">
                {cat.title}
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {cat.sections.map((sec, sIdx) => (
                  <div key={sIdx}>
                    <h6 className="font-bold text-slate-800 text-xs mb-2">
                      {sec.subTitle}
                    </h6>
                    <ul className="space-y-1.5 text-xs">
                      {sec.links.map((lnk, lIdx) => (
                        <li key={lIdx}>
                          <button
                            onClick={() => handleNav('catalog')}
                            className="text-left border-0 bg-transparent cursor-pointer p-0 text-slate-500 hover:text-emerald-700 transition-colors"
                          >
                            {lnk}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Comprehensive Informational Text Blocks */}
      <div className="bg-[#f1f5f9] border-t border-slate-200 py-8 text-xs text-slate-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {footerTextSections.map((block, bIdx) => (
            <div key={bIdx}>
              <h5 className="font-bold text-slate-800 text-xs uppercase tracking-wide mb-1">
                {block.title}
              </h5>
              <p className="leading-relaxed text-slate-600 text-[11px] sm:text-xs">
                {block.content}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Bottom Legal & Copyright Bar */}
      <div className="bg-[#0f432b] text-white py-4 border-t border-white/10 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleNav('privacy')}
              className="text-slate-200 hover:text-white border-0 bg-transparent cursor-pointer p-0 transition-colors"
            >
              Privacy Policy
            </button>
            <span className="text-white/40">|</span>
            <button
              onClick={() => handleNav('terms')}
              className="text-slate-200 hover:text-white border-0 bg-transparent cursor-pointer p-0 transition-colors"
            >
              Terms of Use
            </button>
            <span className="text-white/40">|</span>
            <button
              onClick={() => handleNav('guidelines')}
              className="text-slate-200 hover:text-white border-0 bg-transparent cursor-pointer p-0 transition-colors"
            >
              Guidelines
            </button>
          </div>

          <div className="text-slate-300 text-center sm:text-right">
            © 2025 Sahibganj Digital Library • District Administration Sahibganj
          </div>
        </div>
      </div>
    </footer>
  );
}
