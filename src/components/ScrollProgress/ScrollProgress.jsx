import { motion, useScroll, useSpring } from 'framer-motion';
import './ScrollProgress.css';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <div className="scroll-progress-container" aria-hidden="true">
      <motion.div className="scroll-progress-bar" style={{ scaleX }} />
      <motion.div className="scroll-progress-glow-head" style={{ scaleX }} />
    </div>
  );
};

export default ScrollProgress;
