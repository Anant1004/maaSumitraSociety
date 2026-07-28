# BRAIN.md — Single Source of Truth & System Architecture Blueprint

> **Project**: Maa Sumitra Educational & Welfare Society (मंजू आर्यन एजुकेशनल एंड वेल्फेयर सोसाइटी) & Maa Sumitra Degree College  
> **Repository**: `MSTDSociety`  
> **Tech Stack**: React 19, Vite 8, Tailwind CSS v4, React Router v7, Lucide React, Oxlint  
> **Last System Audit**: July 2026  

---

## 1. System Overview & Core Purpose

### 1.1 Institutional Background & Business Domain
The `MSTDSociety` codebase is an enterprise-grade, high-performance web platform built for **Manju Aryan Educational and Welfare Society** (*मंजू आर्यन एजुकेशनल एंड वेल्फेयर सोसाइटी*, Reg. No. 13, 2007-08, Bokaro, Jharkhand) and its flagship educational wing **Maa Sumitra Degree College (MSDC)** (*Affiliated to State University & Recognized by UGC under Section 2(f) & 12(B)*).

The platform serves four distinct primary audiences:
1. **Prospective Students**: Explore 15+ Undergraduate (B.A., B.Sc., B.Com.), Professional (B.Ed.), and Postgraduate (M.A., M.Sc., M.Com.) programs; submit digital admission applications; and calculate eligibility.
2. **Current Students & Alumni**: Access examination notices, semester fee structures, academic calendars, and log into the Student/Faculty Web Portal.
3. **Institutional Stakeholders & Regulatory Bodies**: Audit society credentials, UGC/NCTE/NAAC affiliations, leadership messages, governing body profiles, and registered mandates across Education (*शिक्षा*), Healthcare (*चिकित्सा*), and Public Welfare (*जनकल्याण*).
4. **Donors & Welfare Supporters**: Review public welfare projects, obtain verified registration information, and copy direct bank transfer details for tax-exempt educational scholarships and healthcare drives.

```
+-----------------------------------------------------------------------------------+
|                        MANJU ARYAN EDUCATIONAL & WELFARE SOCIETY                  |
|                             Reg No: 13 | Year: 2007-08                              |
+-----------------------------------------------------------------------------------+
                                          |
      +-----------------------------------+-----------------------------------+
      |                                   |                                   |
+---------------------------+   +---------------------------+   +---------------------------+
| Maa Sumitra Degree        |   | Maa Sumitra Institute of  |   | Center for Skill Dev. &   |
| College (Flagship)        |   | Teacher Training (NCTE)   |   | Digital Research (NSDC)   |
| UG / PG / B.Ed.           |   | B.Ed. & D.El.Ed.          |   | Certifications            |
+---------------------------+   +---------------------------+   +---------------------------+
```

---

## 2. Technology Stack & Environment Configuration

### 2.1 Dependencies Breakdown (`package.json`)
```json
{
  "name": "mstdsociety",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "oxlint",
    "preview": "vite preview"
  },
  "dependencies": {
    "autoprefixer": "^10.5.4",
    "lucide-react": "^1.27.0",
    "postcss": "^8.5.23",
    "react": "^19.2.7",
    "react-dom": "^19.2.7",
    "react-router-dom": "^7.18.1",
    "tailwindcss": "^4.3.3"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4.3.3",
    "@types/react": "^19.2.17",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^6.0.3",
    "oxlint": "^1.71.0",
    "vite": "^8.1.1"
  }
}
```

### 2.2 Design System & Tailwind CSS Configuration (`tailwind.config.js`)
The application utilizes a customized color palette, typography hierarchy, and keyframe animation tokens tailored for a prestigious academic institution:

- **Color Tokens**:
  - `navy`: `#07162c` (`navy-900`), `#0B2545` (`navy-800`), `#134074` (`navy-700`), `#1D4E89` (`navy-600`), `#2664A5` (`navy-500`).
  - `gold`: `#B4831B` (`gold-600`), `#D4AF37` (`gold-500`), `#F59E0B` (`gold-400`), `#FBBF24` (`gold-300`), `#FEF3C7` (`gold-100`).
  - `royal` & `emerald`: Accent color ranges for badges, status indicators, and callouts.
- **Typography Tokens**:
  - `font-sans`: `"Plus Jakarta Sans"`, sans-serif (Clean UI body text & metadata).
  - `font-serif`: `"Merriweather"`, serif (Headlines & institutional titles).
  - `font-display`: `"Cinzel"`, serif (Hero statistics & section highlights).
