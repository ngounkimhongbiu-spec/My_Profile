import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HiX,
  HiVolumeUp,
  HiVolumeOff,
  HiPaperAirplane,
  HiSparkles,
  HiTranslate,
} from 'react-icons/hi';
import { useSound } from '../../context/SoundContext';
import robotAvatarImg from '../../assets/cyber-robot-avatar.jpg';
import robotDroneOrbImg from '../../assets/robot-drone-orb.jpg';
import './AiChat.css';

/* ─────────────────────────────────────────────────────────────
   1. ENGLISH KNOWLEDGE BASE
   ───────────────────────────────────────────────────────────── */
const KB_EN = {
  greet: `BEEP BOOP! 🤖 Greetings, human! I am KimHong's AI Robotic Companion (Unit-07). Ask me anything in English, ភាសាខ្មែរ, or 中文 about his software engineering background, university studies, projects (like his CampusCore LMS or Starbucks Coffee POS), technical stack, or how to hire him!`,

  who: `I'm Ngoun KimHong ⚡ — a motivated Year 3 Software Engineering student (Semester 2) at BELTEI International University seeking an internship or junior developer role. I've been self-taught since 2024 and build real working products: payment APIs, web platforms, an e-commerce store, and Telegram automation bots.`,

  projects: `Accessing KimHong's production project registry... 🚀\n\n🎓 CampusCore LMS — Academic Management System — enterprise desktop platform built with C# .NET 8 WinForms, Oracle Database 21c (Managed DataAccess), and ClosedXML multi-tab automated Excel auditing engine. Features interactive Student Admissions, Faculty Roster, Course Catalogs, Real-Time Enrollments, Lecture Materials repository, and 1-Click Multi-Role Authentication (Admin, Faculty, Student).\n\n☕ Starbucks Coffee COMPANY — POS & Enterprise Management System — comprehensive coffee management platform with High-Speed POS Terminal, 8% VAT calculation, 7-Day sales analytics dashboard, automated invoice auditing (INV-20260619-0001), 19-product roster in 6 categories, multi-role Admin/Cashier access control, and thermal receipt printing.\n\n🔥 ROG Store E-Commerce & Admin Console — enterprise gaming hardware store with dynamic Bakong KHQR live payment gateway and 7-day executive sales telemetry.\n\n🍕 Pizza Pasta Corner POS — restaurant POS with table management, discount algorithms, and PDF receipt generation.`,

  skills: `Scanning technical skill arsenal... 🛠️\n\n• Languages: C# / .NET (88%), Java (85%), Python (80%), JavaScript (75%), C++ (70%), PHP (72%)\n• GUI & Web: .NET WinForms (90%), React.js (78%), HTML5/CSS3 (92%), JavaFX (82%), Spring Boot (65%)\n• APIs & Databases: Payment APIs & KHQR (86%), Telegram Automation Bots (84%), Oracle Database (82%), MySQL & SQL Server (84%), ClosedXML (88%), Git (85%), Figma (72%)\n\nCore strengths: Clean OOP architecture, secure payment webhooks, and scalable relational schemas! 💡`,

  education: `🎓 Academic Database: Ngoun KimHong is pursuing a Bachelor of Software Engineering at BELTEI International University in Phnom Penh, Cambodia (Year 3, Semester 2, 2022 — Present). Coursework includes Advanced OOP, Database Management Systems, Software Architecture, and Full-Stack Engineering.`,

  contact: `Communication Channels Online 📡\n\n📧 Primary Email: ngounkimhong.biu@gmail.com\n📧 Personal Email: smilemrrhong@gmail.com\n📱 Phone & Telegram: +855 77 934 356\n📍 Coordinates: Chaom Chau 2, Phnom Penh, Cambodia 🇰🇭\n\nReady to connect on LinkedIn or receive inquiries via the contact terminal! 🤝`,

  stack: `Core Stack Architecture 🧱\n\n• Enterprise Desktop: C# .NET 8 WinForms, JavaFX\n• Frontend: React 19, JavaScript (ES6+), Modern Dark Glassmorphism\n• Backend & APIs: Python, Node.js, Spring Boot, RESTful Endpoints, KHQR\n• Automation: Telegram Bot APIs, Webhooks, Scheduled Tasks\n• Databases: Oracle Database, MySQL, SQL Server, phpMyAdmin\n• Analytics & Reporting: ClosedXML Multi-Tab Engine`,

  personal: `Personal Data Profile 🙂\n\n• Name: Ngoun KimHong\n• Birthday: December 24, 2002\n• Nationality: Cambodian 🇰🇭\n• Languages: Khmer (Native) · English (Good Working Level) · Mandarin (Intermediate)\n• Location: Chaom Chau 2, Phnom Penh\n• Academic Status: Year 3, Semester 2 at BELTEI University`,

  available: `Status Check: AVAILABLE FOR HIRE! ✅\n\n• Software Engineering Internships\n• Junior Full-Stack / Desktop Developer Roles\n• Freelance System Architecture & Payment Integrations\n\nFast learner, adaptable, and eager to deliver production-grade code!`,

  default: `Neural Core ready! 🤔 Ask me in English, ភាសាខ្មែរ, or 中文 about KimHong's software projects (CampusCore LMS, Starbucks POS), skills, BELTEI university studies, tech stack, or contact info. Or tap the quick buttons below!`,
};

