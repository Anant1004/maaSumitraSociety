import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Landmark, GraduationCap, ChevronRight, CheckCircle2, Award, Tv, Video, BookOpen, 
  UserCheck, ShieldCheck, HeartPulse, Sparkles, Trophy, Users, Heart, Stethoscope, Building2
} from 'lucide-react';
import SocietyOverview from '../components/home/SocietyOverview';
import { societyData } from '../data/societyData';

export default function AboutSocietyPage() {
  const { visionAndMissionDetails, upcomingEducationalProjects, upcomingSocialProjects, governingBody } = societyData;

  return (
    <div className="space-y-0 bg-slate-50">
      {/* Page Header Banner */}
      <div className="bg-navy-950 text-white py-16 sm:py-20 px-4 border-b border-navy-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto space-y-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-500/20 text-gold-400 text-xs font-bold uppercase tracking-widest border border-gold-500/30">
            <Landmark size={14} /> Registered NGO • Reg No. 13 (2007–08) • Bokaro, Jharkhand
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-white tracking-tight">
            About Manju Aryan Educational & Welfare Society
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
            Empowering rural youth through higher education, digital learning, skill development, environmental conservation, and public healthcare across Bokaro and Jharkhand.
          </p>
          <div className="flex items-center justify-center gap-2 text-xs text-slate-400 pt-2">
            <Link to="/" className="hover:text-gold-400">Home</Link>
            <span>/</span>
            <span className="text-gold-400 font-semibold">About Society</span>
          </div>
        </div>
      </div>

      {/* Main Society Overview & Narrative */}
      <SocietyOverview />

      {/* --- OUR PRIDE: EDUCATIONAL INSTITUTIONS MANAGED BY THE SOCIETY --- */}
      <section id="institutions" className="py-20 bg-white relative border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gold-500/15 text-navy-900 text-xs font-bold uppercase tracking-wider border border-gold-500/30">
              <Award size={14} className="text-gold-600" /> Educational Governance
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-navy-950 tracking-tight">
              Our Pride (हमारा वर्तमान गौरव)
            </h2>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-gold-600">
              Educational Institutions Managed by the Society
            </h3>
            <div className="w-24 h-1.5 bg-gradient-to-r from-gold-400 via-amber-500 to-navy-800 mx-auto rounded-full" />
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              To provide affordable, accessible, and high-quality education to young learners, Manju Aryan Educational & Welfare Society currently operates the following three major educational wings:
            </p>
          </div>

          {/* Cards for the 3 Educational Wings */}
          <div className="grid lg:grid-cols-3 gap-8 items-stretch">
            
            {/* Wing 1: Chhotanagpur Inter College */}
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 space-y-6 flex flex-col justify-between shadow-xl hover:shadow-2xl hover:border-gold-500/40 transition-all group">
              <div className="space-y-5">
                <div className="relative h-52 rounded-2xl overflow-hidden shadow-md">
                  <img 
                    src="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=800&q=80" 
                    alt="Chhotanagpur Inter College" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <span className="absolute top-3 left-3 bg-navy-950 text-gold-400 border border-gold-500/40 font-extrabold text-[10px] uppercase px-3 py-1 rounded-full shadow">
                    Wing 1 • Intermediate College
                  </span>
                </div>

                <div>
                  <span className="text-[11px] font-bold text-gold-600 uppercase tracking-wider block">
                    JAC Permanently Recognized • Govt. of Jharkhand
                  </span>
                  <h3 className="font-serif font-bold text-2xl text-navy-950 mt-1">
                    1. Chhotanagpur Inter College
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 font-medium">
                    Serving Dugda (Bokaro) & nearby rural and semi-urban areas
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-slate-200 text-xs space-y-2 text-slate-700 shadow-sm">
                  <div className="flex items-center gap-1.5 text-navy-900 font-bold text-xs">
                    <UserCheck size={14} className="text-gold-600" />
                    <span>Leadership: Principal Dr. Kamlesh Thakur</span>
                  </div>
                  <p className="text-slate-600 leading-relaxed pt-1">
                    Offers Intermediate Education (Classes 11 & 12) in Arts, Science, and Commerce streams. Dedicated to providing disciplined, value-based, and goal-oriented education preparing students for higher studies.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-1.5">
                    <span className="bg-navy-100 text-navy-900 font-bold text-[10px] px-2.5 py-0.5 rounded-md">Arts</span>
                    <span className="bg-navy-100 text-navy-900 font-bold text-[10px] px-2.5 py-0.5 rounded-md">Science</span>
                    <span className="bg-navy-100 text-navy-900 font-bold text-[10px] px-2.5 py-0.5 rounded-md">Commerce</span>
                  </div>
                </div>
              </div>

              <div>
                <Link 
                  to="/inter-college"
                  className="w-full bg-navy-900 hover:bg-navy-800 text-white font-bold py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <span>Explore Chhotanagpur Inter College</span>
                  <ChevronRight size={16} />
                </Link>
              </div>
            </div>

            {/* Wing 2: Maa Sumitra Thakur Degree College */}
            <div className="rounded-3xl border border-gold-500/40 bg-navy-900 text-white p-8 space-y-6 flex flex-col justify-between shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-40 h-40 bg-gold-500/10 rounded-full blur-2xl pointer-events-none" />
              
              <div className="space-y-5 relative z-10">
                <div className="relative h-52 rounded-2xl overflow-hidden shadow-md">
                  <img 
                    src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80" 
                    alt="Maa Sumitra Thakur Degree College" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <span className="absolute top-3 left-3 bg-gold-500 text-navy-950 font-extrabold text-[10px] uppercase px-3 py-1 rounded-full shadow">
                    Wing 2 • Flagship Study Centre
                  </span>
                </div>

                <div>
                  <span className="text-[11px] font-bold text-gold-400 uppercase tracking-wider block">
                    JSOU Study Centre Code: SCPA013
                  </span>
                  <h3 className="font-serif font-bold text-2xl text-white mt-1">
                    2. Maa Sumitra Thakur Degree College
                  </h3>
                  <p className="text-xs text-slate-300 mt-1 font-medium">
                    State Open University Recognized Higher Education Milestone
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-navy-950 border border-navy-800 text-xs space-y-2 text-slate-300 shadow-sm">
                  <div className="flex items-center gap-1.5 text-gold-400 font-bold text-xs">
                    <UserCheck size={14} className="text-gold-400" />
                    <span>Centre Head: Dr. Kamlesh Thakur</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed pt-1">
                    Officially recognized Study Centre of Jharkhand State Open University (JSOU). Conducts undergraduate degree programs and higher education courses, enabling local students to access quality distance education close to home without relocating.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-1.5">
                    <span className="bg-gold-500/20 text-gold-300 border border-gold-500/30 font-bold text-[10px] px-2.5 py-0.5 rounded-md">JSOU Code: SCPA013</span>
                    <span className="bg-gold-500/20 text-gold-300 border border-gold-500/30 font-bold text-[10px] px-2.5 py-0.5 rounded-md">UG Degrees</span>
                  </div>
                </div>
              </div>

              <div className="relative z-10">
                <Link 
                  to="/degree-college"
                  className="w-full bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow-gold-glow transition-all"
                >
                  <span>Explore Degree College & JSOU Centre</span>
                  <ChevronRight size={16} />
                </Link>
              </div>
            </div>

            {/* Wing 3: Maa Sumitra Ki Pathshala (Online Classes) */}
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 space-y-6 flex flex-col justify-between shadow-xl hover:shadow-2xl hover:border-gold-500/40 transition-all group">
              <div className="space-y-5">
                <div className="relative h-52 rounded-2xl overflow-hidden shadow-md">
                  <img 
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80" 
                    alt="Maa Sumitra Ki Pathshala" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <span className="absolute top-3 left-3 bg-emerald-600 text-white font-extrabold text-[10px] uppercase px-3 py-1 rounded-full shadow">
                    Wing 3 • Digital Learning Wing
                  </span>
                </div>

                <div>
                  <span className="text-[11px] font-bold text-emerald-600 uppercase tracking-wider block">
                    Motto: "Education at Every Doorstep"
                  </span>
                  <h3 className="font-serif font-bold text-2xl text-navy-950 mt-1">
                    3. Maa Sumitra Ki Pathshala
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 font-medium">
                    Online Digital Platform for Remote Rural & Urban Learners
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-slate-200 text-xs space-y-2 text-slate-700 shadow-sm">
                  <p className="text-slate-600 leading-relaxed">
                    Keeping pace with the digital revolution, this wing reaches students unable to attend regular college classes, fulfilling the vision of "Education at Every Doorstep".
                  </p>
                  <ul className="space-y-1.5 pt-1">
                    <li className="flex items-center gap-1.5 font-semibold text-navy-900 text-[11px]">
                      <CheckCircle2 size={13} className="text-emerald-500" /> Live Online Classes
                    </li>
                    <li className="flex items-center gap-1.5 font-semibold text-navy-900 text-[11px]">
                      <CheckCircle2 size={13} className="text-emerald-500" /> Recorded Video Lectures
                    </li>
                    <li className="flex items-center gap-1.5 font-semibold text-navy-900 text-[11px]">
                      <CheckCircle2 size={13} className="text-emerald-500" /> Digital Study Materials
                    </li>
                    <li className="flex items-center gap-1.5 font-semibold text-navy-900 text-[11px]">
                      <CheckCircle2 size={13} className="text-emerald-500" /> Continuous Academic Support
                    </li>
                  </ul>
                </div>
              </div>

              <div>
                <Link 
                  to="/pathshala"
                  className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <span>Explore Maa Sumitra Ki Pathshala</span>
                  <ChevronRight size={16} />
                </Link>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* --- GOVERNING BODY / संस्था की कार्यकारिणी समिति --- */}
      <section id="governing-body" className="py-20 bg-slate-50 border-t border-slate-200 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gold-500/15 text-navy-950 text-xs font-bold uppercase tracking-wider border border-gold-500/30">
              <ShieldCheck size={14} className="text-gold-600" /> Executive Leadership & Trustees
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-navy-950 tracking-tight">
              Governing Body Committee
            </h2>
            <p className="text-gold-600 font-serif font-bold text-lg sm:text-xl">
              संस्था की कार्यकारिणी समिति
            </p>
            <div className="w-24 h-1.5 bg-gradient-to-r from-gold-400 via-amber-500 to-navy-800 mx-auto rounded-full" />
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Guided by dedicated educationists, social reformers, and visionary trustees committed to transparent institutional governance, community upliftment, and sustainable social service.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-stretch">
            {governingBody?.map((member, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-xl hover:shadow-2xl hover:border-gold-500/40 transition-all flex flex-col justify-between group"
              >
                <div className="space-y-5">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-navy-950 to-navy-900 text-gold-400 flex items-center justify-center shadow-lg border border-gold-500/30 group-hover:scale-105 transition-transform">
                    <Users size={28} />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[11px] font-extrabold text-gold-600 uppercase tracking-wider block">
                      {member.designation}
                    </span>
                    <h3 className="font-serif font-bold text-2xl text-navy-950">
                      {member.name}
                    </h3>
                    <p className="text-sm font-serif font-semibold text-slate-600">
                      {member.nameHindi}
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed">
                    <span className="font-bold text-navy-950 block mb-1">Key Responsibility:</span>
                    {member.role}
                  </div>
                </div>
                <div className="pt-6 border-t border-slate-100 mt-6">
                  <Link 
                    to="/leadership-messages"
                    className="text-xs font-bold text-navy-950 hover:text-gold-600 flex items-center justify-between group-hover:translate-x-0.5 transition-transform"
                  >
                    <span>Read Leadership Vision</span>
                    <ChevronRight size={16} className="text-gold-500" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* --- OUR VISION & MISSION DETAILED INITIATIVES --- */}
      <section id="vision" className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-navy-100 text-navy-900 text-xs font-bold uppercase tracking-wider">
              <BookOpen size={14} className="text-gold-600" /> Mandate & Pillars
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-navy-950 tracking-tight">
              {visionAndMissionDetails?.title}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              {visionAndMissionDetails?.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            
            {/* Educational Initiatives Card */}
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200 space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                <div className="p-3 bg-navy-900 text-gold-400 rounded-xl">
                  <GraduationCap size={24} />
                </div>
                <h3 className="font-serif font-bold text-xl text-navy-950">
                  {visionAndMissionDetails?.educationalInitiatives?.title}
                </h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {visionAndMissionDetails?.educationalInitiatives?.desc}
              </p>
              <div className="space-y-3 pt-2">
                {visionAndMissionDetails?.educationalInitiatives?.items?.map((item, idx) => (
                  <div key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
                    <h4 className="font-serif font-bold text-sm text-navy-950">{item.name}</h4>
                    <p className="text-xs text-slate-600">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Healthcare Programs Card */}
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200 space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                <div className="p-3 bg-emerald-600 text-white rounded-xl">
                  <HeartPulse size={24} />
                </div>
                <h3 className="font-serif font-bold text-xl text-navy-950">
                  {visionAndMissionDetails?.healthcarePrograms?.title}
                </h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {visionAndMissionDetails?.healthcarePrograms?.desc}
              </p>
              <div className="space-y-3 pt-2">
                {visionAndMissionDetails?.healthcarePrograms?.items?.map((item, idx) => (
                  <div key={idx} className="bg-emerald-50/40 p-4 rounded-xl border border-emerald-200/60 space-y-1">
                    <h4 className="font-serif font-bold text-sm text-emerald-950">{item.name}</h4>
                    <p className="text-xs text-slate-600">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Women Empowerment Card */}
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200 space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                <div className="p-3 bg-rose-600 text-white rounded-xl">
                  <Users size={24} />
                </div>
                <h3 className="font-serif font-bold text-xl text-navy-950">
                  {visionAndMissionDetails?.womenEmpowerment?.title}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {visionAndMissionDetails?.womenEmpowerment?.desc}
              </p>
              <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-950 font-medium flex items-center gap-2">
                <CheckCircle2 size={16} className="text-rose-600 shrink-0" />
                <span>Skill workshops, self-employment opportunities & rights awareness campaigns.</span>
              </div>
            </div>

            {/* Sports & Cultural Activities Card */}
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200 space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                <div className="p-3 bg-gold-500 text-navy-950 rounded-xl">
                  <Trophy size={24} />
                </div>
                <h3 className="font-serif font-bold text-xl text-navy-950">
                  {visionAndMissionDetails?.sportsAndCulture?.title}
                </h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {visionAndMissionDetails?.sportsAndCulture?.desc}
              </p>
              <div className="space-y-2 pt-1">
                {visionAndMissionDetails?.sportsAndCulture?.items?.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                    <CheckCircle2 size={15} className="text-gold-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-navy-950">{item.name}:</strong> {item.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* --- UPCOMING EDUCATIONAL PROJECTS --- */}
      <section className="py-20 bg-navy-950 text-white border-t border-navy-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gold-500/20 text-gold-400 text-xs font-bold uppercase tracking-wider border border-gold-500/30">
              <Building2 size={14} /> Expansion Roadmap
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-white tracking-tight">
              आगामी शैक्षणिक परियोजनाएं (Upcoming Educational Projects)
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              Providing world-class medical, nursing, paramedical, and autonomous degree education to underprivileged students under one roof.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {upcomingEducationalProjects?.map((proj, idx) => (
              <div key={idx} className="bg-navy-900/90 p-6 rounded-2xl border border-navy-800 hover:border-gold-500/40 transition-all space-y-3 shadow-lg">
                <div className="w-12 h-12 rounded-xl bg-gold-500 text-navy-950 font-extrabold flex items-center justify-center text-lg shadow-md">
                  0{idx + 1}
                </div>
                <h3 className="font-serif font-bold text-lg text-white">{proj.title}</h3>
                <p className="text-gold-400 text-xs font-semibold">{proj.titleHindi}</p>
                <p className="text-xs text-slate-300 leading-relaxed pt-1">{proj.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* --- UPCOMING SOCIAL PROJECTS --- */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider">
              <Heart size={14} className="text-emerald-600" /> Public Welfare Vision
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-navy-950 tracking-tight">
              आगामी सामाजिक परियोजनाएं (Upcoming Social Projects)
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Extending care to parentless children, senior citizens, and bovine welfare across Jharkhand.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {upcomingSocialProjects?.map((proj) => (
              <div key={proj.id} className="bg-slate-50 p-8 rounded-3xl border border-slate-200 shadow-xl space-y-4 hover:border-emerald-500/40 transition-all">
                <div className="w-14 h-14 rounded-2xl bg-navy-950 text-gold-400 flex items-center justify-center border border-gold-500/30 shadow-md">
                  <Heart size={26} />
                </div>
                <h3 className="font-serif font-bold text-xl text-navy-950">{proj.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{proj.desc}</p>
                <div className="pt-2 flex items-center gap-1.5 text-xs text-emerald-700 font-semibold">
                  <CheckCircle2 size={15} /> Proposed Welfare Project
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* --- JOIN US / हमसे जुड़ें CTA --- */}
      <section className="py-16 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950 text-white border-t border-navy-800">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-gold-500/20 text-gold-400 flex items-center justify-center mx-auto border border-gold-500/40 shadow-lg">
            <Users size={32} />
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
            हमसे जुड़ें (Join Us)
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-3xl mx-auto">
            मंजू आर्यन एजुकेशनल एंड वेलफेयर सोसाइटी विश्वास रखती है कि एक मजबूत समाज का निर्माण सामूहिक प्रयासों से ही संभव है। यदि आप भी शिक्षा, स्वास्थ्य, पर्यावरण संरक्षण, नारी शक्ति और सामाजिक सुधार व कल्याण की इस यात्रा में हमारे सहभागी बनना चाहते हैं, तो आपका स्वागत है।
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/support-us"
              className="bg-gold-500 hover:bg-gold-400 text-navy-950 font-extrabold px-8 py-3.5 rounded-xl shadow-gold-glow text-sm flex items-center gap-2 transition-all"
            >
              <Heart size={18} className="fill-navy-950" /> Support / Donate (योगदान दें)
            </Link>
            <Link
              to="/contact"
              className="bg-navy-800 hover:bg-navy-700 text-white font-bold px-8 py-3.5 rounded-xl border border-navy-700 text-sm flex items-center gap-2 transition-all"
            >
              <Landmark size={18} className="text-gold-400" /> Contact Society Office
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}


