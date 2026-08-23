import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FaLinkedin, FaTelegram, FaGithub } from 'react-icons/fa';
import { HiArrowUp, HiClock, HiLocationMarker } from 'react-icons/hi';
import { useSound } from '../../context/SoundContext';
import { useLanguage } from '../../context/LanguageContext';
import './Footer.css';

const Footer = () => {
  const [time, setTime] = useState('');
  const year = new Date().getFullYear();
  const { playHover, playClick, playWhoosh } = useSound();
  const { t, isKhmer, isChinese, lang } = useLanguage();

  useEffect(() => {
    const updateTime = () => {
      const options = {
        timeZone: 'Asia/Phnom_Penh',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setTime(new Intl.DateTimeFormat('en-US', options).format(new Date()));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollToTop = () => {
    playClick();
    playWhoosh();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="cyber-editorial-footer">
      <div className="footer-glow-divider" />

      <div className="container footer-container">
        <div className="footer-top-grid">
          {/* Brand Info in Editorial Serif */}
          <div className="footer-brand-col">
            <div className="footer-brand-header">
              <span className="footer-brand-serif">{t.nav.brand}</span>
              <span className="footer-status-badge">
                <span className="live-pulse-dot" />
                <span>{t.nav.available}</span>
              </span>
            </div>

            <p className="footer-bio-summary">
              {t.footer.bio}
            </p>

            {/* Live Phnom Penh Clock */}
            <div className="footer-live-clock">
              <HiClock className="clock-icon" />
              <span>{t.footer.clockLabel}</span>
              <strong className="clock-time">{time || '12:00:00 PM'}</strong>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="footer-links-col">
            <h4 className="footer-col-heading">{t.footer.navHeading}</h4>
            <ul className="footer-menu-list">
              {[
                {
                  num: '01',
                  label: lang === 'km' ? 'ទំព័រដើម' : lang === 'zh' ? '主页' : 'Home',
                  to: 'hero',
                },
                { num: '02', label: t.nav.about, to: 'about' },
                { num: '03', label: t.nav.skills, to: 'skills' },
                { num: '04', label: t.nav.work, to: 'projects' },
                { num: '05', label: t.nav.contact, to: 'contact' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    smooth
                    duration={600}
                    offset={-80}
                    className="footer-menu-link"
                    onClick={() => {
                      playClick();
                      playWhoosh();
                    }}
                    onMouseEnter={() => playHover(2400)}
                  >
                    <span className="footer-num">{item.num}</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Technical Stack */}
          <div className="footer-links-col">
            <h4 className="footer-col-heading">{t.footer.stackHeading}</h4>
            <ul className="footer-menu-list">
              <li><span className="tech-item">Payment APIs & KHQR</span></li>
              <li><span className="tech-item">Telegram Automation Bots</span></li>
              <li><span className="tech-item">C# · .NET 8 WinForms</span></li>
              <li><span className="tech-item">Java · JavaFX POS</span></li>
              <li><span className="tech-item">Oracle & MySQL DBMS</span></li>
              <li><span className="tech-item">React 19 & REST APIs</span></li>
            </ul>
          </div>

          {/* Connect Channels */}
          <div className="footer-links-col">
            <h4 className="footer-col-heading">{t.footer.connectHeading}</h4>
            <div className="footer-social-buttons">
              {[
                {
                  icon: <FaLinkedin />,
                  label: 'LinkedIn',
                  href: 'https://www.linkedin.com/public-profile/settings/?trk=d_flagship3_profile_self_view_public_profile',
                },
                {
                  icon: <FaTelegram />,
                  label: 'Telegram',
                  href: 'https://t.me/+85577934356',
                },
                {
                  icon: <FaGithub />,
                  label: 'GitHub',
                  href: 'https://github.com/kimhong123',
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-social-link"
                  aria-label={s.label}
                  onClick={() => playClick()}
                  onMouseEnter={() => playHover(2800)}
                >
                  {s.icon}
                  <span>{s.label}</span>
                </a>
              ))}
            </div>
            <div className="footer-location-line">
              <HiLocationMarker className="loc-marker" />
              <span>{t.hero.location}</span>
            </div>
          </div>
        </div>

        {/* Bottom Metadata Bar */}
        <div className="footer-bottom-row">
          <p className="footer-copyright-text">
            © {year}{' '}
            <strong className="font-serif">
              {lang === 'km' ? 'ងួន គីមហុង' : lang === 'zh' ? '阮金洪 (Ngoun KimHong)' : 'Ngoun KimHong'}
            </strong>{' '}
            • {t.footer.copyright}
          </p>

          <button
            className="footer-scroll-top-btn"
            onClick={scrollToTop}
            onMouseEnter={() => playHover(2600)}
            aria-label="Back to top"
          >
            <span>{t.footer.backToTop}</span>
            <HiArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