/* ─────────────────────────────────────────────────────────────
   2. KHMER (ភាសាខ្មែរ) KNOWLEDGE BASE
   ───────────────────────────────────────────────────────────── */
const KB_KM = {
  greet: `សួស្តីបាទ! 🤖 ខ្ញុំជាជំនួយការ AI Robot (Unit-07) របស់ ងួន គីមហុង។ អ្នកអាចសួរខ្ញុំជាភាសាខ្មែរ, English ឬ 中文 អំពីបទពិសោធន៍សរសេរកូដ (Software Engineering), គម្រោងដូចជា CampusCore LMS & Starbucks POS, ជំនាញបច្ចេកវិទ្យា, ការសិក្សានៅសាកលវិទ្យាល័យប៊ែលធី ឬព័ត៌មានទាក់ទងបានគ្រប់ពេល!`,

  who: `ខ្ញុំឈ្មោះ ងួន គីមហុង ⚡ — ជានិស្សិតឆ្នាំទី៣ ឆមាសទី២ ផ្នែកវិស្វកម្មសូហ្វវែរ (Software Engineering) នៅសាកលវិទ្យាល័យ ប៊ែលធី អន្តរជាតិ (BELTEI International University)។ ខ្ញុំជាអ្នករៀនសរសេរកូដដោយខ្លួនឯងតាំងពីឆ្នាំ២០២៤ និងមានបទពិសោធន៍បង្កើតគម្រោងពិតជាក់ស្តែងដូចជា ប្រព័ន្ធទូទាត់ប្រាក់ KHQR, Desktop POS, វេទិកា E-Commerce, និង Telegram Automation Bots!`,

  projects: `គម្រោងសំខាន់ៗដែលគីមហុងបានបង្កើត 🚀:\n\n🎓 CampusCore LMS — ប្រព័ន្ធគ្រប់គ្រងសាលារៀនកម្រិត Enterprise បង្កើតដោយ C# .NET 8 WinForms, Oracle Database 21c និង ClosedXML សម្រាប់ទាញរបាយការណ៍ Excel ពហុផ្ទាំង។ មានមុខងារចុះឈ្មោះសិស្ស, បញ្ជីសាស្ត្រាចារ្យ, កាតាឡុកមុខវិជ្ជា, វត្តមាន និងការចូលប្រើតាម Role (Admin, Faculty, Student)។\n\n☕ Starbucks Coffee COMPANY POS — ប្រព័ន្ធគ្រប់គ្រងហាងកាហ្វេ និង Point-of-Sale ពេញលេញ មានមុខងារកុម្ម៉ង់ទំនិញរហ័ស, គណនាពន្ធ 8% VAT, ផ្ទាំងគ្រប់គ្រងស្ថិតិ 7-Day Revenue, ប្រព័ន្ធវិក្កយបត្រ (INV-20260619-0001), បញ្ជីមុខទំនិញ ១៩ មុខ និងការបោះពុម្ពវិក្កយបត្រ Thermal Receipt។\n\n🔥 ROG Store E-Commerce — វេទិកាលក់ Gaming Gear ជាមួយប្រព័ន្ធ Bakong KHQR Dynamic Payment និងផ្ទាំងគ្រប់គ្រង Admin Panel។\n\n🍕 Pizza Pasta Corner POS — ប្រព័ន្ធ POS គ្រប់គ្រងតុអាហារ និងបោះពុម្ពវិក្កយបត្រ PDF។`,

  skills: `ជំនាញបច្ចេកទេសរបស់គីមហុង 🛠️:\n\n• ភាសាកូដ: C# / .NET (88%), Java (85%), Python (80%), JavaScript (75%), C++ (70%), PHP (72%)\n• Framework & GUI: .NET WinForms (90%), React.js (78%), HTML5/CSS3 (92%), JavaFX (82%), Spring Boot (65%)\n• APIs & Databases: KHQR Payment APIs (86%), Telegram Automation Bots (84%), Oracle DB (82%), MySQL & SQL Server (84%), ClosedXML (88%), Git (85%), Figma (72%)\n\nចំណុចខ្លាំង: Clean OOP Architecture, ប្រព័ន្ធទូទាត់ប្រាក់មានសុវត្ថិភាព និងការរៀបចំ Relational Database! 💡`,

  education: `🎓 ការសិក្សា: ងួន គីមហុង កំពុងសិក្សាថ្នាក់បរិញ្ញាបត្រ ផ្នែកវិស្វកម្មសូហ្វវែរ (Software Engineering) នៅសាកលវិទ្យាល័យ ប៊ែលធី អន្តរជាតិ (BELTEI International University) រាជធានីភ្នំពេញ (ឆ្នាំ២០២២ — បច្ចុប្បន្ន, ឆ្នាំទី៣ ឆមាសទី២)។ មុខវិជ្ជាសិក្សារួមមាន Advanced OOP, Database Systems, Software Architecture និង Full-Stack Development។`,

  contact: `ព័ត៌មានទំនាក់ទំនង 📡:\n\n📧 អ៊ីមែលចម្បង: ngounkimhong.biu@gmail.com\n📧 អ៊ីមែលផ្ទាល់ខ្លួន: smilemrrhong@gmail.com\n📱 ទូរស័ព្ទ & Telegram: +855 77 934 356\n📍 ទីតាំង: ចោមចៅ២, រាជធានីភ្នំពេញ 🇰🇭\n\nរីករាយក្នុងការពិភាក្សាការងារ ឬឱកាស Internship / Junior Developer! 🤝`,

  stack: `ស្ថាបត្យកម្មបច្ចេកវិទ្យា (Tech Stack) 🧱:\n\n• Desktop Apps: C# .NET 8 WinForms, JavaFX\n• Frontend: React 19, Modern Responsive Glassmorphism UI\n• Backend & APIs: Python, Node.js, Spring Boot, RESTful Endpoints, KHQR\n• Automation: Telegram Bot APIs, Webhooks, Scheduled Tasks\n• Databases: Oracle Database, MySQL, SQL Server, phpMyAdmin\n• Analytics: ClosedXML Multi-Tab Excel Engine`,

  personal: `ព័ត៌មានផ្ទាល់ខ្លួន 🙂:\n\n• ឈ្មោះ: ងួន គីមហុង (Ngoun KimHong)\n• ថ្ងៃខែឆ្នាំកំណើត: ២៤ ធ្នូ ២០០២\n• សញ្ជាតិ: ខ្មែរ 🇰🇭\n• ភាសា: ភាសាខ្មែរ (កំណើត) · ភាសាអង់គ្លេស (កម្រិតការងារល្អ) · ភាសាចិន (កម្រិតមធ្យម)\n• ទីលំនៅ: ចោមចៅ២, រាជធានីភ្នំពេញ\n• ស្ថានភាព: និស្សិតឆ្នាំទី៣ ឆមាសទី២ នៅសាកលវិទ្យាល័យប៊ែលធី`,

  available: `ស្ថានភាពការងារ: ត្រៀមខ្លួនរួចរាល់សម្រាប់ការងារ! ✅\n\n• កម្មសិក្សាការងារ (Software Engineering Internship)\n• តំណែង Junior Full-Stack / Desktop Developer\n• ការងារ Freelance អភិវឌ្ឍន៍ប្រព័ន្ធ & Payment APIs\n\nរៀនលឿន មានការតស៊ូខ្ពស់ និងស្រលាញ់ការបង្កើតសូហ្វវែរពិតជាក់ស្តែង!`,

  default: `ប្រព័ន្ធបញ្ញាសិប្បនិម្មិតរួចរាល់! 🤔 អ្នកអាចសួរអំពីគម្រោងសូហ្វវែររបស់គីមហុង (Starbucks POS, E-Learning), ជំនាញ, ការសិក្សានៅប៊ែលធី, ឬព័ត៌មានទំនាក់ទំនង។ ឬចុចប៊ូតុងសំណួររហ័សខាងក្រោម!`,
};

