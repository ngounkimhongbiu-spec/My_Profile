import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiMicrophone, HiVolumeUp, HiVolumeOff, HiPaperAirplane, HiSparkles } from 'react-icons/hi';
import { RiRobot2Fill } from 'react-icons/ri';
import './AiChat.css';

/* ─────────────────────────────────────────
   KNOWLEDGE BASE — all about KimHong
───────────────────────────────────────── */
const KB = {
  greet: `Hey 👋 I'm KimHong's AI Assistant! Ask me anything about KimHong — his projects, skills, education, or how to contact him. You can also use the quick questions below!`,

  who: `I'm Ngoun KimHong 😊 — a passionate Software Engineering student in Year 3, Semester 1 at BELTEI International University in Phnom Penh, Cambodia. I started coding in 2024 and I've been building real, working products ever since. I love turning ideas into clean, functional software!`,

  projects: `I've built some really cool projects! 🚀\n\n☕ Starbucks Coffee POS System — a full POS with dashboard, product menu, cart, receipts, and role-based login for Admin & Cashier.\n\n🍕 Pizza Pasta Corner POS — a restaurant POS with table orders, category tabs, discounts, receipt printing, and sales analytics.\n\n🛒 iPhone Store E-Commerce — a full online store with product catalog, shopping cart, admin panel, and order management.\n\n🏫 E-Attendance School System — a C# WinForms app for tracking student attendance with reports and analytics.\n\n💼 This Portfolio — built with React, Framer Motion, and GSAP!`,

  skills: `Here are my top skills 🛠️\n\nProgramming: Java (85%), Python (80%), C# (75%), C++ (70%), JavaScript (70%)\n\nWeb & Frameworks: HTML5 (90%), CSS3 (85%), React.js (65%), Spring (60%), Laravel, PHP\n\nDatabases: MySQL (70%), Oracle (65%), SQL Server, phpMyAdmin\n\nTools: Git (80%), Figma (60%), REST APIs, KHQR Payment\n\nI'm a fast learner and always picking up new technologies! 💡`,

  education: `🎓 I'm studying Bachelor of Software Engineering at BELTEI International University in Phnom Penh, Cambodia. Currently in Year 3, Semester 1 (started 2022). I'm building real production-style projects alongside my studies — from POS systems to e-commerce platforms and automation bots!`,

  contact: `You can reach me through:\n\n📧 Primary: ngounkimhong.biu@gmail.com\n📧 Secondary: smilemrrhong@gmail.com\n📱 Phone / Telegram: +855 77 934 356\n📍 Location: Chaom Chau 2, Phnom Penh, Cambodia\n\nI'm open to internships, freelance projects, and collaborations. Don't hesitate to reach out! 🤝`,

  stack: `My tech stack covers the full picture 🧱\n\nFrontend: React.js, HTML5, CSS3, JavaScript, PHP, Laravel\n\nBackend: Python, Node.js, Java, C#, Spring Boot\n\nDatabases: MySQL, Oracle, SQL Server, phpMyAdmin\n\nDesktop: Java JavaFX, C# WinForms\n\nPayments: KHQR, QR Code integration\n\nTools: Git, Figma, REST APIs`,

  personal: `Here's a bit about me personally 🙂\n\nFull Name: Ngoun KimHong\nDate of Birth: December 24, 2002\nPlace of Birth: Chaom Chau 2, Phnom Penh\nNationality: Cambodian 🇰🇭\nLanguages: Khmer (Native), English (Good)\nLocation: Chaom Chau 2, Phnom Penh\n\nI'm a motivated, self-taught developer who enjoys solving real problems with clean code!`,

  available: `Yes! I'm currently available for 💼\n\n• Internship opportunities\n• Junior Developer roles\n• Freelance projects\n• Open-source collaboration\n\nI'm eager to gain industry experience and grow as a developer. Feel free to contact me at ngounkimhong.biu@gmail.com or on Telegram at +855 77 934 356!`,

  university: `I study at BELTEI International University 🏛️ — one of the leading universities in Phnom Penh, Cambodia. I'm pursuing a Bachelor of Software Engineering and currently in Year 3, Semester 1. The university has given me a strong foundation in computer science and software development principles.`,

  language: `I speak two languages 🌐\n\nKhmer — Native language (100%)\nEnglish — Good working level (80%)\n\nI can communicate effectively with international teams and clients in English!`,

  default: `Hmm, I'm not sure about that one! 🤔 Try asking me about KimHong's projects, skills, education, tech stack, contact info, or availability. You can also use the quick question buttons below!`,
};

