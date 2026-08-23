import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  SiJavascript,
  SiReact,
  SiPython,
  SiHtml5,
  SiMysql,
  SiGit,
  SiFigma,
  SiSpring,
  SiPhp,
  SiDotnet,
} from 'react-icons/si';
import { FaJava, FaLayerGroup, FaCode, FaServer, FaTools, FaTelegramPlane } from 'react-icons/fa';
import { HiCreditCard, HiSparkles } from 'react-icons/hi';
import { useSound } from '../../context/SoundContext';
import { useLanguage } from '../../context/LanguageContext';
import './Skills.css';

// Custom SVG Icons
const CppIcon = () => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor">
    <path d="M22.394 6c-.167-.29-.398-.543-.652-.69L12.926.22c-.509-.294-1.34-.294-1.848 0L2.26 5.31c-.508.293-.923 1.013-.923 1.6v10.18c0 .294.104.62.271.91.167.29.398.543.652.69l8.816 5.09c.508.293 1.34.293 1.848 0l8.816-5.09c.254-.147.485-.4.652-.69.167-.29.27-.616.27-.91V6.91c.003-.294-.1-.62-.268-.91zM12 19.109c-3.92 0-7.109-3.189-7.109-7.109S8.08 4.891 12 4.891a7.133 7.133 0 0 1 6.156 3.552l-3.076 1.781A3.567 3.567 0 0 0 12 8.445c-1.96 0-3.554 1.595-3.554 3.555S10.04 15.555 12 15.555a3.57 3.57 0 0 0 3.08-1.778l3.077 1.78A7.135 7.135 0 0 1 12 19.109zm7.109-6.714h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79zm2.962 0h-.79v.79h-.79v-.79h-.79v-.79h.79v-.79h.79v.79h.79z" />
  </svg>
);

const OracleIcon = () => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor">
    <path d="M7.627 4.8C3.415 4.8 0 8.215 0 12.427s3.415 7.627 7.627 7.627h8.746C20.585 20.054 24 16.64 24 12.427S20.585 4.8 16.373 4.8zm8.746 12.59H7.627a4.963 4.963 0 1 1 0-9.926h8.746a4.963 4.963 0 1 1 0 9.926z" />
  </svg>
);

const categories = [
  { id: 'all', num: '01', label: 'All Stack', icon: <FaLayerGroup /> },
  { id: 'languages', num: '02', label: 'Languages', icon: <FaCode /> },
  { id: 'frameworks', num: '03', label: 'Frameworks & GUI', icon: <FaServer /> },
  { id: 'tools', num: '04', label: 'APIs & Databases', icon: <FaTools /> },
];