/* ─────────────────────────────────────────────────────────────
   3. CHINESE (中文) KNOWLEDGE BASE
   ───────────────────────────────────────────────────────────── */
const KB_ZH = {
  greet: `哔哔啵啵！🤖 你好！我是阮金洪 (Ngoun KimHong) 的 AI 智能助理机器人 (Unit-07)。你可以用中文、高棉语或英语向我提问关于金洪的软件工程背景、大学学业、实战项目（如 CampusCore LMS 或 Starbucks Coffee POS）、技术栈以及如何招聘入职等任何问题！`,

  who: `我是 阮金洪 (Ngoun KimHong) ⚡ — 柬埔寨贝尔泰国际大学 (BELTEI International University) 软件工程专业大三在读学生，正在积极寻求软件工程实习 (Internship) 或初级全栈/桌面开发工程师职位。我自2024年开启系统化编程实践与自学，已开发出多种真实商业级软件：银行支付 API (Bakong KHQR)、Web 平台、游戏硬件电商系统及 Telegram 自动化运维机器人。`,

  projects: `正在调取金洪的生产级实战项目库... 🚀\n\n🎓 CampusCore LMS — 综合教务管理系统 — 基于 C# .NET 8 WinForms、Oracle Database 21c (Managed DataAccess) 及 ClosedXML 多工作表自动化 Excel 审计报表引擎开发。包含学生录取管理、教师花名册、排课体系、实时选课、课件资料库及一键多角色身份验证（管理员、教师、学生）。\n\n☕ Starbucks Coffee COMPANY POS — 连锁星巴克咖啡 POS 营业与收银系统 — 配备极速收银台、8% 增值税计算引擎、7天销售额遥测分析、自动发票生成 (INV-20260619-0001)、19款精选饮品管理以及热敏小票打印。\n\n🔥 ROG Store 游戏硬件电商与管理后台 — 具备实时 Bakong KHQR 动态支付网关与7天营收分析。\n\n🍕 Pizza Pasta Corner POS — JavaFX 餐饮桌台管理与 PDF 小票生成系统。`,

  skills: `正在扫描技术储备库... 🛠️\n\n• 编程语言: C# / .NET (88%), Java (85%), Python (80%), JavaScript (75%), C++ (70%), PHP (72%)\n• 界面与前端: .NET WinForms (90%), React.js (78%), HTML5/CSS3 (92%), JavaFX (82%), Spring Boot (65%)\n• API 与数据库: 银行支付 API & KHQR (86%), Telegram 自动化机器人 (84%), Oracle Database (82%), MySQL & SQL Server (84%), ClosedXML (88%), Git (85%), Figma (72%)\n\n核心技术优势: 清晰规范的 OOP 面向对象架构、高防御性数据库设计与可靠的支付 Webhook 接入！ 💡`,

  education: `🎓 学术背景档案: 阮金洪目前在柬埔寨金边贝尔泰国际大学 (BELTEI International University) 攻读软件工程学士学位（2022 — 至今，大三第2学期）。主修课程包括：高级面向对象编程 (OOP)、数据库管理系统 (DBMS)、软件架构与设计模式、算法与数据结构、全栈 Web 工程。`,

  contact: `通信信道已在线 📡\n\n📧 大学学术邮箱: ngounkimhong.biu@gmail.com\n📧 个人备用邮箱: smilemrrhong@gmail.com\n📱 电话 & Telegram: +855 77 934 356\n📍 坐标定位: 柬埔寨金边市 Chaom Chau 2 🇰🇭\n\n欢迎通过 LinkedIn 建立联系或在网页底部发送直接消息！ 🤝`,

  stack: `核心系统架构栈 🧱\n\n• 企业级桌面端: C# .NET 8 WinForms, JavaFX\n• 前端技术: React 19, JavaScript (ES6+), 现代 Glassmorphism 毛玻璃 UI\n• 后端与 API: Python, Node.js, Spring Boot, RESTful Endpoints, KHQR 支付网关\n• 自动化运维: Telegram Bot API, Webhooks, 定时任务\n• 数据库: Oracle Database, MySQL, SQL Server, phpMyAdmin\n• 报表与分析: ClosedXML 多工作表 Excel 引擎`,

  personal: `个人档案数据 🙂\n\n• 姓名: 阮金洪 (Ngoun KimHong)\n• 出生日期: 2002年12月24日\n• 国籍: 柬埔寨 🇰🇭\n• 语言能力: 高棉语 (母语) · 英语 (工作流利) · 中文 (初中级日常沟通)\n• 居住地: 柬埔寨金边市 Chaom Chau 2\n• 就读学年: 贝尔泰国际大学软件工程大三下学期`,

  available: `状态检测: 随时可入职 / 承接项目！ ✅\n\n• 软件工程实习岗位 (Software Engineering Internship)\n• 初级全栈 / 桌面端软件开发工程师\n• 自由职业系统架构与支付网关对接项目\n\n学习适应速度极快，具备强烈的工程落地与交付能力！`,

  default: `神经计算核心已就绪！ 🤔 你可以用中文、高棉语或英语提问关于金洪的软件项目（CampusCore LMS、星巴克 POS）、技术储备、贝尔泰大学学业或联系方式，也可以点击下方快捷提问按钮！`,
};

