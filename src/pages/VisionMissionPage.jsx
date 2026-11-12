import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  FaBullseye, FaEye, FaGraduationCap, FaSchool, FaLaptopCode,
  FaHeartbeat, FaHospitalUser, FaFemale, FaRunning, FaMusic,
  FaComments, FaUserNurse, FaUniversity, FaChild, FaHome,
  FaPaw, FaHandsHelping, FaArrowRight, FaChevronRight,
  FaShieldAlt, FaBookOpen, FaCheckCircle
} from 'react-icons/fa';

export default function VisionMissionPage() {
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

  const activeContent = {
    toggleLabel: "English",
    headerBadge: "Institutional Charter • Manju Aryan Society",
    headerTitle: "Our Vision & Mission",
    headerSubtitle: "A strategic roadmap dedicated to higher education, public healthcare, and holistic social welfare across Jharkhand",

    // Hero Overview Card (Merged Vision & Mission)
    heroCardTitle: "Our Vision & Mission",
    heroCardSubtitle: "COMPREHENSIVE SOCIAL, EDUCATIONAL & HEALTHCARE MANDATE",
    heroIntro: "Our primary objective is to deliver quality and higher education to the underserved regions of Jharkhand where access to resources remains scarce. We do not confine education merely to basic literacy; our mission is to empower young people to become self-reliant, skilled, and socially responsible citizens. Simultaneously, extending compassionate care and service to the underprivileged, elderly individuals in need, orphaned children, and abandoned animals is our ultimate noble objective.",
    philosophyQuote: "Education and Healthcare are the true foundations of lasting social transformation.",

    // 1. Educational Initiatives
    eduSectionTitle: "1. Educational Initiatives",
    eduSectionSubtitle: "To ensure equal opportunities in higher education for students from rural and economically weaker backgrounds, the Society currently establishes and successfully operates the following premier educational institutions:",
    currentInstitutions: [
      {
        name: "Chhotanagpur Inter College",
        badge: "Permanently JAC Recognized • Dugda, Bokaro",
        icon: FaSchool,
        desc: "Providing a robust, disciplined, and goal-oriented academic foundation at the Intermediate (+2 / Classes 11 & 12 in Arts, Science, and Commerce) level for rural and urban youth.",
        link: "/institutions/chhotanagpur-inter-college",
        linkText: "Explore Inter College Portal"
      },
      {
        name: "Maa Sumitra Thakur Degree College",
        badge: "Authorized JSOU Study Centre (SCPA013)",
        icon: FaGraduationCap,
        desc: "Delivering high-quality undergraduate degree education to local students close to home, opening up rewarding employment and professional career opportunities.",
        link: "/degree-college",
        linkText: "Explore Degree College Portal"
      },
      {
        name: "Maa Sumitra Ki Pathshala (Digital Classes)",
        badge: "Digital Learning Wing • Education at Every Doorstep",
        icon: FaLaptopCode,
        desc: "Keeping pace with the digital era, the Society operates this specialized digital learning wing, providing children from remote and rural areas with cutting-edge online lectures and curated study materials.",
        link: "/pathshala",
        linkText: "Explore Pathshala Portal"
      }
    ],

    // 2. Healthcare Programs
    healthSectionTitle: "2. Healthcare Programs & Campaigns against Critical Diseases",
    healthSectionSubtitle: "The Society treats public healthcare with utmost seriousness, actively working to protect society from life-threatening diseases and support afflicted individuals:",
    healthInitiatives: [
      {
        title: "Control of HIV/AIDS, TB, Cancer, Leprosy & Critical Ailments",
        badge: "Critical Disease Control",
        icon: FaHeartbeat,
        desc: "Spreading widespread public awareness regarding HIV/AIDS, Tuberculosis (TB), Cancer, Leprosy, and other chronic ailments, ensuring timely diagnostic screenings, expert medical counseling, and financial assistance."
      },
      {
        title: "Medical Assistance & Health Camps for Impoverished Families",
        badge: "Medical Assistance Camps",
        icon: FaHospitalUser,
        desc: "Organizing routine free health checkup camps, distributing essential medications, and facilitating medical treatment support for underprivileged and rural families."
      }
    ],

    // 3. Women Empowerment
    womenSectionTitle: "3. Women Empowerment",
    womenSectionSubtitle: "Fostering Self-Reliance, Economic Independence & Dignity",
    womenDesc: "Enabling women to become self-reliant and economically empowered is one of the Society's foremost priorities. We conduct dedicated skill development programs, entrepreneurship workshops, and rights awareness sessions for women across rural and urban Jharkhand, empowering them to lead dignified and independent lives in society.",

    // 4. Sports & Cultural Activities
    sportsSectionTitle: "4. Sports & Cultural Activities",
    sportsSectionSubtitle: "To nurture youth talent and foster holistic mental and physical development, the Society regularly organizes various competitive and cultural events:",
    sportsActivities: [
      {
        title: "Sports Tournaments & Competitions",
        badge: "Physical Fitness & Sportsmanship",
        icon: FaRunning,
        desc: "Promoting athletic spirit, physical fitness, and providing rural sporting talents with an organized platform to excel at district and state levels."
      },
      {
        title: "Music, Dance & Traditional Arts",
        badge: "Cultural Preservation",
        icon: FaMusic,
        desc: "Organizing cultural festivals to preserve, nurture, and promote Jharkhand's rich folk music, dance traditions, and indigenous cultural heritage among youth."
      },
      {
        title: "Seminars, Debates & Youth Leadership",
        badge: "Intellectual & Leadership Growth",
        icon: FaComments,
        desc: "Hosting intellectual forums and debates on burning socio-economic issues, environmental sustainability, and nation-building to cultivate leadership and oratorical skills."
      }
    ],

    seminarSpotlight: {
      badge: "Organized Educational Seminar • Seminar Spotlight",
      title: "Seminar on Child Labour & Importance of Education",
      definitionTitle: "What is a Seminar?",
      definitionText: "A seminar is a structured educational session where people gather to learn and discuss a specific topic. Its purpose is to provide information and training, where participants engage in the discussion of an academic subject for the aim of gaining a better insight into the subject.",
      eventText: "A dedicated educational seminar was organized by Manju Aryan Educational & Welfare Society on the critical topic of 'Child Labour and Importance of Education'. 18 villagers and youth actively participated to improve their understanding, practical skills, and knowledge within their curriculum.",
      topicTag: "Topic: Child Labour & Education",
      participantsTag: "18+ Village Participants",
      organizerTag: "Organized by MAEWS",
      image: "/assets/seminar.png"
    },

    // Future Vision & Upcoming Educational Projects
    futureEduTitle: "Our Future Vision & Upcoming Educational Projects",
    futureEduSubtitle: "To provide underprivileged and meritorious students with equitable opportunities in medical and technical education, Manju Aryan Society is actively working to establish the following world-class institutions:",
    upcomingInstitutions: [
      {
        title: "B.Sc. Nursing College",
        badge: "Healthcare & Women Empowerment",
        icon: FaUserNurse,
        desc: "Establishing a state-of-the-art nursing college to offer aspiring youth and young women bright career prospects in professional healthcare."
      },
      {
        title: "ANM / GNM Institute",
        badge: "Rural Healthcare Mandate",
        icon: FaHospitalUser,
        desc: "Preparing a highly trained, compassionate nursing workforce to reinforce primary healthcare services across rural and semi-urban Jharkhand."
      },
      {
        title: "Paramedical College (Allied Medical Sciences)",
        badge: "Allied Medical Sciences",
        icon: FaGraduationCap,
        desc: "Introducing career-oriented diploma and degree courses for Lab Technicians, X-ray Technicians, and allied medical support staff to broaden employment in healthcare."
      },
      {
        title: "Establishment of an Autonomous University",
        badge: "Academic Mandate",
        icon: FaUniversity,
        desc: "The ultimate vision of the Society is to establish an autonomous university delivering affordable, high-quality higher education, advanced degrees, and research opportunities under one roof for rural and remote students."
      }
    ],

    // Upcoming Social Projects
    futureSocialTitle: "Upcoming Social Projects",
    futureSocialSubtitle: "Manju Aryan Educational & Welfare Society extends its commitment far beyond education to support every vulnerable stratum of society through the following long-term initiatives:",
    upcomingSocialProjects: [
      {
        title: "Orphanage",
        badge: "Child Care & Protection",
        icon: FaChild,
        desc: "Providing abandoned and orphaned children with a secure, loving environment, nutritional care, and high-quality education to build an empowered future."
      },
      {
        title: "Old Age Home",
        badge: "Senior Citizen Welfare",
        icon: FaHome,
        desc: "Offering destitute elderly individuals a dignified, safe, and caring living home equipped with medical facilities and emotional companionship."
      },
      {
        title: "Animal Welfare & Cow Shelter",
        badge: "Animal Welfare & Care",
        icon: FaPaw,
        desc: "Establishing a modern cow shelter dedicated to the rescue, nourishment, shelter, and continuous veterinary care of abandoned, sick, and injured cows."
      }
    ],

    // Join Us
    joinTitle: "Join Us",
    joinDesc: "Manju Aryan Educational & Welfare Society firmly believes that building a strong and compassionate society is only possible through collective endeavor. If you wish to join hands in this noble mission of education, healthcare, environmental protection, women empowerment, and social welfare, we warmly welcome you.",
    joinCta: "Support Us / Donate"
  };

  return (
    <div className="bg-slate-50 min-h-screen text-[#111827]">

      {/* 1. Page Header Banner */}
      <div className="bg-[#091122] text-white py-14 sm:py-20 px-4 border-b border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto space-y-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 text-amber-400 text-xs sm:text-sm font-bold uppercase tracking-wider border border-amber-500/30">
            <FaBullseye /> <span>{activeContent.headerBadge}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            {activeContent.headerTitle}
          </h1>
          <p className="text-slate-300 text-sm sm:text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            {activeContent.headerSubtitle}
          </p>
          <div className="flex items-center justify-center gap-2 text-xs text-slate-400 pt-2">
            <Link to="/" className="hover:text-amber-400 transition-colors">Home</Link>
            <FaChevronRight className="text-[10px]" />
            <span className="text-amber-400 font-semibold">Vision &amp; Mission</span>
          </div>
        </div>
      </div>

      {/* Main Content Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-16">

        {/* 3. MERGED VISION & MISSION HERO CARD */}
        <section id="vision-mission" className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-slate-200/90 shadow-xl hover:shadow-2xl transition-all space-y-8 relative overflow-hidden">
          <div id="vision" className="relative -top-28" />
          <div id="mission" className="relative -top-28" />

          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6 relative z-10">
            <div className="flex items-center gap-4">
              <div className="flex items-center -space-x-2 shrink-0">
                <div className="p-3 bg-[#1E40AF] text-white rounded-2xl shadow-md border border-blue-900 z-10 ring-4 ring-white text-xl">
                  <FaEye />
                </div>
                <div className="p-3 bg-red-600 text-white rounded-2xl shadow-md z-0 ring-4 ring-white text-xl">
                  <FaBullseye />
                </div>
              </div>
              <div>
                <h2 className="font-extrabold text-xl sm:text-2xl lg:text-3xl text-navy-950 tracking-tight">
                  {activeContent.heroCardTitle}
                </h2>
                <p className="text-xs sm:text-sm text-amber-600 font-bold uppercase tracking-wider mt-0.5">
                  {activeContent.heroCardSubtitle}
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold self-start md:self-auto border border-slate-200 shrink-0">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Reg. No. 13 (2007–08)</span>
            </div>
          </div>

          {/* Unified Text Flow */}
          <div className="space-y-4 text-slate-700 text-base sm:text-lg leading-relaxed text-justify relative z-10">
            <p>
              {activeContent.heroIntro}
            </p>
          </div>

          {/* Philosophy Banner Quote */}
          <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-navy-950 via-[#0F172A] to-navy-950 text-white flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10 shadow-lg">
            <div className="flex items-center gap-3 text-center sm:text-left">
              <span className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 shrink-0">
                <FaShieldAlt className="text-xl" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-widest text-amber-400 font-bold">Core Conviction</p>
                <p className="text-base sm:text-lg font-bold italic text-slate-100">
                  "{activeContent.philosophyQuote}"
                </p>
              </div>
            </div>
            <a
              href="#educational-initiatives"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-navy-950 text-xs font-bold uppercase tracking-wider transition-colors shrink-0"
            >
              <span>View Initiatives</span>
              <FaArrowRight />
            </a>
          </div>

        </section>

        {/* 4. Educational Initiatives */}
        <section id="educational-initiatives" className="space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#161F4C] uppercase tracking-wider bg-blue-50 px-3.5 py-1.5 rounded-xl border border-blue-200/60 w-fit">
              <FaBookOpen />
              <span>Active Institutions</span>
            </div>
            <h2 className="font-extrabold text-2xl sm:text-3xl text-navy-950 tracking-tight">
              {activeContent.eduSectionTitle}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-4xl">
              {activeContent.eduSectionSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {activeContent.currentInstitutions.map((inst, idx) => {
              const IconComp = inst.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-md hover:shadow-xl transition-all flex flex-col justify-between space-y-4 group hover:border-blue-300"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-[#161F4C] text-amber-400 flex items-center justify-center text-xl shadow-md group-hover:scale-105 transition-transform">
                        <IconComp />
                      </div>
                      <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-blue-50 text-blue-800 border border-blue-200 uppercase">
                        {inst.badge}
                      </span>
                    </div>
                    <h3 className="font-bold text-xl text-navy-950">
                      {inst.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify">
                      {inst.desc}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100">
                    <Link
                      to={inst.link}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8e0604] hover:text-[#B91C1C] transition-colors"
                    >
                      <span>{inst.linkText}</span>
                      <FaArrowRight className="text-[10px]" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 5. Healthcare Programs */}
        <section id="healthcare-programs" className="space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold text-amber-900 uppercase tracking-wider bg-amber-50 px-3.5 py-1.5 rounded-xl border border-amber-200/60 w-fit">
              <FaHeartbeat className="text-amber-600" />
              <span>Public Health Mission</span>
            </div>
            <h2 className="font-extrabold text-2xl sm:text-3xl text-navy-950 tracking-tight">
              {activeContent.healthSectionTitle}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-4xl">
              {activeContent.healthSectionSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {activeContent.healthInitiatives.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-md hover:shadow-xl transition-all space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-amber-500 text-navy-950 flex items-center justify-center text-xl shadow-md">
                        <IconComp />
                      </div>
                      <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 uppercase">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="font-bold text-lg sm:text-xl text-navy-950">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed text-justify">
                      {item.desc}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs text-emerald-700 font-semibold">
                    <FaCheckCircle className="text-xs" />
                    <span>Active Community Outreach</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 6. Women Empowerment */}
        <section id="women-empowerment" className="bg-gradient-to-br from-pink-50 via-white to-amber-50/50 rounded-3xl p-6 sm:p-10 lg:p-12 border border-pink-200/80 shadow-md space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-pink-600 text-white flex items-center justify-center text-2xl shadow-md shrink-0">
              <FaFemale />
            </div>
            <div>
              <span className="text-xs font-bold text-pink-700 uppercase tracking-widest block">
                {activeContent.womenSectionSubtitle}
              </span>
              <h2 className="font-extrabold text-2xl sm:text-3xl text-navy-950 tracking-tight">
                {activeContent.womenSectionTitle}
              </h2>
            </div>
          </div>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed text-justify pt-1">
            {activeContent.womenDesc}
          </p>
        </section>

        {/* 7. Sports & Cultural Activities */}
        <section id="sports-culture" className="space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold text-emerald-900 uppercase tracking-wider bg-emerald-50 px-3.5 py-1.5 rounded-xl border border-emerald-200/60 w-fit">
              <FaRunning className="text-emerald-600" />
              <span>Holistic Youth Development</span>
            </div>
            <h2 className="font-extrabold text-2xl sm:text-3xl text-navy-950 tracking-tight">
              {activeContent.sportsSectionTitle}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-4xl">
              {activeContent.sportsSectionSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {activeContent.sportsActivities.map((act, idx) => {
              const IconComp = act.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-md hover:shadow-xl transition-all space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-2xl bg-emerald-700 text-white flex items-center justify-center text-lg shadow-md">
                        <IconComp />
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 uppercase">
                        {act.badge}
                      </span>
                    </div>
                    <h3 className="font-bold text-lg text-navy-950">
                      {act.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify">
                      {act.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Featured Seminar Spotlight Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200/90 shadow-xl overflow-hidden relative group hover:shadow-2xl transition-all">
            <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="grid md:grid-cols-12 gap-8 items-center relative z-10">
              <div className="md:col-span-5 relative">
                <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200/90 bg-slate-100 aspect-[4/3] group-hover:scale-[1.02] transition-transform duration-500">
                  <img
                    src={activeContent.seminarSpotlight.image}
                    alt={activeContent.seminarSpotlight.title}
                    className="w-full h-full object-cover"
                    onError={(e) => { e.target.src = "/assets/SEMINAR.jpeg"; }}
                  />
                </div>
                <div className="absolute top-3 left-3 bg-[#030C1B]/90 text-amber-400 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider backdrop-blur-sm border border-amber-500/30">
                  Live Seminar Glimpse
                </div>
              </div>

              <div className="md:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold uppercase tracking-wider border border-amber-200">
                  <FaComments className="text-amber-600" />
                  <span>{activeContent.seminarSpotlight.badge}</span>
                </div>

                <h3 className="font-extrabold text-xl sm:text-2xl text-navy-950 tracking-tight">
                  {activeContent.seminarSpotlight.title}
                </h3>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {activeContent.seminarSpotlight.definitionTitle}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                    "{activeContent.seminarSpotlight.definitionText}"
                  </p>
                </div>

                <p className="text-slate-700 text-sm sm:text-base leading-relaxed text-justify">
                  {activeContent.seminarSpotlight.eventText}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-2.5 text-xs font-semibold">
                  <span className="flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-900 rounded-lg border border-amber-200">
                    <FaCheckCircle className="text-amber-700 text-xs" />
                    {activeContent.seminarSpotlight.topicTag}
                  </span>
                  <span className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-800 rounded-lg border border-emerald-200">
                    <FaCheckCircle className="text-emerald-600 text-xs" />
                    {activeContent.seminarSpotlight.participantsTag}
                  </span>
                  <span className="flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-800 rounded-lg border border-blue-200">
                    <FaShieldAlt className="text-blue-600 text-xs" />
                    {activeContent.seminarSpotlight.organizerTag}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Upcoming Educational Projects */}
        <section id="future-educational-projects" className="space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#161F4C] uppercase tracking-wider bg-blue-50 px-3.5 py-1.5 rounded-xl border border-blue-200/60 w-fit">
              <FaGraduationCap />
              <span>Future Academic Roadmap</span>
            </div>
            <h2 className="font-extrabold text-2xl sm:text-3xl text-navy-950 tracking-tight">
              {activeContent.futureEduTitle}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-4xl">
              {activeContent.futureEduSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {activeContent.upcomingInstitutions.map((goal, idx) => {
              const IconComp = goal.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-md hover:shadow-xl transition-all space-y-3 flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-navy-950 text-amber-400 flex items-center justify-center text-xl shadow-md group-hover:scale-105 transition-transform">
                        <IconComp />
                      </div>
                      <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-blue-50 text-blue-800 border border-blue-200 uppercase">
                        {goal.badge}
                      </span>
                    </div>
                    <h3 className="font-bold text-lg sm:text-xl text-navy-950">
                      {goal.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify">
                      {goal.desc}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs text-amber-700 font-semibold">
                    <FaCheckCircle className="text-xs" />
                    <span>Proposed Mandate • In Development</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 9. Upcoming Social Projects */}
        <section id="social-projects" className="space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold text-amber-900 uppercase tracking-wider bg-amber-50 px-3.5 py-1.5 rounded-xl border border-amber-200/60 w-fit">
              <FaHandsHelping className="text-amber-600" />
              <span>Community Welfare</span>
            </div>
            <h2 className="font-extrabold text-2xl sm:text-3xl text-navy-950 tracking-tight">
              {activeContent.futureSocialTitle}
            </h2>
            <p className="text-slate-600 text-base sm:text-base leading-relaxed max-w-4xl">
              {activeContent.futureSocialSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {activeContent.upcomingSocialProjects.map((proj, idx) => {
              const IconComp = proj.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-md hover:shadow-xl transition-all space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-amber-500 text-navy-950 flex items-center justify-center text-xl shadow-md">
                        <IconComp />
                      </div>
                      <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 uppercase">
                        {proj.badge}
                      </span>
                    </div>
                    <h3 className="font-bold text-xl text-navy-950">
                      {proj.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed text-justify">
                      {proj.desc}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs text-amber-800 font-semibold">
                    <FaCheckCircle className="text-amber-600 text-xs" />
                    <span>Active Project Mandate</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 10. Join Us */}
        <section id="join-us" className="bg-gradient-to-r from-navy-950 via-[#0F172A] to-navy-950 text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden border border-slate-800">
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 text-amber-400 text-xs font-bold uppercase tracking-widest border border-amber-500/30">
              <FaHandsHelping /> <span>{activeContent.joinTitle}</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              {activeContent.joinTitle}
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-3xl mx-auto">
              {activeContent.joinDesc}
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/support-us"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-navy-950 font-bold text-sm tracking-wide shadow-lg hover:shadow-xl transition-all"
              >
                <span>{activeContent.joinCta}</span>
                <FaArrowRight />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-sm tracking-wide transition-all"
              >
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
