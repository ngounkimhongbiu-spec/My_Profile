import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-scroll';
import { useNavigate } from 'react-router-dom';
import {
  HiMenuAlt3,
  HiX,
  HiDownload,
  HiVolumeUp,
  HiVolumeOff,
  HiTranslate,
} from 'react-icons/hi';
import { useSound } from '../../context/SoundContext';
import { useLanguage } from '../../context/LanguageContext';
import ThemeToggle3D from '../ThemeToggle/ThemeToggle3D';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('hero');
  const navigate = useNavigate();
  const { isMuted, toggleSound, playHover, playClick } = useSound();
  const { lang, toggleLanguage, t, isKhmer } = useLanguage();

  const navLinks = [
    { num: '01', label: t.nav.about, to: 'about' },
    { num: '02', label: t.nav.skills, to: 'skills' },
    { num: '03', label: t.nav.ai, to: 'aichat-section' },
    { num: '04', label: t.nav.work, to: 'projects' },
    { num: '05', label: t.nav.education, to: 'about' },
    { num: '06', label: t.nav.contact, to: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (to) => {
    playClick();
    setActive(to);
    setMenuOpen(false);
    if (to === 'aichat-section') {
      window.dispatchEvent(new CustomEvent('open-ai-chat'));
    }
  };

  return (
    <motion.header
      className={`navbar-wrapper ${scrolled ? 'is-scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
    >
      <div className="nav-container">
        {/* Left: Brand Logo in Editorial Serif */}
        <Link
          to="hero"
          smooth={true}
          duration={600}
          className="nav-brand-serif"
          onClick={() => {
            playClick();
            setActive('hero');
          }}
          onMouseEnter={() => playHover(2600)}
        >
          <span className="brand-serif-text">{t.nav.brand}</span>
        </Link>

        {/* Center: Numbered Links */}
        <nav className="nav-menu">
          <ul className="nav-links-list">
            {navLinks.map((link) => (
              <li key={`${link.num}-${link.to}`}>
                <Link
                  to={link.to}
                  smooth={true}
                  duration={600}
                  offset={-70}
                  spy={true}
                  onSetActive={() => setActive(link.to)}
                  className={`nav-link-item ${active === link.to ? 'active' : ''}`}
                  onClick={() => handleNavClick(link.to)}
                  onMouseEnter={() =>
                    playHover(2200 + parseInt(link.num, 10) * 150)
                  }
                >
                  <span className="nav-link-num">{link.num}</span>
                  <span className="nav-link-title">{link.label}</span>
                  {active === link.to && (
                    <motion.div
                      layoutId="activePill"
                      className="nav-active-indicator"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right HUD Controls */}
        <div className="nav-actions">
          {/* 3D Light / Dark Mode Toggle Switch */}
          <ThemeToggle3D />

          {/* Trilingual Language Switcher Button */}
          <motion.button
            className={`nav-lang-btn is-${lang}`}
            onClick={toggleLanguage}
            onMouseEnter={() => playHover(2900)}
            title={t.nav.switchLang}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <HiTranslate className="nav-lang-icon" />
            <span className="nav-lang-label">
              {lang === 'km' ? '🇰🇭 ខ្មែរ' : lang === 'zh' ? '🇨🇳 中文' : '🇺🇸 EN'}
            </span>
          </motion.button>

          {/* Availability Status Badge */}
          <div className="nav-status-pill" title={t.nav.availableTooltip}>
            <span className="live-pulse-dot" />
            <span className="nav-status-label">{t.nav.available}</span>
          </div>

          {/* Sound Effects Equalizer & Toggle */}
          <button
            className={`nav-sfx-btn ${isMuted ? 'is-muted' : 'is-active'}`}
            onClick={() => toggleSound()}
            onMouseEnter={() => playHover(3200)}
            title={
              isMuted
                ? 'Sound Effects MUTED — Click to Turn ON'
                : 'Sound Effects ACTIVE — Click to Mute'
            }
            aria-label="Toggle Sound Effects"
          >
            <div
              className={`sfx-equalizer-bars ${
                isMuted ? 'sfx-muted-bars' : ''
              }`}
            >
              <span className="sfx-bar" />
              <span className="sfx-bar" />
              <span className="sfx-bar" />
              <span className="sfx-bar" />
            </div>
            <span className="sfx-btn-text">
              {isMuted ? t.nav.sfxOff : t.nav.sfx}
            </span>
          </button>

          {/* CV / Resume Button */}
          <button
            className="nav-cv-btn"
            onClick={() => {
              playClick();
              navigate('/cv');
            }}
            onMouseEnter={() => playHover(2800)}
            title="Open Interactive CV & PDF Download"
          >
            <HiDownload className="btn-icon" />
            <span>{t.nav.cv}</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            className="mobile-toggle-btn"
            onClick={() => {
              playClick();
              setMenuOpen(!menuOpen);
            }}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <HiX size={22} /> : <HiMenuAlt3 size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-nav-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            <div className="mobile-links-container">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.to}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Link
                    to={link.to}
                    smooth={true}
                    duration={600}
                    offset={-70}
                    className={`mobile-nav-link ${
                      active === link.to ? 'active' : ''
                    }`}
                    onClick={() => handleNavClick(link.to)}
                    onMouseEnter={() => playHover(2400)}
                  >
                    <div className="mobile-link-left">
                      <span className="mobile-num">{link.num}</span>
                      <span className="mobile-label">{link.label}</span>
                    </div>
                    <span className="mobile-arrow">→</span>
                  </Link>
                </motion.div>
              ))}

              <div className="mobile-cta-group">
                <div className="mobile-top-toggles-row">
                  <ThemeToggle3D />
                  <button
                    className="mobile-lang-btn"
                    onClick={toggleLanguage}
                  >
                    <HiTranslate />
                    <span>
                      {lang === 'km'
                        ? '🇰🇭 ភាសាខ្មែរ (Active)'
                        : lang === 'zh'
                        ? '🇨🇳 简体中文 (Active)'
                        : '🇺🇸 English (Active)'}
                    </span>
                  </button>
                </div>

                <button
                  className="mobile-sfx-toggle"
                  onClick={() => toggleSound()}
                >
                  {isMuted ? (
                    <HiVolumeOff size={18} />
                  ) : (
                    <HiVolumeUp size={18} />
                  )}
                  <span>
                    {isMuted
                      ? t.nav.sfxOff
                      : t.nav.sfx}
                  </span>
                </button>

                <button
                  className="mobile-cv-btn"
                  onClick={() => {
                    playClick();
                    setMenuOpen(false);
                    navigate('/cv');
                  }}
                >
                  <HiDownload size={18} />
                  <span>{t.nav.cv}</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;