/* ─────────────────────────────────────────────────────────────
   4. TRILINGUAL QUICK QUESTIONS
   ───────────────────────────────────────────────────────────── */
const QUICK_QS_EN = [
  { label: 'Who are you?', key: 'who' },
  { label: 'What projects did you build?', key: 'projects' },
  { label: "What's your tech stack?", key: 'stack' },
  { label: 'What are your skills?', key: 'skills' },
  { label: 'Where do you study?', key: 'education' },
  { label: 'Are you available to hire?', key: 'available' },
  { label: 'How can I contact you?', key: 'contact' },
];

const QUICK_QS_KM = [
  { label: 'តើអ្នកជានរណា?', key: 'who' },
  { label: 'តើបានធ្វើគម្រោងអ្វីខ្លះ?', key: 'projects' },
  { label: 'តើចេះជំនាញ/ភាសាអ្វីខ្លះ?', key: 'skills' },
  { label: 'តើសិក្សានៅឯណា?', key: 'education' },
  { label: 'តើអាចទាក់ទងធ្វើការបានទេ?', key: 'available' },
  { label: 'ស្ថាបត្យកម្ម Tech Stack?', key: 'stack' },
  { label: 'ព័ត៌មានទំនាក់ទំនង?', key: 'contact' },
];

const QUICK_QS_ZH = [
  { label: '你是谁？', key: 'who' },
  { label: '你做过哪些软件项目？', key: 'projects' },
  { label: '你的核心技术栈是什么？', key: 'stack' },
  { label: '你掌握哪些技能与编程语言？', key: 'skills' },
  { label: '你在哪所大学就读？', key: 'education' },
  { label: '目前是否可入职/接单？', key: 'available' },
  { label: '如何联系你？', key: 'contact' },
];

