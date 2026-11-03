import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaUserTie, FaQuoteLeft, FaCheckCircle, FaChevronRight } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

// Inlined leadership messages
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
const secretaryMessage = {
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
};

export default function LeadershipMessagesPage() {
  const { lang } = useLanguage();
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
            <FaUserTie /> <span>Executive Governance • संस्था का नेतृत्व</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-white tracking-tight">
            {lang === 'hi' ? 'अध्यक्ष एवं सचिव का संदेश' : 'Leadership Messages'}
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed font-sans">
            {lang === 'hi'
              ? 'मंजू आर्यन एजुकेशनल एंड वेल्फेयर सोसाइटी के अध्यक्ष एवं सचिव का संपूर्ण विचार, विज़न एवं आधिकारिक संदेश'
              : 'Complete official addresses and vision statements from the President and Secretary of Manju Aryan Educational & Welfare Society.'}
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
            <h2 className="font-serif font-extrabold text-2xl sm:text-4xl text-navy-950 mt-1">
              {lang === 'hi' ? presidentMessage.title : "President's Message (अध्यक्ष का संदेश)"}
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
                  {lang === 'hi' ? presidentMessage.designation : 'President'}
                </span>
                <h3 className="font-serif font-extrabold text-xl text-white">
                  {lang === 'hi' ? presidentMessage.authorHindi : presidentMessage.author}
                </h3>
                <p className="text-[11px] text-gold-400 font-semibold uppercase">
                  {presidentMessage.organization}
                </p>
                <p className="text-[11px] text-slate-300 font-sans pt-0.5">
                  Eminent Educationist & Social Visionary
                </p>
              </div>
              <div className="p-3 rounded-xl bg-white/10 text-center text-xs text-white font-serif italic">
                "{lang === 'hi' ? presidentMessage.mottoHindi : presidentMessage.mottoEnglish}"
              </div>
            </div>

            {/* Message Body */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-start space-x-3 border-b border-slate-100 pb-3">
                <div className="w-10 h-10 rounded-xl bg-gold-500/20 text-[#D97706] flex items-center justify-center text-lg shrink-0">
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

              <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans font-normal">
                {(lang === 'hi' ? presidentMessage.paragraphsHindi : presidentMessage.paragraphsEnglish).map((para, idx) => (
                  <p key={idx} className="leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>

              <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-6">
                <div>
                  <p className="text-xs text-slate-500 italic">
                    {lang === 'hi' ? presidentMessage.valedictionHindi : presidentMessage.valedictionEnglish}
                  </p>
                  <p className="font-serif font-bold text-base text-navy-950 mt-0.5">
                    [{lang === 'hi' ? presidentMessage.authorHindi : presidentMessage.author}]
                  </p>
                  <p className="text-xs text-gold-600 font-semibold">
                    {lang === 'hi' ? presidentMessage.designation : 'President'}, Manju Aryan Educational & Welfare Society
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
            <h2 className="font-serif font-extrabold text-2xl sm:text-4xl text-navy-950 mt-1">
              {lang === 'hi' ? secretaryMessage.title : "Secretary's Message (सचिव का संदेश)"}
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
                  {lang === 'hi' ? secretaryMessage.designation : 'Secretary'}
                </span>
                <h3 className="font-serif font-extrabold text-xl text-white">
                  {lang === 'hi' ? secretaryMessage.authorHindi : secretaryMessage.author}
                </h3>
                <p className="text-[11px] text-gold-400 font-semibold uppercase">
                  {secretaryMessage.organization}
                </p>
                <p className="text-[11px] text-slate-300 font-sans pt-0.5">
                  Social Reformer & Managing Trustee
                </p>
              </div>
              <div className="p-3 rounded-xl bg-white/10 text-center text-xs text-white font-serif italic">
                "{lang === 'hi' ? secretaryMessage.mottoHindi : secretaryMessage.mottoEnglish}"
              </div>
            </div>

            {/* Message Body */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-start space-x-3 border-b border-slate-100 pb-3">
                <div className="w-10 h-10 rounded-xl bg-gold-500/20 text-[#D97706] flex items-center justify-center text-lg shrink-0">
                  <FaQuoteLeft />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-base text-navy-950">
                    {lang === 'hi' ? secretaryMessage.salutationHindi : secretaryMessage.salutation}
                  </h4>
                  <span className="text-[11px] text-slate-500 font-medium">
                    {lang === 'hi' ? secretaryMessage.greetingsHindi : secretaryMessage.greetings}
                  </span>
                </div>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans font-normal">
                {(lang === 'hi' ? secretaryMessage.paragraphsHindi : secretaryMessage.paragraphsEnglish).map((para, idx) => (
                  <p key={idx} className="leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>

              <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-6">
                <div>
                  <p className="text-xs text-slate-500 italic">
                    {lang === 'hi' ? secretaryMessage.valedictionHindi : secretaryMessage.valedictionEnglish}
                  </p>
                  <p className="font-serif font-bold text-base text-navy-950 mt-0.5">
                    {lang === 'hi' ? secretaryMessage.authorHindi : secretaryMessage.author}
                  </p>
                  <p className="text-xs text-gold-600 font-semibold">
                    {lang === 'hi' ? secretaryMessage.designation : 'Secretary'}, Manju Aryan Educational & Welfare Society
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