- **Custom Box Shadows & Animations**:
  - `shadow-gold-glow`: `0 0 20px rgba(212, 175, 55, 0.35)`
  - `shadow-navy-glow`: `0 10px 30px -10px rgba(11, 37, 69, 0.3)`
  - `animate-fade-in`: Smooth entrance animation for slider content and tab panels.
  - `animate-slide-up`: Modal slide animation from bottom.

---

## 3. Directory Architecture & Module Mapping

```
MSTDSociety/
├── public/
│   ├── favicon.ico
│   └── CN-logo.png                # Official Institutional Logo
├── src/
│   ├── assets/                    # Static image/graphic assets
│   ├── components/
│   │   ├── admissions/
│   │   │   ├── AdmissionProcess.jsx   # Admissions eligibility & procedure summary
│   │   │   └── AdmissionWizard.jsx    # 4-step interactive application modal & print generator
│   │   ├── common/
│   │   │   ├── ScrollToTop.jsx        # Navigation scroll-reset handler
│   │   │   ├── SearchModal.jsx        # Global fuzzy search modal (Courses, Notices, Facilities)
│   │   │   └── StudentPortalModal.jsx # Student/Faculty authentication portal modal
│   │   ├── contact/
│   │   │   └── ContactSection.jsx     # Google maps embed, contact details & message form
│   │   ├── courses/
│   │   │   └── CourseCatalog.jsx      # Stream & Level tabbed course explorer
│   │   ├── facilities/
│   │   │   └── FacilitiesShowcase.jsx # Campus infrastructure grid & detail modal
│   │   ├── gallery/
│   │   │   └── PhotoGallery.jsx       # Category-filtered campus photo gallery
│   │   ├── home/
│   │   │   ├── DegreeCollegeSpotlight.jsx # MSDC flagship showcase block
│   │   │   ├── Hero.jsx               # Main dynamic background slider with Ken Burns effect
│   │   │   └── SocietyOverview.jsx   # Manju Aryan Educational & Welfare Society overview
│   │   ├── layout/
│   │   │   ├── Footer.jsx             # Comprehensive multi-column institutional footer
│   │   │   └── Navbar.jsx             # Top announcement ticker + primary desktop/mobile nav bar
│   │   └── notices/
│   │       └── NoticeBoard.jsx        # Categorized bulletin notice board & urgent alerts
│   ├── data/
│   │   ├── collegeData.js             # MSDC degree courses, facilities, notices, stats, FAQs
│   │   └── societyData.js             # Society credentials, leadership, vision, sub-institutions
│   ├── pages/
│   │   ├── AboutSocietyPage.jsx       # Deep-dive into society history, leadership & milestones
│   │   ├── AdmissionsPage.jsx         # Standalone admissions page wrapper
│   │   ├── ContactPage.jsx            # Standalone contact page wrapper
│   │   ├── CoursesPage.jsx            # Standalone course catalog wrapper
│   │   ├── DegreeCollegePage.jsx      # MSDC institutional profile & principal welcome
│   │   ├── FacilitiesPage.jsx         # Standalone facilities showcase wrapper
│   │   ├── GalleryPage.jsx            # Standalone photo gallery wrapper
│   │   ├── HomePage.jsx               # Primary landing view assembling all key home sections
│   │   ├── NoticesPage.jsx            # Standalone notices & bulletins wrapper
│   │   └── SupportUsPage.jsx          # Public welfare, donation & bank account transfer guide
│   ├── App.css                        # Supplementary utility styles
│   ├── App.jsx                        # Application root layout, routing & state container
│   ├── index.css                      # Global Tailwind CSS imports & base styles
│   └── main.jsx                       # React DOM root entry point
├── index.html                         # Base HTML template with Google Fonts preloads
├── package.json                       # Dependencies & build scripts
├── postcss.config.js                  # PostCSS plugins setup
├── tailwind.config.js                 # Tailwind CSS design system theme configuration
└── vite.config.js                     # Vite build & plugin configuration
```

---

## 4. Data Schemas & State Management

### 4.1 Data Models (`src/data/`)