function isKhmerText(str) {
  return /[\u1780-\u17FF]/.test(str);
}

function isChineseText(str) {
  return /[\u4e00-\u9fa5]/.test(str);
}

function getAnswer(input, currentLang = 'en') {
  let kb = KB_EN;
  if (isChineseText(input) || currentLang === 'zh') {
    kb = KB_ZH;
  } else if (isKhmerText(input) || currentLang === 'km') {
    kb = KB_KM;
  }

  const t = input.toLowerCase();

  // Intent Detection (English, Khmer, Chinese)
  if (
    /អ្នកណា|ឈ្មោះ|ជានរណា|អំពី|ប្រវត្តិ|តើនរណា|who|name|yourself|kimhong|about you|你是谁|介绍|姓名|金洪|个人简介/.test(
      t
    )
  ) {
    return kb.who;
  }
  if (
    /គម្រោង|ប្រព័ន្ធ|starbucks|pos|កាហ្វេ|pizza|attendance|elearning|learning|oracle|project|built|build|make|created|项目|作品|系统|咖啡|星巴克|教务/.test(
      t
    )
  ) {
    return kb.projects;
  }
  if (/បច្ចេកវិទ្យា|stack|technology|tech|framework|use|tools|技术栈|架构|框架|工具/.test(t)) {
    return kb.stack;
  }
  if (
    /ជំនាញ|ចេះ|ភាសា|skill|know|language|programming|java|python|react|css|html|mysql|c#|dotnet|khqr|telegram|技能|会什么|语言|编程/.test(
      t
    )
  ) {
    return kb.skills;
  }
  if (
    /រៀន|សាលា|សាកលវិទ្យាល័យ|ប៊ែលធី|study|university|school|education|degree|beltei|year|semester|大学|学历|教育|学校|专业|大几/.test(
      t
    )
  ) {
    return kb.education;
  }
  if (
    /ទាក់ទង|អ៊ីមែល|លេខ|telegram|contact|email|phone|reach|hire|collaborat|联系|邮箱|电话|微信|沟通|合作/.test(
      t
    )
  ) {
    return kb.contact;
  }
  if (
    /ការងារ|ជ្រើសរើស|available|intern|job|work|opportunit|freelance|ជួល|工作|实习|入职|接单|兼职|招聘|雇佣/.test(
      t
    )
  ) {
    return kb.available;
  }
  if (
    /ផ្ទាល់ខ្លួន|ថ្ងៃខែ|កំណើត|អាយុ|personal|birthday|born|nationality|age|khmer|location|address|生日|年龄|国籍|居住|地址|个人信息/.test(
      t
    )
  ) {
    return kb.personal;
  }
  if (/សួស្តី|ជំរាបសួរ|hello|hi|hey|greet|你好|您好|哈喽|嗨|早|晚安/.test(t)) {
    return kb.greet;
  }

  return kb.default;
}

/* ─────────────────────────────────────────────────────────────
   5. TEXT-TO-SPEECH SYNTHESIS ENGINE (KHMER + CHINESE + ENGLISH)
   ───────────────────────────────────────────────────────────── */
function speak(text, lang = 'en', onEnd) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();

  // Clean emojis & special markdown chars for crystal clear pronunciation
  const clean = text
    .replace(/[🚀☕🍕🛒🏫💼🎓🛠️🧱🙂🌐🤔🤝🇰🇭💡👋😊📧📱📍•⚡🇨🇳\n]/g, ' ')
    .replace(/\s+/g, ' ');

  const utter = new SpeechSynthesisUtterance(clean);
  const voices = window.speechSynthesis.getVoices();

  const isKm = lang === 'km' || isKhmerText(text);
  const isZh = lang === 'zh' || isChineseText(text);

  if (isZh) {
    utter.lang = 'zh-CN';
    const chineseVoice = voices.find(
      (v) =>
        /zh|chinese|mandarin|cmn|taiwan|china/i.test(v.lang) ||
        /xiaoxiao|yunyang|huihui|yaoyao|kangkang|tingting|zhiyu/i.test(v.name)
    );
    if (chineseVoice) utter.voice = chineseVoice;
    utter.rate = 1.0;
    utter.pitch = 1.05;
  } else if (isKm) {
    utter.lang = 'km-KH';
    const khmerVoice = voices.find(
      (v) =>
        /km|khmer|cambodia|southeast/i.test(v.lang) ||
        /khmer|cambodian|sreymom|piseth/i.test(v.name)
    );
    if (khmerVoice) utter.voice = khmerVoice;
    utter.rate = 0.95;
    utter.pitch = 1.0;
  } else {
    utter.lang = 'en-US';
    const preferred =
      voices.find((v) =>
        /Google US English|Daniel|Samantha|Alex|Natural/i.test(v.name)
      ) ||
      voices.find((v) => v.lang === 'en-US') ||
      voices[0];
    if (preferred) utter.voice = preferred;
    utter.rate = 1.05;
    utter.pitch = 1.1; // futuristic robotic voice pitch
  }

  utter.volume = 1;
  if (onEnd) utter.onend = onEnd;
  window.speechSynthesis.speak(utter);
}

