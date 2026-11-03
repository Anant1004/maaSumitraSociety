import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaQuoteLeft, FaCheckCircle, FaChevronDown, FaChevronUp
} from 'react-icons/fa';
import { FaArrowTrendUp } from 'react-icons/fa6';
import { fadeUp } from '../../animations/variants';

// Inlined secretary message
const societyData = {
  secretaryMessage: {
  "title": "Secretary’s Message (सचिव का संदेश)",
  "author": "Dhaneshwar Kumar Thakur",
  "authorHindi": "धनेश्वर कुमार ठाकुर",
  "designation": "Secretary (सचिव)",
  "organization": "Manju Aryan Educational & Welfare Society",
  "salutation": "Dear Friends, Well-wishers, and Respected Members of the Society,",
  "salutationHindi": "प्रिय मित्रों, शुभचिंतकों और समाज के सम्मानित अभिभावकों और प्रबुद्ध नागरिकों,",
  "greetings": "Greetings.",
  "greetingsHindi": "नमस्कार।",
  "paragraphsHindi": [
    "'मंजू आर्यन एजुकेशनल एंड वेलफेयर सोसाइटी' के सचिव के रूप में आपके साथ जुड़ना मेरे लिए अत्यंत गर्व और सौभाग्य की बात है। हमारी संस्था का मुख्य उद्देश्य समाज के हर वर्ग, विशेषकर वंचित और जरूरतमंद परिवारों तक गुणवत्तापूर्ण शिक्षा, स्वास्थ्य सेवाएँ और आत्मनिर्भरता के साधन पहुँचाना है।",
    "हमारा मानना है कि शिक्षा केवल अक्षरों का ज्ञान नहीं, बल्कि चरित्र निर्माण और समाज में सकारात्मक बदलाव का सबसे सशक्त माध्यम है। इसी सोच के साथ हमारी सोसाइटी द्वारा संचालित शैक्षणिक और सामाजिक अभियानों के माध्यम से हम युवाओं को न केवल उच्च शैक्षणिक और तकनीकी शिक्षा प्रदान कर रहे हैं, बल्कि उन्हें भविष्य की चुनौतियों के लिए कुशल और आत्मनिर्भर भी बना रहे हैं। हमारी संस्था विद्यार्थियों को एक ऐसा आधुनिक शैक्षणिक माहौल देने के लिए प्रतिबद्ध है जहाँ उनके ज्ञान और कौशल का सर्वांगीण विकास हो सके।",
    "यह यात्रा हमारे सभी सदस्यों, शिक्षकों, स्वयंसेवकों और दानदाताओं के निस्वार्थ सहयोग के बिना संभव नहीं थी। आप सभी का विश्वास ही हमारी असली ताकत है। हम आने वाले समय में अपने इन सेवा कार्यों और शैक्षणिक विज़न को पूरा करने के लिए पूरी तरह प्रतिबद्ध हैं।",
    "आइए, हम सब मिलकर एक ऐसे समावेशी और समृद्ध समाज का निर्माण करें जहाँ हर व्यक्ति को आगे बढ़ने का समान अवसर मिले।"
  ],
  "paragraphsEnglish": [
    "It is a matter of immense pride and privilege for me to connect with you as the Secretary of the 'Manju Aryan Educational & Welfare Society'. The core mission of our society is to provide quality education, accessible healthcare, and means of self-reliance to every section of society, especially the underprivileged and needy families.",
    "We firmly believe that education is not just about learning letters, but the most powerful medium for character building and driving positive social change. Guided by this vision, through our comprehensive educational programs and community initiatives, we are empowering the youth with quality education and skill development, preparing them for future challenges. Our Society is deeply committed to fostering an inclusive learning environment that ensures the holistic development of our students.",
    "This journey would not have been possible without the selfless support and dedication of our board members, faculty, volunteers, and donors. Your trust is our greatest strength. We stand fully committed to expanding our horizons and realizing this grand educational and social vision.",
    "Let us join hands to build an inclusive and prosperous society where every individual has an equal opportunity to thrive."
  ],
  "mottoHindi": "सशक्त शिक्षा, समृद्ध समाज।",
  "mottoEnglish": "Empowered Education, Prosperous Society.",
  "valedictionHindi": "धन्यवाद एवं शुभकामनाएँ,",
  "valedictionEnglish": "With warm regards and best wishes,",
  "image": "/assets/aboutRight.jpeg"
}
};

