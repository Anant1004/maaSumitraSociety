import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaQuoteLeft, FaCheckCircle, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import { FaArrowTrendUp } from 'react-icons/fa6';
import { fadeUp, slideLeft, slideRight } from '../../animations/variants';

// Inlined president message
const presidentMessage = {
  "title": "President’s Message (अध्यक्ष का संदेश)",
  "author": "Akhilanad Prasad",
  "authorHindi": "अखिलानंद प्रसाद",
  "designation": "President (अध्यक्ष)",
  "organization": "Manju Aryan Educational & Welfare Society",
  "salutation": "Dear Students, Parents, and Esteemed Members of the Community,",
  "salutationHindi": "प्रिय विद्यार्थियों, अभिभावकों और समाज के प्रबुद्ध नागरिकों,",
  "greetings": "Greetings.",
  "greetingsHindi": "नमस्कार।",
  "paragraphsHindi": [
    "'मंजू आर्यन एजुकेशनल एंड वेलफेयर सोसाइटी' के अध्यक्ष के रूप में आपके साथ यह संदेश साझा करते हुए मुझे अत्यंत हर्ष और गर्व की अनुभूति हो रही है। हमारी संस्था की स्थापना समाज के हर वर्ग को सशक्त बनाने और एक प्रगतिशील राष्ट्र के निर्माण में योगदान देने के महान संकल्प के साथ हुई थी।",
    "हमारा दृढ़ विश्वास है कि एक समृद्ध समाज की नींव मजबूत और सुलभ शिक्षा व्यवस्था पर टिकी होती है। इसी ध्येय को पूरा करने के लिए हमारी सोसाइटी निरंतर प्रयासरत है। हमारे शैक्षणिक एवं जनकल्याण प्रकल्प केवल किताबी ज्ञान देने तक सीमित नहीं हैं, बल्कि हम अपने छात्र-छात्राओं और युवाओं में नैतिक मूल्य, अनुशासन और नेतृत्व क्षमता का विकास कर रहे हैं ताकि वे भविष्य के जिम्मेदार नागरिक बन सकें।",
    "यह पूरी यात्रा हमारे मार्गदर्शकों, समर्पित शिक्षकों, प्रबंध समिति के सदस्यों और शुभचिंतकों के अटूट सहयोग के बिना संभव नहीं थी। मैं आप सभी के प्रति आभार व्यक्त करता हूँ और विश्वास दिलाता हूँ कि हमारी सोसाइटी शिक्षा और समाज कल्याण के अपने इस पवित्र मार्ग पर सदैव अडिग रहेगी।",
    "आइए, हम सब मिलकर शिक्षा की इस ज्योति को और अधिक प्रज्वलित करें।"
  ],
  "paragraphsEnglish": [
    "It gives me immense pleasure and a deep sense of pride to connect with you as the President of the 'Manju Aryan Educational & Welfare Society'. Our society was founded with a noble vision to empower every section of the community and contribute meaningfully to building a progressive nation.",
    "We firmly believe that the foundation of a prosperous society rests upon a strong, accessible, and inclusive educational system. Guided by this core philosophy, our Society is constantly striving for academic and social excellence. Our initiatives do not just focus on formal education; we are deeply committed to instilling strong moral values, discipline, and leadership qualities in our youth to prepare them as responsible future citizens.",
    "This transformative journey would not have been possible without the unwavering support of our mentors, dedicated faculty, management members, and well-wishers. I extend my heartfelt gratitude to everyone and assure you that our society will remain steadfast on this sacred path of education and social welfare.",
    "Let us all join hands to keep the flame of knowledge burning bright."
  ],
  "mottoHindi": "सशक्त शिक्षा, समृद्ध राष्ट्र।",
  "mottoEnglish": "Empowered Education, Prosperous Nation.",
  "valedictionHindi": "भविष्य के लिए हार्दिक शुभकामनाएँ।",
  "valedictionEnglish": "Wishing you all a bright and successful future ahead.",
  "image": "/profileHero1.jpg"
};

