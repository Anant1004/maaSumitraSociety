import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaEye, FaBullseye, FaHandsHelping, FaGraduationCap, FaHospitalUser, FaUserNurse, FaUniversity, FaChild, FaHome, FaPaw, FaChevronRight, FaCheckCircle, FaHeart, FaShieldAlt } from 'react-icons/fa';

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

  const visionGoals = [
    {
      title: "B.Sc. Nursing College",
      icon: FaUserNurse,
      badge: "Healthcare & Women Empowerment",
      desc: "Establishing a modern nursing college to provide young women and aspiring healthcare professionals with quality nursing education and promising career opportunities."
    },
    {
      title: "ANM / GNM Institute",
      icon: FaHospitalUser,
      badge: "Rural Healthcare Mandate",
      desc: "Developing skilled nursing professionals to strengthen healthcare services, particularly in rural and underserved areas."
    },
    {
      title: "Paramedical College",
      icon: FaGraduationCap,
      badge: "Allied Medical Sciences",
      desc: "Introducing career-oriented programs for Laboratory Technicians, X-ray Technicians, and other allied healthcare professionals to enhance employment opportunities in the medical sector."
    },
    {
      title: "University",
      icon: FaUniversity,
      badge: "Apex Academic Mandate",
      desc: "The Society's ultimate vision is to establish an autonomous university that will provide affordable, high-quality higher education and advanced research opportunities under one roof for economically weaker and underprivileged students from remote and rural regions."
    }
  ];

  const socialProjects = [
    {
      title: "Orphanage",
      icon: FaChild,
      badge: "Child Care & Protection",
      desc: "To provide orphaned and abandoned children with a safe, nurturing environment, quality education, and the care they need to build a brighter future."
    },
    {
      title: "Old Age Home",
      icon: FaHome,
      badge: "Senior Citizen Welfare",
      desc: "To offer elderly individuals a dignified, secure, and caring living environment equipped with essential healthcare and support services, especially for those without family support."
    },
    {
      title: "Gaushala (Cow Shelter)",
      icon: FaPaw,
      badge: "Animal Welfare & Care",
      desc: "To establish a modern cow shelter dedicated to the protection, proper care, rehabilitation, and medical treatment of abandoned, injured, and sick cows."
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen text-[#111827]">
      
      {/* Page Header Banner */}
      <div className="bg-gradient-to-r from-navy-950 via-[#0F172A] to-navy-950 text-white py-16 sm:py-20 px-4 border-b border-navy-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto space-y-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-500/20 text-gold-400 text-xs font-bold uppercase tracking-widest border border-gold-500/30">
            <FaBullseye /> <span>Institutional Charter • संस्था का संकल्प</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-white tracking-tight">
            Vision, Mission & Social Mandates
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed font-sans">
            Detailed roadmap of Manju Aryan Educational & Welfare Society's educational expansion and long-term social welfare initiatives.
          </p>
          <div className="flex items-center justify-center gap-2 text-xs text-slate-400 pt-2">
            <Link to="/" className="hover:text-gold-400">Home</Link>
            <FaChevronRight className="text-[10px]" />
            <span className="text-gold-400 font-semibold">Vision & Mission</span>
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-12 md:py-16 space-y-16">

        {/* 1. OUR VISION SECTION */}
        <section id="vision" className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl space-y-8 relative overflow-hidden">
          <div className="flex items-center space-x-3 border-b border-slate-200 pb-4">
            <div className="w-12 h-12 rounded-2xl bg-[#1E40AF] text-white flex items-center justify-center text-2xl shadow-lg shrink-0">
              <FaEye />
            </div>
            <div>
              <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block">Strategic Direction</span>
              <h2 className="font-serif font-extrabold text-2xl sm:text-4xl text-navy-950">
                Our Vision (हमारा विज़न)
              </h2>
            </div>
          </div>

          <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-sans">
            To provide equal opportunities in medical and technical education to economically disadvantaged, underprivileged, and meritorious students, <span className="font-bold text-navy-950">Manju Aryan Educational and Welfare Society</span> is actively working towards establishing the following world-class institutions in the near future (formal admissions and operational launches are strictly subject to statutory permissions and regulatory approvals under the NMC Act 2019, State Government, and respective professional councils):
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {visionGoals.map((goal, idx) => {
              const IconComp = goal.icon;
              return (
                <div key={idx} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center text-lg shrink-0">
                        <IconComp />
                      </div>
                      <h3 className="font-bold text-lg text-navy-950">
                        {goal.title}
                      </h3>
                    </div>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 uppercase tracking-wider">
                      {goal.badge}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 font-sans leading-relaxed">
                    {goal.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 2. OUR MISSION SECTION */}
        <section id="mission" className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl space-y-8 relative overflow-hidden">
          <div className="flex items-center space-x-3 border-b border-slate-200 pb-4">
            <div className="w-12 h-12 rounded-2xl bg-red-600 text-white flex items-center justify-center text-2xl shadow-lg shrink-0">
              <FaBullseye />
            </div>
            <div>
              <span className="text-xs font-bold text-red-600 uppercase tracking-widest block">Core Purpose</span>
              <h2 className="font-serif font-extrabold text-2xl sm:text-4xl text-navy-950">
                Our Mission (हमारा लक्ष्य)
              </h2>
            </div>
          </div>

          <div className="space-y-6 text-slate-700 text-base sm:text-lg leading-relaxed font-sans">
            <div className="p-6 rounded-2xl bg-red-50 border border-red-100 space-y-4">
              <p className="font-medium text-slate-800">
                Our primary objective is to provide quality and higher education to the underserved regions of Jharkhand where access to educational resources remains limited. We believe that education is not merely about literacy; it is a powerful tool for empowering young people to become self-reliant, skilled, and socially responsible citizens.
              </p>
              <p className="text-slate-700">
                Alongside our commitment to education, we are dedicated to serving the underprivileged and vulnerable sections of society, including disadvantaged communities, elderly individuals in need, orphaned children, and abandoned animals. Through our initiatives, we strive to create a compassionate, inclusive, and empowered society where every individual has the opportunity to live with dignity and hope.
              </p>
            </div>
          </div>
        </section>

        {/* 3. UPCOMING SOCIAL PROJECTS */}
        <section id="social-projects" className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl space-y-8 relative overflow-hidden">
          <div className="flex items-center space-x-3 border-b border-slate-200 pb-4">
            <div className="w-12 h-12 rounded-2xl bg-[#F59E0B] text-navy-950 flex items-center justify-center text-2xl shadow-lg shrink-0">
              <FaHandsHelping />
            </div>
            <div>
              <span className="text-xs font-bold text-amber-600 uppercase tracking-widest block">Social Responsibility</span>
              <h2 className="font-serif font-extrabold text-2xl sm:text-4xl text-navy-950">
                Upcoming Social Projects (भावी सामाजिक परियोजनाएं)
              </h2>
            </div>
          </div>

          <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-sans">
            <span className="font-bold text-navy-950">Manju Aryan Educational and Welfare Society</span> is committed to serving every section of society and extends its mission beyond education. With a vision of creating a more compassionate and inclusive community, the Society is actively working towards the establishment of the following long-term social welfare projects:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            {socialProjects.map((proj, idx) => {
              const IconComp = proj.icon;
              return (
                <div key={idx} className="p-6 rounded-2xl bg-amber-50/50 border border-amber-200 space-y-4 flex flex-col justify-between hover:shadow-md transition-shadow">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-amber-500 text-navy-950 flex items-center justify-center text-lg shrink-0">
                        <IconComp />
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-200 text-amber-900 uppercase">
                        {proj.badge}
                      </span>
                    </div>
                    <h3 className="font-bold text-xl text-navy-950">
                      {proj.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 font-sans leading-relaxed">
                      {proj.desc}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-amber-200/60 flex items-center gap-1.5 text-xs text-amber-800 font-semibold">
                    <FaCheckCircle className="text-amber-600 text-xs" />
                    <span>Project Mandate Active</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

      </div>
    </div>
  );
}
