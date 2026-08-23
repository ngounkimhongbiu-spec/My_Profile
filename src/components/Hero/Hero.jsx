import { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, animate } from 'framer-motion';
import { Link } from 'react-scroll';
import { useNavigate } from 'react-router-dom';
import {
  HiArrowDown,
  HiDownload,
  HiRefresh,
  HiSparkles,
  HiCheckCircle,
} from 'react-icons/hi';
import { useSound } from '../../context/SoundContext';
import { useLanguage } from '../../context/LanguageContext';
import profileImg from '../../assets/profile.jpg';
import Robot3D from './Robot3D';
import './Hero.css';

const Hero = () => {
  const heroRef = useRef(null);
  const anchorRef = useRef(null);
  const cardRef = useRef(null);
  const navigate = useNavigate();
  const { playHover, playClick, playWhoosh } = useSound();
  const { t, isKhmer, isChinese, lang } = useLanguage();

  // 3D Card 360° Spin Motion Values
  const cardRotateY = useMotionValue(0);
  const cardRotateX = useMotionValue(0);
  const smoothRotateY = useSpring(cardRotateY, { stiffness: 180, damping: 18 });
  const smoothRotateX = useSpring(cardRotateX, { stiffness: 200, damping: 20 });

  // Draggable Card Physical Coordinates
  const cardX = useMotionValue(0);
  const cardY = useMotionValue(0);
  const springCardX = useSpring(cardX, { stiffness: 140, damping: 16 });
  const springCardY = useSpring(cardY, { stiffness: 140, damping: 16 });

  const handleHeroMouseMove = (e) => {
    // Optional global hero hover tracking
  };

  // Dynamic Rope Geometry State
  const [ropeData, setRopeData] = useState({
    length: 380,
    angle: 28,
    anchorX: 0,
    anchorY: 0,
  });

  const isDraggingRef = useRef(false);
  const startDragPos = useRef({ x: 0, y: 0 });

  // Compute Lanyard Rope vector between top-right anchor and the badge clasp
  const updateRopeGeometry = () => {
    if (!heroRef.current || !anchorRef.current || !cardRef.current) return;
    const heroRect = heroRef.current.getBoundingClientRect();
    const anchorRect = anchorRef.current.getBoundingClientRect();
    const cardRect = cardRef.current.getBoundingClientRect();

    // Top anchor point relative to hero
    const ax = anchorRect.left + anchorRect.width / 2 - heroRect.left;
    const ay = anchorRect.top + anchorRect.height / 2 - heroRect.top;

    // Card attachment point (top center of card) relative to hero
    const cx = cardRect.left + cardRect.width / 2 - heroRect.left;
    const cy = cardRect.top + 10 - heroRect.top;

    const dx = cx - ax;
    const dy = cy - ay;
    const length = Math.sqrt(dx * dx + dy * dy);
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI;

    setRopeData({
      length: Math.max(80, length),
      angle: angle,
      anchorX: ax,
      anchorY: ay,
    });
  };

  useEffect(() => {
    updateRopeGeometry();
    const unsubX = springCardX.on('change', updateRopeGeometry);
    const unsubY = springCardY.on('change', updateRopeGeometry);
    window.addEventListener('resize', updateRopeGeometry);

    return () => {
      unsubX();
      unsubY();
      window.removeEventListener('resize', updateRopeGeometry);
    };
  }, []);

  // Card Mouse Wheel 360° Spin
  const handleCardWheel = (e) => {
    e.preventDefault();
    const current = cardRotateY.get();
    const delta = e.deltaY > 0 ? 35 : -35;
    cardRotateY.set(current + delta);
    playHover(2000 + Math.abs((current % 360) * 4));
  };

  // Full 360° Holographic Spin Trigger
  const handleFull360Spin = (e) => {
    e.stopPropagation();
    playWhoosh();
    const current = cardRotateY.get();
    animate(cardRotateY, current + 360, {
      duration: 0.95,
      ease: [0.34, 1.56, 0.64, 1],
    });
  };

  // Pointer Drag & Drop Physics
  const handleCardPointerDown = (e) => {
    isDraggingRef.current = true;
    startDragPos.current = {
      startX: e.clientX,
      startY: e.clientY,
      initX: cardX.get(),
      initY: cardY.get(),
    };

    const handlePointerMove = (moveEvent) => {
      if (!isDraggingRef.current) return;
      const dx = moveEvent.clientX - startDragPos.current.startX;
      const dy = moveEvent.clientY - startDragPos.current.startY;
      cardX.set(startDragPos.current.initX + dx);
      cardY.set(startDragPos.current.initY + dy);
      cardRotateX.set(Math.max(-25, Math.min(25, -dy * 0.15)));
    };

    const handlePointerUp = () => {
      isDraggingRef.current = false;
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);

      // Spring snap back to resting lanyard position
      cardX.set(0);
      cardY.set(0);
      cardRotateX.set(0);
      playClick();
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.25, 1, 0.5, 1] },
    },
  };

  return (
    <section
      id="hero"
      className="hero-section"
      ref={heroRef}
      onMouseMove={handleHeroMouseMove}
    >
      {/* 3D Humanoid Robot Android in Live Background with Dynamic Cyber Platform */}
      <Robot3D />

      {/* Top Right Lanyard Origin Anchor Node */}
      <div className="hero-lanyard-top-anchor" ref={anchorRef}>
        <span className="anchor-pulse-core" />
        <span className="anchor-pulse-ring" />
      </div>

      {/* Dynamic Diagonal Lanyard Strap Rope */}
      <div
        className="hero-dynamic-lanyard-strap"
        style={{
          top: `${ropeData.anchorY}px`,
          left: `${ropeData.anchorX}px`,
          width: `${ropeData.length}px`,
          transform: `rotate(${ropeData.angle}deg)`,
        }}
      >
        <div className="strap-text-runner">
          <span>
            {lang === 'km'
              ? 'ងួន គីមហុង • ២០២៦ • វិស្វកម្មសូហ្វវែរ • ងួន គីមហុង • ២០២៦ • '
              : lang === 'zh'
              ? '阮金洪 • 2026 • 软件工程开发 • NGOUN KIMHONG • 2026 • '
              : 'NGOUN KIMHONG • 2026 • PORTFOLIO • NGOUN KIMHONG • 2026 • '}
          </span>
        </div>
        <div className="strap-laser-edge edge-top" />
        <div className="strap-laser-edge edge-bottom" />
      </div>

      <div className="container hero-layout-container">
        {/* Top Meta Header Row */}
        <motion.div
          className="hero-top-meta-row"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <span className="hero-category-tag">{t.hero.devTag}</span>
          <span className="hero-location-tag">{t.hero.location}</span>
        </motion.div>

        <div className="hero-grid-body">
          {/* Left Column: Editorial Headline & Bio */}
          <motion.div
            className="hero-left-editorial"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Signature Editorial Headline */}
            <motion.h1 variants={itemVariants} className="hero-editorial-title">
              {t.hero.titleP1}<br />
              {t.hero.titleP2} <span className="italic-serif-word">{t.hero.titleP3}</span>,<br />
              {t.hero.titleP4}<br />
              {t.hero.titleP5}<span className="cyan-dot">.</span>
            </motion.h1>

            {/* Subtitle Paragraph */}
            <motion.p variants={itemVariants} className="hero-editorial-bio">
              {t.hero.bio}
            </motion.p>

            {/* Action CTAs */}
            <motion.div variants={itemVariants} className="hero-actions-row">
              <Link
                to="projects"
                smooth={true}
                duration={600}
                offset={-80}
                className="hero-btn-selected-work"
                onClick={() => {
                  playClick();
                  playWhoosh();
                }}
                onMouseEnter={() => playHover(2400)}
              >
                <span>{t.hero.selectedWork}</span>
                <span className="arrow-icon">↘</span>
              </Link>

              <Link
                to="contact"
                smooth={true}
                duration={600}
                offset={-80}
                className="hero-btn-get-touch"
                onClick={() => {
                  playClick();
                  playWhoosh();
                }}
                onMouseEnter={() => playHover(2600)}
              >
                <span>{t.hero.getInTouch}</span>
              </Link>

              <button
                className="hero-btn-cv-pill"
                onClick={() => {
                  playClick();
                  navigate('/cv');
                }}
                onMouseEnter={() => playHover(2800)}
                title="View Interactive CV & Download"
              >
                <HiDownload size={15} />
                <span>{t.hero.interactiveCv}</span>
              </button>
            </motion.div>
          </motion.div>

          {/* Right Floating Area: Hanging Draggable 360° 3D Lanyard Card */}
          <div className="hero-hanging-card-stage">
            <motion.div
              ref={cardRef}
              className="hero-hanging-card-container"
              style={{
                x: springCardX,
                y: springCardY,
                transformStyle: 'preserve-3d',
              }}
              onPointerDown={handleCardPointerDown}
              onWheel={handleCardWheel}
              onMouseEnter={() => playHover(2800)}
            >
              {/* Metallic Clasp & Swivel Hook */}
              <div className="card-top-clasp-assembly">
                <div className="clasp-metal-ring" />
                <div className="clasp-swivel-clip" />
              </div>

              {/* 360° Spin Quick Control Pill */}
              <button
                className="badge-360-spin-hint-btn"
                onClick={handleFull360Spin}
                onMouseEnter={() => playHover(3200)}
                title="Click to spin badge 360° / Drag or Scroll to rotate in 3D"
              >
                <HiRefresh className="spin-icon-anim" />
                <span>{t.hero.spin360}</span>
              </button>

              {/* 3D Double-Sided Flipping Card Body */}
              <motion.div
                className="hero-3d-card-flipper"
                style={{
                  rotateY: smoothRotateY,
                  rotateX: smoothRotateX,
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* ────── FRONT SIDE: Portrait ID Badge (0 deg) ────── */}
                <div className="badge-card-face card-face-front">
                  {/* Top Clasp Slot Hole */}
                  <div className="id-card-slot-wrap">
                    <div className="id-card-slot-hole" />
                  </div>

                  {/* Header Row */}
                  <div className="id-card-header">
                    <span className="id-monogram">NKH // 2026</span>
                    <span className="id-portfolio-tag">{t.hero.idPass}</span>
                  </div>

                  {/* Photo Frame with Developer Portrait */}
                  <div className="id-photo-frame">
                    <img
                      src={profileImg}
                      alt="Ngoun KimHong"
                      className="id-photo-img"
                    />
                    <div className="id-photo-glare" />
                  </div>

                  {/* Info Details */}
                  <div className="id-info-body">
                    <span className="id-name">
                      {lang === 'km' ? 'ងួន គីមហុង' : lang === 'zh' ? '阮金洪 (KimHong)' : 'Ngoun KimHong'}
                    </span>
                    <span className="id-role">{t.hero.idRole}</span>
                  </div>

                  {/* Footer Meta */}
                  <div className="id-card-footer">
                    <span>{t.hero.idLocation}</span>
                    <span>{t.hero.idUniv}</span>
                  </div>

                  {/* Hologram Foil Shimmer */}
                  <div className="card-hologram-shimmer" />
                </div>

                {/* ────── BACK SIDE: High-Tech Security Access Pass (180 deg) ────── */}
                <div className="badge-card-face card-face-back">
                  {/* Top Clasp Slot Hole */}
                  <div className="id-card-slot-wrap">
                    <div className="id-card-slot-hole" />
                  </div>

                  {/* Magnetic Stripe / Security Header */}
                  <div className="back-security-stripe">
                    <span className="stripe-chip-text">{t.hero.idBackHeader}</span>
                  </div>

                  {/* Back Header */}
                  <div className="back-badge-header">
                    <div className="back-monogram-box">
                      <span className="bm-text">NKH</span>
                      <HiCheckCircle className="bm-check" />
                    </div>
                    <div className="back-sec-meta">
                      <span className="sec-label">{t.hero.passLevel}</span>
                      <span className="sec-val">{t.hero.coreDev}</span>
                    </div>
                  </div>

                  {/* Gold Metallic PCB Microchip */}
                  <div className="back-microchip-assembly">
                    <div className="gold-cyber-chip">
                      <div className="chip-line" />
                      <div className="chip-line" />
                      <div className="chip-line" />
                    </div>
                    <div className="chip-credentials-text">
                      <span className="cred-univ">{t.hero.univName}</span>
                      <span className="cred-major">{t.hero.majorName}</span>
                      <span className="cred-year">{t.hero.classYear}</span>
                    </div>
                  </div>

                  {/* QR Matrix & Barcode */}
                  <div className="back-qr-barcode-row">
                    <div className="back-qr-box">
                      <div className="qr-fake-matrix">
                        <span className="qr-cell qc-1" />
                        <span className="qr-cell qc-2" />
                        <span className="qr-cell qc-3" />
                        <span className="qr-cell qc-4" />
                        <span className="qr-cell qc-5" />
                      </div>
                    </div>
                    <div className="back-barcode-column">
                      <div className="barcode-bars-strip">
                        <span className="b-bar b-1" />
                        <span className="b-bar b-2" />
                        <span className="b-bar b-3" />
                        <span className="b-bar b-4" />
                        <span className="b-bar b-5" />
                        <span className="b-bar b-6" />
                        <span className="b-bar b-7" />
                        <span className="b-bar b-8" />
                        <span className="b-bar b-9" />
                        <span className="b-bar b-10" />
                      </div>
                      <span className="barcode-serial-code">KH-2026-SE-001</span>
                    </div>
                  </div>

                  {/* Card Back Footer */}
                  <div className="back-card-footer">
                    <span className="back-foot-tag">
                      <HiSparkles size={10} /> {t.hero.authOperator}
                    </span>
                  </div>

                  {/* Hologram Foil Shimmer */}
                  <div className="card-hologram-shimmer" />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Bottom HUD Meta Row */}
        <motion.div
          className="hero-bottom-hud"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="hud-status-col">
            <span className="hud-mono-text">{t.hero.statusActive}</span>
          </div>

          <div className="hud-timeline-col">
            <div className="hud-timeline-box">
              <span className="hud-timeline-label">{t.hero.timeline}</span>
              <div className="hud-waveform-bars">
                <span className="wave-bar wb-1" />
                <span className="wave-bar wb-2" />
                <span className="wave-bar wb-3" />
                <span className="wave-bar wb-4" />
                <span className="wave-bar wb-5" />
                <span className="wave-bar wb-6" />
                <span className="wave-bar wb-7" />
                <span className="wave-bar wb-8" />
                <span className="wave-bar wb-9" />
                <span className="wave-bar wb-10" />
              </div>
            </div>
          </div>

          <div className="hud-scroll-col">
            <Link
              to="about"
              smooth={true}
              duration={600}
              offset={-80}
              className="hud-scroll-badge"
              onClick={() => {
                playClick();
                playWhoosh();
              }}
              onMouseEnter={() => playHover(2500)}
            >
              <div className="scroll-circular-wrap">
                <svg className="scroll-text-svg" viewBox="0 0 100 100">
                  <path
                    id="circlePath"
                    d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                    fill="none"
                  />
                  <text className="scroll-svg-text">
                    <textPath href="#circlePath" startOffset="0%">
                      {t.hero.scrollDown}
                    </textPath>
                  </text>
                </svg>
                <span className="scroll-arrow-center">
                  <HiArrowDown size={14} />
                </span>
              </div>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