/* ─────────────────────────────────────────
   QUICK QUESTIONS
───────────────────────────────────────── */
const QUICK_QS = [
  { label: 'Who are you?',           key: 'who' },
  { label: 'What projects did you build?', key: 'projects' },
  { label: "What's your tech stack?", key: 'stack' },
  { label: 'What are your skills?',  key: 'skills' },
  { label: 'Where do you study?',    key: 'education' },
  { label: 'How can I contact you?', key: 'contact' },
  { label: 'Are you available?',     key: 'available' },
  { label: 'Tell me about yourself', key: 'personal' },
];

/* ─────────────────────────────────────────
   SMART MATCH — find best answer
───────────────────────────────────────── */
function getAnswer(input) {
  const t = input.toLowerCase();
  if (/who|name|yourself|kimhong|about you/.test(t)) return KB.who;
  if (/project|built|build|make|created|pos|coffee|pizza|ecommerce|attendance|portfolio/.test(t)) return KB.projects;
  if (/stack|technology|tech|framework|use|tools/.test(t)) return KB.stack;
  if (/skill|know|language|programming|java|python|react|css|html|mysql/.test(t)) return KB.skills;
  if (/study|university|school|education|degree|beltei|year/.test(t)) return KB.education;
  if (/contact|email|phone|telegram|reach|hire/.test(t)) return KB.contact;
  if (/available|intern|job|work|opportunit|freelance/.test(t)) return KB.available;
  if (/personal|birthday|born|nationality|age|khmer|location|address/.test(t)) return KB.personal;
  if (/speak|english|language|khmer/.test(t)) return KB.language;
  return KB.default;
}

/* ─────────────────────────────────────────
   SPEECH SYNTHESIS
───────────────────────────────────────── */
function speak(text, onEnd) {
  window.speechSynthesis.cancel();
  const clean = text.replace(/[🚀☕🍕🛒🏫💼🎓🛠️🧱🙂🌐🤔🤝🇰🇭💡👋😊📧📱📍•\n]/g, ' ').replace(/\s+/g, ' ');
  const utter = new SpeechSynthesisUtterance(clean);
  utter.rate = 0.95;
  utter.pitch = 1.05;
  utter.volume = 1;
  // prefer a natural English voice
  const voices = window.speechSynthesis.getVoices();
  const preferred = voices.find(v => /Google US English|Samantha|Alex|Daniel/.test(v.name))
    || voices.find(v => v.lang === 'en-US')
    || voices[0];
  if (preferred) utter.voice = preferred;
  if (onEnd) utter.onend = onEnd;
  window.speechSynthesis.speak(utter);
}

/* ─────────────────────────────────────────
   TYPING ANIMATION HOOK
───────────────────────────────────────── */
function useTyping(text, speed = 18) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);
  useEffect(() => {
    setDisplayed('');
    setDone(false);
    if (!text) return;
    let i = 0;
    const id = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) { clearInterval(id); setDone(true); }
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return { displayed, done };
}

