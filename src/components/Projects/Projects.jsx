import { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  HiX,
  HiZoomIn,
  HiChevronLeft,
  HiChevronRight,
  HiExternalLink,
  HiPhotograph,
  HiSparkles,
  HiDesktopComputer,
} from 'react-icons/hi';
import campuscoreDashboard from '../../assets/campuscore-dashboard.png';
import campuscoreSignin from '../../assets/campuscore-signin.png';
import campuscoreStudents from '../../assets/campuscore-students.png';
import campuscoreInstructors from '../../assets/campuscore-instructors.png';
import pizza1 from '../../assets/pizza-1.png';
import pizza2 from '../../assets/pizza-2.png';
import pizza3 from '../../assets/pizza-3.png';
import coffeePosBakong from '../../assets/coffee-pos-bakong.png';
import coffeePosModal from '../../assets/coffee-pos-bakong-modal.png';
import coffeePosInvoice from '../../assets/coffee-pos-invoice.png';
import coffeePosReports from '../../assets/coffee-pos-reports.png';
import coffeePosProducts from '../../assets/coffee-pos-products.png';
import ecommerce1 from '../../assets/ecommerce-1.png';
import ecommerce2 from '../../assets/ecommerce-2.png';
import ecommerce3 from '../../assets/ecommerce-3.png';
import ecommerce4 from '../../assets/ecommerce-4.png';
import ProjectDemoModal from './ProjectDemoModal';
import { useSound } from '../../context/SoundContext';
import { useLanguage } from '../../context/LanguageContext';
import './Projects.css';

const projectCategories = [
  { id: 'all', label: 'All Projects' },
  { id: 'ecommerce', label: 'E-Commerce & ROG' },
  { id: 'enterprise', label: 'Enterprise & Desktop' },
  { id: 'pos', label: 'POS Systems' },
];