const allSkills = [
  // Languages
  {
    category: 'languages',
    name: 'C# / .NET',
    icon: <SiDotnet />,
    level: 88,
    color: '#9B4F97',
    desc: 'WinForms Desktop, OOP, Enterprise LMS, LINQ',
  },
  {
    category: 'languages',
    name: 'Java',
    icon: <FaJava />,
    level: 85,
    color: '#F89820',
    desc: 'JavaFX GUI, OOP Architecture, POS Systems',
  },
  {
    category: 'languages',
    name: 'Python',
    icon: <SiPython />,
    level: 80,
    color: '#3776AB',
    desc: 'Backend APIs, Automation Scripts, Telegram Bots',
  },
  {
    category: 'languages',
    name: 'JavaScript',
    icon: <SiJavascript />,
    level: 75,
    color: '#F7DF1E',
    desc: 'ES6+, DOM, Async/Await, React Architecture',
  },
  {
    category: 'languages',
    name: 'PHP',
    icon: <SiPhp />,
    level: 72,
    color: '#777BB4',
    desc: 'Server-side Logic, DB Queries & RESTful APIs',
  },
  {
    category: 'languages',
    name: 'C++',
    icon: <CppIcon />,
    level: 70,
    color: '#00599C',
    desc: 'Data Structures, Memory, Algorithm Optimization',
  },

  // Frameworks & GUI
  {
    category: 'frameworks',
    name: '.NET WinForms',
    icon: <SiDotnet />,
    level: 90,
    color: '#512BD4',
    desc: 'Modern High-DPI UI, DataGrid, Custom Controls',
  },
  {
    category: 'frameworks',
    name: 'React.js 19',
    icon: <SiReact />,
    level: 78,
    color: '#61DAFB',
    desc: 'Components, Hooks, Framer Motion, Router, GSAP',
  },
  {
    category: 'frameworks',
    name: 'HTML5 & CSS3',
    icon: <SiHtml5 />,
    level: 92,
    color: '#E34F26',
    desc: 'Semantic Structure, Dark Glassmorphism, Responsive Grid',
  },
  {
    category: 'frameworks',
    name: 'JavaFX',
    icon: <FaJava />,
    level: 82,
    color: '#E76F00',
    desc: 'POS Interfaces, Sales Analytics Charts, Receipts',
  },
  {
    category: 'frameworks',
    name: 'Spring Boot',
    icon: <SiSpring />,
    level: 65,
    color: '#6DB33F',
    desc: 'Java Backend Microservices & Secure REST Endpoints',
  },

  // Databases, APIs & Tools
  {
    category: 'tools',
    name: 'Payment APIs & KHQR',
    icon: <HiCreditCard />,
    level: 86,
    color: '#00F0FF',
    desc: 'Bank APIs, QR Payments, Payload Verification & Webhooks',
  },
  {
    category: 'tools',
    name: 'Telegram Automation Bots',
    icon: <FaTelegramPlane />,
    level: 84,
    color: '#229ED9',
    desc: 'BotFather, Webhooks, Automated Alerts & Workflows',
  },
  {
    category: 'tools',
    name: 'Oracle Database',
    icon: <OracleIcon />,
    level: 82,
    color: '#F80000',
    desc: 'Oracle Managed DataAccess, Complex SQL Queries',
  },
  {
    category: 'tools',
    name: 'MySQL & SQL Server',
    icon: <SiMysql />,
    level: 84,
    color: '#4479A1',
    desc: 'Schema Architecture, Indexing, phpMyAdmin, Relations',
  },
  {
    category: 'tools',
    name: 'ClosedXML & Excel',
    icon: <FaTools />,
    level: 88,
    color: '#107C41',
    desc: 'Automated Multi-Tab Excel Analytics & Academic Auditing',
  },
  {
    category: 'tools',
    name: 'Git & GitHub',
    icon: <SiGit />,
    level: 85,
    color: '#F05032',
    desc: 'Version Control, Branching, GH-Pages Deployments',
  },
  {
    category: 'tools',
    name: 'Figma UI/UX',
    icon: <SiFigma />,
    level: 72,
    color: '#F24E1E',
    desc: 'Wireframing, Cyber Components, Interactive Prototypes',
  },
];

const marqueeItems = [
  'C# .NET 8', 'Payment APIs & KHQR', 'Oracle Database', 'Telegram Bots', 'JavaFX POS',
  'React 19', 'Python Automation', 'ClosedXML Analytics', 'MySQL DBMS', 'Spring Boot',
  'SQL Server', 'Git & GitHub', 'Figma UI/UX', 'RESTful APIs', 'WinForms Themes'
];

// Interactive 3D Card with Holographic Parallax Physics
const SkillCard3D = ({ skill, idx, isInView }) => {
  const { playHover } = useSound();
  const cardRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], ['14deg', '-14deg']), {
    stiffness: 260,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], ['-14deg', '14deg']), {
    stiffness: 260,
    damping: 20,
  });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x / rect.width - 0.5);
    mouseY.set(y / rect.height - 0.5);
    glareX.set((x / rect.width) * 100);
    glareY.set((y / rect.height) * 100);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      layout
      initial={{ opacity: 0, scale: 0.9, y: 25 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 25 }}
      transition={{ duration: 0.4, delay: idx * 0.02 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => playHover(2000 + skill.level * 16)}
      className="skill-card-3d-wrap"
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        '--accent-c': skill.color,
      }}
    >
      <div className="skill-card-surface">
        {/* Holographic 3D Light Glare Follower */}
        <motion.div
          className="card-glare-overlay"
          style={{
            background: useTransform(
              [glareX, glareY],
              ([gx, gy]) =>
                `radial-gradient(circle at ${gx}% ${gy}%, rgba(255, 255, 255, 0.15) 0%, rgba(${
                  skill.color === '#00F0FF' ? '0, 240, 255' : '99, 102, 241'
                }, 0.12) 40%, transparent 75%)`
            ),
          }}
        />

        {/* Top Header with 3D Elevated Avatar */}
        <div className="skill-card-top" style={{ transform: 'translateZ(28px)' }}>
          <div
            className="skill-icon-avatar"
            style={{
              color: skill.color,
              background: `radial-gradient(circle, ${skill.color}22 0%, rgba(12, 16, 26, 0.8) 100%)`,
              borderColor: `${skill.color}44`,
              boxShadow: `0 0 16px ${skill.color}33`,
            }}
          >
            {skill.icon}
          </div>
          <div className="skill-title-block">
            <h3 className="skill-title-text">{skill.name}</h3>
            <span
              className="skill-level-pill"
              style={{
                color: skill.color,
                borderColor: `${skill.color}55`,
                background: `${skill.color}14`,
                boxShadow: `0 0 12px ${skill.color}25`,
              }}
            >
              {skill.level}%
            </span>
          </div>
        </div>

        <p className="skill-desc-text" style={{ transform: 'translateZ(18px)' }}>
          {skill.desc}
        </p>

        {/* Dynamic Neon Laser Tube Progress Bar */}
        <div className="skill-track-wrap" style={{ transform: 'translateZ(22px)' }}>
          <div
            className="skill-track-fill"
            style={{
              width: isInView ? `${skill.level}%` : '0%',
              background: `linear-gradient(90deg, ${skill.color}55, ${skill.color})`,
              boxShadow: `0 0 16px ${skill.color}`,
            }}
          >
            <span
              className="progress-glow-head"
              style={{
                background: skill.color,
                boxShadow: `0 0 10px ${skill.color}, 0 0 20px #ffffff`,
              }}
            />
          </div>
        </div>

        {/* Cyber Decorative Corner Accents */}
        <span className="card-corner-dot cc-tl" />
        <span className="card-corner-dot cc-tr" />
        <span className="card-corner-dot cc-bl" />
        <span className="card-corner-dot cc-br" />
      </div>
    </motion.div>
  );
};