/* ─────────────────────────────────────────
   TYPING MESSAGE COMPONENT
───────────────────────────────────────── */
function BotMessage({ text, isSpeaking }) {
  const { displayed } = useTyping(text, 16);
  return (
    <div className="chat-msg bot">
      <div className="chat-avatar bot-avatar">
        <RiRobot2Fill />
        {isSpeaking && <span className="speaking-ring" />}
      </div>
      <div className="chat-bubble bot-bubble">
        {displayed.split('\n').map((line, i) => (
          <span key={i}>{line}{i < displayed.split('\n').length - 1 && <br />}</span>
        ))}
        {!displayed && <span className="typing-dots"><span /><span /><span /></span>}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────── */
const AiChat = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: 'bot', text: KB.greet, id: 0 }]);
  const [input, setInput] = useState('');
  const [muted, setMuted] = useState(false);
  const [speakingId, setSpeakingId] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef(null);
  const inputRef = useRef(null);
  const msgId = useRef(1);

  // Scroll to bottom on new messages
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Focus input when opened
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 300);
  }, [open]);

  // Load voices
  useEffect(() => {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
  }, []);

  const sendMessage = useCallback((text) => {
    if (!text.trim()) return;
    const userMsg = { role: 'user', text: text.trim(), id: msgId.current++ };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const answer = getAnswer(text);
      const botId = msgId.current++;
      setIsTyping(false);
      setMessages(prev => [...prev, { role: 'bot', text: answer, id: botId }]);

      if (!muted) {
        setSpeakingId(botId);
        speak(answer, () => setSpeakingId(null));
      }
    }, 700 + Math.random() * 400);
  }, [muted]);

  const handleQuick = (key) => {
    const q = QUICK_QS.find(q => q.key === key);
    if (q) sendMessage(q.label);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const toggleMute = () => {
    if (!muted) window.speechSynthesis.cancel();
    setMuted(m => !m);
  };

  const clearChat = () => {
    window.speechSynthesis.cancel();
    setMessages([{ role: 'bot', text: KB.greet, id: msgId.current++ }]);
    setSpeakingId(null);
  };

  return (
    <>
      {/* ── Floating Button ── */}
      <motion.button
        className="ai-fab"
        onClick={() => setOpen(o => !o)}
        aria-label="Open AI Assistant"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
        animate={open ? {} : {
          boxShadow: ['0 0 0 0 rgba(124,58,237,0.5)', '0 0 0 14px rgba(124,58,237,0)', '0 0 0 0 rgba(124,58,237,0)'],
        }}
        transition={{ repeat: Infinity, duration: 2.5 }}
      >
        <AnimatePresence mode="wait">
          {open
            ? <motion.span key="x"  initial={{rotate:-90,opacity:0}} animate={{rotate:0,opacity:1}} exit={{rotate:90,opacity:0}} transition={{duration:0.2}}><HiX /></motion.span>
            : <motion.span key="ai" initial={{rotate:90,opacity:0}}  animate={{rotate:0,opacity:1}} exit={{rotate:-90,opacity:0}} transition={{duration:0.2}}><RiRobot2Fill /></motion.span>
          }
        </AnimatePresence>
        {!open && <span className="ai-fab-badge">AI</span>}
      </motion.button>

      {/* ── Chat Panel ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="ai-panel"
            initial={{ opacity: 0, scale: 0.85, y: 40, originX: 1, originY: 1 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 40 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {/* Header */}
            <div className="ai-header">
              <div className="ai-header-left">
                <div className="ai-avatar">
                  <RiRobot2Fill />
                  <span className="ai-online-dot" />
                </div>
                <div>
                  <p className="ai-header-name">KimHong&apos;s AI</p>
                  <p className="ai-header-status">
                    <span className="ai-status-dot" />
                    Always online
                  </p>
                </div>
              </div>
              <div className="ai-header-actions">
                <button onClick={toggleMute} className="ai-icon-btn" title={muted ? 'Unmute' : 'Mute'}>
                  {muted ? <HiVolumeOff /> : <HiVolumeUp />}
                </button>
                <button onClick={clearChat} className="ai-icon-btn" title="Clear chat">
                  <HiSparkles />
                </button>
                <button onClick={() => setOpen(false)} className="ai-icon-btn" title="Close">
                  <HiX />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="ai-messages">
              <AnimatePresence initial={false}>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {msg.role === 'bot'
                      ? <BotMessage text={msg.text} isSpeaking={speakingId === msg.id} />
                      : (
                        <div className="chat-msg user">
                          <div className="chat-bubble user-bubble">{msg.text}</div>
                        </div>
                      )
                    }
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Typing indicator */}
              {isTyping && (
                <motion.div className="chat-msg bot" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <div className="chat-avatar bot-avatar"><RiRobot2Fill /></div>
                  <div className="chat-bubble bot-bubble">
                    <span className="typing-dots"><span /><span /><span /></span>
                  </div>
                </motion.div>
              )}
              <div ref={endRef} />
            </div>

            {/* Quick Questions */}
            <div className="ai-quick">
              {QUICK_QS.map((q) => (
                <button key={q.key} className="ai-quick-btn" onClick={() => handleQuick(q.key)}>
                  {q.label}
                </button>
              ))}
            </div>

            {/* Input */}
            <form className="ai-input-row" onSubmit={handleSubmit}>
              <input
                ref={inputRef}
                className="ai-input"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Ask me anything..."
                autoComplete="off"
              />
              <motion.button
                type="submit"
                className="ai-send-btn"
                disabled={!input.trim()}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <HiPaperAirplane />
              </motion.button>
            </form>

            <p className="ai-footer-note">
              🔊 AI speaks answers aloud · {muted ? 'Muted' : 'Sound On'}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AiChat;