#### A. Society Data (`societyData.js`)
- `societyData`:
  - `name`, `shortName`, `registrationNo`, `establishedYear`, `headquarters`, `email`, `phone`, `helpline`.
  - `manjuAryanSociety`: Hindi localized credentials (*मंजू आर्यन एजुकेशनल एंड वेल्फेयर सोसाइटी*, Reg: 13, 2007-08, Bokaro, Jharkhand, slogan, tagline, domains).
  - `mission`: Array of 4 core institutional mission statements.
  - `vision`: Strategic vision text statement.
  - `coreValues`: Array of `{ title, desc, icon }` objects.
  - `leadership`: Profiles of Founder Chairman, General Secretary, and Academic Director (`{ name, designation, qualification, message, image }`).
  - `institutions`: Sub-colleges list including Maa Sumitra Degree College, Teacher Training Institute, and Skill Development Center.
  - `milestones`: Historical timeline array (`{ year, title, desc }`).

#### B. College Data (`collegeData.js`)
- `collegeData`:
  - `name`, `shortName`, `affiliation`, `ugcStatus`, `naacGrade`, `collegeCode`.
  - `principal`: `{ name, designation, qualification, experience, image, welcomeText }`.
  - `stats`: Array of statistical counters (`15+ Academic Programs`, `4,500+ Students`, `98.4% Pass Rate`, `120+ Faculty`, `15+ Acres`, `25,000+ Books`).
  - `courses`: Array of UG/PG/Professional course objects:
    - `{ id, code, title, level, stream, duration, eligibility, annualFee, seats, description, subjects, careerOptions }`
  - `facilities`: Campus infrastructure items (`{ id, title, category, icon, image, description }`).
  - `notices`: Official bulletin entries (`{ id, title, date, category, isUrgent, summary, pdfUrl }`).
  - `gallery`: Media items (`{ id, title, category, image }`).
  - `testimonials`: Graduate reviews (`{ name, course, role, quote, image }`).
  - `faqs`: Common queries and official answers (`{ q, a }`).

---

### 4.2 Application State Architecture (`src/App.jsx`)

The root `App` component acts as the global state orchestrator for all top-level modal dialogs:

```
[ App.jsx ] ── (Global State)
  ├── isApplyModalOpen: boolean
  ├── isPortalModalOpen: boolean
  ├── isSearchModalOpen: boolean
  └── initialCourse: string
```

#### State Handler Callbacks:
1. `handleOpenApplyModal(courseTitle = '')`: Opens `AdmissionWizard` and optionally pre-selects `courseTitle`.
2. `setIsPortalModalOpen(true)`: Triggers `StudentPortalModal`.
3. `setIsSearchModalOpen(true)`: Triggers `SearchModal`.

---

## 5. Component & Modal Deep Dive

### 5.1 `AdmissionWizard.jsx` (Application Portal)
A 4-step client-side wizard modal that allows prospective students to complete an admission application and generate a printable PDF receipt:

- **Step 1: Personal & Course Selection**
  - Inputs: `course`, `fullName`, `fatherName`, `motherName`, `gender`, `dob`, `category`.
- **Step 2: Academic Record**
  - Inputs: `tenthMarks`, `twelfthMarks`, `twelfthStream`, `passingYear`.
- **Step 3: Contact & Address**
  - Inputs: `phone`, `email`, `address`, `city`, `state`, `pincode`.
- **Step 4: Printable Application Receipt**
  - Generates a unique registration ID (`MSDC-2026-XXXX`).
  - Displays formatted fee breakup, candidate details, and official signature block.
  - Features `window.print()` integration for instant PDF download/printing.

### 5.2 `Hero.jsx` (Dynamic Background Carousel)
- **Features**:
  - Auto-playing 7-second slide carousel featuring high-resolution campus photography.
  - Fixed container height (`h-[580px] sm:h-[620px] lg:h-[650px]`) preventing slide-switch layout shifts.
  - Dual linear gradient overlays (`bg-gradient-to-r` and `bg-gradient-to-b`) ensuring readability of Hindi and English titles.
  - Live slide navigation buttons (`ChevronLeft` / `ChevronRight`) and bullet indicators.

### 5.3 `SearchModal.jsx` (Global Search Engine)
- Provides real-time instant keyword filtering across:
  - All 9+ academic courses (matching title, subjects, description).
  - Campus facilities and laboratories.
  - Official notice board items.
  - Quick navigation shortcuts to inner pages.

### 5.4 `StudentPortalModal.jsx` (Student & Staff Gateway)
- Multi-role login panel supporting:
  - **Student Login**: Roll number / Enrollment ID & password.
  - **Faculty Login**: Staff ID & credentials.
  - Features mock authentication state, password recovery prompts, and direct link to downloadable admit cards.

