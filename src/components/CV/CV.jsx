import { useRef, useState } from 'react';
import {
  HiDownload,
  HiArrowLeft,
  HiPrinter,
  HiTranslate,
} from 'react-icons/hi';
import { FaStar, FaRegStar } from 'react-icons/fa';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { useSound } from '../../context/SoundContext';
import { useLanguage } from '../../context/LanguageContext';
import ThemeToggle3D from '../ThemeToggle/ThemeToggle3D';
import profileImg from '../../assets/profile.jpg';
import './CV.css';

const CV = () => {
  const cvRef = useRef(null);
  const [saving, setSaving] = useState(false);
  const { playSuccess, playClick } = useSound();
  const { isKhmer, isChinese, lang, toggleLanguage, t } = useLanguage();

  const handleSavePDF = async () => {
    const el = cvRef.current;
    if (!el) return;
    playClick();
    setSaving(true);
    try {
      const canvas = await html2canvas(el, {
        scale: 3,
        useCORS: true,
        logging: false,
        backgroundColor: '#FFFFFF',
      });
      const imgData = canvas.toDataURL('image/jpeg', 1.0);
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });
      const pdfW = pdf.internal.pageSize.getWidth();
      const pdfH = (canvas.height * pdfW) / canvas.width;
      const pageH = pdf.internal.pageSize.getHeight();

      if (pdfH <= pageH) {
        pdf.addImage(imgData, 'JPEG', 0, 0, pdfW, pdfH);
      } else {
        let yOffset = 0;
        while (yOffset < pdfH) {
          if (yOffset > 0) pdf.addPage();
          pdf.addImage(imgData, 'JPEG', 0, -yOffset, pdfW, pdfH);
          yOffset += pageH;
        }
      }
      pdf.save('Ngoun_KimHong_CV.pdf');
      playSuccess();
    } catch (err) {
      console.error('PDF Generation Error:', err);
    } finally {
      setSaving(false);
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        i <= rating ? (
          <FaStar key={i} className="star-icon filled" />
        ) : (
          <FaRegStar key={i} className="star-icon empty" />
        )
      );
    }
    return <div className="stars-row">{stars}</div>;
  };

  const skillsList = [
    { name: 'JavaScript / TypeScript', rating: 5 },
    { name: 'React.js / Next.js', rating: 5 },
    { name: 'Node.js / Express', rating: 5 },
    { name: 'C# / .NET & WinForms', rating: 5 },
    { name: 'Java / JavaFX / Spring', rating: 4 },
    { name: 'Python / Django / FastApi', rating: 4 },
    { name: 'SQL / Oracle / PostgreSQL', rating: 4 },
    { name: 'Docker / Kubernetes', rating: 4 },
    { name: 'AWS Cloud Services', rating: 4 },
    { name: 'Git / CI/CD', rating: 5 },
  ];

  return (
    <div className="cv-page-container">
      {/* Top action bar */}
      <header className="cv-top-action-bar no-print">
        <div className="cv-bar-inner">
          <button className="cv-back-button" onClick={() => window.history.back()}>
            <HiArrowLeft />
            <span>{t.cv.backHome}</span>
          </button>
          <div className="cv-action-group">
            <ThemeToggle3D />

            <button
              className="cv-lang-switch-btn"
              onClick={toggleLanguage}
              title={t.nav.switchLang}
            >
              <HiTranslate />
              <span>
                {lang === 'km'
                  ? '🇰🇭 ភាសាខ្មែរ'
                  : lang === 'zh'
                  ? '🇨🇳 简体中文'
                  : '🇺🇸 English'}
              </span>
            </button>

            <button className="cv-print-button" onClick={() => window.print()}>
              <HiPrinter size={18} />
              <span>{t.cv.printPdf}</span>
            </button>
            <button
              className="cv-export-pdf-btn"
              onClick={handleSavePDF}
              disabled={saving}
            >
              <HiDownload size={18} />
              <span>{saving ? 'Generating...' : t.cv.downloadPdf}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main CV Sheet (Styled to match the reference template image) */}
      <div className="cv-sheet" ref={cvRef}>
        {/* Left Column (Dark Navy Blue) */}
        <aside className="cv-sidebar-col">
          {/* Avatar Profile Photo */}
          <div className="cv-avatar-holder">
            <img src={profileImg} alt="Ngoun KimHong" className="cv-profile-photo" />
          </div>

          {/* CONTACT Section */}
          <section className="cv-aside-section">
            <h2 className="cv-aside-title">
              {lang === 'km' ? 'ព័ត៌មានទំនាក់ទំនង' : lang === 'zh' ? '联系方式' : 'CONTACT'}
            </h2>
            <ul className="cv-contact-list">
              <li>
                <span className="bullet-dot">•</span>
                <a href="mailto:ngounkimhong.biu@gmail.com">ngounkimhong.biu@gmail.com</a>
              </li>
              <li>
                <span className="bullet-dot">•</span>
                <a href="tel:+85577934356">+855 77 934 356</a>
              </li>
              <li>
                <span className="bullet-dot">•</span>
                <span>
                  {lang === 'km'
                    ? 'ភ្នំពេញ, ប្រទេសកម្ពុជា'
                    : lang === 'zh'
                    ? '柬埔寨金边市'
                    : 'Phnom Penh, Cambodia'}
                </span>
              </li>
              <li>
                <span className="bullet-dot">•</span>
                <a
                  href="https://linkedin.com/in/ngounkimhong"
                  target="_blank"
                  rel="noreferrer"
                >
                  linkedin.com/in/ngounkimhong
                </a>
              </li>
              <li>
                <span className="bullet-dot">•</span>
                <a
                  href="https://github.com/kimhong123"
                  target="_blank"
                  rel="noreferrer"
                >
                  github.com/kimhong123
                </a>
              </li>
              <li>
                <span className="bullet-dot">•</span>
                <a
                  href="https://kimhong123.github.io/portfolio"
                  target="_blank"
                  rel="noreferrer"
                >
                  www.ngounkimhong-portfolio.com
                </a>
              </li>
            </ul>
          </section>

          {/* SKILLS Section */}
          <section className="cv-aside-section">
            <h2 className="cv-aside-title">
              {lang === 'km' ? 'ជំនាញបច្ចេកទេស' : lang === 'zh' ? '专业技能' : 'SKILLS'}
            </h2>
            <div className="cv-skills-rated-list">
              {skillsList.map((skill, idx) => (
                <div key={idx} className="skill-rating-item">
                  <div className="skill-rating-name">{skill.name}</div>
                  {renderStars(skill.rating)}
                </div>
              ))}
            </div>
          </section>

          {/* LANGUAGES Section */}
          <section className="cv-aside-section">
            <h2 className="cv-aside-title">
              {lang === 'km' ? 'ភាសាទំនាក់ទំនង' : lang === 'zh' ? '语言能力' : 'LANGUAGES'}
            </h2>
            <div className="cv-lang-list">
              <div className="lang-entry">
                <div className="lang-title">
                  {lang === 'km' ? 'ភាសាខ្មែរ (Khmer)' : lang === 'zh' ? '高棉语 (Khmer)' : 'Khmer'}
                </div>
                <div className="lang-level">
                  {lang === 'km' ? 'ភាសាកំណើត' : lang === 'zh' ? '母语 (Native)' : 'Native'}
                </div>
              </div>
              <div className="lang-entry">
                <div className="lang-title">
                  {lang === 'km' ? 'ភាសាអង់គ្លេស (English)' : lang === 'zh' ? '英语 (English)' : 'English'}
                </div>
                <div className="lang-level">
                  {lang === 'km' ? 'កម្រិតការងារល្អ' : lang === 'zh' ? '工作流利 (Working)' : 'Native / Working'}
                </div>
              </div>
              <div className="lang-entry">
                <div className="lang-title">
                  {lang === 'km' ? 'ភាសាចិន (Mandarin)' : lang === 'zh' ? '中文 (Mandarin)' : 'Mandarin'}
                </div>
                <div className="lang-level">
                  {lang === 'km' ? 'កម្រិតមធ្យម' : lang === 'zh' ? '中级日常沟通 (Intermediate)' : 'Intermediate'}
                </div>
              </div>
            </div>
          </section>

          {/* PROJECTS Section in Sidebar */}
          <section className="cv-aside-section">
            <h2 className="cv-aside-title">
              {lang === 'km' ? 'គម្រោងសំខាន់ៗ' : lang === 'zh' ? '主要项目' : 'PROJECTS'}
            </h2>
            <ul className="cv-contact-list cv-proj-bullets">
              <li>
                <span className="bullet-dot">•</span>
                <span>CampusCore LMS (.NET 8 & Oracle)</span>
              </li>
              <li>
                <span className="bullet-dot">•</span>
                <span>Starbucks POS & Invoicing System</span>
              </li>
              <li>
                <span className="bullet-dot">•</span>
                <span>ROG E-Commerce & Admin Panel</span>
              </li>
              <li>
                <span className="bullet-dot">•</span>
                <span>Pizza Pasta Corner POS (JavaFX)</span>
              </li>
              <li>
                <span className="bullet-dot">•</span>
                <span>Bakong KHQR Payment Gateway</span>
              </li>
            </ul>
          </section>
        </aside>

        {/* Right Column (Clean White) */}
        <main className="cv-main-body-col">
          {/* Header Candidate Name & Summary */}
          <header className="cv-main-header">
            <h1 className="cv-candidate-name">
              {lang === 'km' ? 'ងួន គីមហុង' : lang === 'zh' ? '阮金洪 (Ngoun KimHong)' : 'Ngoun KimHong'}
            </h1>
            <p className="cv-summary-text">
              {t.cv.summary}
            </p>
          </header>

          {/* EXPERIENCE Section */}
          <section className="cv-body-section">
            <h2 className="cv-section-title">
              {lang === 'km' ? 'បទពិសោធន៍ការងារ' : lang === 'zh' ? '工作与开发经历' : 'EXPERIENCE'}
            </h2>

            {/* Job 1 */}
            <div className="cv-entry">
              <div className="cv-entry-header">
                <span className="cv-entry-role">
                  {lang === 'km'
                    ? 'អ្នកអភិវឌ្ឍន៍សូហ្វវែរ & ប្រធានក្រុមប្រព័ន្ធ Full-Stack'
                    : lang === 'zh'
                    ? '软件开发工程师 & 全栈系统负责人'
                    : 'Software Developer & Full-Stack Systems Lead'}
                </span>
                <span className="cv-entry-date">
                  {lang === 'km' ? 'មករា ២០២៤ – បច្ចុប្បន្ន' : lang === 'zh' ? '2024年1月 – 至今' : 'Jan-2024 – Present'}
                </span>
              </div>
              <div className="cv-entry-company">
                {lang === 'km'
                  ? 'ដំណោះស្រាយ Enterprise E-Commerce & Fintech'
                  : lang === 'zh'
                  ? '企业级电商与金融科技解决方案'
                  : 'Enterprise E-Commerce & Fintech Solutions'}
              </div>
              <ul className="cv-entry-bullets">
                {lang === 'km' ? (
                  <>
                    <li>រៀបចំស្ថាបត្យកម្ម និងបង្កើតប្រព័ន្ធ ROG Store E-Commerce & Admin Platform ពេញលេញ ជាមួយមុខងារ Bakong KHQR dynamic payments ជាក់ស្តែង និងផ្ទាំង 7-Day sales telemetry។</li>
                    <li>ដឹកនាំអភិវឌ្ឍន៍ CampusCore LMS — ប្រព័ន្ធគ្រប់គ្រងសាលារៀនកម្រិត Enterprise លើ C# .NET 8 WinForms ជាមួយ Oracle 21c Managed DataAccess និង ClosedXML multi-tab Excel analytics។</li>
                    <li>បង្កើតប្រព័ន្ធ Starbucks Coffee COMPANY POS ជាមួយបញ្ជីភេសជ្ជៈ ១៩ មុខ, 8% VAT engine, និងប្រព័ន្ធវិក្កយបត្រស្វ័យប្រវត្តិ (INV-20260619-0001)។</li>
                    <li>តភ្ជាប់ Bakong KHQR dynamic payment APIs និង Telegram webhook automation bots សម្រាប់ដំណើរការទូទាត់រហ័ស។</li>
                    <li>បង្កើនល្បឿន Database queries និង Stored Procedures ក្នុង Oracle & MySQL កាត់បន្ថយ response time រហូតដល់ 40%។</li>
                  </>
                ) : lang === 'zh' ? (
                  <>
                    <li>架构并开发了 ROG Store 游戏硬件电商与管理后台全栈平台，支持硬件目录浏览、实时 Bakong KHQR 动态支付与7天销售遥测分析。</li>
                    <li>主导 CampusCore LMS 研发 — 基于 C# .NET 8 WinForms 与 Oracle 21c Managed DataAccess 的企业级教务管理系统，支持多角色门户及 ClosedXML 多工作表 Excel 导出。</li>
                    <li>开发星巴克咖啡 (Starbucks Coffee) POS 系统，内置19款饮品目录、8% VAT 税率引擎、自动化编号发票生成 (INV-20260619-0001) 及热敏小票打印。</li>
                    <li>集成 Bakong KHQR 动态支付 API 与 Telegram Webhook 自动化机器人，实现即时交易处理与状态自动通知。</li>
                    <li>优化 Oracle 与 MySQL 数据库查询与存储过程，将系统响应延迟降低 40%。</li>
                  </>
                ) : (
                  <>
                    <li>Architected and engineered the full-stack ROG Store E-Commerce & Admin Platform, featuring hardware catalog browsing, real-time Bakong KHQR dynamic payments, and executive 7-day sales telemetry.</li>
                    <li>Lead development of CampusCore LMS — an enterprise Academic Management System in C# .NET 8 WinForms with Oracle 21c Managed DataAccess, multi-role portals (Admin, Faculty, Student), and ClosedXML multi-tab Excel analytics.</li>
                    <li>Developed Starbucks Coffee COMPANY POS platform with 19-item catalog, 8% VAT engine, automated invoice generation (INV-20260619-0001), and thermal receipt printing.</li>
                    <li>Integrated Bakong KHQR dynamic payment APIs and Telegram webhook automation bots for instant transaction processing and automated status notifications.</li>
                    <li>Optimized database queries and stored procedures in Oracle and MySQL, reducing system response time by 40%.</li>
                  </>
                )}
              </ul>
            </div>

            {/* Job 2 */}
            <div className="cv-entry">
              <div className="cv-entry-header">
                <span className="cv-entry-role">
                  {lang === 'km'
                    ? 'Full Stack Developer & Java Application Developer'
                    : lang === 'zh'
                    ? '全栈开发工程师 & Java 应用程序开发者'
                    : 'Full Stack Developer & Java Application Developer'}
                </span>
                <span className="cv-entry-date">
                  {lang === 'km' ? 'មិថុនា ២០២៣ – ធ្នូ ២០២៣' : lang === 'zh' ? '2023年6月 – 2023年12月' : 'Jun-2023 – Dec-2023'}
                </span>
              </div>
              <div className="cv-entry-company">
                {lang === 'km'
                  ? 'Pizza Pasta Corner & Digital Solutions'
                  : lang === 'zh'
                  ? 'Pizza Pasta Corner 餐饮数字化系统'
                  : 'Pizza Pasta Corner & Digital Solutions'}
              </div>
              <ul className="cv-entry-bullets">
                {lang === 'km' ? (
                  <>
                    <li>បង្កើតប្រព័ន្ធ Point-of-Sale ភោជនីយដ្ឋានដោយ JavaFX និង MySQL គាំទ្រការកុម្ម៉ង់តុអាហារ បញ្ចុះតម្លៃ និងបោះពុម្ពវិក្កយបត្រ PDF។</li>
                    <li>អភិវឌ្ឍន៍ Customer Portal និង Interactive Dashboard ឆ្លើយតប ដោយ React.js និង JavaScript ជាមួយ RESTful APIs សុវត្ថិភាព។</li>
                    <li>រៀបចំ Relational Database Schema ក្នុង MySQL & Oracle ស្របតាមស្តង់ដារ ACID ធានាស្ថេរភាព 99.9% និងសុវត្ថិភាពទិន្នន័យ។</li>
                  </>
                ) : lang === 'zh' ? (
                  <>
                    <li>使用 JavaFX 与 MySQL 构建端到端餐饮 POS 营业系统，支持堂食桌台点餐、促销折扣计算及 PDF 收据打印。</li>
                    <li>使用 React.js 和现代 JavaScript 开发响应式客户门户与交互式仪表盘，对接安全 RESTful API。</li>
                    <li>在 MySQL 与 Oracle 中设计符合 ACID 标准的规范化关系数据库架构，保障 99.9% 稳定运行与零数据损坏。</li>
                  </>
                ) : (
                  <>
                    <li>Built end-to-end restaurant POS system using JavaFX and MySQL, supporting dine-in table ordering, promotional discounts, and printable PDF receipts.</li>
                    <li>Developed responsive customer portals and interactive dashboards using React.js and modern JavaScript with secure RESTful APIs.</li>
                    <li>Designed normalized relational database schemas in MySQL and Oracle with ACID compliance, ensuring 99.9% uptime and zero data corruption.</li>
                  </>
                )}
              </ul>
            </div>

            {/* Job 3 */}
            <div className="cv-entry">
              <div className="cv-entry-header">
                <span className="cv-entry-role">
                  {lang === 'km'
                    ? 'Junior Web & Desktop Developer'
                    : lang === 'zh'
                    ? '初级 Web 与桌面软件开发者'
                    : 'Junior Web & Desktop Developer'}
                </span>
                <span className="cv-entry-date">
                  {lang === 'km' ? 'មករា ២០២៣ – ឧសភា ២០២៣' : lang === 'zh' ? '2023年1月 – 2023年5月' : 'Jan-2023 – May-2023'}
                </span>
              </div>
              <div className="cv-entry-company">
                {lang === 'km'
                  ? 'មន្ទីរពិសោធន៍សូហ្វវែរ · សាកលវិទ្យាល័យ ប៊ែលធី អន្តរជាតិ'
                  : lang === 'zh'
                  ? '学术软件实验室 · 贝尔泰国际大学'
                  : 'Academic Software Lab · BELTEI International University'}
              </div>
              <ul className="cv-entry-bullets">
                {lang === 'km' ? (
                  <>
                    <li>បង្កើតប្រព័ន្ធគ្រប់គ្រងវត្តមានសិស្ស Desktop App (E-Attendance) ជាមួយ Multi-user authentication និងការទាញរបាយការណ៍ប្រចាំខែ។</li>
                    <li>សរសេរ Python Automation Scripts និង Telegram Bots ដើម្បីសម្រួលការងាររដ្ឋបាលប្រចាំថ្ងៃ និងទាញទិន្នន័យ។</li>
                  </>
                ) : lang === 'zh' ? (
                  <>
                    <li>开发桌面端学生考勤管理系统 (E-Attendance)，具备多用户权限验证及月度考勤数据导出功能。</li>
                    <li>编写 Python 自动化脚本与 Telegram 机器人，处理日常教务任务自动化与数据提取。</li>
                  </>
                ) : (
                  <>
                    <li>Developed desktop student attendance management system (E-Attendance) with multi-user authentication and monthly exportable analytics.</li>
                    <li>Engineered Python automation scripts and Telegram bots to automate daily administrative tasks and data extraction.</li>
                  </>
                )}
              </ul>
            </div>
          </section>

          {/* EDUCATION Section */}
          <section className="cv-body-section">
            <h2 className="cv-section-title">
              {lang === 'km' ? 'ការអប់រំ និងការសិក្សា' : lang === 'zh' ? '教育与学术背景' : 'EDUCATION'}
            </h2>
            <div className="cv-entry">
              <div className="cv-entry-header">
                <span className="cv-entry-role">
                  {lang === 'km'
                    ? 'បរិញ្ញាបត្រវិទ្យាសាស្ត្រ ផ្នែកវិស្វកម្មសូហ្វវែរ'
                    : lang === 'zh'
                    ? '软件工程理学学士 (Bachelor of Science in Software Engineering)'
                    : 'Bachelor of Science in Software Engineering'}
                </span>
                <span className="cv-entry-date">
                  {lang === 'km' ? '២០២២ – បច្ចុប្បន្ន (បញ្ចប់ ២០២៦)' : lang === 'zh' ? '2022 – 至今 (预计 2026 年毕业)' : '2022 – Present (Exp. 2026)'}
                </span>
              </div>
              <div className="cv-entry-company">
                {lang === 'km'
                  ? 'សាកលវិទ្យាល័យ ប៊ែលធី អន្តរជាតិ · រាជធានីភ្នំពេញ'
                  : lang === 'zh'
                  ? '贝尔泰国际大学 · 柬埔寨金边'
                  : 'BELTEI International University · Phnom Penh, Cambodia'}
              </div>
              <div className="cv-entry-subtext">
                {lang === 'km' ? (
                  'លទ្ធផលសិក្សាល្អប្រសើរ · ឆ្នាំទី៣, ឆមាសទី២។ មុខវិជ្ជាសំខាន់ៗ: Advanced OOP (Java & C#), Database Management Systems (Oracle & MySQL), Software Architecture & Design Patterns, Algorithms & Data Structures, Web Engineering។'
                ) : lang === 'zh' ? (
                  '优异学术表现 · 大三第2学期。主修课程：高级面向对象编程 (Java & C#)、数据库管理系统 (Oracle & MySQL)、软件架构与设计模式、算法与数据结构、Web 工程。'
                ) : (
                  'High Academic Standing · Year 3, Semester 2. Coursework: Advanced OOP (Java & C#), Database Management Systems (Oracle & MySQL), Software Architecture & Design Patterns, Algorithms & Data Structures, Web Engineering.'
                )}
              </div>
            </div>
          </section>

          {/* CERTIFICATIONS Section */}
          <section className="cv-body-section">
            <h2 className="cv-section-title">
              {lang === 'km' ? 'វិញ្ញាបនបត្រ និងការបញ្ជាក់' : lang === 'zh' ? '专业资格认证' : 'CERTIFICATIONS'}
            </h2>
            <div className="cv-cert-item">
              <div className="cv-entry-role">
                {lang === 'km'
                  ? 'Oracle Database Design & SQL Programming Specialist'
                  : lang === 'zh'
                  ? 'Oracle 数据库设计与 SQL 编程专家认证'
                  : 'Oracle Database Design & SQL Programming Specialist'}
              </div>
              <div className="cv-entry-company">
                {lang === 'km'
                  ? 'Oracle Academy & Database Systems'
                  : lang === 'zh'
                  ? 'Oracle Academy 数据库系统认证'
                  : 'Oracle Academy & Database Systems'}
              </div>
              <div className="cv-cert-date">
                {lang === 'km' ? 'ឧសភា ២០២៤' : lang === 'zh' ? '2024年5月' : 'May 2024'}
              </div>
            </div>
            <div className="cv-cert-item" style={{ marginTop: '0.65rem' }}>
              <div className="cv-entry-role">
                {lang === 'km'
                  ? 'Enterprise Application Development with C# .NET 8'
                  : lang === 'zh'
                  ? 'C# .NET 8 企业级应用程序开发认证'
                  : 'Enterprise Application Development with C# .NET 8'}
              </div>
              <div className="cv-entry-company">
                {lang === 'km'
                  ? 'Microsoft .NET Framework Technologies'
                  : lang === 'zh'
                  ? '微软 .NET Framework 技术认证'
                  : 'Microsoft .NET Framework Technologies'}
              </div>
              <div className="cv-cert-date">
                {lang === 'km' ? 'សីហា ២០២៤' : lang === 'zh' ? '2024年8月' : 'August 2024'}
              </div>
            </div>
          </section>

          {/* REFERENCES Section */}
          <section className="cv-body-section">
            <h2 className="cv-section-title">
              {lang === 'km' ? 'បុគ្គលយោង / ទំនាក់ទំនង' : lang === 'zh' ? '学术推荐人' : 'REFERENCES'}
            </h2>
            <div className="cv-reference-block">
              <div className="cv-ref-name">
                {lang === 'km'
                  ? 'សាស្ត្រាចារ្យ និងដេប៉ាតឺម៉ង់យោង'
                  : lang === 'zh'
                  ? '学术与学院导师证明'
                  : 'Academic & Faculty References'}
              </div>
              <div className="cv-ref-role">
                {lang === 'km'
                  ? 'ដេប៉ាតឺម៉ង់វិស្វកម្មសូហ្វវែរ និងព័ត៌មានវិទ្យា'
                  : lang === 'zh'
                  ? '软件工程与信息技术系'
                  : 'Department of Software Engineering & Information Technology'}
              </div>
              <div className="cv-ref-company">
                {lang === 'km'
                  ? 'សាកលវិទ្យាល័យ ប៊ែលធី អន្តរជាតិ'
                  : lang === 'zh'
                  ? '贝尔泰国际大学 (BELTEI International University)'
                  : 'BELTEI International University'}
              </div>
              <div className="cv-ref-contact">
                ngounkimhong.biu@gmail.com &nbsp;|&nbsp; +855 77 934 356
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default CV;
