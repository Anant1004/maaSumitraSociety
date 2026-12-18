import React, { useState } from 'react';
import {
  Phone, Mail, MapPin, Clock, Send, CheckCircle2,
  ShieldCheck, Users, Landmark, UserCheck, BookOpen, Stethoscope, HeartHandshake, Sparkles
} from 'lucide-react';

// Inlined society contact & governing body
const societyData = {
  name: "Manju Aryan Educational & Welfare Society",
  phone: "+91 94150 12345 / +91 98390 67890",
  altPhone: undefined,
  email: "info@maasumitrasociety.edu.in",
  headquarters: "Main Office Campus, Bokaro, Jharkhand - 827001",
  governingBody: [
    {
      "name": "Akhilanad Prasad",
      "designation": "President",
      "role": "Eminent Educationist and Social Visionary"
    },
    {
      "name": "Dhaneshwar Kumar Thakur",
      "designation": "Secretary",
      "role": "Social Reformer and Managing Trustee"
    },
    {
      "name": "Dr. Kamlesh Thakur",
      "designation": "Founder & Chief Patron",
      "role": "Visionary Founder and Academic Director"
    }
  ]
};

export default function ContactSection() {
  const [selectedDesk, setSelectedDesk] = useState('all');
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: 'Central Society Secretariat',
    subject: 'General Society Inquiry',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        department: 'Central Society Secretariat',
        subject: 'General Society Inquiry',
        message: ''
      });
    }, 4000);
  };

  // const desksList = [
  //   {
  //     id: 'secretariat',
  //     name: societyData.name,
  //     shortName: 'Central Society Secretariat & Head Office',
  //     code: 'Reg. No. 13 (2007–08)',
  //     badge: 'bg-amber-500 text-slate-950 font-bold',
  //     icon: Landmark,
  //     desc: '  Executive Leadership, Governance & Administration',
  //     phone: societyData.phone || '+91 94311 25482',
  //     altPhone: societyData.altPhone || '+91 98351 44520',
  //     email: societyData.email || 'info@maasumitrasociety.edu.in',
  //     address: societyData.headquarters || 'Dugda, Bokaro, Jharkhand - 828404',
  //     hours: 'Mon – Sat: 09:30 AM – 05:00 PM',
  //     actionText: 'View Society Leadership →',
  //     portalLink: '/about-society'
  //   },
  //   {
  //     id: 'health',
  //     name: 'Healthcare & Free Medical Relief Cell',
  //     shortName: 'Healthcare & Medical Relief Cell',
  //     code: 'MAEWS Health Wing',
  //     badge: 'bg-rose-600 text-white font-bold',
  //     icon: Stethoscope,
  //     desc: 'Free Diagnostic Camps, TB/Cancer Awareness & Medical Aid',
  //     phone: '+91 94311 25482',
  //     altPhone: '+91 98351 44520',
  //     email: 'health@maasumitrasociety.edu.in',
  //     address: 'Medical Relief Cell, Dugda, Bokaro, Jharkhand - 828404',
  //     hours: 'Mon – Sat: 09:00 AM – 05:30 PM',
  //     actionText: 'Explore Health Initiatives →',
  //     portalLink: '/vision-mission#healthcare-programs'
  //   },
  //   {
  //     id: 'education',
  //     name: 'Educational Aid & Scholarship Assistance Cell',
  //     shortName: 'Education & Scholarship Wing',
  //     code: 'MAEWS Student Aid',
  //     badge: 'bg-blue-600 text-white font-bold',
  //     icon: BookOpen,
  //     desc: 'Merit Scholarships, Free Book Banks & Digital Study Centers',
  //     phone: '+91 94311 25482',
  //     altPhone: '+91 98351 44520',
  //     email: 'education@maasumitrasociety.edu.in',
  //     address: 'Educational Support Desk, Dugda, Bokaro, Jharkhand - 828404',
  //     hours: 'Mon – Sat: 09:30 AM – 05:00 PM',
  //     actionText: 'Explore Educational Programs →',
  //     portalLink: '/vision-mission#educational-initiatives'
  //   },
  //   {
  //     id: 'welfare',
  //     name: 'Social Welfare & Women Empowerment Wing',
  //     shortName: 'Welfare & Women Empowerment Wing',
  //     code: 'MAEWS Welfare Wing',
  //     badge: 'bg-emerald-600 text-white font-bold',
  //     icon: HeartHandshake,
  //     desc: 'Vocational Training, Rural Relief & Women Self-Help Groups',
  //     phone: '+91 94311 25482',
  //     altPhone: '+91 98351 44520',
  //     email: 'welfare@maasumitrasociety.edu.in',
  //     address: 'Community Outreach Wing, Bokaro, Jharkhand - 828404',
  //     hours: 'Mon – Sat: 10:00 AM – 04:30 PM',
  //     actionText: 'Explore Welfare Initiatives →',
  //     portalLink: '/vision-mission#women-empowerment'
  //   }
  // ];

  // const filteredCards = selectedDesk === 'all'
  //   ? desksList
  //   : desksList.filter(item => item.id === selectedDesk);

  return (
    <section id="contact" className="py-16 sm:py-20 bg-slate-50 text-white relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-14">

        {/* Header */}
        {/* <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-amber-400 border border-amber-500/30 text-xs font-bold uppercase tracking-wider">
            <Phone size={14} className="text-amber-400" />
            <span>Dedicated Contact Directory</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-white tracking-tight">
            Society Headquarters &amp; Specialized Desks
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Direct desks, phone lines, and official headquarters for all divisions of Manju Aryan Educational &amp; Welfare Society.
          </p>
        </div> */}

        {/* --- Department / Desk Selector Bar --- */}
        {/* <div className="flex items-center justify-center flex-wrap gap-2 max-w-4xl mx-auto">
          <button
            onClick={() => setSelectedDesk('all')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${selectedDesk === 'all'
              ? 'bg-amber-500 text-slate-950 shadow-md'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
              }`}
          >
            All Society Desks
          </button>
          {desksList.map((desk) => (
            <button
              key={desk.id}
              onClick={() => setSelectedDesk(desk.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${selectedDesk === desk.id
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
                }`}
            >
              {desk.shortName}
            </button>
          ))}
        </div> */}

        {/* --- Society Department Cards --- */}
        {/* <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {filteredCards.map((desk) => {
            const Icon = desk.icon;
            return (
              <div
                key={desk.id}
                className="bg-slate-800/90 rounded-3xl p-6 sm:p-7 border border-slate-700/80 shadow-xl space-y-4 hover:border-[#B91C1C]/40 transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center text-[#B91C1C] shrink-0 shadow-md">
                      <Icon size={22} />
                    </div>
                    <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full ${desk.badge}`}>
                      {desk.code}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif font-bold text-lg text-white leading-tight">
                      {desk.name}
                    </h3>
                    <p className="text-xs text-red-400 font-medium mt-1">{desk.desc}</p>
                  </div>

                  <div className="space-y-2.5 text-xs text-slate-300 border-t border-slate-700/60 pt-3">
                    <div className="flex items-start gap-2.5">
                      <MapPin size={15} className="text-[#B91C1C] shrink-0 mt-0.5" />
                      <span className="leading-snug">{desk.address}</span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <Phone size={15} className="text-[#B91C1C] shrink-0" />
                      <a href={`tel:${desk.phone.replace(/[^0-9+]/g, '')}`} className="hover:text-red-300 font-bold">
                        {desk.phone}
                      </a>
                      {desk.altPhone && <span className="text-slate-400 text-[11px]">/ {desk.altPhone}</span>}
                    </div>

                    <div className="flex items-center gap-2.5">
                      <Mail size={15} className="text-[#B91C1C] shrink-0" />
                      <a href={`mailto:${desk.email}`} className="text-slate-300 hover:text-red-300 truncate">
                        {desk.email}
                      </a>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <Clock size={15} className="text-[#B91C1C] shrink-0" />
                      <span className="text-[11px] text-slate-400">{desk.hours}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-700/60">
                  <a
                    href={desk.portalLink}
                    className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-950 text-slate-200 hover:text-white text-xs font-bold flex items-center justify-center gap-1.5 border border-slate-700 transition-colors"
                  >
                    <span>{desk.actionText}</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div> */}

        {/* --- Interactive Society Inquiry Form & Governing Committee --- */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Governing Body Executive Committee Overview */}
          <div className="lg:col-span-5 bg-slate-800/80 p-7 sm:p-8 rounded-3xl border border-slate-700 shadow-xl space-y-6">
            <div className="border-b border-slate-700 pb-4">
              <span className="text-amber-400 text-xs font-bold uppercase tracking-widest block">Executive Leadership</span>
              <h3 className="text-xl font-bold text-white">
                Governing Body & Executive Committee
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Executive administration overseeing all educational initiatives, healthcare programs, and community welfare projects.
              </p>
            </div>

            <div className="space-y-4">
              {societyData.governingBody?.map((member, idx) => (
                <div key={idx} className="bg-slate-900/80 p-4 rounded-2xl border border-slate-700/70 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#B91C1C] text-white font-bold flex items-center justify-center shadow-xs shrink-0">
                      <UserCheck size={18} />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-white">{member.name}</h4>
                      <p className="text-amber-400 text-[11px] font-semibold">{member.designation}</p>
                    </div>
                  </div>
                  <span className="bg-slate-800 text-slate-300 text-[11px] font-semibold px-2.5 py-1 rounded-md border border-slate-700 shrink-0">
                    {member.role}
                  </span>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200/90 leading-relaxed">
              <strong className="text-amber-300 block mb-1">Administrative Transparency:</strong>
              Registered under Societies Registration Act 21, 1860 (Registration No. 13/2007-08). All community welfare, healthcare camps, and educational aid operate under the direct oversight of the Society executive committee.
            </div>
          </div>

          {/* Right Column: Routing Inquiry Form */}
          <div className="lg:col-span-7 bg-white text-slate-900 p-7 sm:p-9 rounded-3xl border border-slate-200 shadow-2xl space-y-6">
            <div>
              <span className="text-[#161F4C] text-xs font-bold uppercase tracking-wider block">Unified Inquiry Desk</span>
              <h3 className="font-serif font-bold text-xl sm:text-2xl text-slate-900">
                Send an Inquiry to Society Leadership
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                Select your department and inquiry type below. Your message will be routed directly to the designated officer.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                <CheckCircle2 size={48} className="text-emerald-600 mx-auto" />
                <h4 className="text-lg font-bold text-slate-900 font-serif">Message Dispatched Successfully!</h4>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  Your inquiry has been routed to the {formData.department} desk. An administrative officer will respond within 24 business hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Select Department / Cell *</label>
                    <select
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-[#161F4C] focus:outline-none bg-white font-medium"
                    >
                      <option value="Central Society Secretariat">Central Society Secretariat (Head Office)</option>
                      <option value="Healthcare & Medical Relief Cell">Healthcare &amp; Free Medical Camps Cell</option>
                      <option value="Educational Aid & Scholarship Assistance Cell">Educational Aid &amp; Scholarship Cell</option>
                      <option value="Social Welfare & Women Empowerment Wing">Social Welfare &amp; Women Empowerment Wing</option>
                      <option value="Donations & 80G Tax Exemption Desk">Donations &amp; 80G Tax Receipts Desk</option>
                      <option value="Volunteer & Community Outreach Desk">Volunteering &amp; Community Outreach</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Select Inquiry Subject *</label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-[#161F4C] focus:outline-none bg-white font-medium"
                    >
                      <option value="General Society Inquiry">General Society Inquiry</option>
                      <option value="Free Health Camp / Medical Relief Request">Free Health Camp / Medical Relief Request</option>
                      <option value="Scholarship & Student Educational Support">Scholarship &amp; Educational Aid</option>
                      <option value="Women Skill Development & Self-Help Group">Women Skill Development &amp; Self-Reliance</option>
                      <option value="Donations, CSR Grants & 80G Receipt">Donations, CSR Grants &amp; 80G Receipts</option>
                      <option value="Volunteer & Partnership Proposal">Volunteer &amp; Social Partnership</option>
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Ramesh Kumar"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-[#161F4C] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Contact Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-[#161F4C] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Email Address (Optional)</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="user@example.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-[#161F4C] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Message / Inquiry Details *</label>
                  <textarea
                    rows="4"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write your message, collaboration request, or question here..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-[#161F4C] focus:outline-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#161F4C] hover:bg-[#0F1638] text-white font-extrabold text-xs uppercase tracking-wider shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send size={15} /> Send Routed Inquiry
                </button>
              </form>
            )}

            <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
              <span className="flex items-center gap-1">
                <ShieldCheck size={13} className="text-emerald-600" /> Official Society Secretariat Helpdesk
              </span>
              <span className="flex items-center gap-1">
                <Clock size={13} className="text-amber-600" /> Avg. response time: &lt; 24h
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