const Skills = () => {
  const [activeTab, setActiveTab] = useState('all');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const { playHover, playPop } = useSound();
  const { t, isKhmer, isChinese, lang } = useLanguage();

  const categories = [
    { id: 'all', num: '01', label: t.skills.catAll, icon: <FaLayerGroup /> },
    { id: 'languages', num: '02', label: t.skills.catLanguages, icon: <FaCode /> },
    { id: 'frameworks', num: '03', label: t.skills.catFrameworks, icon: <FaServer /> },
    { id: 'tools', num: '04', label: t.skills.catTools, icon: <FaTools /> },
  ];

  const filteredSkills =
    activeTab === 'all'
      ? allSkills
      : allSkills.filter((s) => s.category === activeTab);

  return (
    <section id="skills" className="skills-section" ref={ref}>
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="tag-mono-cyber">{t.skills.tag}</span>
          <h2 className="section-title">
            {lang === 'km' ? (
              <>ជំនាញបច្ចេកវិទ្យា & <span className="font-serif-italic">Architecture Stack</span></>
            ) : lang === 'zh' ? (
              <>专业技能与 <span className="font-serif-italic">系统架构栈</span></>
            ) : (
              <>Technical <span className="font-serif-italic">Arsenal & Stack</span></>
            )}
          </h2>
          <p className="section-subtitle">// {t.skills.subtitle}</p>
        </motion.div>

        {/* Dynamic Infinite Marquee Ribbon */}
        <div className="skills-marquee-container">
          <div className="skills-marquee-track">
            {marqueeItems.concat(marqueeItems).map((tech, index) => (
              <div key={index} className="marquee-chip">
                <span className="marquee-dot">◆</span>
                <span>{tech}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Cyber Numbered Filter Tabs */}
        <div className="skills-filter-nav">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`filter-pill-btn ${activeTab === cat.id ? 'active' : ''}`}
              onClick={() => {
                playPop();
                setActiveTab(cat.id);
              }}
              onMouseEnter={() => playHover(2400)}
            >
              <span className="cat-num-tag">{cat.num}</span>
              <span className="tab-icon">{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* 3D Skills Cards Grid */}
        <motion.div layout className="skills-cards-grid">
          <AnimatePresence>
            {filteredSkills.map((skill, idx) => (
              <SkillCard3D
                key={skill.name}
                skill={skill}
                idx={idx}
                isInView={isInView}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Architecture & Specializations Badge Wall */}
        <motion.div
          className="skills-specialties-banner"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="specialties-title">
            {lang === 'km'
              ? 'សមត្ថភាពវិស្វកម្មសូហ្វវែរចម្បង (Core Capabilities):'
              : lang === 'zh'
              ? '核心软件工程能力与实战专长 (Core Capabilities):'
              : 'Core Engineering Capabilities:'}
          </div>
          <div className="specialties-tag-row">
            {[
              'Object-Oriented Design (OOP)',
              'Payment APIs & KHQR Verification',
              'Telegram Automation Bots',
              'Oracle Managed DataAccess',
              'C# WinForms Modern Themes',
              'ClosedXML Excel Multi-Tab Engine',
              'Full-Stack RESTful API Services',
              'Relational Schema Indexing & Normalization',
              'Framer Motion Smooth Micro-Interactions',
              'Clean Code & Enterprise Architecture',
            ].map((tag) => (
              <span key={tag} className="specialty-badge">
                <span className="badge-spark">✦</span> {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
