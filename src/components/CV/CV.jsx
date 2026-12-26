import { useRef, useState, useEffect } from 'react';
import { HiDownload, HiArrowLeft, HiPrinter, HiTranslate } from 'react-icons/hi';
import { FaStar, FaRegStar } from 'react-icons/fa';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { useSound } from '../../context/SoundContext';
import { useLanguage } from '../../context/LanguageContext';
import ThemeToggle3D from '../ThemeToggle/ThemeToggle3D';
import profileImg from '../../assets/image.png';
import './CV.css';

const CV = () => {
  const cvRef = useRef(null);
  const [saving, setSaving] = useState(false);
  const { playSuccess, playClick } = useSound();
  const { lang, toggleLanguage, t } = useLanguage();

  // Force light background — overrides global dark body from index.css
  useEffect(() => {
    const prev = {
      bg: document.body.style.background,
      bgColor: document.body.style.backgroundColor,
      bgImage: document.body.style.backgroundImage,
      overflow: document.body.style.overflowX,
      margin: document.body.style.margin,
      padding: document.body.style.padding,
    };
    const html = document.documentElement;
    const prevHtml = {
      bg: html.style.background,
      bgColor: html.style.backgroundColor,
    };

    html.style.background = '#f8fafc';
    html.style.backgroundColor = '#f8fafc';
    document.body.style.background = '#f8fafc';
    document.body.style.backgroundColor = '#f8fafc';
    document.body.style.backgroundImage = 'none';
    document.body.style.overflowX = 'hidden';
    document.body.style.margin = '0';
    document.body.style.padding = '0';

    return () => {
      html.style.background = prevHtml.bg;
      html.style.backgroundColor = prevHtml.bgColor;
      document.body.style.background = prev.bg;
      document.body.style.backgroundColor = prev.bgColor;
      document.body.style.backgroundImage = prev.bgImage;
      document.body.style.overflowX = prev.overflow;
      document.body.style.margin = prev.margin;
      document.body.style.padding = prev.padding;
    };
  }, []);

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

  // Unused but kept per requirements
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

  return (
    <div className="cv-page-container">
      {/* ── TOP ACTION BAR ── */}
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

      {/* ── CV SHEET ── */}
      <div className="cv-sheet" ref={cvRef}>

        {/* PROFILE HEADER */}
        <div className="cv-profile-header">
          <div className="cv-avatar-holder">
            <img src={profileImg} alt="Ngoun KimHong" className="cv-profile-photo" />
          </div>
          <h1 className="cv-candidate-name">
            {lang === 'km' ? 'ងួន គីមហុង' : lang === 'zh' ? '阮金洪' : 'Ngoun KimHong'}
          </h1>
          <p className="cv-candidate-subtitle">
            {lang === 'km'
              ? 'អ្នកអភិវឌ្ឍន៍សូហ្វវែរ · និស្សិត'
              : lang === 'zh'
              ? '软件开发者 · 学生'
              : 'Software Developer · Student'}
          </p>
          <p className="cv-contact-line">
            <span>ngounkimhong.biu@gmail.com</span>
            <span className="cv-contact-sep">·</span>
            <span>+855 77 934 356</span>
            <span className="cv-contact-sep">·</span>
            <span>
              {lang === 'km' ? 'ជោមចៅ ៣, ភ្នំពេញ' : lang === 'zh' ? '金边柴桢区' : 'Chaom Chau 3, Phnom Penh'}
            </span>
          </p>
        </div>

        {/* SUMMARY */}
        <section className="cv-body-section">
          <h2 className="cv-section-title">
            {lang === 'km' ? 'សង្ខេប' : lang === 'zh' ? '个人简介' : 'SUMMARY'}
          </h2>
          <p className="cv-summary-text">
            {lang === 'km'
              ? 'និស្សិតឆ្នាំទី ៣ ឆមាសទី ២ ជំនាញវិស្វកម្មសូហ្វវែរ នៃសាកលវិទ្យាល័យ ប៊ែលធី អន្តរជាតិ កំពុងស្វែងរកការហ្វឹកហាត់ ឬតួនាទីជានិស្សិតប្រចាំការ។ ជាអ្នកសិក្សាដោយខ្លួនឯងតាំងពីឆ្នាំ ២០២៤ ដែលរៀនបានល្អបំផុតពីការសាងសង់ផលិតផលពិតប្រាកដ។ មានបទពិសោធន៍ជាក់ស្ដែងក្នុងការបង្កើត Payment APIs, Web Platforms, ហាងអនឡាញ និង Telegram Bots ស្វ័យប្រវត្តិ។ ស្ទាត់ជំនាញបច្ចេកទេស Frontend, Backend, REST APIs, Databases, និង KHQR Payments ។'
              : lang === 'zh'
              ? '就读于贝尔泰国际大学软件工程专业大三第2学期，正在寻求实习或初级开发职位。自2024年起自学编程，擅长通过构建真实可用的产品来学习。具备构建支付API、Web平台、电商系统和Telegram自动化机器人的实践经验。熟悉全栈开发——前端、后端、REST API、数据库及KHQR支付集成。学习能力强，适应性好，能以高棉语（母语）和英语（良好）进行沟通。'
              : 'Motivated third-year Software Engineering student (Year 3, Semester 2) at BELTEI International University, seeking an internship or junior developer role. Self-taught programmer since 2024 who learns best by building real, working products instead of only following tutorials. Hands-on experience building payment APIs, web platforms, an e-commerce store, and Telegram automation bots. Comfortable across the full stack — frontend, backend, REST APIs, databases, and QR/KHQR payment integration. Fast learner, adaptable, and eager to grow; communicates in Khmer (native) and English (good working level).'}
          </p>
        </section>

        {/* EXPERIENCE */}
        <section className="cv-body-section">
          <h2 className="cv-section-title">
            {lang === 'km' ? 'បទពិសោធន៍ការងារ' : lang === 'zh' ? '工作经历' : 'EXPERIENCE'}
          </h2>

          {/* Telegram Bot */}
          <div className="cv-entry">
            <div className="cv-entry-header">
              <span className="cv-entry-role">
                {lang === 'km'
                  ? 'Telegram Bot — ស្វ័យប្រវត្តិ'
                  : lang === 'zh'
                  ? 'Telegram 机器人 — 自动化'
                  : 'Telegram Bot — Automation'}
              </span>
              <span className="cv-entry-date">
                {lang === 'km' ? '២០២៤ – បច្ចុប្បន្ន' : lang === 'zh' ? '2024 – 至今' : '2024 – Present'}
              </span>
            </div>
            <div className="cv-entry-company">
              {lang === 'km' ? 'គម្រោងផ្ទាល់ខ្លួន' : lang === 'zh' ? '个人项目' : 'Self-Built Project'}
            </div>
            <ul className="cv-entry-bullets">
              {lang === 'km' ? (
                <>
                  <li>Telegram bot ដែលស្វ័យប្រវត្តិការបញ្ជាទិញ ការទូទាត់ និងការជូនដំណឹងអតិថិជន — ប្តូរការជជែកទៅជាហាងបំរើខ្លួនឯងពេញលេញ។</li>
                  <li>ដំណើរការ KHQR payment integration និង webhook ស្វ័យប្រវត្តិ។</li>
                  <li>បង្កើតជាមួយ Python និង Telegram Bot API។</li>
                </>
              ) : lang === 'zh' ? (
                <>
                  <li>自动化处理订单、付款和客户通知的Telegram机器人——将聊天转化为完整的自助商店。</li>
                  <li>集成KHQR支付处理，通过webhook回调实现自动订单确认。</li>
                  <li>使用Python和Telegram Bot API构建。</li>
                </>
              ) : (
                <>
                  <li>A Telegram bot that automates orders, payments, and customer notifications — turning a chat into a full self-serve storefront.</li>
                  <li>Integrated KHQR payment processing and automated order confirmation via webhook callbacks.</li>
                  <li>Built with Python and the Telegram Bot API.</li>
                </>
              )}
            </ul>
          </div>

          {/* Software Developer & Full-Stack Systems Lead */}
          <div className="cv-entry">
            <div className="cv-entry-header">
              <span className="cv-entry-role">
                {lang === 'km'
                  ? 'Software Developer & Full-Stack Systems Lead'
                  : lang === 'zh'
                  ? '软件开发工程师 & 全栈系统负责人'
                  : 'Software Developer & Full-Stack Systems Lead'}
              </span>
              <span className="cv-entry-date">
                {lang === 'km' ? 'មករា ២០២៤ – បច្ចុប្បន្ន' : lang === 'zh' ? '2024年1月 – 至今' : 'Jan 2024 – Present'}
              </span>
            </div>
            <div className="cv-entry-company">
              {lang === 'km' ? 'ដំណោះស្រាយ Enterprise E-Commerce & Fintech' : lang === 'zh' ? '企业级电商与金融科技解决方案' : 'Enterprise E-Commerce & Fintech Solutions'}
            </div>
            <ul className="cv-entry-bullets">
              {lang === 'km' ? (
                <>
                  <li>រៀបចំ ROG Store E-Commerce & Admin Platform ជាមួយ Bakong KHQR dynamic payments និង 7-day sales telemetry។</li>
                  <li>ដឹកនាំ CampusCore LMS ក្នុង C# .NET 8 WinForms, Oracle 21c, ClosedXML Excel analytics។</li>
                  <li>អភិវឌ្ឍ Starbucks Coffee POS ជាមួយ 19-item catalog, 8% VAT engine, automatic invoice generation។</li>
                  <li>ដំណើរការ Bakong KHQR payment APIs និង Telegram webhook bots។</li>
                  <li>បង្កើនល្បឿន Oracle & MySQL queries កាត់បន្ថយ response time 40%។</li>
                </>
              ) : lang === 'zh' ? (
                <>
                  <li>架构 ROG Store 电商平台，支持实时 Bakong KHQR 动态支付与7天销售分析。</li>
                  <li>主导 CampusCore LMS 研发，基于 C# .NET 8 WinForms / Oracle 21c / ClosedXML。</li>
                  <li>开发星巴克 POS 系统，含19款饮品、8% VAT引擎及自动化发票生成。</li>
                  <li>集成 Bakong KHQR 支付 API 与 Telegram Webhook 机器人。</li>
                  <li>优化 Oracle & MySQL 查询，系统响应时间降低 40%。</li>
                </>
              ) : (
                <>
                  <li>Architected ROG Store E-Commerce & Admin Platform with real-time Bakong KHQR dynamic payments and 7-day sales telemetry.</li>
                  <li>Lead development of CampusCore LMS in C# .NET 8 WinForms with Oracle 21c, multi-role portals, ClosedXML Excel analytics.</li>
                  <li>Developed Starbucks Coffee POS with 19-item catalog, 8% VAT engine, automated invoice generation.</li>
                  <li>Integrated Bakong KHQR payment APIs and Telegram webhook bots.</li>
                  <li>Optimized Oracle & MySQL queries reducing response time by 40%.</li>
                </>
              )}
            </ul>
          </div>

          {/* Full Stack Developer & Java */}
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
                {lang === 'km' ? 'មិថុនា – ធ្នូ ២០២៣' : lang === 'zh' ? '2023年6月 – 2023年12月' : 'Jun 2023 – Dec 2023'}
              </span>
            </div>
            <div className="cv-entry-company">
              {lang === 'km' ? 'Pizza Pasta Corner' : lang === 'zh' ? 'Pizza Pasta Corner 餐饮系统' : 'Pizza Pasta Corner'}
            </div>
            <ul className="cv-entry-bullets">
              {lang === 'km' ? (
                <>
                  <li>បង្កើតប្រព័ន្ធ POS ភោជនីយដ្ឋានជាមួយ JavaFX & MySQL, dine-in ordering, discounts, PDF receipts។</li>
                  <li>អភិវឌ្ឍ Customer Portals ដោយ React.js និង secure RESTful APIs។</li>
                </>
              ) : lang === 'zh' ? (
                <>
                  <li>使用 JavaFX 与 MySQL 构建餐饮 POS 系统，支持点餐、折扣及 PDF 收据。</li>
                  <li>使用 React.js 开发响应式客户门户及安全 RESTful API。</li>
                </>
              ) : (
                <>
                  <li>Built restaurant POS system with JavaFX and MySQL, supporting dine-in ordering, discounts, PDF receipts.</li>
                  <li>Developed responsive customer portals with React.js and secure RESTful APIs.</li>
                </>
              )}
            </ul>
          </div>

          {/* Junior Web & Desktop Developer */}
          <div className="cv-entry">
            <div className="cv-entry-header">
              <span className="cv-entry-role">
                {lang === 'km'
                  ? 'Junior Web & Desktop Developer'
                  : lang === 'zh'
                  ? '初级 Web 与桌面开发者'
                  : 'Junior Web & Desktop Developer'}
              </span>
              <span className="cv-entry-date">
                {lang === 'km' ? 'មករា – ឧសភា ២០២៣' : lang === 'zh' ? '2023年1月 – 2023年5月' : 'Jan 2023 – May 2023'}
              </span>
            </div>
            <div className="cv-entry-company">
              {lang === 'km'
                ? 'BELTEI Academic Lab'
                : lang === 'zh'
                ? '学术软件实验室 · 贝尔泰国际大学'
                : 'BELTEI Academic Lab'}
            </div>
            <ul className="cv-entry-bullets">
              {lang === 'km' ? (
                <>
                  <li>បង្កើតប្រព័ន្ធ E-Attendance desktop ជាមួយ multi-user authentication និង monthly analytics។</li>
                  <li>សរសេរ Python automation scripts និង Telegram bots។</li>
                </>
              ) : lang === 'zh' ? (
                <>
                  <li>开发桌面端学生考勤系统 (E-Attendance)，支持多用户验证及月度分析。</li>
                  <li>编写 Python 自动化脚本与 Telegram 机器人。</li>
                </>
              ) : (
                <>
                  <li>Built E-Attendance desktop system with multi-user authentication and monthly analytics.</li>
                  <li>Engineered Python automation scripts and Telegram bots.</li>
                </>
              )}
            </ul>
          </div>
        </section>

        {/* EDUCATION */}
        <section className="cv-body-section">
          <h2 className="cv-section-title">
            {lang === 'km' ? 'ការអប់រំ' : lang === 'zh' ? '教育背景' : 'EDUCATION'}
          </h2>
          <div className="cv-entry">
            <div className="cv-entry-header">
              <span className="cv-entry-role">
                {lang === 'km'
                  ? 'បរិញ្ញាបត្រ វិស្វកម្មសូហ្វវែរ'
                  : lang === 'zh'
                  ? '软件工程理学学士'
                  : 'Bachelor of Software Engineering'}
              </span>
              <span className="cv-entry-date">
                {lang === 'km'
                  ? '២០២២ – បច្ចុប្បន្ន (ឆ្នាំ ២០២៦)'
                  : lang === 'zh'
                  ? '2022 – 至今 (预计 2026 年)'
                  : '2022 – Present (Exp. 2026)'}
              </span>
            </div>
            <div className="cv-entry-company">
              {lang === 'km'
                ? 'សាកលវិទ្យាល័យ ប៊ែលធី អន្តរជាតិ'
                : lang === 'zh'
                ? '贝尔泰国际大学 · 金边'
                : 'BELTEI International University'}
            </div>
            <div className="cv-entry-subtext">
              {lang === 'km'
                ? 'ឆ្នាំទី ៣, ឆមាសទី ២ — Exp. 2026'
                : lang === 'zh'
                ? '大三第2学期 — 预计 2026 年毕业'
                : 'Year 3, Semester 2 — Exp. 2026'}
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section className="cv-body-section">
          <h2 className="cv-section-title">
            {lang === 'km' ? 'វិញ្ញាបនបត្រ' : lang === 'zh' ? '专业认证' : 'CERTIFICATIONS'}
          </h2>

          {/* Certificate 1 — BELTEI Computer Training */}
          <div className="cv-cert-item">
            <div className="cv-cert-header">
              <div className="cv-cert-name">
                {lang === 'km'
                  ? 'វិញ្ញាបនបត្របញ្ចប់ការសិក្សា — ការបណ្តុះបណ្តាលកុំព្យូទ័រ'
                  : lang === 'zh'
                  ? '计算机培训课程结业证书'
                  : 'Certificate of Completion — Computer Training Courses'}
              </div>
              <div className="cv-cert-date">
                {lang === 'km' ? 'សីហា ១៨, ២០២៥' : lang === 'zh' ? '2025年8月18日' : 'August 18, 2025'}
              </div>
            </div>
            <div className="cv-cert-org">
              {lang === 'km'
                ? 'សាកលវិទ្យាល័យ បែលធី អន្តរជាតិ · ភ្នំពេញ, កម្ពុជា'
                : lang === 'zh'
                ? '贝尔泰国际大学 · 金边，柬埔寨'
                : 'BELTEI International University · Phnom Penh, Cambodia'}
            </div>
            <div className="cv-cert-detail">
              {lang === 'km'
                ? 'Microsoft Word, Excel, PowerPoint, Internet & Email — ចេញដោយ LY NAVUTH (ប្រធានសាកលវិទ្យាល័យ) · Code No. 2515'
                : lang === 'zh'
                ? '课程涵盖：Microsoft Word、Excel、PowerPoint、互联网及电子邮件 — 由校长 LY NAVUTH 颁发 · 编号 2515'
                : 'Subjects: Microsoft Word, Excel, PowerPoint, Internet & Email — Issued by President LY NAVUTH · Code No. 2515'}
            </div>
          </div>

          {/* Certificate 2 — Academic Transcript 2024-2025 */}
          <div className="cv-cert-item">
            <div className="cv-cert-header">
              <div className="cv-cert-name">
                {lang === 'km'
                  ? 'វិទ្យាសាស្ត្របរិញ្ញាបត្រ — ការអប់រំ GPA 3.32 / ២០២៤–២០២៥'
                  : lang === 'zh'
                  ? '学士学位学业成绩单 · GPA 3.32（2024–2025学年）'
                  : 'Academic Transcript — GPA 3.32 · Academic Year 2024–2025'}
              </div>
              <div className="cv-cert-date">
                {lang === 'km' ? '២០២៤ – ២០២៥' : lang === 'zh' ? '2024–2025学年' : '2024 – 2025'}
              </div>
            </div>
            <div className="cv-cert-org">
              {lang === 'km'
                ? 'សាកលវិទ្យាល័យ បែលធី អន្តរជាតិ · ID: 059367'
                : lang === 'zh'
                ? '贝尔泰国际大学 · 学号：059367'
                : 'BELTEI International University · Student ID: 059367'}
            </div>
            <div className="cv-cert-detail">
              {lang === 'km'
                ? 'មុខវិជ្ជា: English for Computer (B), Web-Based Development I (B), C++ Programming I & II (C), Computer Graphic Design I (C), Principles of Economics (A), Mathematics for Computing (D), Web Page Dynamic (C), Advanced MS Application (C), Practical Training (4 Credits)'
                : lang === 'zh'
                ? '课程成绩：计算机英语 (B)、Web开发基础I (B)、C++程序设计I & II (C)、计算机图形设计 (C)、经济学原理 (A)、计算数学 (D)、动态网页 (C)、高级MS应用 (C)、实训 (4学分)'
                : 'Subjects: English for Computer (B), Web-Based Development I (B), C++ Programming I & II (C), Computer Graphic Design I (C), Principles of Economics (A), Mathematics for Computing (D), Web Page Dynamic (C), Advanced MS Application (C), Practical Training (4 Credits)'}
            </div>
          </div>

          {/* Certificate 3 — Oracle */}
          <div className="cv-cert-item">
            <div className="cv-cert-header">
              <div className="cv-cert-name">
                {lang === 'km'
                  ? 'Oracle Database Design & SQL Programming Specialist'
                  : lang === 'zh'
                  ? 'Oracle 数据库设计与 SQL 编程专家认证'
                  : 'Oracle Database Design & SQL Programming Specialist'}
              </div>
              <div className="cv-cert-date">
                {lang === 'km' ? 'ឧសភា ២០២៤' : lang === 'zh' ? '2024年5月' : 'May 2024'}
              </div>
            </div>
            <div className="cv-cert-org">
              {lang === 'km' ? 'Oracle Academy & Database Systems' : lang === 'zh' ? 'Oracle Academy' : 'Oracle Academy & Database Systems'}
            </div>
          </div>

          {/* Certificate 4 — Microsoft .NET */}
          <div className="cv-cert-item">
            <div className="cv-cert-header">
              <div className="cv-cert-name">
                {lang === 'km'
                  ? 'Enterprise Application Development with C# .NET 8'
                  : lang === 'zh'
                  ? 'C# .NET 8 企业级应用程序开发认证'
                  : 'Enterprise Application Development with C# .NET 8'}
              </div>
              <div className="cv-cert-date">
                {lang === 'km' ? 'សីហា ២០២៤' : lang === 'zh' ? '2024年8月' : 'August 2024'}
              </div>
            </div>
            <div className="cv-cert-org">
              {lang === 'km'
                ? 'Microsoft .NET Framework Technologies'
                : lang === 'zh'
                ? '微软 .NET Framework 技术认证'
                : 'Microsoft .NET Framework Technologies'}
            </div>
          </div>

        </section>

        {/* TOP SKILLS */}
        <section className="cv-body-section">
          <h2 className="cv-section-title">
            {lang === 'km' ? 'ជំនាញសំខាន់' : lang === 'zh' ? '专业技能' : 'TOP SKILLS'}
          </h2>
          <ul className="cv-skills-list">
            <li>
              <span className="cv-skill-label">
                {lang === 'km' ? 'Frontend:' : lang === 'zh' ? '前端：' : 'Frontend:'}
              </span>
              PHP, Laravel, React.js
            </li>
            <li>
              <span className="cv-skill-label">
                {lang === 'km' ? 'Backend:' : lang === 'zh' ? '后端：' : 'Backend:'}
              </span>
              Python, Node.js, Java
            </li>
            <li>
              <span className="cv-skill-label">
                {lang === 'km' ? 'ហាងទិន្នន័យ:' : lang === 'zh' ? '数据库：' : 'Database:'}
              </span>
              MySQL / SQL, phpMyAdmin, DBMS
            </li>
            <li>
              <span className="cv-skill-label">
                {lang === 'km' ? 'ឧបករណ៍ & ការរួមបញ្ចូល:' : lang === 'zh' ? '工具与集成：' : 'Integrations & Tools:'}
              </span>
              KHQR / Payments, AI / OpenAI, Docker, Git, REST APIs
            </li>
          </ul>
        </section>

        {/* PERSONAL DATA */}
        <section className="cv-body-section">
          <h2 className="cv-section-title">
            {lang === 'km' ? 'ព័ត៌មានផ្ទាល់ខ្លួន' : lang === 'zh' ? '个人资料' : 'PERSONAL DATA'}
          </h2>
          <div className="cv-personal-grid">
            <div className="cv-personal-item">
              <span className="cv-personal-label">
                {lang === 'km' ? 'ឈ្មោះពេញ' : lang === 'zh' ? '全名' : 'Full Name'}
              </span>
              <span className="cv-personal-value">
                {lang === 'km' ? 'ងួន គីមហុង' : lang === 'zh' ? '阮金洪' : 'Ngoun KimHong'}
              </span>
            </div>
            <div className="cv-personal-item">
              <span className="cv-personal-label">
                {lang === 'km' ? 'ថ្ងៃខែឆ្នាំកំណើត' : lang === 'zh' ? '出生日期' : 'Date of Birth'}
              </span>
              <span className="cv-personal-value">
                {lang === 'km' ? 'ថ្ងៃទី ២៥ ខែធ្នូ ឆ្នាំ ២០០២' : lang === 'zh' ? '2002年12月25日' : 'December 25, 2002'}
              </span>
            </div>
            <div className="cv-personal-item">
              <span className="cv-personal-label">
                {lang === 'km' ? 'កន្លែងកំណើត' : lang === 'zh' ? '出生地' : 'Place of Birth'}
              </span>
              <span className="cv-personal-value">
                {lang === 'km' ? 'ភ្នំពេញ' : lang === 'zh' ? '金边' : 'Phnom Penh'}
              </span>
            </div>
            <div className="cv-personal-item">
              <span className="cv-personal-label">
                {lang === 'km' ? 'សញ្ជាតិ' : lang === 'zh' ? '国籍' : 'Nationality'}
              </span>
              <span className="cv-personal-value">
                {lang === 'km' ? 'កម្ពុជា' : lang === 'zh' ? '柬埔寨' : 'Cambodian'}
              </span>
            </div>
            <div className="cv-personal-item">
              <span className="cv-personal-label">
                {lang === 'km' ? 'ភាសា' : lang === 'zh' ? '语言' : 'Languages'}
              </span>
              <span className="cv-personal-value">
                {lang === 'km'
                  ? 'ខ្មែរ (ភាសាកំណើត), អង់គ្លេស (ល្អ)'
                  : lang === 'zh'
                  ? '高棉语（母语），英语（良好）'
                  : 'Khmer (Native), English (Good)'}
              </span>
            </div>
            <div className="cv-personal-item">
              <span className="cv-personal-label">
                {lang === 'km' ? 'អាសយដ្ឋានបច្ចុប្បន្ន' : lang === 'zh' ? '现居地址' : 'Current Address'}
              </span>
              <span className="cv-personal-value">
                {lang === 'km' ? 'ជោមចៅ ៣, ភ្នំពេញ' : lang === 'zh' ? '金边柴桢区' : 'Chaom Chau 3, Phnom Penh'}
              </span>
            </div>
            <div className="cv-personal-item">
              <span className="cv-personal-label">Email</span>
              <span className="cv-personal-value">ngounkimhong.biu@gmail.com</span>
            </div>
            <div className="cv-personal-item">
              <span className="cv-personal-label">Telegram</span>
              <span className="cv-personal-value">077934356</span>
            </div>
          </div>
        </section>

        {/* LANGUAGES */}
        <section className="cv-body-section">
          <h2 className="cv-section-title">
            {lang === 'km' ? 'ភាសា' : lang === 'zh' ? '语言能力' : 'LANGUAGES'}
          </h2>
          <div className="cv-lang-bars-row">
            <div className="cv-lang-bar-item">
              <div className="cv-lang-bar-header">
                <span className="cv-lang-bar-name">
                  {lang === 'km' ? 'ភាសាខ្មែរ' : lang === 'zh' ? '高棉语' : 'Khmer'}
                </span>
                <span className="cv-lang-bar-pct">
                  {lang === 'km' ? 'ភាសាកំណើត · 100%' : lang === 'zh' ? '母语 · 100%' : 'Native · 100%'}
                </span>
              </div>
              <div className="cv-lang-bar-track">
                <div className="cv-lang-bar-fill" style={{ width: '100%' }} />
              </div>
            </div>
            <div className="cv-lang-bar-item">
              <div className="cv-lang-bar-header">
                <span className="cv-lang-bar-name">
                  {lang === 'km' ? 'ភាសាអង់គ្លេស' : lang === 'zh' ? '英语' : 'English'}
                </span>
                <span className="cv-lang-bar-pct">
                  {lang === 'km' ? 'ល្អ · 80%' : lang === 'zh' ? '良好 · 80%' : 'Good · 80%'}
                </span>
              </div>
              <div className="cv-lang-bar-track">
                <div className="cv-lang-bar-fill" style={{ width: '80%' }} />
              </div>
            </div>
          </div>
        </section>

        {/* REFERENCES */}
        <section className="cv-body-section">
          <h2 className="cv-section-title">
            {lang === 'km' ? 'បុគ្គលយោង' : lang === 'zh' ? '推荐人' : 'REFERENCES'}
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
                : 'Dept of Software Engineering & IT'}
            </div>
            <div className="cv-ref-company">
              {lang === 'km'
                ? 'សាកលវិទ្យាល័យ ប៊ែលធី អន្តរជាតិ'
                : lang === 'zh'
                ? '贝尔泰国际大学'
                : 'BELTEI International University'}
            </div>
            <div className="cv-ref-contact">
              ngounkimhong.biu@gmail.com &nbsp;|&nbsp; +855 77 934 356
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default CV;
