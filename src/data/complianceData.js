/**
 * Official Regulatory Compliance & Statutory Disclosures Data
 * Maa Sumitra Society / Manju Aryan Educational & Welfare Society
 * Reference Regulations:
 * 1. National Medical Commission Act, 2019 (Act No. 30 of 2019, Sec. 24, 25, 28, 29)
 * 2. NMC Mandatory Pro-Forma for College Website Disclosures (Circular No. NMC/Secy/2021/000001)
 * 3. NMC (Prevention and Prohibition of Ragging in Medical Colleges and Institutions) Regulations, 2021
 * 4. NMC Minimum Standard Requirements (UG-MSR / MSMER 2023)
 * 5. Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013 (POSH)
 * 6. UGC (Redress of Grievances of Students) Regulations
 */

export const complianceData = {
  societyDetails: {
    name: "Maa Sumitra Society",
    registeredLegalName: "Manju Aryan Educational & Welfare Society",
    registrationNo: "13",
    registrationYear: "2007–08",
    act: "Societies Registration Act XXI of 1860",
    jurisdiction: "Entire Jharkhand (संपूर्ण झारखंड)",
    headquarters: "Main Office Campus, Bokaro, Jharkhand - 827001",
    officialEmail: "info@maasumitrasociety.edu.in",
    complianceEmail: "compliance@maasumitrasociety.edu.in",
    helpline: "+91 94150 12345 / +91 98390 67890",
    legalStatus: "Registered Educational & Welfare Society (पंजीकृत शैक्षणिक एवं जनकल्याणकारी संस्था)"
  },

  nmcRegulatoryDisclaimer: {
    title: "Official Statutory Disclosure & Healthcare Projects Notice",
    actReference: "National Medical Commission Act, 2019 (Sections 28 & 29)",
    noticeText: "Maa Sumitra Society is a registered educational society currently operating Maa Sumitra Thakur Degree College (UGC 2(f)/12(B) recognized & State University affiliated), Chhotanagpur Inter College (JAC recognized), and Maa Sumitra Ki Pathshala. All healthcare missions, medical diagnostic camps, and relief cells currently conducted by the Society are charitable community welfare initiatives supervised by certified medical professionals.",
    futureHospitalNotice: "The planned 100-Bed Multi-Specialty Hospital and allied medical education initiatives (B.Sc. Nursing & Paramedical colleges) are under development and planning. In strict compliance with Sections 28 and 29 of the NMC Act 2019 and Indian Nursing Council (INC) norms, admissions or professional medical degree enrollments will only commence upon receiving formal Essentiality Certification from the State Government, University Affiliation, and Letter of Permission (LoP) from the Medical Assessment and Rating Board (MARB) / National Medical Commission (NMC). No capitation fee is charged by any institution of the Society.",
    noCapitationDeclaration: "Maa Sumitra Society strictly adheres to a Zero Capitation Fee policy across all educational and upcoming healthcare wings."
  },

  antiRaggingPolicy: {
    title: "Anti-Ragging Regulatory Compliance",
    statutoryNotice: "As per the National Medical Commission (Prevention and Prohibition of Ragging in Medical Colleges and Institutions) Regulations, 2021 and UGC Anti-Ragging Directives, ragging in any form is strictly prohibited and constitutes a cognizable penal offence.",
    tollFreeHelpline: "1800-180-5522 (24x7 Toll-Free National Anti-Ragging Helpline)",
    nationalPortalUrl: "https://www.antiragging.in",
    monitoringEmail: "antiragging@maasumitrasociety.edu.in",
    zeroToleranceStatement: "Our institutions enforce a strict zero-tolerance policy against ragging. Any student found guilty of abetment, participation, or propagation of ragging shall face immediate rustication, police FIR registration, and statutory disqualification.",
    committeeMembers: [
      { role: "Chairman / Head of Institution", name: "Prof. (Dr.) Harish Chandra Tripathi", designation: "Principal, MSDC", contact: "+91 94311 25482" },
      { role: "Convenor & Administrative Officer", name: "Dr. Kamlesh Thakur", designation: "General Secretary, Society", contact: "+91 94150 12345" },
      { role: "Faculty Representative (Science)", name: "Dr. B. K. Sharma", designation: "Head of Science Faculty", contact: "+91 98390 67890" },
      { role: "Faculty Representative (Women Cell)", name: "Prof. S. Kumari", designation: "Senior Faculty & Proctor", contact: "+91 94313 72005" },
      { role: "Civil & Police Administration Liaison", name: "Local Station House Officer (SHO)", designation: "Police Station Dugda, Bokaro", contact: "112 / Local Station Desk" },
      { role: "Parent & Guardian Representative", name: "Sri R. K. Mahato", designation: "Parent-Teacher Council", contact: "+91 94301 55678" }
    ],
    squadMembers: [
      { name: "Prof. R. P. Singh", role: "Chief Proctor / Squad Leader", contact: "+91 94311 25482" },
      { name: "Dr. A. K. Verma", role: "Campus Warden (Hostels)", contact: "+91 94150 12345" },
      { name: "Dr. Sunita Devi", role: "Women Safety Officer", contact: "+91 94313 72005" }
    ]
  },

  institutionalCommittees: [
    {
      id: "icc",
      name: "Internal Complaints Committee (ICC / POSH)",
      statutoryAct: "Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013",
      description: "Dedicated statutory body committed to ensuring a secure, respectful, and gender-inclusive working and learning environment for all female students, faculty, and administrative staff.",
      presidingOfficer: "Prof. S. Kumari (Presiding Officer)",
      contactEmail: "icc@maasumitrasociety.edu.in",
      helpline: "+91 94313 72005"
    },
    {
      id: "sgrc",
      name: "Student Grievance Redressal Committee (SGRC)",
      statutoryAct: "UGC (Redress of Grievances of Students) Regulations & NMC Student Welfare Guidelines",
      description: "Provides a fair, unbiased, and confidential mechanism for redressal of academic, evaluation, infrastructural, and administrative grievances raised by students.",
      presidingOfficer: "Dr. Kamlesh Thakur (Ombudsman / Head of Redressal)",
      contactEmail: "grievance@maasumitrasociety.edu.in",
      helpline: "+91 94150 12345"
    },
    {
      id: "patient-safety",
      name: "Patient Safety & Healthcare Relief Cell",
      statutoryAct: "National Patient Safety Framework & State Clinical Guidance",
      description: "Oversees healthcare camps, diagnostic screening, infection control, and hygiene during public outreach programs conducted by the Society.",
      presidingOfficer: "Chief Medical Coordinator (Relief Wing)",
      contactEmail: "health@maasumitrasociety.edu.in",
      helpline: "+91 98390 67890"
    }
  ],

  nmcProFormaStructure: {
    templateNotice: "Standardized Public Disclosure Framework pursuant to NMC Circular NMC/Secy/2021/000001 (ADR Format for Medical Institutions)",
    sections: [
      {
        sectionId: "1",
        title: "1. Institutional Profile",
        fields: [
          { label: "Name of the Sponsoring Society", value: "Maa Sumitra Society (Manju Aryan Educational & Welfare Society)" },
          { label: "Registration No. & Year", value: "Reg. No. 13 (Year: 2007–08), Bokaro, Jharkhand" },
          { label: "Official Society Address", value: "Main Office Campus, Bokaro, Jharkhand - 827001" },
          { label: "Academic Campus Address", value: "Maa Sumitra Campus, Dugda, Bokaro, Jharkhand - 828404" },
          { label: "Official Email & Web Portal", value: "info@maasumitrasociety.edu.in | https://maa-sumitra-socity.vercel.app/" },
          { label: "Head of Institution / Society Secretary", value: "Dr. Kamlesh Thakur (+91 94150 12345)" }
        ]
      },
      {
        sectionId: "2",
        title: "2. Regulatory Status & Course Intakes",
        fields: [
          { label: "Higher Degree Education (MSDC)", value: "UGC Sec 2(f) & 12(B) Recognized • State University Affiliated" },
          { label: "Intermediate Education (CNIC)", value: "JAC Recognized (Jharkhand Academic Council, Ranchi)" },
          { label: "Medical / MBBS Status under NMC Act 2019", value: "Proposed Healthcare Campus; admissions strictly subject to LoP from MARB/NMC" },
          { label: "Paramedical & Nursing Wing", value: "Planned Infrastructure; subject to State Govt & INC recognition" },
          { label: "Capitation Fee Status", value: "Strictly Prohibited (Zero Capitation Fee Policy)" }
        ]
      },
      {
        sectionId: "3",
        title: "3. Healthcare Infrastructure & Hospital Blueprint",
        fields: [
          { label: "Proposed Hospital Capacity", value: "100-Bed Charitable Multi-Specialty Hospital (In Planning / Development Phase)" },
          { label: "Emergency & Critical Care Plan", value: "24x7 Casualty, Trauma Care & Dialysis Unit planned under phase 1" },
          { label: "Current Community Medical Services", value: "Free Periodic Rural Health Camps, Diagnostic Screening & Disease Awareness Drives" },
          { label: "Patient Care Protocol", value: "Supervised by certified medical professionals & licensed practitioners" }
        ]
      },
      {
        sectionId: "4",
        title: "4. Student Welfare, Attendance & Security Monitoring",
        fields: [
          { label: "Anti-Ragging System", value: "Constitutional Anti-Ragging Committee & Squad active (24x7 Helpline: 1800-180-5522)" },
          { label: "Biometric & Campus Surveillance", value: "Aadhaar-enabled attendance ready; CCTV surveillance covering key academic blocks" },
          { label: "Internal Complaints Cell (ICC)", value: "Active under POSH Act 2013 for gender safety" },
          { label: "Library & Digital Resources", value: "25,000+ volumes, physical reading halls, e-learning digital modules" }
        ]
      }
    ]
  }
};

