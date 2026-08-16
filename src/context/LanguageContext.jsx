import { createContext, useContext, useState, useEffect } from 'react';
import { useSound } from './SoundContext';

const LanguageContext = createContext();

export const translations = {
  en: {
    // Navbar
    nav: {
      brand: 'Ngoun KimHong',
      about: 'About',
      skills: 'Skills',
      ai: 'AI Bot',
      work: 'Work',
      education: 'Education',
      contact: 'Contact',
      available: 'Available',
      availableTooltip: 'Open for Software Engineering Roles & Internships',
      sfx: 'SFX',
      sfxOff: 'SFX OFF',
      cv: 'CV',
      switchLang: 'ប្តូរជាភាសាខ្មែរ (Switch to Khmer)',
    },

    // Hero
    hero: {
      devTag: 'SOFTWARE DEVELOPER',
      location: 'PHNOM PENH, CAMBODIA',
      titleP1: 'Software engineer',
      titleP2: 'crafting',
      titleP3: 'elegant',
      titleP4: 'performant',
      titleP5: 'experiences',
      bio: 'I build desktop systems, automation tools, and web platforms — from bank APIs, .NET WinForms, and Java POS to React apps and AI-powered bots.',
      selectedWork: 'Selected work',
      getInTouch: 'Get in touch',
      interactiveCv: 'Interactive CV',
      spin360: '360° 3D SPIN',
      idPass: 'ID PASS · SE',
      idRole: 'Software Developer',
      idLocation: 'PHNOM PENH, KH',
      idUniv: 'BELTEI · Y3',
      idBackHeader: 'SECURE DEVELOPER ACCESS CARD',
      passLevel: 'PASS LEVEL',
      coreDev: 'CORE DEV // L3',
      majorName: 'Software Engineering',
      univName: 'BELTEI International Univ.',
      classYear: 'Class of 2026 · Year 3',
      authOperator: 'AUTHENTICATED SYSTEM OPERATOR',
      statusActive: 'STATUS: ACTIVE',
      timeline: 'TIMELINE',
      scrollDown: 'SCROLL DOWN • EXPLORE WORK •',
    },

    // About
    about: {
      tag: '01 // PROFILE & BACKGROUND',
      title: 'Engineering Scalable Systems with Precision',
      lead: "I'm a passionate Year 3 Software Engineering student at BELTEI International University in Phnom Penh, building practical enterprise desktop software, fintech payment integrations, and intelligent automation systems.",
      story1: 'Since beginning my self-taught programming journey in 2024 alongside rigorous university coursework, I have focused on solving real-world business bottlenecks. I build production-grade Point-of-Sale platforms, multi-currency accounting engines, automated Telegram bots, and responsive full-stack applications.',
      story2: 'My philosophy is rooted in clean OOP architecture, defensive database schemas, and seamless user experiences. Whether developing in C# .NET, Java, Python, or React, I engineer systems that are reliable, maintainable, and built to scale.',
      stats: [
        { label: 'BELTEI Int’l University', detail: 'Semester 2 · Software Eng.' },
        { label: 'Completed Projects', detail: 'Desktop, Web & POS Systems' },
        { label: 'Core Languages', detail: 'C#, Java, Python, JS, C++' },
        { label: 'Practical Execution', detail: 'Clean OOP & Database Schemas' },
      ],
      academicCardTitle: 'Academic & Professional Focus',
      degree: 'Bachelor of Software Engineering',
      degreeTime: '2022 — Present (Expected 2026)',
      gpaBadge: 'High Academic Standing',
      courseworkTitle: 'Key Coursework & Domains',
      corePillarsTitle: 'Engineering Principles',
      corePillars: [
        { title: 'Clean Architecture', desc: 'Maintainable OOP, modular separation of concerns, and clean layered design patterns.' },
        { title: 'Data Integrity', desc: 'Robust relational schemas with Oracle & MySQL, ACID compliance, and secure stored procedures.' },
        { title: 'Fintech Integration', desc: 'Secure payment gateway connections, webhook listeners, and dynamic KHQR payload generation.' },
        { title: 'Modern UI/UX', desc: 'Responsive glassmorphic interfaces with tactile physics, smooth animations, and audio feedback.' },
      ],
    },

    // Skills
    skills: {
      tag: '02 // TECHNICAL ARSENAL',
      title: 'Proficiencies & Architecture Stack',
      subtitle: 'A specialized blend of enterprise desktop platforms, modern web frameworks, relational database engines, and automated API systems.',
      catAll: 'All Stack',
      catLanguages: 'Languages',
      catFrameworks: 'Frameworks & GUI',
      catTools: 'APIs & Databases',
      mastery: 'Proficiency Level',
      dbTitle: 'Database & System Schemas',
      dbSubtitle: 'Experience designing normalized relational schemas, multi-table joins, transactions, and automated reporting engines.',
    },

    // Projects
    projects: {
      tag: '03 // SELECTED WORK',
      title: 'Production Software & Case Studies',
      subtitle: 'Explore real desktop applications, payment solutions, restaurant POS systems, and university management tools.',
      filterAll: 'All Systems',
      filterEcommerce: 'E-Commerce & ROG',
      filterDesktop: 'Desktop & POS',
      filterWeb: 'Web & APIs',
      filterEnterprise: 'Enterprise',
      liveDemo: 'Live Demo',
      viewDetails: 'View Details',
      closeModal: 'Close',
      techStack: 'Tech Stack',
      architectureHighlights: 'System Highlights',
      galleryTitle: 'System Screenshots & Views',
      modalBadge: 'PROJECT CASE STUDY',
    },

    // Contact
    contact: {
      tag: '04 // GET IN TOUCH',
      title: 'Let’s Build Something Exceptional Together',
      subtitle: 'Open for Software Engineering internships, junior developer roles, payment integrations, and freelance enterprise software development.',
      formTitle: 'Direct Terminal Message',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. John Doe',
      emailLabel: 'Email Address',
      emailPlaceholder: 'e.g. john@example.com',
      subjectLabel: 'Subject / Project Inquired',
      subjectPlaceholder: 'e.g. Internship Opportunity / POS Project',
      msgLabel: 'Message Content',
      msgPlaceholder: 'Describe your project, timeline, or position details...',
      sendBtn: 'Transmit Message',
      sendingBtn: 'Transmitting...',
      sentSuccess: 'Message Transmitted Successfully! KimHong will respond promptly.',
      channelsTitle: 'Direct Communication Channels',
      copySuccess: 'Copied to clipboard!',
    },

    // Footer
    footer: {
      bio: 'Third-year Software Engineering student at BELTEI International University. Crafting payment APIs, Telegram automation bots, desktop platforms, and high-performance web systems.',
      navHeading: '01 // Navigation',
      stackHeading: '02 // Core Stack',
      connectHeading: '03 // Connect',
      copyright: 'PORTFOLIO — 2026. All rights reserved.',
      backToTop: 'Back to Top',
      clockLabel: 'Phnom Penh, KH (GMT+7):',
    },

    // CV
    cv: {
      backHome: 'Back to Portfolio',
      printPdf: 'Print / Save PDF',
      downloadPdf: 'Download CV PDF',
      title: 'Curriculum Vitae',
      studentTag: 'Software Engineering · Year 3',
      profileSummary: 'Professional Summary',
      techSkills: 'Technical Skill Arsenal',
      projectsSection: 'Featured Software Projects',
      educationSection: 'Education & Academics',
      languagesSection: 'Languages & Communication',
    },
  },

  km: {
    // Navbar
    nav: {
      brand: 'ងួន គីមហុង',
      about: 'អំពីខ្ញុំ',
      skills: 'ជំនាញ',
      ai: 'ជំនួយការ AI',
      work: 'ស្នាដៃ',
      education: 'ការសិក្សា',
      contact: 'ទំនាក់ទំនង',
      available: 'ទំនេរទទួលការងារ',
      availableTooltip: 'ត្រៀមខ្លួនសម្រាប់តំណែង Software Engineering & Internship',
      sfx: 'សំឡេង SFX',
      sfxOff: 'បិទសំឡេង',
      cv: 'ប្រវត្តិរូប CV',
      switchLang: 'Switch to English',
    },

    // Hero
    hero: {
      devTag: 'អ្នកអភិវឌ្ឍន៍សូហ្វវែរ (SOFTWARE DEVELOPER)',
      location: 'រាជធានីភ្នំពេញ, ប្រទេសកម្ពុជា 🇰🇭',
      titleP1: 'វិស្វករសូហ្វវែរ',
      titleP2: 'បង្កើតបទពិសោធន៍',
      titleP3: 'ដ៏ប្រណីត',
      titleP4: 'និងមានប្រសិទ្ធភាព',
      titleP5: 'ខ្ពស់បំផុត',
      bio: 'ខ្ញុំបង្កើតប្រព័ន្ធ Desktop កម្រិត Enterprise, ឧបករណ៍ស្វ័យប្រវត្តិកម្ម និង Web Platforms — ចាប់ពី Payment APIs, .NET WinForms, Java POS រហូតដល់ React Apps និង AI Bots។',
      selectedWork: 'មើលស្នាដៃសំខាន់ៗ',
      getInTouch: 'ទាក់ទងមកខ្ញុំ',
      interactiveCv: 'ប្រវត្តិរូបសង្ខេប CV',
      spin360: 'បង្វិលកាត 360° 3D',
      idPass: 'ប័ណ្ណសម្គាល់ខ្លួន · SE',
      idRole: 'អ្នកអភិវឌ្ឍន៍សូហ្វវែរ',
      idLocation: 'ភ្នំពេញ, កម្ពុជា',
      idUniv: 'ប៊ែលធី · ឆ្នាំទី៣',
      idBackHeader: 'ប័ណ្ណសុវត្ថិភាពចូលប្រព័ន្ធ DEVELOPER PASS',
      passLevel: 'កម្រិតប័ណ្ណ',
      coreDev: 'CORE DEV // L3',
      majorName: 'វិស្វកម្មសូហ្វវែរ (Software Eng.)',
      univName: 'សាកលវិទ្យាល័យ ប៊ែលធី អន្តរជាតិ',
      classYear: 'ជំនាន់ឆ្នាំ២០២៦ · ឆ្នាំទី៣',
      authOperator: 'ប្រតិបត្តិករប្រព័ន្ធដែលបានផ្ទៀងផ្ទាត់ត្រឹមត្រូវ',
      statusActive: 'ស្ថានភាព: សកម្ម',
      timeline: 'បន្ទាត់ពេលវេលា',
      scrollDown: 'រំកិលចុះក្រោម • មើលស្នាដៃ •',
    },

    // About
    about: {
      tag: '01 // ជីវប្រវត្តិ និងបទពិសោធន៍',
      title: 'បង្កើតប្រព័ន្ធសូហ្វវែរប្រកបដោយភាពច្បាស់លាស់ និងរឹងមាំ',
      lead: 'ខ្ញុំជានិស្សិតឆ្នាំទី៣ ឆមាសទី២ ផ្នែកវិស្វកម្មសូហ្វវែរ (Software Engineering) នៅសាកលវិទ្យាល័យ ប៊ែលធី អន្តរជាតិ រាជធានីភ្នំពេញ ដែលមានចំណង់ចំណូលចិត្តខ្ពស់ក្នុងការបង្កើត Desktop Apps, ប្រព័ន្ធទូទាត់ប្រាក់ Fintech និងប្រព័ន្ធស្វ័យប្រវត្តិកម្ម។',
      story1: 'ចាប់តាំងពីការចាប់ផ្តើមរៀនសរសេរកូដដោយខ្លួនឯងក្នុងឆ្នាំ២០២៤ ទន្ទឹមនឹងការសិក្សានៅសាកលវិទ្យាល័យ ខ្ញុំតែងតែផ្តោតលើការដោះស្រាយបញ្ហាជាក់ស្តែងក្នុងអាជីវកម្ម។ ខ្ញុំបានបង្កើតប្រព័ន្ធ Point-of-Sale (POS) ពេញលេញ, ប្រព័ន្ធគណនាលុយពហុរូបិយប័ណ្ណ, Telegram Bot ស្វ័យប្រវត្តិ និងគេហទំព័រ Full-Stack ទំនើបៗ។',
      story2: 'គោលការណ៍ចម្បងរបស់ខ្ញុំគឺការរៀបចំ Clean OOP Architecture, រៀបចំ Database Schema ឱ្យមានសុវត្ថិភាព និងបង្កើត User Experience ដែលរលូន។ មិនថាសរសេរជា C# .NET, Java, Python ឬ React ខ្ញុំតែងតែធានាថាសូហ្វវែរមានស្ថេរភាព និងងាយស្រួលពង្រីកនៅពេលអនាគត។',
      stats: [
        { label: 'សាកលវិទ្យាល័យ ប៊ែលធី', detail: 'ឆ្នាំទី៣ ឆមាសទី២ · វិស្វកម្មសូហ្វវែរ' },
        { label: 'គម្រោងដែលបានបញ្ចប់', detail: 'ប្រព័ន្ធ Desktop, Web & POS' },
        { label: 'ភាសាសរសេរកូដចម្បង', detail: 'C#, Java, Python, JS, C++' },
        { label: 'ការអនុវត្តជាក់ស្តែង', detail: 'Clean OOP & Database Schemas' },
      ],
      academicCardTitle: 'ការសិក្សា និងជំនាញវិជ្ជាជីវៈ',
      degree: 'បរិញ្ញាបត្រ វិស្វកម្មសូហ្វវែរ (Software Engineering)',
      degreeTime: '២០២២ — បច្ចុប្បន្ន (បញ្ចប់ឆ្នាំ ២០២៦)',
      gpaBadge: 'លទ្ធផលសិក្សាល្អប្រសើរ',
      courseworkTitle: 'មុខវិជ្ជាស្នូល និងជំនាញ',
      corePillarsTitle: 'គោលការណ៍វិស្វកម្មសូហ្វវែរ',
      corePillars: [
        { title: 'Clean Architecture', desc: 'រៀបចំកូដ OOP តាមស្តង់ដារ ងាយស្រួលថែទាំ និងបែងចែកស្រទាប់កូដច្បាស់លាស់។' },
        { title: 'សុចរិតភាពទិន្នន័យ (Data Integrity)', desc: 'រៀបចំ Relational Database ជាមួយ Oracle & MySQL ប្រកបដោយសុវត្ថិភាព និងដំណើរការរលូន។' },
        { title: 'ប្រព័ន្ធទូទាត់ប្រាក់ Fintech', desc: 'តភ្ជាប់ Payment APIs, Webhooks, និងប្រព័ន្ធបង្កើត Dynamic KHQR Bakong Payload។' },
        { title: 'Modern UI/UX Design', desc: 'រចនាផ្ទៃកម្មវិធី Glassmorphic ទំនើប មានចលនា Micro-animations និងសំឡេង SFX ដ៏រស់រវើក។' },
      ],
    },

    // Skills
    skills: {
      tag: '02 // ជំនាញបច្ចេកវិទ្យា',
      title: 'ជំនាញសរសេរកូដ និងស្ថាបត្យកម្មបច្ចេកវិទ្យា',
      subtitle: 'ការរួមបញ្ចូលគ្នារវាងការអភិវឌ្ឍកម្មវិធី Desktop កម្រិត Enterprise, គេហទំព័រទំនើប, Database Engines, និងប្រព័ន្ធ APIs ស្វ័យប្រវត្តិ។',
      catAll: 'ជំនាញទាំងអស់',
      catLanguages: 'ភាសាកូដ',
      catFrameworks: 'Frameworks & GUI',
      catTools: 'APIs & Databases',
      mastery: 'កម្រិតសមត្ថភាព',
      dbTitle: 'ការគ្រប់គ្រង Database & ប្រព័ន្ធទិន្នន័យ',
      dbSubtitle: 'បទពិសោធន៍រៀបចំ Relational Schemas, Transactions, Normalization, និងប្រព័ន្ធទាញរបាយការណ៍ Excel ស្វ័យប្រវត្តិ។',
    },

    // Projects
    projects: {
      tag: '03 // ស្នាដៃ និងគម្រោង',
      title: 'គម្រោងសូហ្វវែរជាក់ស្តែង & Case Studies',
      subtitle: 'ស្វែងយល់ពីប្រព័ន្ធកម្មវិធី Desktop ពិតប្រាកដ, ប្រព័ន្ធទូទាត់ប្រាក់, POS ភោជនីយដ្ឋាន និងប្រព័ន្ធគ្រប់គ្រងសាលារៀន។',
      filterAll: 'គម្រោងទាំងអស់',
      filterEcommerce: 'E-Commerce & ROG',
      filterDesktop: 'Desktop & POS',
      filterWeb: 'Web & APIs',
      filterEnterprise: 'Enterprise Systems',
      liveDemo: 'ដំណើរការសាកល្បង',
      viewDetails: 'មើលព័ត៌មានលម្អិត',
      closeModal: 'បិទ',
      techStack: 'បច្ចេកវិទ្យាប្រើប្រាស់',
      architectureHighlights: 'ចំណុចលេចធ្លោនៃប្រព័ន្ធ',
      galleryTitle: 'រូបភាពផ្ទាំងកម្មវិធីជាក់ស្តែង',
      modalBadge: 'PROJECT CASE STUDY',
    },

    // Contact
    contact: {
      tag: '04 // ព័ត៌មានទំនាក់ទំនង',
      title: 'ចូររួមគ្នាបង្កើតអ្វីដែលអស្ចារ្យ',
      subtitle: 'បើកទទួលឱកាសការងារ Software Engineering Internship, Junior Developer, ការងារ Freelance និងប្រព័ន្ធទូទាត់ប្រាក់។',
      formTitle: 'ផ្ញើសារតាមប្រព័ន្ធផ្ទាល់',
      nameLabel: 'ឈ្មោះរបស់អ្នក',
      namePlaceholder: 'ឧ. សុខ ចាន់ដារ៉ា',
      emailLabel: 'អាសយដ្ឋានអ៊ីមែល',
      emailPlaceholder: 'ឧ. yourname@example.com',
      subjectLabel: 'ប្រធានបទ / គម្រោងសាកសួរ',
      subjectPlaceholder: 'ឧ. ឱកាសការងារ Internship / គម្រោង POS',
      msgLabel: 'ខ្លឹមសារសារ',
      msgPlaceholder: 'រៀបរាប់អំពីគម្រោង កាលបរិច្ឆេទ ឬព័ត៌មានលម្អិតពីការងារ...',
      sendBtn: 'ផ្ញើសារឥឡូវនេះ',
      sendingBtn: 'កំពុងផ្ញើសារ...',
      sentSuccess: 'សារត្រូវបានផ្ញើដោយជោគជ័យ! គីមហុង នឹងឆ្លើយតបមកវិញក្នុងពេលឆាប់ៗ។',
      channelsTitle: 'បណ្តាញទំនាក់ទំនងផ្ទាល់',
      copySuccess: 'បានចម្លងទៅកាន់ Clipboard!',
    },

    // Footer
    footer: {
      bio: 'និស្សិតឆ្នាំទី៣ ផ្នែកវិស្វកម្មសូហ្វវែរ នៅសាកលវិទ្យាល័យ ប៊ែលធី អន្តរជាតិ។ បង្កើត Payment APIs, Telegram Automation Bots, Desktop Platforms និងប្រព័ន្ធ Web ទំនើបៗ។',
      navHeading: '01 // មឺនុយរុករក',
      stackHeading: '02 // បច្ចេកវិទ្យាស្នូល',
      connectHeading: '03 // ទំនាក់ទំនង',
      copyright: 'PORTFOLIO — ២០២៦។ រក្សាសិទ្ធិគ្រប់យ៉ាង។',
      backToTop: 'ត្រឡប់ទៅខាងលើ',
      clockLabel: 'រាជធានីភ្នំពេញ (GMT+7):',
    },

    // CV
    cv: {
      backHome: 'ត្រឡប់ទៅ Portfolio',
      printPdf: 'បោះពុម្ព / រក្សាទុក PDF',
      downloadPdf: 'ទាញយក CV ជា PDF',
      title: 'ប្រវត្តិរូបសង្ខេប (Curriculum Vitae)',
      studentTag: 'វិស្វកម្មសូហ្វវែរ · ឆ្នាំទី៣',
      profileSummary: 'សេចក្តីសង្ខេបវិជ្ជាជីវៈ',
      techSkills: 'ជំនាញបច្ចេកទេស',
      projectsSection: 'គម្រោងសូហ្វវែរលេចធ្លោ',
      educationSection: 'ការអប់រំ និងការសិក្សា',
      languagesSection: 'ភាសាទំនាក់ទំនង',
    },
  },
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('portfolio_lang') || 'km'; // Default to Khmer as requested
  });

  const { playPop } = useSound();

  useEffect(() => {
    localStorage.setItem('portfolio_lang', lang);
    document.documentElement.setAttribute('data-lang', lang);
    document.body.setAttribute('data-lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLanguage = () => {
    playPop();
    setLang((prev) => (prev === 'km' ? 'en' : 'km'));
  };

  const setLanguage = (newLang) => {
    playPop();
    setLang(newLang);
  };

  const t = translations[lang] || translations.km;

  return (
    <LanguageContext.Provider value={{ lang, toggleLanguage, setLanguage, t, isKhmer: lang === 'km' }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