function useTyping(text, speed = 10) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed('');
    setDone(false);
    if (!text) return;
    let i = 0;
    const id = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(id);
        setDone(true);
      }
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);

  return { displayed, done };
}

/* ─────────────────────────────────────────────────────────────
   6. BOT MESSAGE SUB-COMPONENT
   ───────────────────────────────────────────────────────────── */
const BotMessage = ({ text, isSpeaking }) => {
  const { displayed, done } = useTyping(text, 10);

  return (
    <div className={`chat-msg-row bot-row ${isSpeaking ? 'is-vocalizing' : ''}`}>
      <div className="chat-avatar-box bot-avatar-box">
        <img
          src={robotAvatarImg}
          alt="Cyber Robot AI"
          className="bot-avatar-thumb"
        />
        {isSpeaking && <span className="voice-pulse-ring" />}
      </div>
      <div className="chat-bubble-card bot-bubble-card">
        <div className="bot-bubble-text whitespace-pre-wrap">{displayed}</div>
        {!done && <span className="typing-cursor">█</span>}
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────
   7. MAIN AI CHAT COMPONENT
   ───────────────────────────────────────────────────────────── */
const AiChat = () => {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('portfolio_lang') || 'km';
  });
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [muted, setMuted] = useState(true);
  const [speakingId, setSpeakingId] = useState(null);

  const endRef = useRef(null);
  const inputRef = useRef(null);
  const msgId = useRef(0);

  const { playChatSend, playChatReceive, playClick, playHover, playPop } =
    useSound();

  // Listen to global app language changes
  useEffect(() => {
    const handleStorage = () => {
      const cur = localStorage.getItem('portfolio_lang') || 'km';
      setLang(cur);
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // Initialize Greeting
  useEffect(() => {
    const greetText =
      lang === 'km' ? KB_KM.greet : lang === 'zh' ? KB_ZH.greet : KB_EN.greet;
    setMessages([{ role: 'bot', text: greetText, id: msgId.current++ }]);
  }, [lang]);

  // Scroll to bottom on message
  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, open]);

  // Focus input on modal open
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 300);
    } else {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      setSpeakingId(null);
    }
  }, [open]);

  // Language Switcher Handler
  const toggleLanguage = () => {
    playPop();
    let newLang = 'km';
    if (lang === 'km') newLang = 'zh';
    else if (lang === 'zh') newLang = 'en';
    else newLang = 'km';

    setLang(newLang);
    localStorage.setItem('portfolio_lang', newLang);
    document.documentElement.setAttribute('data-lang', newLang);
    document.body.setAttribute('data-lang', newLang);
    document.documentElement.lang = newLang;

    const newGreeting =
      newLang === 'km'
        ? KB_KM.greet
        : newLang === 'zh'
        ? KB_ZH.greet
        : KB_EN.greet;
    const botId = msgId.current++;
    setMessages((prev) => [
      ...prev,
      {
        role: 'bot',
        text:
          newLang === 'km'
            ? `🇰🇭 បានប្តូរទៅជា ភាសាខ្មែរ! ${newGreeting}`
            : newLang === 'zh'
            ? `🇨🇳 已切换至中文模式！${newGreeting}`
            : `🇺🇸 Switched to English mode! ${newGreeting}`,
        id: botId,
      },
    ]);
    if (!muted) {
      setSpeakingId(botId);
      speak(newGreeting, newLang, () => setSpeakingId(null));
    }
  };

  const sendMessage = useCallback(
    (text) => {
      if (!text.trim()) return;
      playChatSend();
      const userMsg = { role: 'user', text: text.trim(), id: msgId.current++ };
      setMessages((prev) => [...prev, userMsg]);
      setInput('');
      setIsTyping(true);

      // Detect language from text
      let detectedLang = lang;
      if (isChineseText(text)) detectedLang = 'zh';
      else if (isKhmerText(text)) detectedLang = 'km';

      setTimeout(() => {
        const answer = getAnswer(text, detectedLang);
        const botId = msgId.current++;
        setIsTyping(false);
        setMessages((prev) => [...prev, { role: 'bot', text: answer, id: botId }]);
        playChatReceive();

        if (!muted) {
          setSpeakingId(botId);
          speak(answer, detectedLang, () => setSpeakingId(null));
        }
      }, 400 + Math.random() * 250);
    },
    [lang, muted, playChatSend, playChatReceive]
  );

  const handleQuick = (key) => {
    const list =
      lang === 'km' ? QUICK_QS_KM : lang === 'zh' ? QUICK_QS_ZH : QUICK_QS_EN;
    const q = list.find((item) => item.key === key);
    if (q) sendMessage(q.label);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const toggleMute = () => {
    playPop();
    if (!muted && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    setMuted((m) => !m);
  };

  const clearChat = () => {
    playPop();
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    const greetText =
      lang === 'km' ? KB_KM.greet : lang === 'zh' ? KB_ZH.greet : KB_EN.greet;
    setMessages([{ role: 'bot', text: greetText, id: msgId.current++ }]);
    setSpeakingId(null);
  };

  const quickQuestions =
    lang === 'km' ? QUICK_QS_KM : lang === 'zh' ? QUICK_QS_ZH : QUICK_QS_EN;

  return (
    <>
      {/* Floating 3D Robot Drone Orb Action Button */}
      <motion.button
        className="ai-chat-fab-btn"
        onClick={() => {
          playClick();
          setOpen((o) => !o);
        }}
        aria-label="Toggle KimHong AI Robot Assistant"
        whileHover={{ scale: 1.1, y: -4 }}
        whileTap={{ scale: 0.94 }}
        onMouseEnter={() => playHover(2600)}
      >
        <div className="fab-drone-orb-wrap">
          <img
            src={robotDroneOrbImg}
            alt="AI Robot Drone Orb"
            className="fab-drone-orb-img"
          />
          <div className="fab-energy-ring" />
          <span className="fab-live-signal-beacon" />
        </div>

        <AnimatePresence>
          {open ? (
            <motion.span
              key="close-badge"
              className="fab-close-badge"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
            >
              <HiX />
            </motion.span>
          ) : (
            <span className="ai-fab-pill-tag">
              <span className="pill-dot" />
              <span>
                {lang === 'km' ? 'AI ខ្មែរ' : lang === 'zh' ? 'AI 助手' : 'AI BOT'}
              </span>
            </span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Floating Futuristic Robot Chat Modal Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="ai-modal-panel"
            initial={{ opacity: 0, scale: 0.9, y: 30, originX: 1, originY: 1 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
          >
            {/* High-Tech Robot Holographic Header */}
            <div className="ai-panel-header">
              <div className="ai-header-profile">
                <div className="ai-avatar-frame-cyber">
                  <img
                    src={robotAvatarImg}
                    alt="KimHong Cyber Robot"
                    className="ai-avatar-img"
                  />
                  <span className="ai-status-indicator" />
                  <div className="ai-avatar-glow-ring" />
                </div>
                <div>
                  <div className="ai-unit-tag-row">
                    <span className="ai-unit-pill">UNIT-07</span>
                    <span className="ai-neural-tag">
                      {lang === 'km'
                        ? 'បញ្ញាសិប្បនិម្មិត'
                        : lang === 'zh'
                        ? '神经网络运行中'
                        : 'NEURAL CORE ACTIVE'}
                    </span>
                  </div>
                  <h4 className="ai-header-title">
                    {lang === 'km'
                      ? 'KimHong AI Robot 🇰🇭'
                      : lang === 'zh'
                      ? '阮金洪 AI 智能助手 🤖'
                      : 'KimHong AI Robot'}
                  </h4>
                </div>
              </div>

              <div className="ai-header-controls">
                {/* Language Switcher Button */}
                <button
                  onClick={toggleLanguage}
                  className="ai-tool-btn lang-toggle-btn"
                  title="Switch language (ខ្មែរ / 中文 / EN)"
                  onMouseEnter={() => playHover(2400)}
                >
                  <HiTranslate />
                  <span className="lang-code-tag">
                    {lang === 'km' ? 'ខ្មែរ' : lang === 'zh' ? '中文' : 'EN'}
                  </span>
                </button>

                {/* Speech Synthesis Voice Button */}
                <button
                  onClick={toggleMute}
                  className={`ai-tool-btn ${!muted ? 'tool-active' : ''}`}
                  title={
                    muted
                      ? lang === 'km'
                        ? 'បើកសំឡេង AI'
                        : lang === 'zh'
                        ? '开启 AI 语音朗读'
                        : 'Enable Voice Synthesis'
                      : lang === 'km'
                      ? 'បិទសំឡេង AI'
                      : lang === 'zh'
                      ? '静音 AI 语音'
                      : 'Mute Voice'
                  }
                  onMouseEnter={() => playHover(2400)}
                >
                  {muted ? <HiVolumeOff /> : <HiVolumeUp />}
                </button>

                {/* Reset Conversation */}
                <button
                  onClick={clearChat}
                  className="ai-tool-btn"
                  title={
                    lang === 'km'
                      ? 'ចាប់ផ្តើមឡើងវិញ'
                      : lang === 'zh'
                      ? '重置对话'
                      : 'Reset Conversation'
                  }
                  onMouseEnter={() => playHover(2400)}
                >
                  <HiSparkles />
                </button>

                {/* Close Panel */}
                <button
                  onClick={() => {
                    playClick();
                    setOpen(false);
                  }}
                  className="ai-tool-btn"
                  title="Close Terminal"
                  onMouseEnter={() => playHover(2400)}
                >
                  <HiX />
                </button>
              </div>
            </div>

            {/* Interactive 3D Robot Hologram Banner inside panel */}
            <div className="ai-robot-hero-banner">
              <div className="robot-banner-visual">
                <img
                  src={robotAvatarImg}
                  alt="KimHong Cyber Android"
                  className="robot-banner-model"
                />
                <div className="robot-visor-laser-pulse" />
              </div>
              <div className="robot-banner-info">
                <div className="robot-speech-wave">
                  <span
                    className={`audio-bar ab-1 ${
                      isTyping || speakingId ? 'active' : ''
                    }`}
                  />
                  <span
                    className={`audio-bar ab-2 ${
                      isTyping || speakingId ? 'active' : ''
                    }`}
                  />
                  <span
                    className={`audio-bar ab-3 ${
                      isTyping || speakingId ? 'active' : ''
                    }`}
                  />
                  <span
                    className={`audio-bar ab-4 ${
                      isTyping || speakingId ? 'active' : ''
                    }`}
                  />
                  <span
                    className={`audio-bar ab-5 ${
                      isTyping || speakingId ? 'active' : ''
                    }`}
                  />
                  <span
                    className={`audio-bar ab-6 ${
                      isTyping || speakingId ? 'active' : ''
                    }`}
                  />
                </div>
                <p className="robot-system-status-msg">
                  {isTyping
                    ? lang === 'km'
                      ? '⚡ កំពុងដំណើរការគណនាចម្លើយ...'
                      : lang === 'zh'
                      ? '⚡ 神经网络正在计算回复...'
                      : '⚡ Neural processor calculating response...'
                    : speakingId
                    ? lang === 'km'
                      ? '🔊 កំពុងបន្លឺសំឡេងនិយាយ (Khmer Voice)...'
                      : lang === 'zh'
                      ? '🔊 正在进行中文语音合成播报...'
                      : '🔊 Vocal synthesizer active (speaking)...'
                    : lang === 'km'
                    ? '🟢 ត្រៀមឆ្លើយរាល់ចម្ងល់អំពីគីមហុងជាភាសាខ្មែរ'
                    : lang === 'zh'
                    ? '🟢 随时解答关于阮金洪的任何问题 (支持中文/高棉语/英文)'
                    : '🟢 Ready to answer queries about KimHong'}
                </p>
              </div>
            </div>

            {/* Messages Scroll Area */}
            <div className="ai-messages-scroll-area">
              <AnimatePresence initial={false}>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    {msg.role === 'bot' ? (
                      <BotMessage
                        text={msg.text}
                        isSpeaking={speakingId === msg.id}
                      />
                    ) : (
                      <div className="chat-msg-row user-row">
                        <div className="chat-bubble-card user-bubble-card">
                          {msg.text}
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>

              {isTyping && (
                <div className="chat-msg-row bot-row">
                  <div className="chat-avatar-box bot-avatar-box">
                    <img
                      src={robotAvatarImg}
                      alt="Cyber Robot AI"
                      className="bot-avatar-thumb"
                    />
                  </div>
                  <div className="chat-bubble-card bot-bubble-card">
                    <span className="ai-typing-indicator">
                      <span />
                      <span />
                      <span />
                    </span>
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Quick Questions Carousel */}
            <div className="ai-quick-questions-tray">
              {quickQuestions.map((q) => (
                <button
                  key={q.key}
                  className="ai-quick-question-btn"
                  onClick={() => {
                    playClick();
                    handleQuick(q.key);
                  }}
                  onMouseEnter={() => playHover(2600)}
                >
                  {q.label}
                </button>
              ))}
            </div>

            {/* Form Input Row */}
            <form className="ai-input-form-bar" onSubmit={handleSubmit}>
              <input
                ref={inputRef}
                className="ai-text-input-field"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  lang === 'km'
                    ? 'សួរជំនួយការ AI របស់គីមហុង (ភាសាខ្មែរ / English / 中文)...'
                    : lang === 'zh'
                    ? '向金洪的 AI 机器人提问 (支持中文 / 英语 / 柬埔寨语)...'
                    : "Ask KimHong's robot assistant..."
                }
                autoComplete="off"
              />
              <button
                type="submit"
                className="ai-send-action-btn"
                disabled={!input.trim()}
                title="Transmit Query"
                onMouseEnter={() => playHover(2800)}
              >
                <HiPaperAirplane />
              </button>
            </form>

            <div className="ai-footer-bar">
              <span className="footer-status-txt">
                {muted
                  ? lang === 'km'
                    ? '🔇 សំឡេងបិទ (ចុច 🔈 ខាងលើដើម្បីបើកសំឡេង AI និយាយ)'
                    : lang === 'zh'
                    ? '🔇 语音朗读已静音 (点击上方 🔈 可开启 AI 中文朗读)'
                    : '🔇 Voice is off (tap 🔈 in header to enable)'
                  : lang === 'km'
                  ? '🔊 សំឡេង AI Voice Synthesis សកម្ម (ភាសាខ្មែរ & English & 中文)'
                  : lang === 'zh'
                  ? '🔊 AI 语音合成已激活 (支持中文、高棉语与英文)'
                  : '🔊 Robotic Voice Synthesis active'}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AiChat;
