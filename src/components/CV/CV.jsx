import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { HiDownload, HiArrowLeft, HiMail, HiPhone, HiLocationMarker, HiExternalLink } from 'react-icons/hi';
import { FaTelegram, FaLinkedin } from 'react-icons/fa';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import profileImg from '../../assets/profile.jpg';
import './CV.css';

const CV = () => {
  const cvRef = useRef(null);
  const [saving, setSaving] = useState(false);

  const handleSavePDF = async () => {
    const el = cvRef.current;
    if (!el) return;
    setSaving(true);
    try {
      const canvas = await html2canvas(el, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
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

      // If CV is taller than one A4 page, split into multiple pages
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
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="cv-page">
      {/* ── Top Bar (hidden on print) ── */}
      <div className="cv-topbar no-print">
        <button className="cv-back-btn" onClick={() => window.history.back()}>
          <HiArrowLeft /> Back to Portfolio
        </button>
        <div className="cv-topbar-right">
          <button className="cv-print-btn" onClick={() => window.print()}>
            🖨️ Print
          </button>
          <button
            className="cv-download-btn"
            onClick={handleSavePDF}
            disabled={saving}
          >
            <HiDownload />
            {saving ? 'Saving...' : 'Save as PDF'}
          </button>
        </div>
      </div>

      {/* ── CV Document ── */}
      <div className="cv-doc" ref={cvRef}>

        {/* ════ LEFT COLUMN ════ */}
        <aside className="cv-left">
          {/* Photo */}
          <div className="cv-photo-wrap">
            <img src={profileImg} alt="Ngoun KimHong" className="cv-photo" />
          </div>

          {/* Name + Title */}
          <h1 className="cv-name">Ngoun KimHong</h1>
          <p className="cv-title">Software Developer · Student</p>

          {/* Contact */}
          <section className="cv-section">
            <h2 className="cv-section-title">Contact</h2>
            <ul className="cv-contact-list">
              <li>
                <HiMail className="cv-icon" />
                <a href="mailto:ngounkimhong.biu@gmail.com">ngounkimhong.biu@gmail.com</a>
              </li>
              <li>
                <HiMail className="cv-icon" />
                <a href="mailto:smilemrrhong@gmail.com">smilemrrhong@gmail.com</a>
              </li>
              <li>
                <HiPhone className="cv-icon" />
                <a href="tel:+85577934356">+855 77 934 356</a>
              </li>
              <li>
                <FaTelegram className="cv-icon" />
                <a href="https://t.me/+85577934356" target="_blank" rel="noreferrer">Telegram</a>
              </li>
              <li>
                <HiLocationMarker className="cv-icon" />
                <a href="https://maps.app.goo.gl/MveiBhbbZtsQB8gS9" target="_blank" rel="noreferrer">
                  Chaom Chau 2, Phnom Penh
                </a>
              </li>
              <li>
                <FaLinkedin className="cv-icon" />
                <a href="https://www.linkedin.com/public-profile/settings/?trk=d_flagship3_profile_self_view_public_profile" target="_blank" rel="noreferrer">LinkedIn</a>
              </li>
            </ul>
          </section>

          {/* Personal Data */}
          <section className="cv-section">
            <h2 className="cv-section-title">Personal Data</h2>
            <ul className="cv-personal-list">
              {[
                { label: 'Full Name',    value: 'Ngoun KimHong' },
                { label: 'Date of Birth', value: 'December 24, 2002' },
                { label: 'Place of Birth', value: 'Chaom Chau 2, Phnom Penh' },
                { label: 'Nationality',  value: 'Cambodian' },
                { label: 'Languages',   value: 'Khmer (Native), English (Good)' },
                { label: 'Address',     value: 'Chaom Chau 2, Phnom Penh' },
              ].map((item) => (
                <li key={item.label} className="cv-personal-item">
                  <span className="cv-personal-label">{item.label}</span>
                  <span className="cv-personal-value">{item.value}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Languages */}
          <section className="cv-section">
            <h2 className="cv-section-title">Languages</h2>
            <div className="cv-lang-list">
              {[
                { lang: 'Khmer', level: 'Native', pct: 100, color: '#7c3aed' },
                { lang: 'English', level: 'Good', pct: 80, color: '#06b6d4' },
              ].map((l) => (
                <div key={l.lang} className="cv-lang-item">
                  <div className="cv-lang-header">
                    <span className="cv-lang-name">{l.lang}</span>
                    <span className="cv-lang-level">{l.level} · {l.pct}%</span>
                  </div>
                  <div className="cv-lang-bar">
                    <div className="cv-lang-fill" style={{ width: `${l.pct}%`, background: l.color }} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Top Skills */}
          <section className="cv-section">
            <h2 className="cv-section-title">Top Skills</h2>
            <div className="cv-skills-groups">
              {[
                { group: 'Frontend',  skills: ['PHP', 'Laravel', 'React.js', 'HTML', 'CSS'] },
                { group: 'Backend',   skills: ['Python', 'Node.js', 'Java', 'C#', 'C++'] },
                { group: 'Database',  skills: ['MySQL', 'SQL', 'phpMyAdmin', 'Oracle', 'DBMS'] },
                { group: 'Tools',     skills: ['Git', 'Figma', 'REST API', 'KHQR'] },
              ].map((g) => (
                <div key={g.group} className="cv-skill-group">
                  <span className="cv-skill-group-label">{g.group}</span>
                  <div className="cv-skill-tags">
                    {g.skills.map((s) => (
                      <span key={s} className="cv-skill-tag">{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </aside>

        {/* ════ RIGHT COLUMN ════ */}
        <main className="cv-right">

          {/* Summary */}
          <section className="cv-section">
            <h2 className="cv-section-title cv-right-title">Summary</h2>
            <div className="cv-summary">
              <p>
                Motivated third-year Software Engineering student <strong>(Year 3, Semester 1)</strong> at
                <strong> BELTEI International University</strong>, seeking an internship or junior developer role.
              </p>
              <p>
                Self-taught programmer since 2024 who learns best by building real, working products
                instead of only following tutorials. Hands-on experience building payment APIs,
                web platforms, an e-commerce store, and Telegram automation bots.
              </p>
              <p>
                Comfortable across the full stack — frontend, backend, REST APIs, databases, and
                QR / KHQR payment integration. Fast learner, adaptable, and eager to grow;
                communicates in <strong>Khmer (native)</strong> and <strong>English (good working level)</strong>.
              </p>
            </div>
          </section>

          {/* Education */}
          <section className="cv-section">
            <h2 className="cv-section-title cv-right-title">Education</h2>
            <div className="cv-timeline">
              <div className="cv-timeline-item">
                <div className="cv-timeline-dot" />
                <div className="cv-timeline-body">
                  <div className="cv-timeline-header">
                    <h3 className="cv-timeline-role">Bachelor of Software Engineering</h3>
                    <span className="cv-timeline-date">2022 — Present</span>
                  </div>
                  <p className="cv-timeline-company">BELTEI International University · Phnom Penh</p>
                  <p className="cv-timeline-desc">
                    Year 3, Semester 1. Studying software engineering while building real
                    production-style projects including E-Commerce websites, POS Systems,
                    and attendance management tools.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Projects */}
          <section className="cv-section">
            <h2 className="cv-section-title cv-right-title">Projects</h2>
            <div className="cv-timeline">

              <div className="cv-timeline-item">
                <div className="cv-timeline-dot" style={{ background: '#7c3aed' }} />
                <div className="cv-timeline-body">
                  <div className="cv-timeline-header">
                    <h3 className="cv-timeline-role">School Management System</h3>
                    <span className="cv-proj-tag">Web Platform</span>
                  </div>
                  <p className="cv-timeline-desc">
                    A web platform for schools to manage students, staff, and tuition — with
                    integrated online payments and AI-assisted tools built into the dashboard.
                  </p>
                  <a href="https://school-management-system-xjrx.onrender.com/" target="_blank" rel="noreferrer" className="cv-proj-link">
                    <HiExternalLink /> school-management-system-xjrx.onrender.com
                  </a>
                </div>
              </div>

              <div className="cv-timeline-item">
                <div className="cv-timeline-dot" style={{ background: '#06b6d4' }} />
                <div className="cv-timeline-body">
                  <div className="cv-timeline-header">
                    <h3 className="cv-timeline-role">E-Commerce Store</h3>
                    <span className="cv-proj-tag">E-Commerce</span>
                  </div>
                  <p className="cv-timeline-desc">
                    An online store for topping up in-game currency like diamonds — with
                    instant delivery and secure QR payment checkout.
                  </p>
                  <a href="https://robux-shop-web.onrender.com/" target="_blank" rel="noreferrer" className="cv-proj-link">
                    <HiExternalLink /> robux-shop-web.onrender.com
                  </a>
                </div>
              </div>



              <div className="cv-timeline-item">
                <div className="cv-timeline-dot" style={{ background: '#dc2626' }} />
                <div className="cv-timeline-body">
                  <div className="cv-timeline-header">
                    <h3 className="cv-timeline-role">POS Coffee & Pizza Systems</h3>
                    <span className="cv-proj-tag">POS System</span>
                  </div>
                  <p className="cv-timeline-desc">
                    Two full Point-of-Sale desktop applications — Starbucks Coffee POS and
                    Pizza Pasta Corner POS — featuring dashboards, product management,
                    cart, receipt printing, and role-based access.
                  </p>
                </div>
              </div>

              <div className="cv-timeline-item">
                <div className="cv-timeline-dot" style={{ background: '#f59e0b' }} />
                <div className="cv-timeline-body">
                  <div className="cv-timeline-header">
                    <h3 className="cv-timeline-role">E-Attendance School System</h3>
                    <span className="cv-proj-tag">Desktop App · C#</span>
                  </div>
                  <p className="cv-timeline-desc">
                    A C# WinForms desktop application for managing student attendance —
                    with login system, attendance recording, status tracking, and monthly reports.
                  </p>
                </div>
              </div>

            </div>
          </section>

          {/* iPhone Store */}
          <section className="cv-section">
            <h2 className="cv-section-title cv-right-title">Additional Project</h2>
            <div className="cv-timeline">
              <div className="cv-timeline-item">
                <div className="cv-timeline-dot" style={{ background: '#22c55e' }} />
                <div className="cv-timeline-body">
                  <div className="cv-timeline-header">
                    <h3 className="cv-timeline-role">iPhone Store — E-Commerce Platform</h3>
                    <span className="cv-proj-tag">Web App</span>
                  </div>
                  <p className="cv-timeline-desc">
                    Full-featured iPhone store with public storefront, product catalog,
                    shopping cart, order management, and complete admin panel with revenue analytics.
                  </p>
                </div>
              </div>
            </div>
          </section>

        </main>
      </div>
    </div>
  );
};

export default CV;
