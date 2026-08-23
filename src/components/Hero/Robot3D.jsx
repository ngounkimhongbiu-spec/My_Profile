import { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { HiSparkles, HiRefresh } from 'react-icons/hi';
import { useSound } from '../../context/SoundContext';
import { useLanguage } from '../../context/LanguageContext';
import robotImg from '../../assets/robot-transparent.png';
import './Robot3D.css';

const Robot3D = () => {
  const containerRef = useRef(null);
  const { playClick, playWhoosh, playSuccess, playHover } = useSound();
  const { isKhmer, isChinese, lang } = useLanguage();

  const getInitialHud = () => {
    if (lang === 'km') return 'ប្រព័ន្ធរ៉ូបូត // កំពុងដំណើរការ';
    if (lang === 'zh') return '机器人系统 // 运行中 (UNIT-07 ONLINE)';
    return 'UNIT-07 // ONLINE';
  };

  // 3D Motion Coordinates (Normalized -0.5 to 0.5)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth Springs for Parallax & 3D Tilt
  const springRotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [16, -16]), { stiffness: 140, damping: 16 });
  const springRotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-22, 22]), { stiffness: 140, damping: 16 });
  const springTranslateX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-25, 25]), { stiffness: 120, damping: 18 });
  const springTranslateY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-18, 18]), { stiffness: 120, damping: 18 });

  // Floating Cyber Ring Rotations
  const ringRotateZ = useTransform(mouseX, [-0.5, 0.5], [-15, 15]);

  // States
  const [isScanning, setIsScanning] = useState(false);
  const [isAutoOrbit, setIsAutoOrbit] = useState(false);
  const [hudInfo, setHudInfo] = useState(getInitialHud());
  const [isHovered, setIsHovered] = useState(false);

  // Update HUD text when language changes
  useEffect(() => {
    if (!isScanning) {
      setHudInfo(getInitialHud());
    }
  }, [lang]);

  // Handle Mouse Movement across 3D Stage
  const handleMouseMove = (e) => {
    if (!containerRef.current || isAutoOrbit) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    if (!isAutoOrbit) {
      mouseX.set(0);
      mouseY.set(0);
    }
    setIsHovered(false);
  };

  // Trigger Diagnostic Laser Scan
  const handleTriggerScan = (e) => {
    e?.stopPropagation();
    if (isScanning) return;
    playWhoosh();
    setIsScanning(true);
    const scanningText =
      lang === 'km'
        ? 'កំពុងស្កេនឡាស៊ែរ...'
        : lang === 'zh'
        ? '正在进行激光全息诊断...'
        : 'DIAGNOSTIC SCAN IN PROGRESS...';
    setHudInfo(scanningText);

    setTimeout(() => {
      playSuccess();
      const stableText =
        lang === 'km'
          ? 'ស្នូល 100% // ស្ថិរភាពល្អឥតខ្ចោះ'
          : lang === 'zh'
          ? '核心 100% // 神经连接稳定'
          : 'CORE 100% // NEURAL LINK STABLE';
      setHudInfo(stableText);
      setTimeout(() => {
        setIsScanning(false);
        setHudInfo(getInitialHud());
      }, 2500);
    }, 1200);
  };

  // Toggle Auto 360° Orbit Mode
  const toggleAutoOrbit = (e) => {
    e?.stopPropagation();
    playClick();
    if (!isAutoOrbit) {
      setIsAutoOrbit(true);
      let angle = 0;
      const interval = setInterval(() => {
        angle += 0.04;
        mouseX.set(Math.sin(angle) * 0.45);
        mouseY.set(Math.cos(angle * 0.7) * 0.2);
      }, 30);
      containerRef.current._orbitInterval = interval;
    } else {
      setIsAutoOrbit(false);
      if (containerRef.current?._orbitInterval) {
        clearInterval(containerRef.current._orbitInterval);
      }
      mouseX.set(0);
      mouseY.set(0);
    }
  };

  return (
    <div
      ref={containerRef}
      className="robot-3d-stage"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => {
        setIsHovered(true);
        playHover(1800);
      }}
      onClick={handleTriggerScan}
      title={isKhmer ? "ចុចដើម្បីស្កេន ឬបង្វិល 3D" : "Click to trigger laser scan / Move mouse to rotate 3D robot"}
    >
      {/* 3D Perspective Canvas Container */}
      <motion.div
        className="robot-3d-canvas"
        style={{
          rotateX: springRotateX,
          rotateY: springRotateY,
          x: springTranslateX,
          y: springTranslateY,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* ──────────────── 1. HOLOGRAPHIC 3D PEDESTAL DISK ──────────────── */}
        <div className="robot-pedestal-3d">
          <div className="pedestal-outer-ring" />
          <div className="pedestal-grid-mesh" />
          <div className="pedestal-inner-glow" />
          <div className="pedestal-vertical-light-cone" />
        </div>

        {/* ──────────────── 2. FLOATING WAIST HALO ORBIT ──────────────── */}
        <motion.div
          className="robot-orbit-halo-wrap"
          style={{ rotateZ: ringRotateZ, transformStyle: 'preserve-3d' }}
        >
          <div className="robot-waist-orbit-ring" />
          <div className="robot-floating-particle p-1" />
          <div className="robot-floating-particle p-2" />
          <div className="robot-floating-particle p-3" />
        </motion.div>

        {/* ──────────────── 3. MAIN METALLIC ANDROID BODY ──────────────── */}
        <motion.div
          className="robot-body-layer"
          animate={
            isHovered
              ? { y: [-4, -14, -4], scale: 1.015 }
              : { y: [0, -9, 0], scale: 1 }
          }
          transition={{
            repeat: Infinity,
            duration: isHovered ? 4 : 5.5,
            ease: 'easeInOut',
          }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          <img
            src={robotImg}
            alt="3D Cybernetic Android Robot"
            className="robot-metallic-figure"
          />

          <div className="robot-lighting-specular" />

          <div className="robot-chest-arc-reactor">
            <span className="arc-core-dot" />
            <span className="arc-pulse-halo" />
          </div>

          <div className="robot-eye-sensor-glow" />

          <AnimatePresence>
            {isScanning && (
              <motion.div
                className="robot-laser-scan-bar"
                initial={{ top: '5%', opacity: 0 }}
                animate={{
                  top: ['5%', '92%', '5%'],
                  opacity: [0.8, 1, 0.8],
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.4, ease: 'easeInOut' }}
              >
                <div className="laser-beam-line" />
                <div className="laser-grid-mesh" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* ──────────────── 4. FLOATING 3D CYBER HUD RETICLES ──────────────── */}
        <div className="robot-floating-hud-layer">
          <div className="hud-badge-card top-left-hud">
            <span className="hud-dot-live" />
            <span className="hud-text-mono">{hudInfo}</span>
          </div>

          <div className="hud-badge-card bottom-right-hud">
            <HiSparkles className="hud-spark-icon" />
            <span className="hud-text-mono">
              {lang === 'km' ? 'ហ្គីរ៉ូ: 3D សកម្ម' : lang === 'zh' ? '陀螺仪: 3D 活跃' : 'GYRO: 3D ACTIVE'}
            </span>
          </div>
        </div>
      </motion.div>

      {/* ──────────────── 5. 3D INTERACTIVE CONTROL PILL ──────────────── */}
      <div className="robot-controls-pill-row">
        <button
          className={`robot-ctrl-btn ${isAutoOrbit ? 'active' : ''}`}
          onClick={toggleAutoOrbit}
          title="Toggle 360° Continuous Orbit Rotation"
        >
          <HiRefresh className={isAutoOrbit ? 'spin-anim' : ''} />
          <span>
            {isAutoOrbit
              ? lang === 'km'
                ? 'បង្វិល 360°'
                : lang === 'zh'
                ? '360° 自动旋转'
                : 'ORBITING 360°'
              : lang === 'km'
              ? '3D GYRO'
              : lang === 'zh'
              ? '3D 陀螺仪'
              : '3D GYRO TILT'}
          </span>
        </button>

        <button
          className="robot-ctrl-btn scan-btn"
          onClick={handleTriggerScan}
          disabled={isScanning}
          title="Run Holographic Laser Diagnostic"
        >
          <HiSparkles />
          <span>
            {isScanning
              ? lang === 'km'
                ? 'កំពុងស្កេន...'
                : lang === 'zh'
                ? '正在扫描...'
                : 'SCANNING...'
              : lang === 'km'
              ? 'ស្កេនរ៉ូបូត'
              : lang === 'zh'
              ? '全息扫描'
              : 'SCAN ROBOT'}
          </span>
        </button>
      </div>
    </div>
  );
};

export default Robot3D;
