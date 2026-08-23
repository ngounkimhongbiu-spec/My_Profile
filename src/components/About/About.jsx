import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  HiAcademicCap,
  HiCode,
  HiLightBulb,
  HiBadgeCheck,
  HiLocationMarker,
  HiDatabase,
  HiTerminal,
  HiSparkles,
} from 'react-icons/hi';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import profileImg from '../../assets/profile.jpg';
import './About.css';

// Animated Counter component
const AnimatedCounter = ({ target, suffix = '', duration = 1.5, inView }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const end = parseInt(target, 10);
    if (isNaN(end)) return;
    const incrementTime = (duration * 1000) / end;
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) clearInterval(timer);
    }, incrementTime);

    return () => clearInterval(timer);
  }, [target, duration, inView]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
};

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const navigate = useNavigate();
  const { t, isKhmer, isChinese, lang } = useLanguage();

  const stats = [
    {
      icon: <HiAcademicCap />,
      rawTarget: 3,
      suffix: lang === 'km' ? ' ឆ្នាំ' : lang === 'zh' ? ' 年级' : 'rd Year',
      label: t.about.stats[0].label,
      detail: t.about.stats[0].detail,
      color: '#818CF8',
      glow: 'rgba(99, 102, 241, 0.25)',
    },
    {
      icon: <HiCode />,
      rawTarget: 10,
      suffix: '+',
      label: t.about.stats[1].label,
      detail: t.about.stats[1].detail,
      color: '#06B6D4',
      glow: 'rgba(6, 182, 212, 0.25)',
    },
    {
      icon: <HiDatabase />,
      rawTarget: 5,
      suffix: '+',
      label: t.about.stats[2].label,
      detail: t.about.stats[2].detail,
      color: '#F59E0B',
      glow: 'rgba(245, 158, 11, 0.25)',
    },
    {
      icon: <HiBadgeCheck />,
      rawTarget: 100,
      suffix: '%',
      label: t.about.stats[3].label,
      detail: t.about.stats[3].detail,
      color: '#10B981',
      glow: 'rgba(16, 185, 129, 0.25)',
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] } },
  };

  return (
    <section id="about" className="about-section" ref={ref}>
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="tag-mono-cyber">{t.about.tag}</span>
          <h2 className="section-title">
            {lang === 'km' ? (
              <>អំពី <span className="font-serif-italic">ងួន គីមហុង</span></>
            ) : lang === 'zh' ? (
              <>关于 <span className="font-serif-italic">阮金洪 (Ngoun KimHong)</span></>
            ) : (
              <>About <span className="font-serif-italic">Ngoun KimHong</span></>
            )}
          </h2>
          <p className="section-subtitle">// {t.about.title}</p>
        </motion.div>

        {/* Bento Grid Layout */}
        <motion.div
          className="about-bento-grid"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* Bento Card 1: Photo & Identity Card */}
          <motion.div
            variants={fadeUp}
            whileHover={{ y: -6, scale: 1.01 }}
            className="bento-card bento-profile-card"
          >
            <div className="bento-photo-wrap">
              <img src={profileImg} alt="Ngoun KimHong" className="bento-photo" />
              <div className="bento-photo-badge">
                <span className="live-pulse-dot" />
                <span>{t.nav.available}</span>
              </div>
            </div>
            <div className="bento-profile-meta">
              <h3 className="bento-name">
                {lang === 'km' ? 'ងួន គីមហុង' : lang === 'zh' ? '阮金洪 (Ngoun KimHong)' : 'Ngoun KimHong'}
              </h3>
              <p className="bento-role">{t.hero.devTag}</p>
              <div className="bento-loc-tag">
                <HiLocationMarker className="loc-icon" />
                <span>{t.hero.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Bento Card 2: Main Story / Philosophy */}
          <motion.div
            variants={fadeUp}
            whileHover={{ y: -6, scale: 1.01 }}
            className="bento-card bento-story-card"
          >
            <div className="card-top-header">
              <div className="card-badge-icon story-icon">
                <HiLightBulb />
              </div>
              <span className="card-kicker">
                {lang === 'km' ? 'ទស្សនវិស័យ & គោលការណ៍' : lang === 'zh' ? '工程理念与准则' : 'Philosophy'}
              </span>
            </div>
            <h3 className="card-main-heading">
              {t.about.lead}
            </h3>
            <p className="card-text-body">
              {t.about.story1}
            </p>
            <p className="card-text-body">
              {t.about.story2}
            </p>

            <div className="bento-highlights-row">
              <div className="highlight-pill">
                <HiSparkles className="hl-sparkle" /> {lang === 'km' ? 'Payment APIs & KHQR' : lang === 'zh' ? '支付 API 与 KHQR' : 'Payment APIs & KHQR'}
              </div>
              <div className="highlight-pill">
                <HiSparkles className="hl-sparkle" /> {lang === 'km' ? 'Telegram Bots' : lang === 'zh' ? 'Telegram 自动化机器人' : 'Telegram Bots'}
              </div>
              <div className="highlight-pill">
                <HiSparkles className="hl-sparkle" /> {lang === 'km' ? 'Full-Stack & REST APIs' : lang === 'zh' ? '全栈开发 & REST API' : 'Full-Stack & REST APIs'}
              </div>
              <div className="highlight-pill">
                <HiSparkles className="hl-sparkle" /> {lang === 'km' ? 'E-Commerce Store' : lang === 'zh' ? '电商与收银系统' : 'E-Commerce Store'}
              </div>
            </div>
          </motion.div>

          {/* Bento Card 3: Academic Timeline & University */}
          <motion.div
            variants={fadeUp}
            whileHover={{ y: -6, scale: 1.01 }}
            className="bento-card bento-education-card"
          >
            <div className="card-top-header">
              <div className="card-badge-icon edu-badge-icon">
                <HiAcademicCap />
              </div>
              <span className="card-kicker">{t.about.academicCardTitle}</span>
            </div>
            <h4 className="edu-degree-title">{t.about.degree}</h4>
            <p className="edu-university-name">{t.hero.univName} · {lang === 'km' ? 'ភ្នំពេញ' : lang === 'zh' ? '柬埔寨金边' : 'Phnom Penh'}</p>
            <span className="edu-duration-tag">{t.about.degreeTime}</span>
            <p className="edu-description">
              {lang === 'km' ? (
                'កម្មវិធីសិក្សាស៊ីជម្រៅលើផ្នែក Object-Oriented Programming (OOP), Database Systems (Oracle/MySQL), Software Architecture, និង Full-Stack Development។'
              ) : lang === 'zh' ? (
                '严谨系统的专业课程体系，涵盖面向对象编程 (OOP)、数据库管理系统 (Oracle/MySQL DBMS)、软件架构与设计模式、算法以及全栈 Web 开发。'
              ) : (
                'Rigorous curriculum spanning Object-Oriented Programming, Database Management Systems (DBMS), Software Requirements & Architecture, Algorithms, and Full-Stack Web Development.'
              )}
            </p>
          </motion.div>

          {/* Bento Card 4: Quick Details Table */}
          <motion.div
            variants={fadeUp}
            whileHover={{ y: -6, scale: 1.01 }}
            className="bento-card bento-details-card"
          >
            <div className="card-top-header">
              <div className="card-badge-icon details-badge-icon">
                <HiTerminal />
              </div>
              <span className="card-kicker">
                {lang === 'km' ? 'ព័ត៌មានសង្ខេប' : lang === 'zh' ? '快速概览' : 'Quick Information'}
              </span>
            </div>
            <div className="quick-details-list">
              {[
                {
                  label: lang === 'km' ? 'ឈ្មោះពេញ' : lang === 'zh' ? '姓名' : 'Full Name',
                  value: lang === 'km' ? 'ងួន គីមហុង' : lang === 'zh' ? '阮金洪 (Ngoun KimHong)' : 'Ngoun KimHong',
                },
                {
                  label: lang === 'km' ? 'កម្រិតសិក្សា' : lang === 'zh' ? '就读专业' : 'Degree',
                  value: lang === 'km' ? 'វិស្វកម្មសូហ្វវែរ (ឆ្នាំទី៣, ឆមាសទី២)' : lang === 'zh' ? '软件工程 (大三下学期)' : 'Software Engineering (Year 3, Sem 2)',
                },
                {
                  label: lang === 'km' ? 'សាកលវិទ្យាល័យ' : lang === 'zh' ? '就读院校' : 'University',
                  value: t.hero.univName,
                },
                {
                  label: lang === 'km' ? 'ភាសា' : lang === 'zh' ? '掌握语言' : 'Languages',
                  value: lang === 'km' ? 'ភាសាខ្មែរ (កំណើត) · អង់គ្លេស (កម្រិតការងារល្អ)' : lang === 'zh' ? '高棉语 (母语) · 英语 (工作流利) · 中文 (初中级)' : 'Khmer (Native) · English (Good Working Level)',
                },
                {
                  label: lang === 'km' ? 'ការផ្តោតសំខាន់' : lang === 'zh' ? '核心技术方向' : 'Focus',
                  value: lang === 'km' ? 'Payment APIs, Desktop POS & Bots' : lang === 'zh' ? '支付 API, 桌面 POS 系统 & 自动化机器人' : 'Payment APIs, Web Platforms & Bots',
                },
                {
                  label: lang === 'km' ? 'ភាពទំនេរ' : lang === 'zh' ? '求职意向' : 'Availability',
                  value: lang === 'km' ? 'Internship & Junior Developer Roles' : lang === 'zh' ? '实习生 & 初级软件工程师岗位' : 'Internship & Junior Developer Roles',
                },
                {
                  label: lang === 'km' ? 'អ៊ីមែល' : lang === 'zh' ? '电子邮箱' : 'Email',
                  value: 'ngounkimhong.biu@gmail.com',
                },
              ].map((item) => (
                <div key={item.label} className="quick-detail-row">
                  <span className="detail-name">{item.label}</span>
                  <span className="detail-val">{item.value}</span>
                </div>
              ))}
            </div>

            <div className="details-card-actions">
              <button className="btn-primary mini-btn" onClick={() => navigate('/cv')}>
                <span>{lang === 'km' ? 'មើល CV ពេញលេញ' : lang === 'zh' ? '查看完整简历 CV' : 'View Full CV'}</span>
              </button>
            </div>
          </motion.div>
        </motion.div>

        {/* Dynamic Animated Stats Grid */}
        <motion.div
          className="about-stats-grid"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              className="stat-metric-card"
              variants={fadeUp}
              whileHover={{ y: -8, scale: 1.03 }}
              style={{ '--glow-c': stat.glow }}
            >
              <div className="metric-icon-wrap" style={{ color: stat.color, background: `${stat.color}18` }}>
                {stat.icon}
              </div>
              <div className="metric-value-text" style={{ color: stat.color }}>
                {stat.label.includes('Year') || stat.label.includes('ឆ្នាំ') ? (
                  isKhmer ? `${stat.rawTarget} ឆ្នាំ` : `${stat.rawTarget}rd Year`
                ) : (
                  <AnimatedCounter
                    target={stat.rawTarget}
                    suffix={stat.suffix}
                    inView={isInView}
                  />
                )}
              </div>
              <div className="metric-label-title">{stat.label}</div>
              <div className="metric-subdetail">{stat.detail}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
