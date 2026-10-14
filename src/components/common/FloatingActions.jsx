import React from 'react';
import { Phone } from 'lucide-react';
import { FaWhatsapp, FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa';

export default function FloatingActions() {
  return (
    <aside 
      aria-label="Quick Contact and Social Links"
      className="fixed right-3 sm:right-4 top-3/4 -translate-y-1/2 z-40 flex flex-col items-center gap-2.5 sm:gap-3"
    >
      {/* 1. Direct Call Button */}
      <a
        href="tel:+916549291150"
        title="Call College Helpline: +91 6549-291150"
        className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#10B981] hover:bg-[#059669] text-white flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 active:scale-95 transition-all duration-200"
      >
        <Phone size={18} className="fill-current" />
      </a>

      {/* 2. WhatsApp Button */}
      <a
        href="https://wa.me/916549291150"
        target="_blank"
        rel="noopener noreferrer"
        title="Chat on WhatsApp"
        className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 active:scale-95 transition-all duration-200"
      >
        <FaWhatsapp size={22} />
      </a>

      {/* 3. Facebook Button */}
      <a
        href="https://facebook.com"
        target="_blank"
        rel="noopener noreferrer"
        title="Follow on Facebook"
        className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#1877F2] hover:bg-[#166FE5] text-white flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 active:scale-95 transition-all duration-200"
      >
        <FaFacebookF size={18} />
      </a>

      {/* 4. Instagram Button */}
      <a
        href="https://instagram.com"
        target="_blank"
        rel="noopener noreferrer"
        title="Follow on Instagram"
        className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 active:scale-95 transition-all duration-200"
      >
        <FaInstagram size={19} />
      </a>

      {/* 5. YouTube Button */}
      <a
        href="https://youtube.com"
        target="_blank"
        rel="noopener noreferrer"
        title="Watch on YouTube"
        className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#FF0000] hover:bg-[#CC0000] text-white flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 active:scale-95 transition-all duration-200"
      >
        <FaYoutube size={19} />
      </a>
    </aside>
  );
}
