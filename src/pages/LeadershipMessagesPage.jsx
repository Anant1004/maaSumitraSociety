import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaUserTie, FaQuoteLeft, FaCheckCircle, FaChevronRight } from 'react-icons/fa';

// Inlined leadership messages in clean English (Google Translate handles Hindi dynamically)
const presidentMessage = {
  title: "President's Message",
  author: "Dr. Kamlesh Thakur",
  designation: "President",
  organization: "Manju Aryan Educational & Welfare Society",
  salutation: "Dear Students, Parents, and Esteemed Members of the Community,",
  greetings: "Greetings.",
  paragraphs: [
    "It gives me immense pleasure and a deep sense of pride to connect with you as the President of the Manju Aryan Educational & Welfare Society. Our society was founded with a noble vision to empower every section of the community and contribute meaningfully to building a progressive nation.",
    "We firmly believe that the foundation of a prosperous society rests upon a strong, accessible, and inclusive educational system. Guided by this core philosophy, our Society is constantly striving for academic and social excellence. Our initiatives do not just focus on formal education; we are deeply committed to instilling strong moral values, discipline, and leadership qualities in our youth to prepare them as responsible future citizens.",
    "This transformative journey would not have been possible without the unwavering support of our mentors, dedicated faculty, management members, and well-wishers. I extend my heartfelt gratitude to everyone and assure you that our society will remain steadfast on this sacred path of education and social welfare.",
    "Let us all join hands to keep the flame of knowledge burning bright."
  ],
  motto: "Empowered Education, Prosperous Nation.",
  valediction: "Wishing you all a bright and successful future ahead.",
  image: "/profileHero1.jpg"
};

const secretaryMessage = {
  title: "Secretary's Message",
  author: "Dhaneshwar Kumar Thakur",
  designation: "Secretary",
  organization: "Manju Aryan Educational & Welfare Society",
  salutation: "Dear Friends, Well-wishers, and Respected Members of the Society,",
  greetings: "Greetings.",
  paragraphs: [
    "It is a matter of immense pride and privilege for me to connect with you as the Secretary of the Manju Aryan Educational & Welfare Society. The core mission of our society is to provide quality education, accessible healthcare, and means of self-reliance to every section of society, especially the underprivileged and needy families.",
    "We firmly believe that education is not just about learning letters, but the most powerful medium for character building and driving positive social change. Guided by this vision, through our comprehensive educational programs and community initiatives, we are empowering the youth with quality education and skill development, preparing them for future challenges. Our Society is deeply committed to fostering an inclusive learning environment that ensures the holistic development of our students.",
    "This journey would not have been possible without the selfless support and dedication of our board members, faculty, volunteers, and donors. Your trust is our greatest strength. We stand fully committed to expanding our horizons and realizing this grand educational and social vision.",
    "Let us join hands to build an inclusive and prosperous society where every individual has an equal opportunity to thrive."
  ],
  motto: "Empowered Education, Prosperous Society.",
  valediction: "With warm regards and best wishes,",
  image: "/assets/aboutRight.jpeg"
};

