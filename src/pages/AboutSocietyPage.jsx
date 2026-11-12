import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Landmark, GraduationCap, CheckCircle2,
  ShieldCheck, Sparkles, Users, Heart, ArrowRight,
  Building2, Monitor, School, HeartPulse, FileText, Hash, Calendar, MapPin
} from 'lucide-react';
import { FaQuoteLeft, FaHandPointRight } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

// Inlined society committee & upcoming projects (Pure English)
const upcomingSocialProjects = [
  {
    id: "orphanage",
    title: "Orphanage Support",
    desc: "Providing destitute and orphaned children with a safe living environment, compassionate care, and holistic education."
  },
  {
    id: "old-age-home",
    title: "Senior Citizens Care Home",
    desc: "Offering vulnerable senior citizens a dignified, secure, and medically supported haven with empathetic care."
  },
  {
    id: "gaushala",
    title: "Animal Welfare & Cow Shelter",
    desc: "Establishing modern shelters dedicated to the rescue, nutrition, medical treatment, and ethical care of cattle."
  }
];

const governingBody = [
  {
    name: "Akhilanand Prasad",
    designation: "President",
    role: "Eminent Educationist and Social Visionary"
  },
  {
    name: "Dhaneshwar Kumar Thakur",
    designation: "Secretary",
    role: "Social Reformer and Managing Trustee"
  },
  {
    name: "Dr. Kamlesh Thakur",
    designation: "Founder & Chief Patron",
    role: "Visionary Founder and Academic Director"
  }
];