export default function SecretaryMessageSection() {
  const navigate = useNavigate();
  const [lang, setLang] = useState('en'); // 'en' for English, 'hi' for Hindi
  const [isExpanded, setIsExpanded] = useState(false);

  const activeData = {
    institutionName: 'Manju Aryan Educational & Welfare Society',
    institutionNameHindi: 'मंजू आर्यन एजुकेशनल एंड वेल्फेयर सोसाइटी',
    badge: 'MAEWS • Reg. No. 13 (2007-08)',
    badgeColor: 'bg-amber-500 text-navy-950',
    titleEnglish: "Secretary's Message",
    titleHindi: "सचिव का संदेश",
    subtitleEnglish: "Vision and message from the Secretary of Manju Aryan Educational & Welfare Society",
    subtitleHindi: "मंजू आर्यन एजुकेशनल एंड वेल्फेयर सोसाइटी के सचिव का विचार एवं संदेश",
    author: societyData.secretaryMessage.author || "Dhaneshwar Kumar Thakur",
    authorHindi: societyData.secretaryMessage.authorHindi || "धनेश्वर कुमार ठाकुर",
    designation: 'Secretary',
    designationHindi: 'सचिव',
    organization: societyData.secretaryMessage.organization,
    roleDesc: 'Manju Aryan Educational & Welfare Society',
    image: '/dhaneswarthakur.jpeg',
    mottoEnglish: societyData.secretaryMessage.mottoEnglish,
    mottoHindi: societyData.secretaryMessage.mottoHindi,
    salutation: societyData.secretaryMessage.salutation,
    salutationHindi: societyData.secretaryMessage.salutationHindi,
    greetings: societyData.secretaryMessage.greetings,
    greetingsHindi: societyData.secretaryMessage.greetingsHindi,
    paragraphsEnglish: societyData.secretaryMessage.paragraphsEnglish,
    paragraphsHindi: societyData.secretaryMessage.paragraphsHindi,
    valedictionEnglish: societyData.secretaryMessage.valedictionEnglish,
    valedictionHindi: societyData.secretaryMessage.valedictionHindi,
    targetPage: '/leadership-messages#secretary-message',
    targetPageLabel: 'Read Full Society Leadership Page',
    portalUrl: '/about-society',
    portalLabel: 'Learn More About Society →'
  };

  const currentParagraphs = lang === 'hi' ? activeData.paragraphsHindi : activeData.paragraphsEnglish;
  const displayedParagraphs = isExpanded ? currentParagraphs : currentParagraphs.slice(0, 2);

  return (
    <section id="secretary-message-section" className="py-10 md:py-14 bg-white text-[#111827] relative overflow-hidden">
      {/* Ambient Radial Spotlights */}
      <div className="absolute top-0 right-0 w-[600px] bg-[#1E40AF]/6 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] bg-[#F59E0B]/8 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-full mx-auto px-6 sm:px-10 lg:px-16 relative z-10 space-y-6">

        {/* Section Header with Bilingual Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200/80 pb-4 pt-2">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-blue-50 text-[#161F4C] border border-blue-200 text-xs font-bold uppercase tracking-wider">
              <span>{lang === 'hi' ? activeData.institutionNameHindi : activeData.institutionName}</span>
            </div>
            <motion.h2
              key={`title-${lang}`}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="font-serif font-extrabold text-2xl sm:text-3xl lg:text-4xl text-navy-950 tracking-tight"
            >
              {lang === 'hi' ? activeData.titleHindi : activeData.titleEnglish}
            </motion.h2>
            <p className="text-xs sm:text-sm text-slate-600 font-sans">
              {lang === 'hi' ? activeData.subtitleHindi : activeData.subtitleEnglish}
            </p>
          </div>

          {/* Language Switcher Toggle */}
          <div className="flex items-center bg-slate-200/80 p-1.5 rounded-2xl shrink-0 self-start md:self-auto border border-slate-300">
            <button
              onClick={() => setLang('hi')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 cursor-pointer ${lang === 'hi'
                  ? 'bg-navy-950 text-red-700 shadow-md'
                  : 'text-slate-700 hover:text-navy-950 font-semibold'
                }`}
            >
              <span>हिंदी संदेश</span>
            </button>
            <button
              onClick={() => setLang('en')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 cursor-pointer ${lang === 'en'
                  ? 'bg-navy-950 text-red-700 shadow-md'
                  : 'text-slate-700 hover:text-navy-950 font-semibold'
                }`}
            >
              <span>English Message</span>
            </button>
          </div>
        </div>

        {/* Grid Content Layout */}
        <AnimatePresence mode="wait">
          <motion.div
            key="content-society"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch"
          >

            {/* Left Column: Leader Profile Card */}
            <div className="lg:col-span-4 flex flex-col">
              <div className="p-6 md:p-7 rounded-3xl bg-gradient-to-br from-[#1e233f] via-[#3e4d2e] to-[#021031] text-white shadow-xl border border-white/10 relative overflow-hidden flex flex-col justify-between h-full space-y-5">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#F59E0B]/15 rounded-full blur-2xl pointer-events-none" />

                <div className="space-y-4">
                  {/* Image / Avatar Container */}
                  <div className="relative mx-auto w-full h-64 sm:h-80 rounded-2xl overflow-hidden border-4 border-[#B91C1C] shadow-xl group shrink-0 bg-slate-800">
                    <img
                      src={activeData.image}
                      alt={activeData.author}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent opacity-60" />
                  </div>

                  <div className="text-center space-y-1.5">
                    {/* <span className={`inline-block px-3 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider shadow ${activeData.badgeColor}`}>
                      {lang === 'hi' ? activeData.designationHindi : activeData.designation}
                    </span> */}
                    <h3 className="font-serif font-extrabold text-xl sm:text-2xl text-white">
                      {lang === 'hi' ? activeData.authorHindi : activeData.author}
                    </h3>
                    <p className="text-[11px] text-red-700 font-semibold uppercase tracking-wider">
                      {activeData.organization}
                    </p>
                    <p className="text-[11px] text-slate-300 font-sans pt-0.5">
                      {activeData.roleDesc}
                    </p>
                  </div>
                </div>

                {/* Motto Badge at bottom of profile */}
                <div className="p-3.5 rounded-xl bg-white/10 border border-white/15 text-center space-y-1">
                  <span className="text-[9px] text-red-700 uppercase font-bold tracking-widest block">Philosophy</span>
                  <p className="text-xs text-white font-serif font-bold italic leading-relaxed">
                    "{lang === 'hi' ? activeData.mottoHindi : activeData.mottoEnglish}"
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Full Message Body */}
            <div className="lg:col-span-8 flex flex-col">
              <div className="p-6 sm:p-8 md:p-9 flex-1 flex flex-col justify-between space-y-4 bg-slate-50/70 rounded-3xl border border-slate-200/80 shadow-sm">
                <div className="space-y-4">

                  {/* Salutation & Quote Header */}
                  <div className="flex items-start space-x-3 border-b border-slate-200/80 pb-3">
                    <div className="w-10 h-10 rounded-xl bg-gold-500/20 text-[#B91C1C] flex items-center justify-center text-lg shrink-0">
                      <FaQuoteLeft />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-base text-navy-950">
                        {lang === 'hi' ? activeData.salutationHindi : activeData.salutation}
                      </h4>
                      <span className="text-[11px] text-slate-500 font-medium">
                        {lang === 'hi' ? activeData.greetingsHindi : activeData.greetings}
                      </span>
                    </div>
                  </div>

                  {/* Paragraphs List */}
                  <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans font-normal">
                    {displayedParagraphs.map((para, idx) => (
                      <p key={idx} className="leading-relaxed">
                        {para}
                      </p>
                    ))}
                  </div>

                  {/* Read More / Read Less Toggle & Page Link */}
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    {currentParagraphs.length > 2 && (
                      <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-navy-900 hover:text-red-700 transition-colors cursor-pointer"
                      >
                        <span>{isExpanded ? (lang === 'hi' ? 'संक्षिप्त करें' : 'Show Less') : (lang === 'hi' ? 'पूरा संदेश पढ़ें' : 'Expand Message')}</span>
                        {isExpanded ? <FaChevronUp className="text-[10px]" /> : <FaChevronDown className="text-[10px]" />}
                      </button>
                    )}
                    <span className="text-slate-300 hidden sm:inline">•</span>
                    <button
                      onClick={() => navigate(activeData.targetPage)}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-navy-900 hover:text-red-700 transition-colors cursor-pointer"
                    >
                      <span>{lang === 'hi' ? `${activeData.authorHindi} का विस्तृत पृष्ठ` : activeData.targetPageLabel}</span>
                      <FaArrowTrendUp className="text-[10px]" />
                    </button>
                    <span className="text-slate-300 hidden sm:inline">•</span>
                    <button
                      onClick={() => navigate(activeData.portalUrl)}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#161F4C] hover:text-[#B91C1C] transition-colors cursor-pointer"
                    >
                      <span>{activeData.portalLabel}</span>
                    </button>
                  </div>
                </div>

                {/* Signature Valediction Block */}
                <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-6">
                  <div>
                    <p className="text-xs text-slate-500 italic">
                      {lang === 'hi' ? activeData.valedictionHindi : activeData.valedictionEnglish}
                    </p>
                    <p className="font-serif font-bold text-base text-navy-950 mt-0.5">
                      {lang === 'hi' ? activeData.authorHindi : activeData.author}
                    </p>
                    <p className="text-xs text-red-700 font-semibold">
                      {lang === 'hi' ? activeData.designationHindi : activeData.designation}, {activeData.organization}
                    </p>
                  </div>

                  <div className="inline-flex items-center space-x-2 text-xs font-bold text-emerald-700 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-200 shadow-sm">
                    <FaCheckCircle className="text-emerald-600" />
                    <span>Verified Executive &amp; Leadership Message</span>
                  </div>
                </div>

              </div>
            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