export default function LeadershipMessagesPage() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <div className="bg-slate-50 min-h-screen text-[#111827]">
      
      {/* Page Header Banner */}
      <div className="bg-gradient-to-r from-navy-950 via-[#0F172A] to-navy-950 text-white py-16 sm:py-20 px-4 border-b border-navy-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto space-y-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-500/20 text-gold-400 text-xs font-bold uppercase tracking-widest border border-gold-500/30">
            <FaUserTie /> <span>Executive Governance</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Leadership Messages
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed font-sans">
            Complete official addresses and vision statements from the President and Secretary of Manju Aryan Educational &amp; Welfare Society.
          </p>
          <div className="flex items-center justify-center gap-2 text-xs text-slate-400 pt-2">
            <Link to="/" className="hover:text-gold-400">Home</Link>
            <FaChevronRight className="text-[10px]" />
            <span className="text-gold-400 font-semibold">Leadership Messages</span>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-full mx-auto px-4 sm:px-8 lg:px-16 py-12 md:py-16 space-y-16">

        {/* SECTION 1: PRESIDENT'S MESSAGE */}
        <section id="president-message" className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-xl relative overflow-hidden space-y-8">
          <div className="border-b border-slate-200 pb-4">
            <span className="text-xs font-bold text-gold-600 uppercase tracking-widest block">Executive Address #1</span>
            <h2 className="font-extrabold text-2xl sm:text-4xl text-navy-950 mt-1">
              {presidentMessage.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* President Profile */}
            <div className="lg:col-span-4 p-6 rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white shadow-xl space-y-6">
              <div className="relative mx-auto w-full h-80 rounded-2xl overflow-hidden border-4 border-[#F59E0B] shadow-lg">
                <img
                  src={presidentMessage.image}
                  alt={presidentMessage.author}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center space-y-1.5">
                <span className="inline-block px-3 py-0.5 rounded-full text-[10px] font-extrabold bg-[#F59E0B] text-navy-950 uppercase tracking-wider">
                  {presidentMessage.designation}
                </span>
                <h3 className="font-extrabold text-xl text-white">
                  {presidentMessage.author}
                </h3>
                <p className="text-[11px] text-gold-400 font-semibold uppercase">
                  {presidentMessage.organization}
                </p>
                <p className="text-[11px] text-slate-300 font-sans pt-0.5">
                  Eminent Educationist &amp; Social Visionary
                </p>
              </div>
              <div className="p-3 rounded-xl bg-white/10 text-center text-xs text-white italic">
                "{presidentMessage.motto}"
              </div>
            </div>

            {/* Message Body */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-start space-x-3 border-b border-slate-100 pb-3">
                <div className="w-10 h-10 rounded-xl bg-gold-500/20 text-[#D97706] flex items-center justify-center text-lg shrink-0">
                  <FaQuoteLeft />
                </div>
                <div>
                  <h4 className="font-bold text-base text-navy-950">
                    {presidentMessage.salutation}
                  </h4>
                  <span className="text-[11px] text-slate-500 font-medium">
                    {presidentMessage.greetings}
                  </span>
                </div>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans font-normal text-justify">
                {presidentMessage.paragraphs.map((para, idx) => (
                  <p key={idx} className="leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>

              <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-6">
                <div>
                  <p className="text-xs text-slate-500 italic">
                    {presidentMessage.valediction}
                  </p>
                  <p className="font-bold text-base text-navy-950 mt-0.5">
                    [{presidentMessage.author}]
                  </p>
                  <p className="text-xs text-gold-600 font-semibold">
                    {presidentMessage.designation}, Manju Aryan Educational &amp; Welfare Society
                  </p>
                </div>
                <div className="inline-flex items-center space-x-2 text-xs font-bold text-emerald-700 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-200">
                  <FaCheckCircle className="text-emerald-600" />
                  <span>Verified President Address</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: SECRETARY'S MESSAGE */}
        <section id="secretary-message" className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-xl relative overflow-hidden space-y-8">
          <div className="border-b border-slate-200 pb-4">
            <span className="text-xs font-bold text-gold-600 uppercase tracking-widest block">Executive Address #2</span>
            <h2 className="font-extrabold text-2xl sm:text-4xl text-navy-950 mt-1">
              {secretaryMessage.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Secretary Profile */}
            <div className="lg:col-span-4 p-6 rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white shadow-xl space-y-6">
              <div className="relative mx-auto w-full h-80 rounded-2xl overflow-hidden border-4 border-[#F59E0B] shadow-lg">
                <img
                  src={secretaryMessage.image}
                  alt={secretaryMessage.author}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center space-y-1.5">
                <span className="inline-block px-3 py-0.5 rounded-full text-[10px] font-extrabold bg-[#F59E0B] text-navy-950 uppercase tracking-wider">
                  {secretaryMessage.designation}
                </span>
                <h3 className="font-extrabold text-xl text-white">
                  {secretaryMessage.author}
                </h3>
                <p className="text-[11px] text-gold-400 font-semibold uppercase">
                  {secretaryMessage.organization}
                </p>
                <p className="text-[11px] text-slate-300 font-sans pt-0.5">
                  Social Reformer &amp; Managing Trustee
                </p>
              </div>
              <div className="p-3 rounded-xl bg-white/10 text-center text-xs text-white italic">
                "{secretaryMessage.motto}"
              </div>
            </div>

            {/* Message Body */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-start space-x-3 border-b border-slate-100 pb-3">
                <div className="w-10 h-10 rounded-xl bg-gold-500/20 text-[#D97706] flex items-center justify-center text-lg shrink-0">
                  <FaQuoteLeft />
                </div>
                <div>
                  <h4 className="font-bold text-base text-navy-950">
                    {secretaryMessage.salutation}
                  </h4>
                  <span className="text-[11px] text-slate-500 font-medium">
                    {secretaryMessage.greetings}
                  </span>
                </div>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans font-normal text-justify">
                {secretaryMessage.paragraphs.map((para, idx) => (
                  <p key={idx} className="leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>

              <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-6">
                <div>
                  <p className="text-xs text-slate-500 italic">
                    {secretaryMessage.valediction}
                  </p>
                  <p className="font-bold text-base text-navy-950 mt-0.5">
                    [{secretaryMessage.author}]
                  </p>
                  <p className="text-xs text-gold-600 font-semibold">
                    {secretaryMessage.designation}, Manju Aryan Educational &amp; Welfare Society
                  </p>
                </div>
                <div className="inline-flex items-center space-x-2 text-xs font-bold text-emerald-700 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-200">
                  <FaCheckCircle className="text-emerald-600" />
                  <span>Verified Secretary Address</span>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