export default function AboutSocietyPage() {
  const { lang } = useLanguage();

  const activeContent = {
    toggleLabel: "English",
    headerBadge: "Registered Society • Reg. No. 13 (2007–08)",
    headerTitle: "Manju Aryan Educational & Welfare Society",
    headerSubtitle: "A proud legacy dedicated to higher education, holistic healthcare, and public welfare",
    officialDetails: [
      { label: "Registered Name", value: "Manju Aryan Educational & Welfare Society" },
      { label: "Registration No.", value: "13" },
      { label: "Registration Year", value: "2007-08" },
      { label: "Jurisdiction", value: "Entire Jharkhand" }
    ],

    // Merged Continuous Narrative: About the Society & Legacy + Healthcare & Social Welfare
    mergedCardTitle: "About the Society & Legacy • Healthcare & Social Welfare",
    mergedCardSubtitle: "15+ YEARS OF DEDICATED SERVICE • HOLISTIC COMMUNITY CARE",
    mergedParagraphs: [
      "Manju Aryan Educational & Welfare Society (Registration No. 13, Registration Year: 2007–08) is a leading and reputed non-governmental organization (NGO) based in Bokaro, Jharkhand. For more than a decade and a half, our organization has been actively working with unwavering commitment across rural and urban regions of Bokaro and throughout Jharkhand for the expansion of higher education, skill development for rural youth, socio-economic empowerment of marginalized and underprivileged communities, and ensuring accessible, high-quality education for every stratum of society.",
      "The Society actively contributes not only to the realm of education, but also spearheads significant initiatives in environmental conservation, public health awareness, disease prevention, and community support for HIV/AIDS, Tuberculosis (TB), Cancer, Leprosy, and other critical ailments. In addition, numerous welfare projects are proposed—including orphanages, old-age homes, gaushalas (cow shelters), specialized healthcare centers, and educational institutions—which in the near future will be dedicated to serving the poor, helpless, backward, and marginalized sections with collective community cooperation.",
      "Our firm belief is that 'Education and Healthcare are the true foundations of lasting social transformation.' Guided by this vision and deep conviction, the Society is not confined to temporary social relief camps, but actively and self-reliantly operates and manages premier academic institutions and colleges in higher education and healthcare across Jharkhand."
    ],

    philosophyTag: "Our Core Philosophy & Strategic Vision",
    philosophyQuote: "Education and Healthcare are the true foundations of lasting social transformation.",
    philosophyDesc: "Guided by this conviction, the Society is not confined to temporary social relief camps, but actively and self-reliantly operates and manages premier academic institutions and colleges in higher education and healthcare.",

    institutionsSectionTitle: "Our Academic Institutions (Fully Managed & Operated by the Society)",
    institutionsSectionSubtitle: "Under the aegis of Manju Aryan Educational & Welfare Society, the following three premier academic wings are actively operated to deliver affordable, accessible, and high-quality education to shape the bright future of our youth:",

    institutions: [
      {
        id: "inter-college",
        number: "01",
        name: "Chhotanagpur Inter College",
        nameEn: "CHHOTANAGPUR INTER COLLEGE",
        badge: "Permanently JAC Recognized • JAC Code: CNIC-BK",
        image: "/CN-logo.png",
        icon: School,
        headerColor: "from-[#161F4C] to-[#25367D]",
        badgeBg: "bg-blue-100 text-[#161F4C]",
        leadership: "Principal: Dr. Kamlesh Thakur & Experienced Faculty",
        details: "Permanently recognized by the Jharkhand Academic Council (JAC) and the Government of Jharkhand, this premier institution builds a robust academic foundation for Intermediate students (+2 / Classes 11 & 12 in Arts, Science, and Commerce) across Dugda (Bokaro) and surrounding rural and semi-urban areas. Under the able guidance of Principal Dr. Kamlesh Thakur and experienced lecturers, students receive disciplined, ethical, and goal-oriented education.",
        highlights: [
          "Intermediate in Arts, Science & Commerce (I.A., I.Sc., I.Com.)",
          "Disciplined, value-based, and career-oriented academic environment",
          "Modern science laboratories, central library & board mentoring"
        ],
        link: "/institutions/chhotanagpur-inter-college",
        linkText: "Explore Chhotanagpur Inter College Portal"
      },
      {
        id: "degree-college",
        number: "02",
        name: "Maa Sumitra Thakur Degree College",
        nameEn: "MAA SUMITRA THAKUR DEGREE COLLEGE",
        badge: "JSOU Recognized Study Centre • Code: SCPA013",
        image: "/degree-clg.png",
        icon: GraduationCap,
        headerColor: "from-[#8e0604] to-[#B91C1C]",
        badgeBg: "bg-red-100 text-[#8e0604]",
        leadership: "Centre Head: Dr. Kamlesh Thakur",
        details: "A proud pillar in higher education, this college serves as an officially recognized Study Centre of Jharkhand State Open University (JSOU) (Study Centre Code: SCPA013). Under the dynamic leadership of Centre Head Dr. Kamlesh Thakur, undergraduate degree programs and advanced courses are successfully conducted, bringing world-class distance and formal higher education directly to local youth close to home.",
        highlights: [
          "Undergraduate Degree (B.A., B.Sc., B.Com.) & Higher Courses",
          "World-class distance & regular education accessible close to home",
          "Comprehensive university examination assistance & career counseling"
        ],
        link: "/degree-college",
        linkText: "Explore Degree College Portal"
      },
      {
        id: "pathshala",
        number: "03",
        name: "Maa Sumitra Ki Pathshala (Online Classes)",
        nameEn: "MAA SUMITRA KI PATHSHALA (Online Classes)",
        badge: "Digital Learning Wing • 'Education at Every Doorstep'",
        image: "/paathshala.jpeg",
        icon: Monitor,
        headerColor: "from-[#047857] to-[#059669]",
        badgeBg: "bg-emerald-100 text-[#047857]",
        leadership: "Society Academic & Digital Technology Team",
        details: "Embracing modern technology and the digital revolution, this unique digital learning wing of the Society reaches out to learners across remote rural and urban areas who face physical barriers to attending campus. Offering high-quality live online classes, recorded video lectures, and curated e-study materials, it fulfills our sacred mission of 'Education at Every Doorstep'.",
        highlights: [
          "High-quality live online interactive classes & video lectures",
          "Curated e-learning materials, study notes & revision packs",
          "Zero financial barrier: accessible for remote & rural learners"
        ],
        link: "/pathshala",
        linkText: "Explore Pathshala Portal"
      }
    ],

    leadershipSectionTitle: "Governing Body Committee",
    leadershipSectionSubtitle: "Guided by dedicated educationists, social reformers, and visionary trustees committed to community upliftment",
    upcomingProjectsTitle: "Proposed Social & Educational Initiatives",
    upcomingProjectsSubtitle: "Upcoming projects to be dedicated to the underprivileged, helpless, and backward sections with collective support:",
    ctaTitle: "Join Us in Building an Empowered Nation",
    ctaDesc: "Manju Aryan Educational & Welfare Society firmly believes that building a strong and self-reliant society is only possible through collective endeavor. If you wish to join hands in this sacred mission of education, healthcare, environmental protection, and social reform, we warmly welcome you."
  };

  return (
    <div className="space-y-0 bg-slate-50 min-h-screen">

      {/* 1. Page Header Banner */}
      <div className="bg-[#091122] text-white py-14 sm:py-20 px-4 border-b border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto space-y-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 text-amber-400 text-xs sm:text-sm font-bold uppercase tracking-wider border border-amber-500/30">
            <Landmark size={15} /> {activeContent.headerBadge}
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            {activeContent.headerTitle}
          </h1>
          <p className="text-slate-300 text-sm sm:text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            {activeContent.headerSubtitle}
          </p>

          {/* 4 Official Society Registration Info Cards */}
          <div className="max-w-6xl mx-auto pt-4 pb-2 px-2">
            <div className="bg-gradient-to-r from-amber-500/15 via-slate-900/95 to-amber-500/15 backdrop-blur-md border-2 border-amber-400/60 rounded-2xl p-4 sm:p-5 shadow-[0_0_35px_rgba(245,158,11,0.25)] ring-1 ring-amber-400/30">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 text-left">
                {activeContent.officialDetails.map((item, idx) => {
                  const icons = [FileText, Hash, Calendar, MapPin];
                  const IconComponent = icons[idx] || ShieldCheck;
                  const isHighlighted = idx === 0 || idx === 1;
                  return (
                    <div
                      key={idx}
                      className={`transition-all duration-200 rounded-xl p-3.5 sm:p-4 border-2 shadow-lg flex flex-col justify-between gap-2.5 min-h-[96px] sm:min-h-[112px]`}>
                      <div className="flex items-center gap-2">
                        <div className={`p-1.5 rounded-lg shrink-0 transition-transform ${
                          isHighlighted
                            ? 'bg-amber-400 text-slate-950 shadow-md ring-2 ring-amber-300/60 scale-105'
                            : 'bg-amber-400/20 border border-amber-400/40 text-amber-300'
                        }`}>
                          <IconComponent size={isHighlighted ? 18 : 16} className={isHighlighted ? 'text-slate-950 stroke-[2.5]' : 'text-amber-300'} />
                        </div>
                        <div className={`tracking-wide flex items-center gap-1.5 ${
                          isHighlighted
                            ? 'text-sm sm:text-[15px] font-black text-amber-200 drop-shadow-sm'
                            : 'text-xs sm:text-sm font-extrabold text-amber-300'
                        }`}>
                          <span className={isHighlighted ? 'text-amber-300 text-base font-black' : 'text-amber-400'}>•</span>
                          <span>{item.label} :</span>
                        </div>
                      </div>
                      <div className={`tracking-normal leading-snug pl-0.5 ${
                        idx === 0
                          ? 'text-base sm:text-lg lg:text-[19px] font-black text-white drop-shadow-sm'
                          : idx === 1
                            ? 'text-2xl sm:text-3xl font-black text-amber-300 tracking-wider drop-shadow-md'
                            : 'text-sm sm:text-base lg:text-[17px] font-black text-white'
                      }`}>
                        {item.value}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-xs text-slate-400 pt-2">
            <Link to="/" className="hover:text-amber-400 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-amber-400 font-semibold">About Society</span>
          </div>
        </div>
      </div>

      {/* 2. Main Narrative & Introduction Section */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">

        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl hover:shadow-2xl transition-all p-6 sm:p-10 lg:p-12 space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6 relative z-10">
            <div className="flex items-center gap-4">
              <div className="flex items-center -space-x-2 shrink-0">
                <div className="p-3 bg-[#030C1B] text-amber-400 rounded-2xl shadow-md border border-slate-800 z-10 ring-4 ring-white">
                  <Landmark size={24} />
                </div>
                <div className="p-3 bg-amber-500 text-[#030C1B] rounded-2xl shadow-md z-0 ring-4 ring-white">
                  <HeartPulse size={24} />
                </div>
              </div>
              <div>
                <h2 className="font-extrabold text-xl sm:text-2xl lg:text-3xl text-[#030C1B] tracking-tight">
                  {activeContent.mergedCardTitle}
                </h2>
                <p className="text-xs sm:text-sm text-amber-600 font-bold uppercase tracking-wider mt-0.5">
                  {activeContent.mergedCardSubtitle}
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold self-start md:self-auto border border-slate-200 shrink-0">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Reg. No. 13 (2007–08)</span>
            </div>
          </div>

          <div className="space-y-5 text-slate-700 text-sm sm:text-base leading-relaxed text-justify relative z-10">
            {activeContent.mergedParagraphs.map((paragraph, idx) => (
              <p key={idx} className="leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-slate-50 via-amber-50/40 to-slate-50 border border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-slate-700 relative z-10">
            <div className="flex items-center gap-2.5 text-center sm:text-left">
              <span className="p-1.5 rounded-full bg-emerald-500 text-white shrink-0 shadow-sm">
                <CheckCircle2 size={14} />
              </span>
              <span className="font-semibold text-slate-800">
                An exemplary registered society empowering communities through education, healthcare &amp; social welfare.
              </span>
            </div>
            <a
              href="#institutions"
              className="inline-flex items-center gap-1.5 font-bold text-[#8e0604] hover:text-[#B91C1C] transition-colors shrink-0"
            >
              <span>View Our Colleges</span>
              <ArrowRight size={14} />
            </a>
          </div>

        </div>

        {/* 3. Core Philosophy & Mandate Banner */}
        <div className="bg-gradient-to-r from-[#030C1B] via-[#0F172A] to-[#030C1B] text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden border border-slate-800">
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-bold uppercase tracking-widest border border-amber-500/30">
              <Sparkles size={14} /> {activeContent.philosophyTag}
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <FaQuoteLeft className="text-amber-400 text-2xl sm:text-3xl shrink-0 opacity-70" />
              <h3 className="text-xl sm:text-3xl font-extrabold italic text-amber-300 leading-snug">
                "{activeContent.philosophyQuote}"
              </h3>
            </div>

            <p className="text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed max-w-3xl mx-auto pt-2">
              {activeContent.philosophyDesc}
            </p>
          </div>
        </div>

        {/* 4. Academic Institutions Section (The 3 Wings) */}
        <div id="institutions" className="space-y-8 pt-4">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50 text-[#161F4C] border border-blue-200 text-xs font-bold uppercase tracking-wider">
              <Building2 size={14} /> Academic Network
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#030C1B] tracking-tight">
              {activeContent.institutionsSectionTitle}
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm md:text-base leading-relaxed">
              {activeContent.institutionsSectionSubtitle}
            </p>
          </div>

          {/* Cards for 3 Major Wings */}
          <div className="grid lg:grid-cols-3 gap-8">
            {activeContent.institutions.map((inst) => {
              const IconComponent = inst.icon;
              return (
                <div
                  key={inst.id}
                  className="bg-white rounded-3xl border border-slate-200 shadow-xl hover:shadow-2xl hover:border-slate-300 transition-all duration-300 flex flex-col justify-between overflow-hidden group"
                >
                  <div>
                    <div className={`p-5 sm:p-6 bg-gradient-to-r ${inst.headerColor} text-white text-center flex flex-col items-center justify-center gap-2.5 sm:gap-3 relative overflow-hidden shrink-0`}>
                      {inst.image ? (
                        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white p-1.5 flex items-center justify-center shadow-lg shadow-black/20 ring-4 ring-white/30 transition-transform duration-300 group-hover:scale-105 shrink-0">
                          <img
                            src={inst.image}
                            alt={inst.name}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      ) : (
                        <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center text-white ring-4 ring-white/20 shrink-0">
                          <IconComponent size={26} />
                        </div>
                      )}

                      <div className="min-h-[48px] sm:min-h-[54px] w-full text-center flex flex-col items-center justify-center">
                        <h3 className="font-bold text-lg sm:text-xl text-white leading-snug">
                          {inst.name}
                        </h3>
                        {inst.nameEn && (
                          <p className="text-[10px] font-semibold text-slate-200 uppercase tracking-wider mt-0.5">
                            {inst.nameEn}
                          </p>
                        )}
                      </div>

                      <div className="min-h-[32px] shrink-0 flex items-center justify-center">
                        <span className="inline-block text-[11px] font-bold px-3 py-1 rounded-full bg-white text-slate-900 shadow-sm leading-tight text-center">
                          {inst.badge}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 sm:p-7 space-y-4">
                      <div className={`min-h-[48px] sm:min-h-[52px] p-3 rounded-xl bg-gradient-to-r ${inst.headerColor} text-white text-base font-semibold text-center flex items-center justify-center shadow-md`}>
                        {inst.leadership}
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify font-sans">
                        {inst.details}
                      </p>

                      <div className="pt-2 border-t border-slate-100 space-y-2">
                        {inst.highlights.map((h, i) => (
                          <div key={i} className="flex items-start gap-2 text-sm text-slate-700">
                            <FaHandPointRight size={13} className="text-emerald-600 shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <Link
                      to={inst.link}
                      className="w-full py-3 px-4 rounded-xl bg-slate-100 hover:bg-[#030C1B] text-slate-800 hover:text-white font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 group-hover:bg-[#030C1B] group-hover:text-white cursor-pointer"
                    >
                      <span>{inst.linkText}</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </section>

      {/* 5. Governing Body Committee */}
      <section id="governing-body" className="py-16 sm:py-20 bg-slate-100/70 border-t border-slate-200 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/15 text-slate-900 text-xs font-bold uppercase tracking-wider border border-amber-500/30">
              <ShieldCheck size={14} className="text-amber-600" /> Executive Leadership &amp; Board
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#030C1B] tracking-tight">
              {activeContent.leadershipSectionTitle}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {activeContent.leadershipSectionSubtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-stretch">
            {governingBody?.map((member, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-7 sm:p-8 border border-slate-200 shadow-lg hover:shadow-xl hover:border-amber-400/50 transition-all flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#030C1B] text-amber-400 flex items-center justify-center shadow-md border border-slate-800 group-hover:scale-105 transition-transform">
                    <Users size={26} />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[15px] font-extrabold text-[#8e0604] uppercase tracking-wider block">
                      {member.designation}
                    </span>
                    <h3 className="font-bold text-2xl text-[#030C1B]">
                      {member.name}
                    </h3>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed">
                    <span className="font-bold text-[#030C1B] block mb-0.5">Role &amp; Mandate:</span>
                    {member.role}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-2">
            <Link
              to="/committee-members"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#030C1B] hover:bg-slate-800 text-amber-400 font-bold text-xs uppercase tracking-wider transition-all shadow-md group border border-amber-500/30"
            >
              <Users size={16} />
              <span>View Full Committee &amp; Governance Page</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

        </div>
      </section>

      {/* 6. Upcoming Social & Educational Welfare Projects */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider">
              <Heart size={14} className="text-emerald-600" /> Welfare Horizon
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#030C1B] tracking-tight">
              {activeContent.upcomingProjectsTitle}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
              {activeContent.upcomingProjectsSubtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {upcomingSocialProjects?.map((proj) => (
              <div key={proj.id} className="bg-slate-50 p-7 sm:p-8 rounded-3xl border border-slate-200 shadow-md space-y-4 hover:border-emerald-500/40 hover:shadow-lg transition-all">
                <div className="w-12 h-12 rounded-xl bg-[#030C1B] text-amber-400 flex items-center justify-center border border-slate-800 shadow-sm">
                  <Heart size={22} />
                </div>
                <h3 className="font-bold text-lg sm:text-xl text-[#030C1B]">{proj.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{proj.desc}</p>
                <div className="pt-2 flex items-center gap-1.5 text-xs text-emerald-700 font-semibold">
                  <CheckCircle2 size={15} /> Proposed Community Project
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. Join Us / CTA Section */}
      <section className="py-16 bg-[#091122] text-white border-t border-slate-800">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6">
          <div className="w-14 h-14 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto border border-amber-500/40 shadow-lg">
            <Users size={28} />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            {activeContent.ctaTitle}
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-3xl mx-auto">
            {activeContent.ctaDesc}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/support-us"
              className="bg-[#8e0604] hover:bg-[#b91c1c] text-white font-extrabold px-8 py-3.5 rounded-xl shadow-lg text-sm flex items-center gap-2 transition-all cursor-pointer"
            >
              <Heart size={18} className="fill-white" /> Support / Donate
            </Link>
            <Link
              to="/contact"
              className="bg-[#142137] hover:bg-[#1C2C48] text-white font-bold px-8 py-3.5 rounded-xl border border-slate-700 text-sm flex items-center gap-2 transition-all cursor-pointer"
            >
              <Landmark size={18} className="text-amber-400" /> Contact Society Office
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
