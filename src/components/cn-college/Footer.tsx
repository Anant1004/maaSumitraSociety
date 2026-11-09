import { CollegeLink as Link } from "./CollegeContext";
import { Phone, Mail, MapPin, ChevronUp } from "lucide-react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";

const quickLinks = [
  { label: "About Us", path: "/about" },
  { label: "Courses", path: "/courses" },
  { label: "Admission", path: "/admission" },
  { label: "Academics", path: "/academics" },
  { label: "Facilities", path: "/facilities" },
  { label: "Management", path: "/management" },
];

const usefulLinks = [
  { label: "Student Login", path: "/students" },
  { label: "Results", path: "/students#results" },
  { label: "Scholarships", path: "/students#scholarships" },
  { label: "Anti-Ragging", path: "/students#anti-ragging" },
  { label: "Gallery", path: "/gallery" },
  { label: "Contact Us", path: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground border-t border-primary-light/20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/CN-logoo.png" alt="CN Inter College Logo" className="w-12 h-12 object-contain" />
              <div>
                <div className="font-bold text-lg">CHHOTANAGPUR INTER COLLEGE</div>
                <div className="text-xs opacity-70 tracking-wider">DUGDA (BOKARO)</div>
              </div>
            </div>
            <p className="text-sm opacity-80 mb-4 leading-relaxed">
              A NAAC 'A+' accredited institution with world-class education for excellence. Established &amp; Managed by Manju Aryan Educational and Welfare Society.
            </p>
            <div className="flex items-center gap-1 px-3 py-1.5 bg-accent/20 rounded border border-accent/30 text-xs font-semibold text-accent inline-block">
              NAAC 'A+' Accredited • JAC Code: 25014
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-base mb-4 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-10 after:h-0.5 after:bg-accent">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map(l => (
                <li key={l.label}><Link to={l.path} className="text-sm opacity-80 hover:opacity-100 hover:text-accent transition-colors">{l.label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Useful Links */}
          <div>
            <h4 className="font-semibold text-base mb-4 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-10 after:h-0.5 after:bg-accent">Useful Links</h4>
            <ul className="space-y-2">
              {usefulLinks.map(l => (
                <li key={l.label}><Link to={l.path} className="text-sm opacity-80 hover:opacity-100 hover:text-accent transition-colors">{l.label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-base mb-4 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-10 after:h-0.5 after:bg-accent">Contact Us</h4>
            <div className="space-y-3 text-sm opacity-80">
              <p className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 shrink-0" /> Dugda, Bokaro (Jharkhand) - 828404</p>
              <p className="flex items-center gap-2"><Phone className="w-4 h-4 shrink-0" /> +91 6549-291150</p>
              <p className="flex items-center gap-2"><Mail className="w-4 h-4 shrink-0" /> cnintercollege13@gmail.com</p>
            </div>
            <div className="flex items-center gap-3 mt-5">
              {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube].map((Icon, i) => (
                <a key={i} href="#" onClick={(e) => e.preventDefault()} className="w-8 h-8 rounded-full bg-primary-light flex items-center justify-center hover:bg-accent transition-colors">
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-primary-light/30 py-4">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between text-xs opacity-70 gap-2">
          <p>© 2026 CHHOTANAGPUR INTER COLLEGE • Established &amp; Managed by Manju Aryan Educational &amp; Welfare Society</p>
          <div className="flex items-center gap-6">
            <p>Affiliated to JAC, Ranchi</p>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="bg-accent text-accent-foreground p-2 rounded-full hover:bg-accent-dark transition-all transform hover:scale-110 shadow-lg cursor-pointer"
              aria-label="Scroll to top"
            >
              <ChevronUp className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