const projectsData = [
  {
    id: 1,
    title: 'CampusCore LMS — Academic Management System',
    tagline: 'Enterprise Desktop School Platform with Oracle Database 21c & ClosedXML Multi-Tab Analytics',
    description:
      'A comprehensive enterprise educational management platform built with C# .NET 8 WinForms. Features dedicated management modules for Student Admissions, Faculty Roster, Course Schedules, Real-Time Enrollments, and Lecture Materials. Powered by Oracle Database with Managed DataAccess, high-DPI modern design tokens, live database health telemetry, and an automated ClosedXML multi-tab Excel reporting engine for academic auditing.',
    emoji: '🎓',
    images: [
      { src: campuscoreDashboard, label: 'Executive Academic Management Dashboard & Telemetry' },
      { src: campuscoreSignin, label: 'Academic Portal Multi-Role Authentication & 1-Click Login' },
      { src: campuscoreStudents, label: 'Student Admission Profile & Live Directory Roster' },
      { src: campuscoreInstructors, label: 'Faculty Staff Profile & Department Instructors Roster' },
    ],
    tags: ['C# .NET 8', 'Oracle Database 21c', 'WinForms Desktop', 'ClosedXML Excel Engine', 'OOP Architecture', 'Role-Based Security'],
    highlights: [
      'Role-Based Multi-Portal Architecture (Admin, Faculty, Student)',
      'Oracle Managed DataAccess Engine & Live Telemetry',
      'Student & Faculty Roster Management with Real-Time CRUD',
      'Automated ClosedXML Multi-Tab Excel Auditing & Export',
    ],
    color: '#00F0FF',
    github: 'https://github.com/kimhong123',
    live: null,
    featured: true,
    categoryType: 'enterprise',
    categoryLabel: 'Enterprise System',
  },
  {
    id: 2,
    title: 'Starbucks Coffee COMPANY — POS & Management System',
    tagline: 'Enterprise Coffee Shop Management System with High-Speed POS, Real-Time Analytics & Invoicing',
    description:
      'A comprehensive, enterprise-grade Point of Sale (POS) and Coffee Shop Management System designed for high-volume coffee retailers. Features multi-category menu navigation (Hot Coffee, Cold Brew, Frappuccino, Tea, Pastries, Smoothies), dynamic size selection, real-time VAT tax calculation (8%), automated invoice generation (INV-20260619-0001), 7-day sales analytics dashboard, staff role management (Admin & Cashier), and thermal/PDF receipt printing.',
    emoji: '☕',
    images: [
      { src: coffeePosModal, label: 'Executive Dashboard & 7-Day Revenue Analytics' },
      { src: coffeePosBakong, label: 'High-Speed POS Terminal & Real-Time Cart Register' },
      { src: coffeePosInvoice, label: 'Sale Details & Invoicing (INV-20260619-0001)' },
      { src: coffeePosReports, label: 'Product & Inventory Management Roster (19 Items)' },
      { src: coffeePosProducts, label: 'Role-Based Authentication & Access Control' },
    ],
    tags: ['C# .NET / React', 'WinForms & Web POS', 'Role-Based Access', '8% Tax Engine', 'Inventory Roster', 'Thermal Receipt'],
    highlights: [
      'High-Speed POS Terminal & Real-Time Cart',
      '7-Day Revenue Analytics & Top Products Leaderboard',
      'Automated Invoicing (INV-20260619-0001) & Thermal Print',
      'Multi-Role Access Control (Admin & Cashier)',
    ],
    color: '#006241',
    github: 'https://github.com/kimhong123',
    live: null,
    featured: true,
    categoryType: 'pos',
    categoryLabel: 'Retail & POS System',
  },
  {
    id: 3,
    title: 'Pizza Pasta Corner POS',
    tagline: 'Dynamic Dining & Takeout POS with Table Management & PDF Receipts',
    description:
      'An end-to-end restaurant management POS system built with JavaFX and MySQL. Supports custom dine-in table ordering, discount management, ingredient tracking, live bill calculation with tax, and instant printable PDF customer invoices.',
    emoji: '🍕',
    images: [
      { src: pizza2, label: 'Analytics Dashboard' },
      { src: pizza3, label: 'POS Terminal & Cart' },
      { src: pizza1, label: 'Receipt & PDF Printing' },
    ],
    tags: ['Java', 'JavaFX', 'MySQL', 'PDF Export'],
    highlights: ['Table Order Processing', 'Special Promotional Discounts', 'Instant PDF Receipt Print', 'Sales Analytics'],
    color: '#DC2626',
    github: 'https://github.com/kimhong123',
    live: null,
    featured: true,
    categoryType: 'pos',
    categoryLabel: 'POS System',
  },
  {
    id: 4,
    title: 'ROG Store — Republic of Gamers E-Commerce Platform',
    tagline: 'Enterprise Gaming Hardware E-Commerce with Real-Time Bakong KHQR Payment Gateway & Admin Panel',
    description:
      'A full-stack enterprise e-commerce ecosystem and administrative control center tailored for ASUS ROG (Republic of Gamers) high-performance gear. Features a sleek cyberpunk storefront with dynamic catalog browsing (ROG Zephyrus G16, Strix SCAR 18, Swift OLED 4K monitors, Falchion mechanical keyboards, and ROG mice), dynamic cart calculations with VAT, and an integrated ROG AI assistant. Includes a real-time Bakong KHQR dynamic payment modal with live polling and transaction settlement. Backed by a full dark-mode ROG Admin Panel featuring 7-day revenue analytics, order lifecycle state management (Pending → Confirmed → Processing → Shipped → Delivered), customer shipping manifest, and payment audit logs.',
    emoji: '🔥',
    images: [
      { src: ecommerce4, label: 'ROG Storefront & Featured Gaming Products Catalog' },
      { src: ecommerce1, label: 'Order Detail & Multi-State Lifecycle Updater (#ROG-6A80A83E59FB1)' },
      { src: ecommerce2, label: 'Executive Admin Dashboard & 7-Day Revenue Telemetry' },
      { src: ecommerce3, label: 'All Orders Management Table with Live Search & Date Filters' },
    ],
    tags: ['React.js', 'Bakong KHQR', 'E-Commerce', 'ASUS ROG', 'Admin Console', 'Real-Time Analytics', 'RESTful APIs'],
    highlights: [
      'Customer Storefront with Dynamic ROG Hardware Catalog & ROG AI Bot',
      'Real-Time Bakong KHQR Payment Modal with Dynamic Payload & Expiry Timer',
      'Executive Admin Dashboard with 7-Day Revenue Analytics & KPI Telemetry',
      'All Orders Management Hub with Live Search, Date Filters & Status Badges',
      'Detailed Order Fulfillment Inspector & Multi-State Lifecycle Updater',
    ],
    color: '#FF0033',
    github: 'https://github.com/kimhong123',
    live: null,
    featured: true,
    categoryType: 'ecommerce',
    categoryLabel: 'E-Commerce & ROG',
  },
];