---

## 6. Routing & Navigation Matrix

| Route | Component | Key Sections / Subcomponents |
|---|---|---|
| `/` | `HomePage` | Hero, Society Overview, MSDC Spotlight, Courses, Admissions, Facilities, Notices, Gallery, Contact |
| `/about-society` | `AboutSocietyPage` | Society History, Registration Credentials, Mission/Vision, Governing Body, Historical Timeline |
| `/degree-college` | `DegreeCollegePage` | Principal's Message, UGC 2(f)/12(B) Status, NAAC Grade 'A', Department Highlights |
| `/courses` | `CoursesPage` | Comprehensive Course Catalog with Stream & Level Filters (BA, BSc, BCom, BEd, MA, MSc, MCom) |
| `/admissions` | `AdmissionsPage` | Step-by-Step Admission Process, Fee Structure, Eligibility Criteria & Application Wizard |
| `/facilities` | `FacilitiesPage` | Labs, Computer Center, Library, Smart Classrooms, Sports, Auditorium, Hostels, Transport |
| `/notices` | `NoticesPage` | Complete Categorized Notice Board with Urgent Alerts & PDF Downloads |
| `/gallery` | `GalleryPage` | Photo Gallery with Filter Tabs (Campus, Labs, Events, Sports, Activities) |
| `/contact` | `ContactPage` | Interactive Contact Form, Google Maps Location Embed, Helpline Numbers |
| `/support-us` | `SupportUsPage` | Manju Aryan Society Welfare Initiatives, Registered Credentials & Verified Bank Details |

---

## 7. Developer & AI Agent Maintenance Guide

### 7.1 How to Add a New Academic Course
1. Open `src/data/collegeData.js`.
2. Locate the `courses` array inside `collegeData`.
3. Add a new object following the standard schema:
```javascript
{
  id: "bca",
  code: "UG-BCA-10",
  title: "Bachelor of Computer Applications (BCA)",
  level: "Undergraduate",
  stream: "Science",
  duration: "3 Years (6 Semesters)",
  eligibility: "10+2 with Mathematics/Computer Science with minimum 50% marks.",
  annualFee: "₹ 18,500 / year",
  seats: 120,
  description: "Advanced software engineering, web technology, and data structures program.",
  subjects: ["C++ & Java", "Data Structures", "Web Development", "Database Systems", "Software Engineering"],
  careerOptions: ["Software Developer", "Web Engineer", "Database Administrator", "Higher Studies (M.C.A., M.Sc. IT)"]
}
```
4. Save the file. The new course will automatically appear in `CourseCatalog`, `CoursesPage`, `SearchModal`, and the `AdmissionWizard` dropdown!

### 7.2 How to Add an Official Notice or Bulletin
1. Open `src/data/collegeData.js`.
2. Locate the `notices` array inside `collegeData`.
3. Add an entry at the top of the array:
```javascript
{
  id: "n-106",
  title: "Annual Sports Meet 2026 Registration Announcement",
  date: "August 01, 2026",
  category: "NSS & Sports",
  isUrgent: false,
  summary: "Inter-departmental cricket, athletics, and chess competitions will commence from August 15.",
  pdfUrl: "#"
}
```

---

## 8. Potential Enhancements & Technical Debt

1. **State Management Migration**:
   - Currently, modal states (`isApplyModalOpen`, `initialCourse`) are managed in `App.jsx` and passed down via props. If complexity grows, consider introducing Zustand or React Context API to avoid prop drilling.
2. **Backend API Integration**:
   - The current application runs on a rich static data store (`societyData.js`, `collegeData.js`). To enable live backend submissions, connect `AdmissionWizard.jsx` and `ContactSection.jsx` to a REST or GraphQL API (e.g. Express/Node.js or Supabase).
3. **PDF Generation Strategy**:
   - `AdmissionWizard.jsx` uses `window.print()` for receipt generation. For dedicated PDF file downloads on mobile browsers, `@react-pdf/renderer` or `jspdf` can be integrated.

---

## 9. Verification & Build Commands

```bash
# Start local Vite development server
npm run dev

# Run Oxlint for fast static code analysis
npm run lint

# Build production bundle to /dist
npm run build

# Preview production build locally
npm run preview
```

---
*This file serves as the definitive reference document for the MSTDSociety codebase.*
