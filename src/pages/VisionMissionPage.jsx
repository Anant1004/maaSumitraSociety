import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FaEye, FaBullseye, FaHandsHelping, FaGraduationCap, 
  FaHospitalUser, FaUserNurse, FaUniversity, FaChild, 
  FaHome, FaPaw, FaChevronRight, FaCheckCircle, 
  FaFemale, FaRunning, FaMusic, FaComments, FaHeartbeat, 
  FaBookOpen, FaSchool, FaLaptopCode, FaArrowRight, FaShieldAlt
} from 'react-icons/fa';

export default function VisionMissionPage() {
  const [lang, setLang] = useState('hi'); // 'hi' for Hindi, 'en' for English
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

  const content = {
    hi: {
      toggleLabel: "हिंदी संदेश",
      headerBadge: "संस्था का संकल्प • Institutional Charter",
      headerTitle: "हमारा उद्देश्य और विजन",
      headerSubtitle: "झारखण्ड के ग्रामीण एवं वंचित क्षेत्रों में गुणवत्तापूर्ण उच्च शिक्षा, स्वास्थ्य रक्षा एवं समग्र सामाजिक कल्याण का रोडमैप",

      // Hero Overview Card (Merged Vision & Mission)
      heroCardTitle: "हमारा उद्देश्य और विजन (Our Vision & Mission)",
      heroCardSubtitle: "COMPREHENSIVE SOCIAL, EDUCATIONAL & HEALTHCARE MANDATE",
      heroIntro: "हमारा मुख्य उद्देश्य झारखण्ड प्रदेश के उन क्षेत्रों तक गुणवत्तापूर्ण और उच्च शिक्षा पहुँचाना है, जहाँ आज भी संसाधनों की कमी है। हम शिक्षा को केवल साक्षरता तक सीमित न रखकर, युवाओं को आत्मनिर्भर और समाज के प्रति जिम्मेदार नागरिक बनाने के मिशन पर काम कर रहे हैं। इसके साथ ही, समाज के वंचित, असहाय बुजुर्गों, अनाथ बच्चों और बेसहारा पशुओं की सेवा करना हमारा परम लक्ष्य है।",
      philosophyQuote: "शिक्षा और स्वास्थ्य ही समाज में वास्तविक और स्थाई बदलाव ला सकते हैं।",

      // 1. शिक्षा के क्षेत्र में हमारे प्रयास (Educational Initiatives)
      eduSectionTitle: "1. शिक्षा के क्षेत्र में हमारे प्रयास (Educational Initiatives)",
      eduSectionSubtitle: "ग्रामीण और गरीब पृष्ठभूमि से आने वाले छात्र-छात्राओं को उच्च शिक्षा के समान अवसर देने के लिए संस्था वर्तमान में निम्नलिखित शैक्षणिक संस्थानों की स्थापना कर उनका सफल संचालन कर रही है:",
      currentInstitutions: [
        {
          name: "छोटनागपुर इंटर कॉलेज",
          badge: "JAC मान्यता प्राप्त • दुगदा (बोकारो)",
          icon: FaSchool,
          desc: "ग्रामीण और शहरी युवाओं को उच्च माध्यमिक स्तर (11वीं और 12वीं - कला, विज्ञान एवं वाणिज्य) पर सुदृढ़, अनुशासित और भविष्योन्मुखी शैक्षणिक आधार प्रदान करना।",
          link: "/inter-college",
          linkText: "इंटर कॉलेज पोर्टल देखें"
        },
        {
          name: "माँ सुमित्रा ठाकुर डिग्री कॉलेज",
          badge: "JSOU अधिकृत अध्ययन केंद्र (Code: SCPA013)",
          icon: FaGraduationCap,
          desc: "इस कॉलेज के माध्यम से छात्र-छात्राओं को उच्च स्तर (Graduation Degree) की गुणवत्तापूर्ण शिक्षा दी जा रही है, जिससे उन्हें रोजगार और कॅरियर के नए अवसर मिल रहे हैं।",
          link: "/degree-college",
          linkText: "डिग्री कॉलेज पोर्टल देखें"
        },
        {
          name: "माँ सुमित्रा की पाठशाला (डिजिटल क्लासेस)",
          badge: "डिजिटल लर्निंग विंग • शिक्षा सबके द्वार",
          icon: FaLaptopCode,
          desc: "बदलते डिजिटल युग के साथ कदम मिलाने के लिए संस्था इस विशेष डिजिटल क्लासेस का संचालन कर रही है। इसके तहत गरीब और ग्रामीण क्षेत्रों के बच्चों को आधुनिक तकनीक और ऑनलाइन माध्यमों से शिक्षा प्रदान की जा रही है।",
          link: "/pathshala",
          linkText: "पाठशाला पोर्टल देखें"
        }
      ],

      // 2. स्वास्थ्य सेवा एवं गंभीर बीमारियों के खिलाफ अभियान (Healthcare Programs)
      healthSectionTitle: "2. स्वास्थ्य सेवा एवं गंभीर बीमारियों के खिलाफ अभियान (Healthcare Programs)",
      healthSectionSubtitle: "संस्था जन-स्वास्थ्य को लेकर बेहद गंभीर है। हम समाज को जानलेवा और गंभीर बीमारियों से बचाने तथा प्रभावित लोगों की मदद के लिए निरंतर कार्य कर रहे हैं:",
      healthInitiatives: [
        {
          title: "एड्स, टीबी, कैंसर, कुष्ठ एवं अन्य असाध्य रोगों का नियंत्रण",
          badge: "Critical Disease Control",
          icon: FaHeartbeat,
          desc: "समाज में एड्स (HIV/AIDS), टीबी (Tuberculosis), कैंसर, कुष्ठ एवं अन्य असाध्य रोगों के प्रति व्यापक जागरूकता फैलाना, समय पर निःशुल्क जांच सुनिश्चित करना और मरीजों को सही परामर्श व आर्थिक सहायता प्रदान करना।"
        },
        {
          title: "अन्य गंभीर बीमारियों के लिए चिकित्सा सहायता",
          badge: "Medical Assistance Camps",
          icon: FaHospitalUser,
          desc: "गरीब और असहाय परिवारों के लिए नियमित निःशुल्क स्वास्थ्य शिविर लगाना, दवाइयां वितरित करना और गंभीर बीमारियों के इलाज में यथासंभव चिकित्सकीय मदद पहुँचाना।"
        }
      ],

      // 3. महिला सशक्तिकरण (Women Empowerment)
      womenSectionTitle: "3. महिला सशक्तिकरण (Women Empowerment)",
      womenSectionSubtitle: "महिलाओं को आत्मनिर्भर और आर्थिक रूप से सुदृढ़ बनाना",
      womenDesc: "महिलाओं को आत्मनिर्भर और आर्थिक रूप से सुदृढ़ बनाना संस्था की शीर्ष प्राथमिकताओं में शामिल है। हम ग्रामीण और शहरी क्षेत्रों की महिलाओं के लिए कौशल विकास (Skill Development), स्वरोजगार के अवसर और उनके अधिकारों के प्रति जागरूकता कार्यक्रमों का आयोजन करते हैं, ताकि वे समाज में सम्मानजनक जीवन जी सकें।",

      // 4. खेलकूद और सांस्कृतिक गतिविधियाँ (Sports & Cultural Activities)
      sportsSectionTitle: "4. खेलकूद और सांस्कृतिक गतिविधियाँ (Sports & Cultural Activities)",
      sportsSectionSubtitle: "युवाओं की प्रतिभा को निखारने और उनके मानसिक व शारीरिक विकास के लिए संस्था समय-समय पर विभिन्न स्तरों पर प्रतियोगिताओं का आयोजन करती है:",
      sportsActivities: [
        {
          title: "खेलकूद प्रतियोगिताएं (Sports Tournaments)",
          badge: "खेल भावना एवं शारीरिक विकास",
          icon: FaRunning,
          desc: "खेल भावना को बढ़ावा देने, युवाओं को शारीरिक रूप से सशक्त बनाने और ग्रामीण खेल प्रतिभाओं को मंच देने के लिए विभिन्न खेल प्रतियोगिताओं का आयोजन।"
        },
        {
          title: "नृत्य एवं संगीत (Dance & Music)",
          badge: "सांस्कृतिक संरक्षण",
          icon: FaMusic,
          desc: "झारखंड की स्थानीय लोक कला, समृद्ध पारंपरिक संस्कृति और संगीत को जीवित रखने व युवा पीढ़ी में इसे बढ़ावा देने के निरंतर प्रयास।"
        },
        {
          title: "सेमिनार और वाद-विवाद (Seminars & Debates)",
          badge: "बौद्धिक एवं नेतृत्व कौशल",
          icon: FaComments,
          desc: "ज्वलंत सामाजिक मुद्दों पर बौद्धिक परिचर्चा, जागरूकता सेमिनार और वाद-विवाद प्रतियोगिताओं के जरिए युवाओं में नेतृत्व कौशल का विकास करना।"
        }
      ],

      seminarSpotlight: {
        badge: "आयोजित विशेष सेमिनार सत्र • Seminar Spotlight",
        title: "बाल श्रम उन्मूलन एवं शिक्षा का महत्व पर विशेष सेमिनार",
        definitionTitle: "सेमिनार क्या है? (What is a Seminar)",
        definitionText: "सेमिनार एक संरचित शैक्षणिक सत्र है जहां लोग किसी विशिष्ट विषय को सीखने और उस पर विचार-विमर्श करने के लिए एकत्र होते हैं। इसका उद्देश्य प्रतिभागियों को प्रासंगिक जानकारी, व्यावहारिक प्रशिक्षण और विषय की गहरी अंतर्दृष्टि प्रदान करना है।",
        eventText: "मंजू आर्यन एजुकेशनल एंड वेल्फेयर सोसाइटी द्वारा 'बाल श्रम उन्मूलन एवं शिक्षा का महत्व' (Child Labour and Importance of Education) विषय पर एक प्रेरणादायक सेमिनार का सफल आयोजन किया गया। इस सेमिनार में 18 ग्रामीणों व युवाओं ने सक्रिय भागीदारी की, जिससे उनके पाठ्यक्रम, व्यावहारिक कौशल, ज्ञान और सामाजिक चेतना में गुणात्मक सुधार हुआ।",
        topicTag: "विषय: बाल श्रम एवं शिक्षा का महत्व",
        participantsTag: "18+ ग्रामीण प्रतिभागी",
        organizerTag: "आयोजक: मंजू आर्यन सोसाइटी",
        image: "/assets/seminar.png"
      },

      // आगामी शैक्षणिक परियोजनाएं (Our Future Vision & Upcoming Educational Projects)
      futureEduTitle: "आगामी शैक्षणिक परियोजनाएं (Our Future Vision & Upcoming Educational Projects)",
      futureEduSubtitle: "समाज के गरीब, असहाय और मेधावी छात्र-छात्राओं को चिकित्सा एवं तकनीकी शिक्षा के क्षेत्र में समान अवसर देने के लिए, मंजू आर्यन सोसाइटी भविष्य में निम्नलिखित विश्वस्तरीय संस्थानों की स्थापना के लिए तेजी से प्रयासरत है:",
      upcomingInstitutions: [
        {
          title: "B.Sc. Nursing College",
          badge: "Healthcare & Women Empowerment",
          icon: FaUserNurse,
          desc: "क्षेत्र की बेटियों और युवाओं को नर्सिंग के क्षेत्र में उज्ज्वल करियर देने के लिए एक आधुनिक और सुसज्जित नर्सिंग कॉलेज की स्थापना।"
        },
        {
          title: "ANM / GNM संस्थान",
          badge: "Rural Healthcare Mandate",
          icon: FaHospitalUser,
          desc: "ग्रामीण क्षेत्रों में स्वास्थ्य सेवाओं को सुदृढ़ करने के लिए कुशल, प्रशिक्षित और संवेदनशील नर्सिंग स्टाफ तैयार करना।"
        },
        {
          title: "पैरामेडिकल कॉलेज (Para Medical College)",
          badge: "Allied Medical Sciences",
          icon: FaGraduationCap,
          desc: "लैब तकनीशियन, एक्स-रे तकनीशियन और अन्य मेडिकल सपोर्ट स्टाफ के लिए रोजगारपरक कोर्सेज की शुरुआत जिससे रोजगार के अवसर बढ़ें।"
        },
        {
          title: "विश्वविद्यालय (University) की स्थापना",
          badge: "Apex Academic Mandate",
          icon: FaUniversity,
          desc: "सुदूर क्षेत्रों के गरीब और असहाय विद्यार्थियों को एक ही छत के नीचे बेहद किफायती खर्च पर उच्च शोध और डिग्री शिक्षा प्रदान करने के लिए एक स्वायत्त विश्वविद्यालय (University) की स्थापना करना सोसाइटी का अंतिम लक्ष्य है।"
        }
      ],

      // आगामी सामाजिक परियोजनाएं (Upcoming Social Projects)
      futureSocialTitle: "आगामी सामाजिक परियोजनाएं (Upcoming Social Projects)",
      futureSocialSubtitle: "मंजू आर्यन एजुकेशनल एंड वेलफेयर सोसाइटी केवल शिक्षा तक ही सीमित नहीं है। हम समाज के हर वर्ग को सहारा देने के लिए प्रतिबद्ध हैं। भविष्य में संस्था निम्नलिखित दूरगामी परियोजनाओं की स्थापना पर तेजी से काम कर रही है:",
      upcomingSocialProjects: [
        {
          title: "अनाथालय (Orphanage)",
          badge: "Child Care & Protection",
          icon: FaChild,
          desc: "बेसहारा और अनाथ बच्चों को एक सुरक्षित परिवेश, प्यार, पोषण और गुणवत्तापूर्ण शिक्षा देकर उनके भविष्य को संवारना।"
        },
        {
          title: "वृद्धाश्रम (Old Age Home)",
          badge: "Senior Citizen Welfare",
          icon: FaHome,
          desc: "समाज के उन बुजुर्गों को एक सम्मानजनक, सुरक्षित और स्वास्थ्य सुविधाओं से युक्त आश्रय देना, जिन्हें अपनों का साथ नहीं मिल सका।"
        },
        {
          title: "गौशाला (Gaushala)",
          badge: "Animal Welfare & Care",
          icon: FaPaw,
          desc: "बेसहारा, वृद्ध और बीमार गायों की सुरक्षा, उचित देखभाल, आहार और नियमित चिकित्सा के लिए एक आधुनिक गौशाला की स्थापना करना।"
        }
      ],

      // हमसे जुड़ें (Join Us)
      joinTitle: "हमसे जुड़ें (Join Us)",
      joinDesc: "मंजू आर्यन एजुकेशनल एंड वेलफेयर सोसाइटी विश्वास रखती है कि एक मजबूत समाज का निर्माण सामूहिक प्रयासों से ही संभव है। यदि आप भी शिक्षा, स्वास्थ्य, पर्यावरण संरक्षण, नारी शक्ति और सामाजिक सुधार व कल्याण की इस यात्रा में हमारे सहभागी बनना चाहते हैं, तो आपका स्वागत है।",
      joinCta: "सहयोग करें / दान दें"
    },

    en: {
      toggleLabel: "English Message",
      headerBadge: "Institutional Charter • Manju Aryan Society",
      headerTitle: "Our Vision & Mission",
      headerSubtitle: "A strategic roadmap dedicated to higher education, public healthcare, and holistic social welfare across Jharkhand",

      // Hero Overview Card (Merged Vision & Mission)
      heroCardTitle: "Our Vision & Mission (हमारा उद्देश्य और विजन)",
      heroCardSubtitle: "COMPREHENSIVE SOCIAL, EDUCATIONAL & HEALTHCARE MANDATE",
      heroIntro: "Our primary objective is to deliver quality and higher education to the underserved regions of Jharkhand where access to resources remains scarce. We do not confine education merely to basic literacy; our mission is to empower young people to become self-reliant, skilled, and socially responsible citizens. Simultaneously, extending compassionate care and service to the underprivileged, elderly individuals in need, orphaned children, and abandoned animals is our ultimate noble objective.",
      philosophyQuote: "Education and Healthcare are the true foundations of lasting social transformation.",

      // 1. Educational Initiatives
      eduSectionTitle: "1. Educational Initiatives (शिक्षा के क्षेत्र में हमारे प्रयास)",
      eduSectionSubtitle: "To ensure equal opportunities in higher education for students from rural and economically weaker backgrounds, the Society currently establishes and successfully operates the following premier educational institutions:",
      currentInstitutions: [
        {
          name: "Chhotanagpur Inter College",
          badge: "Permanently JAC Recognized • Dugda, Bokaro",
          icon: FaSchool,
          desc: "Providing a robust, disciplined, and goal-oriented academic foundation at the Intermediate (+2 / Classes 11 & 12 in Arts, Science, and Commerce) level for rural and urban youth.",
          link: "/inter-college",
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
      womenSectionTitle: "3. Women Empowerment (महिला सशक्तिकरण)",
      womenSectionSubtitle: "Fostering Self-Reliance, Economic Independence & Dignity",
      womenDesc: "Enabling women to become self-reliant and economically empowered is one of the Society's foremost priorities. We conduct dedicated skill development programs, entrepreneurship workshops, and rights awareness sessions for women across rural and urban Jharkhand, empowering them to lead dignified and independent lives in society.",

      // 4. Sports & Cultural Activities
      sportsSectionTitle: "4. Sports & Cultural Activities (खेलकूद और सांस्कृतिक गतिविधियाँ)",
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
          badge: "Apex Academic Mandate",
          icon: FaUniversity,
          desc: "The ultimate vision of the Society is to establish an autonomous university delivering affordable, high-quality higher education, advanced degrees, and research opportunities under one roof for rural and remote students."
        }
      ],

      // Upcoming Social Projects
      futureSocialTitle: "Upcoming Social Projects (आगामी सामाजिक परियोजनाएं)",
      futureSocialSubtitle: "Manju Aryan Educational & Welfare Society extends its commitment far beyond education to support every vulnerable stratum of society through the following long-term initiatives:",
      upcomingSocialProjects: [
        {
          title: "Orphanage (अनाथालय)",
          badge: "Child Care & Protection",
          icon: FaChild,
          desc: "Providing abandoned and orphaned children with a secure, loving environment, nutritional care, and high-quality education to build an empowered future."
        },
        {
          title: "Old Age Home (वृद्धाश्रम)",
          badge: "Senior Citizen Welfare",
          icon: FaHome,
          desc: "Offering destitute elderly individuals a dignified, safe, and caring living home equipped with medical facilities and emotional companionship."
        },
        {
          title: "Gaushala (गौशाला - Cow Shelter)",
          badge: "Animal Welfare & Care",
          icon: FaPaw,
          desc: "Establishing a modern cow shelter dedicated to the rescue, nourishment, shelter, and continuous veterinary care of abandoned, sick, and injured cows."
        }
      ],

      // Join Us
      joinTitle: "Join Us (हमसे जुड़ें)",
      joinDesc: "Manju Aryan Educational & Welfare Society firmly believes that building a strong and compassionate society is only possible through collective endeavor. If you wish to join hands in this noble mission of education, healthcare, environmental protection, women empowerment, and social welfare, we warmly welcome you.",
      joinCta: "Support Us / Donate"
    }
  };

  const activeContent = content[lang];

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
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-extrabold text-white tracking-tight">
            {activeContent.headerTitle}
          </h1>
          <p className="text-slate-300 text-sm sm:text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            {activeContent.headerSubtitle}
          </p>
          <div className="flex items-center justify-center gap-2 text-xs text-slate-400 pt-2">
            <Link to="/" className="hover:text-amber-400 transition-colors">Home</Link>
            <FaChevronRight className="text-[10px]" />
            <span className="text-amber-400 font-semibold">{lang === 'hi' ? 'उद्देश्य और विजन' : 'Vision & Mission'}</span>
          </div>
        </div>
      </div>

      {/* 2. Bilingual Switcher Bar (Matches About Society Pill Exactly) */}
      <div className="sticky top-16 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 py-3 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          
          <div className="flex items-center gap-2 text-xs text-slate-600 font-medium">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>{lang === 'hi' ? 'भाषा का चयन करें (Select Language):' : 'Choose Reading Language:'}</span>
          </div>

          {/* Capsule Toggle Pill */}
          <div className="inline-flex items-center bg-slate-200/90 p-1 rounded-full border border-slate-300 shadow-inner">
            <button
              type="button"
              onClick={() => setLang('hi')}
              className={`px-5 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-extrabold transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                lang === 'hi'
                  ? 'bg-[#030C1B] text-[#B91C1C] shadow-md'
                  : 'text-slate-800 hover:text-[#030C1B] font-bold'
              }`}
            >
              <span>हिंदी संदेश</span>
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-5 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-extrabold transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                lang === 'en'
                  ? 'bg-[#030C1B] text-[#B91C1C] shadow-md'
                  : 'text-slate-800 hover:text-[#030C1B] font-bold'
              }`}
            >
              <span>English Message</span>
            </button>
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
                <h2 className="font-serif font-extrabold text-xl sm:text-2xl lg:text-3xl text-navy-950 tracking-tight">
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
                <p className="text-xs uppercase tracking-widest text-amber-400 font-bold">हमारा मूल संकल्प • Core Conviction</p>
                <p className="text-base sm:text-lg font-serif font-bold italic text-slate-100">
                  "{activeContent.philosophyQuote}"
                </p>
              </div>
            </div>
            <a 
              href="#educational-initiatives"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-navy-950 text-xs font-bold uppercase tracking-wider transition-colors shrink-0"
            >
              <span>{lang === 'hi' ? 'प्रयास देखें' : 'View Initiatives'}</span>
              <FaArrowRight />
            </a>
          </div>

        </section>


        {/* 4. 1. शिक्षा के क्षेत्र में हमारे प्रयास (Educational Initiatives) */}
        <section id="educational-initiatives" className="space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#161F4C] uppercase tracking-wider bg-blue-50 px-3.5 py-1.5 rounded-xl border border-blue-200/60 w-fit">
              <FaBookOpen />
              <span>{lang === 'hi' ? 'सक्रिय शैक्षणिक संस्थान' : 'Active Institutions'}</span>
            </div>
            <h2 className="font-serif font-extrabold text-2xl sm:text-3xl text-navy-950 tracking-tight">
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
                    <h3 className="font-serif font-bold text-xl text-navy-950">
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


        {/* 5. 2. स्वास्थ्य सेवा एवं गंभीर बीमारियों के खिलाफ अभियान (Healthcare Programs) */}
        <section id="healthcare-programs" className="space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold text-amber-900 uppercase tracking-wider bg-amber-50 px-3.5 py-1.5 rounded-xl border border-amber-200/60 w-fit">
              <FaHeartbeat className="text-amber-600" />
              <span>{lang === 'hi' ? 'जन-स्वास्थ्य मिशन' : 'Public Health Mission'}</span>
            </div>
            <h2 className="font-serif font-extrabold text-2xl sm:text-3xl text-navy-950 tracking-tight">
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
                    <h3 className="font-serif font-bold text-lg sm:text-xl text-navy-950">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed text-justify">
                      {item.desc}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs text-emerald-700 font-semibold">
                    <FaCheckCircle className="text-xs" />
                    <span>{lang === 'hi' ? 'सक्रिय समाज सेवा अभियान' : 'Active Community Outreach'}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>


        {/* 6. 3. महिला सशक्तिकरण (Women Empowerment) */}
        <section id="women-empowerment" className="bg-gradient-to-br from-pink-50 via-white to-amber-50/50 rounded-3xl p-6 sm:p-10 lg:p-12 border border-pink-200/80 shadow-md space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-pink-600 text-white flex items-center justify-center text-2xl shadow-md shrink-0">
              <FaFemale />
            </div>
            <div>
              <span className="text-xs font-bold text-pink-700 uppercase tracking-widest block">
                {activeContent.womenSectionSubtitle}
              </span>
              <h2 className="font-serif font-extrabold text-2xl sm:text-3xl text-navy-950 tracking-tight">
                {activeContent.womenSectionTitle}
              </h2>
            </div>
          </div>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed text-justify pt-1">
            {activeContent.womenDesc}
          </p>
        </section>


        {/* 7. 4. खेलकूद और सांस्कृतिक गतिविधियाँ (Sports & Cultural Activities) */}
        <section id="sports-culture" className="space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold text-emerald-900 uppercase tracking-wider bg-emerald-50 px-3.5 py-1.5 rounded-xl border border-emerald-200/60 w-fit">
              <FaRunning className="text-emerald-600" />
              <span>{lang === 'hi' ? 'सर्वांगीण युवा विकास' : 'Holistic Youth Development'}</span>
            </div>
            <h2 className="font-serif font-extrabold text-2xl sm:text-3xl text-navy-950 tracking-tight">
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
                    <h3 className="font-serif font-bold text-lg text-navy-950">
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
              {/* Image Section */}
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

              {/* Content Section */}
              <div className="md:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold uppercase tracking-wider border border-amber-200">
                  <FaComments className="text-amber-600" />
                  <span>{activeContent.seminarSpotlight.badge}</span>
                </div>

                <h3 className="font-serif font-extrabold text-xl sm:text-2xl text-navy-950 tracking-tight">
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


        {/* 8. आगामी शैक्षणिक परियोजनाएं (Our Future Vision & Upcoming Educational Projects) */}
        <section id="future-educational-projects" className="space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#161F4C] uppercase tracking-wider bg-blue-50 px-3.5 py-1.5 rounded-xl border border-blue-200/60 w-fit">
              <FaGraduationCap />
              <span>{lang === 'hi' ? 'भावी शैक्षणिक विजन' : 'Future Academic Roadmap'}</span>
            </div>
            <h2 className="font-serif font-extrabold text-2xl sm:text-3xl text-navy-950 tracking-tight">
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
                    <h3 className="font-serif font-bold text-lg sm:text-xl text-navy-950">
                      {goal.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify">
                      {goal.desc}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs text-amber-700 font-semibold">
                    <FaCheckCircle className="text-xs" />
                    <span>{lang === 'hi' ? 'प्रस्तावित परियोजना • विकासशील' : 'Proposed Mandate • In Development'}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>


        {/* 9. आगामी सामाजिक परियोजनाएं (Upcoming Social Projects) */}
        <section id="social-projects" className="space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold text-amber-900 uppercase tracking-wider bg-amber-50 px-3.5 py-1.5 rounded-xl border border-amber-200/60 w-fit">
              <FaHandsHelping className="text-amber-600" />
              <span>{lang === 'hi' ? 'सामाजिक दायित्व' : 'Community Welfare'}</span>
            </div>
            <h2 className="font-serif font-extrabold text-2xl sm:text-3xl text-navy-950 tracking-tight">
              {activeContent.futureSocialTitle}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-4xl">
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
                    <h3 className="font-serif font-bold text-xl text-navy-950">
                      {proj.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed text-justify">
                      {proj.desc}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs text-amber-800 font-semibold">
                    <FaCheckCircle className="text-amber-600 text-xs" />
                    <span>{lang === 'hi' ? 'परियोजना सक्रिय' : 'Active Project Mandate'}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>


        {/* 10. हमसे जुड़ें (Join Us) */}
        <section id="join-us" className="bg-gradient-to-r from-navy-950 via-[#0F172A] to-navy-950 text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden border border-slate-800">
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 text-amber-400 text-xs font-bold uppercase tracking-widest border border-amber-500/30">
              <FaHandsHelping /> <span>{activeContent.joinTitle}</span>
            </div>
            
            <h2 className="text-2xl sm:text-4xl font-serif font-extrabold text-white tracking-tight">
              {activeContent.joinTitle}
            </h2>

            <p className="text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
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
                <span>{lang === 'hi' ? 'संपर्क करें' : 'Contact Us'}</span>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
