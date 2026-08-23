import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  HiMail,
  HiLocationMarker,
  HiPhone,
  HiClipboardCopy,
  HiCheck,
  HiPaperAirplane,
  HiSparkles,
} from 'react-icons/hi';
import { FaLinkedin, FaTelegram, FaGithub } from 'react-icons/fa';
import { useSound } from '../../context/SoundContext';
import { useLanguage } from '../../context/LanguageContext';
import './Contact.css';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);
  const { playSuccess, playClick, playHover } = useSound();
  const { t, isKhmer, isChinese, lang } = useLanguage();

  const contactChannels = [
    {
      icon: <HiMail />,
      title:
        lang === 'km'
          ? 'អ៊ីមែលផ្លូវការសាកលវិទ្យាល័យ'
          : lang === 'zh'
          ? '大学官方学术邮箱'
          : 'Primary Academic Email',
      value: 'ngounkimhong.biu@gmail.com',
      actionText: lang === 'km' ? 'ផ្ញើអ៊ីមែល' : lang === 'zh' ? '发送邮件' : 'Send Email',
      href: 'mailto:ngounkimhong.biu@gmail.com',
      color: '#818CF8',
      glow: 'rgba(99, 102, 241, 0.2)',
    },
    {
      icon: <HiMail />,
      title:
        lang === 'km'
          ? 'អ៊ីមែលផ្ទាល់ខ្លួន'
          : lang === 'zh'
          ? '个人备用邮箱'
          : 'Personal Secondary Email',
      value: 'smilemrrhong@gmail.com',
      actionText: lang === 'km' ? 'ផ្ញើអ៊ីមែល' : lang === 'zh' ? '发送邮件' : 'Send Email',
      href: 'mailto:smilemrrhong@gmail.com',
      color: '#06B6D4',
      glow: 'rgba(6, 182, 212, 0.2)',
    },
    {
      icon: <HiPhone />,
      title:
        lang === 'km'
          ? 'ទូរស័ព្ទ & Telegram'
          : lang === 'zh'
          ? '电话与 Telegram 直连'
          : 'Telegram & Direct Phone',
      value: '+855 77 934 356',
      actionText: 'Telegram',
      href: 'https://t.me/+85577934356',
      color: '#22C55E',
      glow: 'rgba(34, 197, 94, 0.2)',
    },
    {
      icon: <HiLocationMarker />,
      title:
        lang === 'km'
          ? 'ទីលំនៅ & ទីតាំងធ្វើការ'
          : lang === 'zh'
          ? '居住与工作地点'
          : 'Residence & Office',
      value:
        lang === 'km'
          ? 'ចោមចៅ២, រាជធានីភ្នំពេញ, កម្ពុជា 🇰🇭'
          : lang === 'zh'
          ? '柬埔寨金边市 Chaom Chau 2 🇰🇭'
          : 'Chaom Chau 2, Phnom Penh, Cambodia 🇰🇭',
      actionText: lang === 'km' ? 'មើលផែនទី' : lang === 'zh' ? '查看地图' : 'View on Maps',
      href: 'https://maps.app.goo.gl/MveiBhbbZtsQB8gS9',
      color: '#F59E0B',
      glow: 'rgba(245, 158, 11, 0.2)',
    },
  ];

  const handleCopy = (text, key, e) => {
    e.preventDefault();
    e.stopPropagation();
    playClick();
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    playClick();
    setSending(true);
    // Simulate real send
    await new Promise((r) => setTimeout(r, 1200));
    setSending(false);
    setSent(true);
    playSuccess();
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSent(false), 5000);
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] } },
  };

  return (
    <section id="contact" className="contact-section" ref={ref}>
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="tag-mono-cyber">{t.contact.tag}</span>
          <h2 className="section-title">
            {lang === 'km' ? (
              <>ទំនាក់ទំនង & <span className="font-serif-italic">កិច្ចសហការ</span></>
            ) : lang === 'zh' ? (
              <>联系沟通与 <span className="font-serif-italic">项目合作</span></>
            ) : (
              <>Let's <span className="font-serif-italic">Connect & Collaborate</span></>
            )}
          </h2>
          <p className="section-subtitle">// {t.contact.subtitle}</p>
        </motion.div>

        <div className="contact-main-grid">
          {/* Left Column: Direct Info Cards */}
          <motion.div
            className="contact-left-col"
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          >
            <motion.div variants={fadeUp} className="contact-intro-card">
              <div className="intro-badge">
                <span className="live-pulse-dot" />
                <span>
                  {lang === 'km' ? 'ឆ្លើយតបរហ័ស' : lang === 'zh' ? '快速即时回复' : 'Immediate Response'}
                </span>
              </div>
              <h3 className="intro-title">{t.contact.title}</h3>
              <p className="intro-p">
                {t.contact.subtitle}
              </p>
            </motion.div>

            {/* Channels List */}
            <div className="contact-cards-list">
              {contactChannels.map((item, idx) => (
                <motion.a
                  key={item.title}
                  variants={fadeUp}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-channel-card"
                  style={{ '--card-glow': item.glow }}
                >
                  <div className="channel-icon-avatar" style={{ color: item.color, background: `${item.color}18` }}>
                    {item.icon}
                  </div>
                  <div className="channel-info-block">
                    <span className="channel-label">{item.title}</span>
                    <span className="channel-value">{item.value}</span>
                  </div>

                  <button
                    className="channel-copy-btn"
                    onClick={(e) => handleCopy(item.value, idx, e)}
                    title={t.contact.copySuccess}
                  >
                    {copiedKey === idx ? <HiCheck className="check-icon" /> : <HiClipboardCopy />}
                  </button>
                </motion.a>
              ))}
            </div>

            {/* Social Connect Strip */}
            <motion.div variants={fadeUp} className="contact-socials-strip">
              <span className="socials-lead-text">
                {lang === 'km' ? 'បណ្តាញសង្គមផ្ទាល់:' : lang === 'zh' ? '个人社交与代码主页:' : 'Direct Profiles:'}
              </span>
              <div className="socials-btns-row">
                <a
                  href="https://www.linkedin.com/public-profile/settings/?trk=d_flagship3_profile_self_view_public_profile"
                  target="_blank"
                  rel="noreferrer"
                  className="social-pill-btn linkedin"
                >
                  <FaLinkedin />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://t.me/+85577934356"
                  target="_blank"
                  rel="noreferrer"
                  className="social-pill-btn telegram"
                >
                  <FaTelegram />
                  <span>Telegram</span>
                </a>
                <a
                  href="https://github.com/kimhong123"
                  target="_blank"
                  rel="noreferrer"
                  className="social-pill-btn github"
                >
                  <FaGithub />
                  <span>GitHub</span>
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Contact Message Form */}
          <motion.div
            className="contact-right-col"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="contact-form-glass-card">
              <div className="form-card-header">
                <HiSparkles className="form-sparkle" />
                <h3 className="form-heading">{t.contact.formTitle}</h3>
              </div>

              <form className="contact-input-form" onSubmit={handleSubmit}>
                <div className="form-inputs-row">
                  <div className="form-field-group">
                    <label htmlFor="contact-name">{t.contact.nameLabel}</label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      placeholder={t.contact.namePlaceholder}
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-field-group">
                    <label htmlFor="contact-email">{t.contact.emailLabel}</label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      placeholder={t.contact.emailPlaceholder}
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-field-group">
                  <label htmlFor="contact-subject">{t.contact.subjectLabel}</label>
                  <input
                    type="text"
                    id="contact-subject"
                    name="subject"
                    placeholder={t.contact.subjectPlaceholder}
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-field-group">
                  <label htmlFor="contact-message">{t.contact.msgLabel}</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="5"
                    placeholder={t.contact.msgPlaceholder}
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <motion.button
                  type="submit"
                  className="btn-primary form-submit-btn"
                  disabled={sending || sent}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <HiPaperAirplane className="send-icon" />
                  <span>
                    {sent ? t.contact.sentSuccess : sending ? t.contact.sendingBtn : t.contact.sendBtn}
                  </span>
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
