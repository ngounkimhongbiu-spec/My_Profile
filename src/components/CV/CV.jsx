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
  const { isKhmer, toggleLanguage, t } = useLanguage();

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
              <span>{isKhmer ? '🇰🇭 ភាសាខ្មែរ' : '🇺🇸 English'}</span>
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
            <h2 className="cv-aside-title">CONTACT</h2>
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
                <span>Phnom Penh, Cambodia</span>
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
            <h2 className="cv-aside-title">SKILLS</h2>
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
            <h2 className="cv-aside-title">LANGUAGES</h2>
            <div className="cv-lang-list">
              <div className="lang-entry">
                <div className="lang-title">Khmer</div>
                <div className="lang-level">Native</div>
              </div>
              <div className="lang-entry">
                <div className="lang-title">English</div>
                <div className="lang-level">Native / Working</div>
              </div>
              <div className="lang-entry">
                <div className="lang-title">Mandarin</div>
                <div className="lang-level">Intermediate</div>
              </div>
            </div>
          </section>

          {/* PROJECTS Section in Sidebar */}
          <section className="cv-aside-section">
            <h2 className="cv-aside-title">PROJECTS</h2>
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
            <h1 className="cv-candidate-name">Ngoun KimHong</h1>
            <p className="cv-summary-text">
              Results-driven Software Developer and third-year Software Engineering student with proven expertise in building enterprise desktop platforms, gaming hardware e-commerce systems, high-speed POS solutions, and fintech payment integrations (Bakong KHQR). Strong background in C# .NET, Java, modern JavaScript/React, and relational database optimization (Oracle & MySQL), consistently delivering robust and scalable software solutions.
            </p>
          </header>

          {/* EXPERIENCE Section */}
          <section className="cv-body-section">
            <h2 className="cv-section-title">EXPERIENCE</h2>

            {/* Job 1 */}
            <div className="cv-entry">
              <div className="cv-entry-header">
                <span className="cv-entry-role">Software Developer & Full-Stack Systems Lead</span>
                <span className="cv-entry-date">Jan-2024 – Present</span>
              </div>
              <div className="cv-entry-company">Enterprise E-Commerce & Fintech Solutions</div>
              <ul className="cv-entry-bullets">
                <li>
                  Architected and engineered the full-stack ROG Store E-Commerce & Admin Platform, featuring hardware catalog browsing, real-time Bakong KHQR dynamic payments, and executive 7-day sales telemetry.
                </li>
                <li>
                  Lead development of CampusCore LMS — an enterprise Academic Management System in C# .NET 8 WinForms with Oracle 21c Managed DataAccess, multi-role portals (Admin, Faculty, Student), and ClosedXML multi-tab Excel analytics.
                </li>
                <li>
                  Developed Starbucks Coffee COMPANY POS platform with 19-item catalog, 8% VAT engine, automated invoice generation (INV-20260619-0001), and thermal receipt printing.
                </li>
                <li>
                  Integrated Bakong KHQR dynamic payment APIs and Telegram webhook automation bots for instant transaction processing and automated status notifications.
                </li>
                <li>
                  Optimized database queries and stored procedures in Oracle and MySQL, reducing system response time by 40%.
                </li>
              </ul>
            </div>

            {/* Job 2 */}
            <div className="cv-entry">
              <div className="cv-entry-header">
                <span className="cv-entry-role">Full Stack Developer & Java Application Developer</span>
                <span className="cv-entry-date">Jun-2023 – Dec-2023</span>
              </div>
              <div className="cv-entry-company">Pizza Pasta Corner & Digital Solutions</div>
              <ul className="cv-entry-bullets">
                <li>
                  Built end-to-end restaurant POS system using JavaFX and MySQL, supporting dine-in table ordering, promotional discounts, and printable PDF receipts.
                </li>
                <li>
                  Developed responsive customer portals and interactive dashboards using React.js and modern JavaScript with secure RESTful APIs.
                </li>
                <li>
                  Designed normalized relational database schemas in MySQL and Oracle with ACID compliance, ensuring 99.9% uptime and zero data corruption.
                </li>
              </ul>
            </div>

            {/* Job 3 */}
            <div className="cv-entry">
              <div className="cv-entry-header">
                <span className="cv-entry-role">Junior Web & Desktop Developer</span>
                <span className="cv-entry-date">Jan-2023 – May-2023</span>
              </div>
              <div className="cv-entry-company">Academic Software Lab · BELTEI International University</div>
              <ul className="cv-entry-bullets">
                <li>
                  Developed desktop student attendance management system (E-Attendance) with multi-user authentication and monthly exportable analytics.
                </li>
                <li>
                  Engineered Python automation scripts and Telegram bots to automate daily administrative tasks and data extraction.
                </li>
              </ul>
            </div>
          </section>

          {/* EDUCATION Section */}
          <section className="cv-body-section">
            <h2 className="cv-section-title">EDUCATION</h2>
            <div className="cv-entry">
              <div className="cv-entry-header">
                <span className="cv-entry-role">Bachelor of Science in Software Engineering</span>
                <span className="cv-entry-date">2022 – Present (Exp. 2026)</span>
              </div>
              <div className="cv-entry-company">BELTEI International University · Phnom Penh, Cambodia</div>
              <div className="cv-entry-subtext">
                High Academic Standing · Year 3, Semester 2. Coursework: Advanced OOP (Java & C#), Database Management Systems (Oracle & MySQL), Software Architecture & Design Patterns, Algorithms & Data Structures, Web Engineering.
              </div>
            </div>
          </section>

          {/* CERTIFICATIONS Section */}
          <section className="cv-body-section">
            <h2 className="cv-section-title">CERTIFICATIONS</h2>
            <div className="cv-cert-item">
              <div className="cv-entry-role">Oracle Database Design & SQL Programming Specialist</div>
              <div className="cv-entry-company">Oracle Academy & Database Systems</div>
              <div className="cv-cert-date">May 2024</div>
            </div>
            <div className="cv-cert-item" style={{ marginTop: '0.65rem' }}>
              <div className="cv-entry-role">Enterprise Application Development with C# .NET 8</div>
              <div className="cv-entry-company">Microsoft .NET Framework Technologies</div>
              <div className="cv-cert-date">August 2024</div>
            </div>
          </section>

          {/* REFERENCES Section */}
          <section className="cv-body-section">
            <h2 className="cv-section-title">REFERENCES</h2>
            <div className="cv-reference-block">
              <div className="cv-ref-name">Academic & Faculty References</div>
              <div className="cv-ref-role">Department of Software Engineering & Information Technology</div>
              <div className="cv-ref-company">BELTEI International University</div>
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