export default function PresidentMessageSection() {
  const navigate = useNavigate();
  const [lang, setLang] = useState('en'); // 'en' for English, 'hi' for Hindi
  const [isExpanded, setIsExpanded] = useState(false);

  const currentParagraphs = lang === 'hi' ? presidentMessage.paragraphsHindi : presidentMessage.paragraphsEnglish;
  const displayedParagraphs = isExpanded ? currentParagraphs : currentParagraphs.slice(0, 2);

  return (
    <section id="president-message-section" className="py-10 md:py-14 bg-white text-[#111827] relative overflow-hidden border-t border-slate-100">
      {/* Ambient Radial Spotlights */}
      <div className="absolute top-0 right-0 w-full bg-[#1E40AF]/6 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full bg-[#F59E0B]/8 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-full mx-auto px-6 sm:px-10 lg:px-16 relative z-10 space-y-6">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200/80 pb-4">
          <div className="space-y-1.5">
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="font-serif font-extrabold text-2xl sm:text-3xl lg:text-4xl text-navy-950 tracking-tight"
            >
              {lang === 'hi' ? 'अध्यक्ष का संदेश' : "President's Message"}
            </motion.h2>
            <p className="text-xs sm:text-sm text-slate-600 font-sans">
              {lang === 'hi' 
                ? 'मंजू आर्यन एजुकेशनल एंड वेल्फेयर सोसाइटी के अध्यक्ष का संदेश एवं मार्गदर्शन' 
                : 'Vision and guidance from the President of Manju Aryan Educational & Welfare Society'}
            </p>
          </div>

          {/* Language Switcher Toggle */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="flex items-center bg-slate-200/80 p-1.5 rounded-2xl shrink-0 self-start md:self-auto border border-slate-300"
          >
            <button
              onClick={() => setLang('hi')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 cursor-pointer ${
                lang === 'hi'
                  ? 'bg-navy-950 text-red-700 shadow-md'
                  : 'text-slate-700 hover:text-navy-950 font-semibold'
              }`}
            >
              <span>हिंदी संदेश</span>
            </button>
            <button
              onClick={() => setLang('en')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 cursor-pointer ${
                lang === 'en'
                  ? 'bg-navy-950 text-red-700 shadow-md'
                  : 'text-slate-700 hover:text-navy-950 font-semibold'
              }`}
            >
              <span>English Message</span>
            </button>
          </motion.div>
        </div>

        {/* Grid Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">

          {/* Left Column: President Profile Card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideRight}
            className="lg:col-span-4 flex flex-col"
          >
            <div className="p-6 md:p-7 rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white shadow-xl border border-white/10 relative overflow-hidden flex flex-col justify-between h-full space-y-5">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#B91C1C]/15 rounded-full blur-2xl pointer-events-none" />

              <div className="space-y-4">
                {/* President Image / Avatar Container */}
                <div className="relative mx-auto w-full h-64 sm:h-80 rounded-2xl overflow-hidden border-4 border-[#B91C1C] shadow-xl group shrink-0">
                  <img
                    src={presidentMessage.image}
                    alt={presidentMessage.author}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent opacity-60" />
                </div>

                <div className="text-center space-y-1.5">
                  {/* <span className="inline-block px-3 py-0.5 rounded-full text-[10px] font-extrabold bg-[#B91C1C] text-white uppercase tracking-wider shadow">
                    {lang === 'hi' ? presidentMessage.designation : 'President'}
                  </span> */}
                  <h3 className="font-serif font-extrabold text-xl sm:text-2xl text-white">
                    {lang === 'hi' ? presidentMessage.authorHindi : presidentMessage.author}
                  </h3>
                  <p className="text-[11px] text-red-700 font-semibold uppercase tracking-wider">
                    {presidentMessage.organization}
                  </p>
                  <p className="text-[11px] text-slate-300 font-sans pt-0.5">
                    Eminent Educationist & Social Visionary • प्रख्यात शिक्षाविद् एवं दूरदर्शी
                  </p>
                </div>
              </div>

              {/* Motto Badge at bottom of profile */}
              <div className="p-3 rounded-xl bg-white/10 border border-white/15 text-center space-y-0.5">
                <span className="text-[9px] text-red-700 uppercase font-bold tracking-widest block">Core Philosophy</span>
                <p className="text-xs text-white font-serif font-bold italic">
                  "{lang === 'hi' ? presidentMessage.mottoHindi : presidentMessage.mottoEnglish}"
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Full Message Body */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideLeft}
            className="lg:col-span-8 flex flex-col"
          >
            <div className="p-6 sm:p-8 md:p-9 flex-1 flex flex-col justify-between space-y-4">

              <div className="space-y-4">
                {/* Salutation & Quote Header */}
                <div className="flex items-start space-x-3 border-b border-slate-100 pb-3">
                  <div className="w-10 h-10 rounded-xl bg-gold-500/20 text-[#B91C1C] flex items-center justify-center text-lg shrink-0">
                    <FaQuoteLeft />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-base text-navy-950">
                      {lang === 'hi' ? presidentMessage.salutationHindi : presidentMessage.salutation}
                    </h4>
                    <span className="text-[11px] text-slate-500 font-medium">
                      {lang === 'hi' ? presidentMessage.greetingsHindi : presidentMessage.greetings}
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
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  {currentParagraphs.length > 2 && (
                    <button
                      onClick={() => setIsExpanded(!isExpanded)}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold text-navy-900 hover:text-red-700 transition-colors cursor-pointer"
                    >
                      <span>{isExpanded ? (lang === 'hi' ? 'संक्षिप्त करें' : 'Show Less') : (lang === 'hi' ? 'विस्तार से देखें' : 'Expand')}</span>
                      {isExpanded ? <FaChevronUp className="text-[10px]" /> : <FaChevronDown className="text-[10px]" />}
                    </button>
                  )}
                  <span className="text-slate-300 hidden sm:inline">•</span>
                  <button
                    onClick={() => navigate('/leadership-messages#president-message')}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-navy-900 hover:text-red-700 transition-colors cursor-pointer"
                  >
                    <span>{lang === 'hi' ? 'पूरा संदेश पढ़ें (नये पेज पर)' : 'Read Full Message Page'}</span>
                    <FaArrowTrendUp className="text-[10px]" />
                  </button>
                </div>
              </div>

              {/* Signature Valediction Block */}
              <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-6">
                <div>
                  <p className="text-xs text-slate-500 italic">
                    {lang === 'hi' ? presidentMessage.valedictionHindi : presidentMessage.valedictionEnglish}
                  </p>
                  <p className="font-serif font-bold text-base text-navy-950 mt-0.5">
                    {lang === 'hi' ? presidentMessage.authorHindi : presidentMessage.author}
                  </p>
                  <p className="text-xs text-red-700 font-semibold">
                    {lang === 'hi' ? presidentMessage.designation : 'President'}, Manju Aryan Educational & Welfare Society
                  </p>
                </div>

                <div className="inline-flex items-center space-x-2 text-xs font-bold text-emerald-700 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-200">
                  <FaCheckCircle className="text-emerald-600" />
                  <span>Verified Executive Message</span>
                </div>
              </div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