/* ─────────────────────────────────────────
   LIGHTBOX DIALOG (Multi-Image Nav)
   ───────────────────────────────────────── */
const Lightbox = ({ project, startIndex, onClose }) => {
  const [current, setCurrent] = useState(startIndex ?? 0);
  const images = project.images;
  const total = images.length;

  const prev = useCallback(() => setCurrent((c) => (c - 1 + total) % total), [total]);
  const next = useCallback(() => setCurrent((c) => (c + 1) % total), [total]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, prev, next]);

  return (
    <motion.div
      className="lightbox-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="lightbox-modal"
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.94, opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="lightbox-top-bar">
          <div className="lightbox-title-group">
            <span className="lightbox-counter">
              {current + 1} / {total}
            </span>
            <span className="lightbox-project-name">{project.title}</span>
            <span className="lightbox-image-label">— {images[current].label}</span>
          </div>

          <button className="lightbox-close-btn" onClick={onClose} aria-label="Close">
            <HiX size={20} />
          </button>
        </div>

        {/* Image viewport */}
        <div className="lightbox-viewport">
          <AnimatePresence mode="wait">
            <motion.img
              key={current}
              src={images[current].src}
              alt={images[current].label}
              className="lightbox-main-image"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            />
          </AnimatePresence>

          {total > 1 && (
            <>
              <button
                className="lightbox-nav-btn prev"
                onClick={prev}
                aria-label="Previous screenshot"
              >
                <HiChevronLeft size={24} />
              </button>
              <button
                className="lightbox-nav-btn next"
                onClick={next}
                aria-label="Next screenshot"
              >
                <HiChevronRight size={24} />
              </button>
            </>
          )}
        </div>

        {/* Thumbnail strip */}
        {total > 1 && (
          <div className="lightbox-thumb-strip">
            {images.map((img, i) => (
              <button
                key={i}
                className={`lightbox-thumb-item ${i === current ? 'active' : ''}`}
                onClick={() => setCurrent(i)}
                aria-label={`Go to screenshot ${i + 1}`}
              >
                <img src={img.src} alt={img.label} />
                <span className="thumb-caption">{img.label}</span>
              </button>
            ))}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

/* ─────────────────────────────────────────
   PROJECT CARD
   ───────────────────────────────────────── */
const ProjectCard = ({ project, index, isInView, onImageClick, onDemoClick }) => {
  const [activeImg, setActiveImg] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const { playHover, playClick } = useSound();

  const handleNext = (e) => {
    e.stopPropagation();
    playClick();
    setActiveImg((prev) => (prev + 1) % project.images.length);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    playClick();
    setActiveImg((prev) => (prev - 1 + project.images.length) % project.images.length);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 35 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className={`project-modern-card ${project.featured ? 'featured-card' : ''}`}
      style={{ '--p-color': project.color }}
      onMouseEnter={() => {
        setIsHovered(true);
        playHover(2000);
      }}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Visual Image Preview */}
      <div
        className="project-image-preview-wrap"
        onClick={() => project.images && onImageClick(project, activeImg)}
      >
        {project.images && project.images.length > 0 ? (
          <>
            <AnimatePresence mode="wait">
              <motion.img
                key={activeImg}
                src={project.images[activeImg].src}
                alt={project.images[activeImg].label}
                className="project-display-img"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              />
            </AnimatePresence>

            {/* Hover overlay with zoom hint */}
            <div className="preview-hover-curtain">
              <span className="view-gallery-pill">
                <HiZoomIn size={16} />
                <span>View Screenshots ({project.images.length})</span>
              </span>
            </div>

            {/* Image navigation arrows */}
            {project.images.length > 1 && (
              <>
                <button
                  className="preview-arrow-btn prev-arrow"
                  onClick={handlePrev}
                  aria-label="Previous screenshot"
                >
                  <HiChevronLeft size={16} />
                </button>
                <button
                  className="preview-arrow-btn next-arrow"
                  onClick={handleNext}
                  aria-label="Next screenshot"
                >
                  <HiChevronRight size={16} />
                </button>
              </>
            )}

            {/* Top Bar Badges */}
            <div className="preview-top-badges">
              {project.featured && (
                <span className="featured-spark-badge">
                  <HiSparkles size={13} />
                  <span>Featured Architecture</span>
                </span>
              )}
            </div>

            {/* Preview Dots */}
            {project.images.length > 1 && (
              <div className="preview-dots-row">
                {project.images.map((_, i) => (
                  <button
                    key={i}
                    className={`preview-dot ${i === activeImg ? 'active' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      playClick();
                      setActiveImg(i);
                    }}
                    aria-label={`Preview ${project.images[i].label}`}
                  />
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="project-emoji-display">{project.emoji}</div>
        )}

        <div className="project-category-chip">{project.categoryLabel}</div>
      </div>

      {/* Card Content Body */}
      <div className="project-card-body">
        <h3 className="project-name-heading">{project.title}</h3>
        <p className="project-tagline-text">{project.tagline}</p>
        <p className="project-full-description">{project.description}</p>

        {/* Highlights */}
        <div className="project-highlights-grid">
          {project.highlights.map((hl) => (
            <div key={hl} className="project-highlight-item">
              <span className="hl-bullet">▹</span>
              <span>{hl}</span>
            </div>
          ))}
        </div>

        {/* Tech Badges */}
        <div className="project-tech-pills-wrap">
          {project.tags.map((tag) => (
            <span key={tag} className="tech-pill-badge">
              {tag}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="project-footer-actions">
          <button
            className="action-demo-btn"
            onClick={() => onDemoClick(project)}
            title="Launch Interactive Live Simulator"
          >
            <HiDesktopComputer size={16} />
            <span>Live Demo</span>
          </button>

          <button
            className="action-gallery-btn"
            onClick={() => onImageClick(project, 0)}
          >
            <HiPhotograph size={16} />
            <span>Gallery ({project.images.length})</span>
          </button>

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="action-live-btn"
            >
              <span>Live Platform</span>
              <HiExternalLink size={16} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

/* ─────────────────────────────────────────
   MAIN PROJECTS SECTION
   ───────────────────────────────────────── */
const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightbox, setLightbox] = useState(null);
  const [demoProject, setDemoProject] = useState(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const { playHover, playClick, playPop } = useSound();
  const { t, isKhmer, isChinese, lang } = useLanguage();

  const projectCategories = [
    { id: 'all', label: t.projects.filterAll },
    { id: 'ecommerce', label: t.projects.filterEcommerce || 'E-Commerce & ROG' },
    { id: 'enterprise', label: t.projects.filterEnterprise },
    { id: 'pos', label: t.projects.filterDesktop },
  ];

  const filteredProjects =
    activeCategory === 'all'
      ? projectsData
      : projectsData.filter((p) => p.categoryType === activeCategory);

  return (
    <section id="projects" className="projects-section" ref={ref}>
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="tag-mono-cyber">{t.projects.tag}</span>
          <h2 className="section-title">
            {lang === 'km' ? (
              <>ស្នាដៃ និង <span className="font-serif-italic">គម្រោងសូហ្វវែរ</span></>
            ) : lang === 'zh' ? (
              <>精选作品与 <span className="font-serif-italic">实战项目</span></>
            ) : (
              <>Selected <span className="font-serif-italic">Work & Projects</span></>
            )}
          </h2>
          <p className="section-subtitle">// {t.projects.subtitle}</p>
        </motion.div>

        {/* Filter Navigation */}
        <div className="projects-category-nav">
          {projectCategories.map((cat) => (
            <button
              key={cat.id}
              className={`project-cat-btn ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => {
                playPop();
                setActiveCategory(cat.id);
              }}
              onMouseEnter={() => playHover(2400)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="projects-modern-grid">
          <AnimatePresence>
            {filteredProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                isInView={isInView}
                onImageClick={(p, start) => {
                  playClick();
                  setLightbox({ project: p, startIndex: start });
                }}
                onDemoClick={(p) => {
                  playClick();
                  setDemoProject(p);
                }}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <Lightbox
            project={lightbox.project}
            startIndex={lightbox.startIndex}
            onClose={() => {
              playClick();
              setLightbox(null);
            }}
          />
        )}
      </AnimatePresence>

      {/* Interactive System Simulator Modal */}
      <AnimatePresence>
        {demoProject && (
          <ProjectDemoModal
            project={demoProject}
            onClose={() => {
              playClick();
              setDemoProject(null);
            }}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
