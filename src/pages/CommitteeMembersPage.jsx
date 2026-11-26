import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Users, User, Award, ShieldCheck, CheckCircle2, BookOpen, Heart,
  Phone, Mail, MapPin, Building2, Scale, FileText, ChevronRight,
  GraduationCap, Sparkles, UserCheck, Briefcase, Eye, ArrowRight
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function CommitteeMembersPage() {
  const { lang } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Page Content in Clean Professional English (Google Translate handles dynamic translations)
  const activeContent = {
    badge: "Executive Leadership & Board of Trustees",
    title: "Governing Body & Committee Members",
    subtitle: "Official executive office-bearers, managing committee members, and academic advisory stewards of Manju Aryan Educational & Welfare Society.",
    regBadge: "Registered Society • Reg. No. 13 (2007–08) • Societies Registration Act 21, 1860",
    officialDetails: [
      { label: "Registered Society Name", value: "Manju Aryan Educational & Welfare Society" },
      { label: "Registration Number", value: "13 / 2007–08" },
      { label: "Registered Headquarters", value: "Dugda, Bokaro, Jharkhand - 828404" },
      { label: "Area of Operation", value: "Jharkhand & Across India" }
    ],
    coreLeadershipTitle: "Key Office Bearers & Leadership",
    coreLeadershipSubtitle: "Visionary leaders guiding our educational network, social welfare missions, and community empowerment initiatives.",
    membersTitle: "Executive Committee Members",
    membersSubtitle: "Dedicated committee members actively supporting institutional governance, educational expansion, and community empowerment.",
    execCommitteeTitle: "Executive Committee & Board Members",
    execCommitteeSubtitle: "Dedicated trustees and council leaders ensuring ethical governance, statutory compliance, and administrative excellence.",
    subCommitteesTitle: "Specialized Sub-Committees & Advisory Wings",
    subCommitteesSubtitle: "Dedicated oversight cells for higher education, JAC board intermediate schooling, primary child literacy, and social welfare.",
    principlesTitle: "Core Governance Principles & Code of Ethics",
    principlesSubtitle: "Strict adherence to the Societies Registration Act 21, 1860, democratic resolutions, and non-profit fiscal integrity.",
    ctaTitle: "Connect with Society Governance",
    ctaSubtitle: "For institutional governance inquiries, academic collaborations, or community welfare partnerships, reach out to our executive desk."
  };

  // 1. Core Leadership (Key Office Bearers)
  const coreOfficeBearers = [
    {
      name: "Dr. Kamlesh Thakur",
      designation: "Founder & Chief Patron",
      role: "FOUNDER",
      image: "/kamleshthakur.jpeg",
      badgeColor: "bg-emerald-500/15 text-emerald-800 border-emerald-500/30"
    },
    {
      name: "Manish Kumar Rishi",
      designation: "Director",
      role: "DIRECTOR",
      image: "/Mkrishi.jpeg",
      badgeColor: "bg-emerald-600/15 text-emerald-800 border-emerald-600/30"
    },
  ];

  // 2. Society Members (Blank placeholder cards ready for member profiles)
  const generalMembers = [
    {
      name: "Akhilanand Prasad",
      designation: "President",
      image: "/akhilanadprasad.jpeg",
    },
    {
      name: "Deepak Kumar Thakur",
      designation: "Vice-President",
      image: "",
    },
    {
      name: "Dhaneshwar Kumar Thakur",
      designation: "Secretary",
      image: "/dhaneswarthakur.jpeg",
    },
    {
      name: "ANY NAME",
      designation: "Treasurer",
      image: "",
    },
    {
      name: "ANY NAME",
      designation: "Members",
      image: "",
    },
    {
      name: "ANY NAME",
      designation: "Members",
      image: "",
    },
    {
      name: "ANY NAME",
      designation: "Members",
      image: "",
    }
  ];

  // 3. Categorized Society Membership Sections
  const memberCategories = [
    {
      id: "general-members",
      title: "General Members",
      subtitle: "Dedicated general body members actively supporting society initiatives, public events, and community development.",
      members: [
        { name: "ANY NAME", designation: "General Member", image: "" },
        { name: "ANY NAME", designation: "General Member", image: "" },
        { name: "ANY NAME", designation: "General Member", image: "" },
        { name: "ANY NAME", designation: "General Member", image: "" }
      ]
    },
    {
      id: "special-members",
      title: "Special Members",
      subtitle: "Distinguished professionals and advisors offering technical expertise and guidance for specialized society projects.",
      members: [
        { name: "ANY NAME", designation: "Special Member", image: "" },
        { name: "ANY NAME", designation: "Special Member", image: "" },
        { name: "ANY NAME", designation: "Special Member", image: "" },
        { name: "ANY NAME", designation: "Special Member", image: "" }
      ]
    },
    {
      id: "donor-members",
      title: "Donor Members",
      subtitle: "Generous philanthropic benefactors contributing to student scholarship programs, academic infrastructure, and community aid.",
      members: [
        { name: "ANY NAME", designation: "Donor Member", image: "" },
        { name: "ANY NAME", designation: "Donor Member", image: "" },
        { name: "ANY NAME", designation: "Donor Member", image: "" },
        { name: "ANY NAME", designation: "Donor Member", image: "" }
      ]
    },
    {
      id: "special-invitee-members",
      title: "Special Invitee Members ",
      subtitle: "Eminent community leaders and veteran academicians invited to advise on key organizational and institutional decisions.",
      members: [
        { name: "ANY NAME", designation: "Special Invitee Member", image: "" },
        { name: "ANY NAME", designation: "Special Invitee Member", image: "" },
        { name: "ANY NAME", designation: "Special Invitee Member", image: "" }
      ]
    },
    {
      id: "founder-members",
      title: "Founder Members ",
      subtitle: "Founding stewards who laid the organizational principles, registered mandate, and institutional foundation of the society.",
      members: [
        { name: "ANY NAME", designation: "Founder Member", image: "" },
        { name: "ANY NAME", designation: "Founder Member", image: "" },
        { name: "ANY NAME", designation: "Founder Member", image: "" },
        { name: "ANY NAME", designation: "Founder Member", image: "" }
      ]
    },
    {
      id: "patron-members",
      title: "Patron Members",
      subtitle: "Respected institutional patrons ensuring moral integrity, governance standards, and long-term societal impact.",
      members: [
        { name: "ANY NAME", designation: "Patron Member", image: "" },
        { name: "ANY NAME", designation: "Patron Member", image: "" },
        { name: "ANY NAME", designation: "Patron Member", image: "" },
        { name: "ANY NAME", designation: "Patron Member", image: "" }
      ]
    }
  ];

  // 2. Executive Committee Members (Portfolios)
  const executiveMembers = [
    {
      role: "Vice President",
      portfolio: "Institutional Coordination & Public Affairs",
      focus: "Assisting the President in strategic planning and building partnerships with external social organizations.",
      icon: Users
    },
    {
      role: "Treasurer & Finance Secretary",
      portfolio: "Fiscal Stewardship & Annual Statutory Audit",
      focus: "Managing society accounts, institutional budgeting, scholarship disbursements, and statutory annual CA audits.",
      icon: Briefcase
    },
    {
      role: "Joint Secretary",
      portfolio: "Administrative Support & Youth Welfare",
      focus: "Collaborating with the Secretary on executive documentation, youth sports tournaments, and student mentorship.",
      icon: UserCheck
    },
    {
      role: "Executive Member - Higher Education",
      portfolio: "Degree College Oversight & BBMKU Cell",
      focus: "Overseeing university affiliations, degree course curriculums, science lab infrastructure, and faculty recruitment.",
      icon: GraduationCap
    },
    {
      role: "Executive Member - Intermediate Education",
      portfolio: "Inter College & JAC Ranchi Coordination",
      focus: "Ensuring JAC Ranchi board curriculum compliance, regular science practicals, and Class 11-12 board exams.",
      icon: BookOpen
    },
    {
      role: "Executive Member - Child Literacy Wing",
      portfolio: "Maa Sumitra Ki Pathshala & Child Nutrition",
      focus: "Managing 100% free elementary schooling, smart digital tablets, school bags, uniforms, and daily nutrition for needy kids.",
      icon: Heart
    },
    {
      role: "Executive Member - Women Empowerment",
      portfolio: "Self-Help Groups & Vocational Skills",
      focus: "Leading vocational dressmaking workshops, micro-finance self-help groups, and women financial literacy drives.",
      icon: Sparkles
    },
    {
      role: "Legal & Statutory Counsel",
      portfolio: "Societies Act By-laws & Regulatory Compliance",
      focus: "Ensuring legal adherence to the Societies Registration Act, land and infrastructure compliances, and governmental norms.",
      icon: Scale
    }
  ];

  // 3. Specialized Sub-Committees
  const subCommittees = [
    {
      title: "1. Higher Education & University Liaison Cell",
      scope: "Maa Sumitra Thakur Degree College, Dugda",
      mandate: "Maintains academic compliance with BBMKU Dhanbad, UGC guidelines, NAAC accreditation, and state-of-the-art laboratory maintenance.",
      tags: ["BBMKU Dhanbad", "UGC 2(f) & 12(B)", "NCTE B.Ed. Cell", "Science Labs"]
    },
    {
      title: "2. Intermediate Education & JAC Council Cell",
      scope: "Chhotanagpur Inter College, Dugda",
      mandate: "Oversees Class 11-12 curriculum under JAC Ranchi, regular practical labs, student counseling, and competitive test coaching.",
      tags: ["JAC Ranchi (CNIC-BK)", "+2 Science/Arts/Commerce", "Remedial Coaching"]
    },
    {
      title: "3. Child Literacy & Social Welfare Committee",
      scope: "Maa Sumitra Ki Pathshala, Bokaro",
      mandate: "Drives 100% free primary schooling, smart interactive classrooms, school kits distribution, and childhood malnutrition mitigation.",
      tags: ["100% Free Education", "Digital Smart Class", "Daily Nutrition", "Winter Clothes Drive"]
    },
    {
      title: "4. Discipline, Ethics & Internal Complaints Committee",
      scope: "Society Headquarters & All Institutions",
      mandate: "Maintains zero-tolerance anti-ragging policy, campus CCTV security, gender sensitization, and impartial grievance redressal.",
      tags: ["Zero Ragging Campus", "Women Safety Cell", "Grievance Redressal", "Code of Conduct"]
    }
  ];

  // 4. Core Governance Principles
  const governancePrinciples = [
    {
      title: "Democratic & Transparent Resolutions",
      desc: "All organizational resolutions, budget approvals, and expansions are ratified through democratic board meetings with full minute-keeping.",
      icon: Users
    },
    {
      title: "Statutory Annual CA Audits",
      desc: "Comprehensive annual financial audits conducted by certified Chartered Accountants and submitted to the regulatory authorities.",
      icon: ShieldCheck
    },
    {
      title: "Non-Profit & Welfare Ethos",
      desc: "Operated strictly as a non-profit entity dedicated to rural upliftment, fee waivers for meritorious students, and free community aid.",
      icon: Heart
    },
    {
      title: "Regular Review & Institutional Audits",
      desc: "Quarterly inspection tours and academic reviews of degree college, inter college, and pathshala to guarantee high instructional standards.",
      icon: CheckCircle2
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen text-[#030C1B]">

      {/* 1. Hero Banner */}
      <section className="bg-gradient-to-r from-navy-950 via-[#030C1B] to-navy-950 text-white py-16 sm:py-24 px-4 border-b border-navy-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto space-y-5 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 text-amber-400 text-xs sm:text-sm font-bold uppercase tracking-wider border border-amber-500/30">
            <Users size={16} className="text-amber-400" />
            <span>{activeContent.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            {activeContent.title}
          </h1>

          <p className="text-slate-300 text-sm sm:text-lg max-w-3xl mx-auto leading-relaxed font-sans font-light">
            {activeContent.subtitle}
          </p>

          <div className="flex items-center justify-center gap-2 text-xs text-slate-400 pt-2 font-medium">
            <Link to="/" className="hover:text-amber-400 transition-colors">Home</Link>
            <ChevronRight size={14} className="text-slate-500" />
            <Link to="/about-society" className="hover:text-amber-400 transition-colors">About Society</Link>
            <ChevronRight size={14} className="text-slate-500" />
            <span className="text-amber-400 font-semibold">Committee Members</span>
          </div>
        </div>
      </section>

      {/* 2. Official Registration Banner (Highlighting Bold Registration Credentials) */}

      {/* 3. Core Leadership / Key Office Bearers (Cards Centered & Expanded) */}
      <section className="py-16 sm:py-20 bg-slate-50 relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#030C1B] tracking-tight text-center">
              {activeContent.coreLeadershipTitle}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed text-center">
              {activeContent.coreLeadershipSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap justify-center items-stretch gap-6 sm:gap-8 max-w-[1440px] mx-auto">
            {coreOfficeBearers.map((leader, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="w-full sm:w-[calc(50%-1.25rem)] lg:w-[calc(25%-1.5rem)] min-w-[280px] max-w-[360px] bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-xl hover:shadow-2xl hover:border-amber-400/60 transition-all flex flex-col items-center justify-between text-center group relative overflow-hidden"
              >
                <div className="w-full space-y-4 flex flex-col items-center text-center">
                  {/* Photo - Clean Portrait without top badge */}
                  <div className="relative w-full flex justify-center items-center">
                    <div className="w-full h-80 sm:h-88 rounded-2xl overflow-hidden bg-slate-100 border-2 border-slate-200 group-hover:border-amber-400 transition-colors shadow-inner flex items-center justify-center">
                      {leader.image ? (
                        <img
                          src={leader.image}
                          alt={leader.name}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = '/profileHero1.jpg';
                          }}
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center w-full h-full text-slate-300 bg-gradient-to-b from-slate-50 to-slate-100 p-6">
                          <User size={64} className="stroke-1 text-slate-300 group-hover:text-amber-500 transition-colors" />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Leader Info - Middle Centered */}
                  <div className="space-y-1.5 text-center flex flex-col items-center justify-center w-full pt-2">
                    <h3 className="font-extrabold text-xl sm:text-2xl text-[#030C1B] leading-tight text-center">
                      {leader.name}
                    </h3>
                    <p className="text-xs sm:text-sm font-bold text-amber-700 tracking-wider uppercase text-center">
                      {leader.designation}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. Members Section (Same UI, Heading Members, Blank Placeholder Cards) */}
      <section className="py-16 sm:py-20 bg-white relative overflow-hidden border-t border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          <div className="text-center max-w-3xl mx-auto space-y-3">
            {/* <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/15 text-slate-900 text-xs font-bold uppercase tracking-wider border border-amber-500/30">
              <Users size={14} className="text-amber-600" /> Committee Members
            </div> */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#030C1B] tracking-tight text-center">
              {activeContent.membersTitle}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed text-center">
              {activeContent.membersSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap justify-center items-stretch gap-6 sm:gap-8 max-w-[1440px] mx-auto">
            {generalMembers.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="w-full sm:w-[calc(50%-1.25rem)] lg:w-[calc(25%-1.5rem)] min-w-[280px] max-w-[360px] bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-xl hover:shadow-2xl hover:border-amber-400/60 transition-all flex flex-col items-center justify-between text-center group relative overflow-hidden"
              >
                <div className="w-full space-y-4 flex flex-col items-center text-center">
                  {/* Photo - Clean Portrait Placeholder */}
                  <div className="relative w-full flex justify-center items-center">
                    <div className="w-full h-80 sm:h-88 rounded-2xl overflow-hidden bg-slate-100 border-2 border-slate-200 group-hover:border-amber-400 transition-colors shadow-inner flex items-center justify-center">
                      {member.image ? (
                        <img
                          src={member.image}
                          alt={member.name || "Member"}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = '/profileHero1.jpg';
                          }}
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center w-full h-full text-slate-300 bg-gradient-to-b from-slate-50 to-slate-100 p-6">
                          <User size={64} className="stroke-1 text-slate-300 group-hover:text-amber-500 transition-colors" />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Member Info - Middle Centered */}
                  <div className="space-y-1.5 text-center flex flex-col items-center justify-center w-full pt-2">
                    <h3 className="font-extrabold text-xl sm:text-2xl text-[#030C1B] leading-tight text-center min-h-[1.75rem]">
                      {member.name || "Member Name"}
                    </h3>
                    <p className="text-xs sm:text-sm font-bold text-amber-700 tracking-wider uppercase text-center min-h-[1.25rem]">
                      {member.designation || "Member"}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. Additional Categorized Member Sections */}
      {memberCategories.map((category, catIdx) => (
        <section
          key={category.id}
          id={category.id}
          className={`py-16 sm:py-20 relative overflow-hidden border-t border-slate-200 ${
            catIdx % 2 === 0 ? 'bg-slate-50' : 'bg-white'
          }`}
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#030C1B] tracking-tight text-center">
                {category.title}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed text-center">
                {category.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap justify-center items-stretch gap-6 sm:gap-8 max-w-[1440px] mx-auto">
              {category.members.map((member, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="w-full sm:w-[calc(50%-1.25rem)] lg:w-[calc(25%-1.5rem)] min-w-[280px] max-w-[360px] bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-xl hover:shadow-2xl hover:border-amber-400/60 transition-all flex flex-col items-center justify-between text-center group relative overflow-hidden"
                >
                  <div className="w-full space-y-4 flex flex-col items-center text-center">
                    {/* Photo - Clean Portrait Placeholder */}
                    <div className="relative w-full flex justify-center items-center">
                      <div className="w-full h-80 sm:h-88 rounded-2xl overflow-hidden bg-slate-100 border-2 border-slate-200 group-hover:border-amber-400 transition-colors shadow-inner flex items-center justify-center">
                        {member.image ? (
                          <img
                            src={member.image}
                            alt={member.name || "Member"}
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = '/profileHero1.jpg';
                            }}
                          />
                        ) : (
                          <div className="flex flex-col items-center justify-center w-full h-full text-slate-300 bg-gradient-to-b from-slate-50 to-slate-100 p-6">
                            <User size={64} className="stroke-1 text-slate-300 group-hover:text-amber-500 transition-colors" />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Member Info - Middle Centered */}
                    <div className="space-y-1.5 text-center flex flex-col items-center justify-center w-full pt-2">
                      <h3 className="font-extrabold text-xl sm:text-2xl text-[#030C1B] leading-tight text-center min-h-[1.75rem]">
                        {member.name || "ANY NAME"}
                      </h3>
                      <p className="text-xs sm:text-sm font-bold text-amber-700 tracking-wider uppercase text-center min-h-[1.25rem]">
                        {member.designation}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* 4. Executive Committee & Board of Trustees (Portfolio Grid) */}
      {/* <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50 text-blue-900 text-xs font-bold uppercase tracking-wider border border-blue-200">
              <Users size={14} className="text-blue-700" /> Board of Governance
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#030C1B] tracking-tight text-center">
              {activeContent.execCommitteeTitle}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed text-center">
              {activeContent.execCommitteeSubtitle}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-center items-stretch">
            {executiveMembers.map((member, idx) => {
              const IconComp = member.icon;
              return (
                <div
                  key={idx}
                  className="bg-slate-50/80 p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-lg hover:border-amber-400/50 hover:bg-white transition-all flex flex-col items-center justify-between text-center group space-y-4"
                >
                  <div className="space-y-3 flex flex-col items-center text-center w-full">
                    <div className="w-12 h-12 rounded-2xl bg-[#030C1B] text-amber-400 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform border border-slate-800 mx-auto">
                      <IconComp size={22} />
                    </div>

                    <div className="space-y-1 text-center w-full">
                      <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wider block text-center">
                        {member.portfolio}
                      </span>
                      <h4 className="font-bold text-lg text-[#030C1B] leading-snug text-center">
                        {member.role}
                      </h4>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed pt-1 border-t border-slate-200 text-center">
                      {member.focus}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center justify-center gap-1.5 text-[11px] font-bold text-emerald-700 mx-auto">
                    <ShieldCheck size={14} />
                    <span>Active Council Portfolio</span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section> */}

      {/* 5. Specialized Governance Sub-Committees */}
      {/* <section className="py-16 sm:py-20 bg-slate-100/70 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider">
              <Building2 size={14} className="text-emerald-700" /> Institutional Oversight Cells
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#030C1B] tracking-tight text-center">
              {activeContent.subCommitteesTitle}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed text-center">
              {activeContent.subCommitteesSubtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 justify-center items-stretch">
            {subCommittees.map((sub, idx) => (
              <div
                key={idx}
                className="bg-white p-7 sm:p-8 rounded-3xl border border-slate-200 shadow-md hover:shadow-xl hover:border-emerald-500/50 transition-all space-y-5 flex flex-col items-center justify-between text-center"
              >
                <div className="space-y-3 flex flex-col items-center text-center w-full">
                  <div className="flex flex-col items-center justify-center gap-2 text-center w-full">
                    <h3 className="font-bold text-xl text-[#030C1B] text-center">
                      {sub.title}
                    </h3>
                    <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-amber-500/10 text-amber-800 border border-amber-500/20 text-center">
                      {sub.scope}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-2 text-center">
                    {sub.mandate}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-center gap-2 w-full">
                  {sub.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-semibold border border-slate-200 flex items-center justify-center gap-1"
                    >
                      <CheckCircle2 size={12} className="text-emerald-600" />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section> */}

      {/* 6. Core Governance Principles */}
      {/* <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/15 text-slate-900 text-xs font-bold uppercase tracking-wider border border-amber-500/30">
              <Scale size={14} className="text-amber-700" /> Code of Ethics &amp; Standards
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#030C1B] tracking-tight text-center">
              {activeContent.principlesTitle}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed text-center">
              {activeContent.principlesSubtitle}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-center items-stretch">
            {governancePrinciples.map((principle, idx) => {
              const IconComp = principle.icon;
              return (
                <div
                  key={idx}
                  className="bg-slate-50 p-6 rounded-3xl border border-slate-200 shadow-xs hover:border-amber-400/50 hover:shadow-md transition-all space-y-3 flex flex-col items-center justify-between text-center"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#030C1B] text-amber-400 flex items-center justify-center shadow-xs mx-auto">
                    <IconComp size={20} />
                  </div>
                  <h4 className="font-bold text-base text-[#030C1B] text-center">
                    {principle.title}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed text-center">
                    {principle.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section> */}

      {/* 7. Call To Action (Contact / Vision) */}
      <section className="bg-gradient-to-br from-[#07132B] via-[#030C1B] to-[#0A1633] text-white py-16 px-4 border-t border-white/10 relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center space-y-6 relative z-10">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            {activeContent.ctaTitle}
          </h2>

          <p className="text-slate-300 text-xs sm:text-base max-w-2xl mx-auto leading-relaxed">
            {activeContent.ctaSubtitle}
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider shadow-lg transition-all flex items-center gap-2"
            >
              <Phone size={15} />
              <span>Contact Secretariat</span>
            </Link>

            <Link
              to="/vision-mission"
              className="px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs uppercase tracking-wider border border-white/20 transition-all flex items-center gap-2"
            >
              <Eye size={15} className="text-amber-400" />
              <span>View Vision &amp; Mission</span>
            </Link>

            <Link
              to="/leadership-messages"
              className="px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs uppercase tracking-wider border border-white/20 transition-all flex items-center gap-2"
            >
              <Award size={15} className="text-amber-400" />
              <span>Leadership Messages</span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
