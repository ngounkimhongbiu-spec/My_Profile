import { motion } from 'framer-motion';
import { HiSun, HiMoon } from 'react-icons/hi';
import { useTheme } from '../../context/ThemeContext';
import { useSound } from '../../context/SoundContext';
import './ThemeToggle3D.css';

const ThemeToggle3D = () => {
  const { theme, toggleTheme, isDark } = useTheme();
  const { playHover } = useSound();

  return (
    <motion.button
      className={`theme-toggle-3d ${isDark ? 'is-dark' : 'is-light'}`}
      onClick={toggleTheme}
      onMouseEnter={() => playHover(3000)}
      title={isDark ? 'Switch to 3D Light Mode (ពន្លឺ)' : 'Switch to 3D Dark Cyber Mode (ងងឹត)'}
      aria-label="Toggle 3D Theme Mode"
      whileHover={{ scale: 1.06, y: -2 }}
      whileTap={{ scale: 0.94 }}
    >
      {/* 3D Recessed Track Grooves */}
      <div className="toggle-track-3d">
        <span className="track-indicator-dark">
          <HiMoon className="track-icon moon-icon" />
        </span>
        <span className="track-indicator-light">
          <HiSun className="track-icon sun-icon" />
        </span>

        {/* 3D Tactile Sliding Thumb Sphere */}
        <motion.div
          className="toggle-thumb-3d"
          layout
          transition={{ type: 'spring', stiffness: 500, damping: 28 }}
        >
          <div className="thumb-metallic-body">
            {isDark ? (
              <motion.div
                key="dark-icon"
                initial={{ rotate: -90, scale: 0.6 }}
                animate={{ rotate: 0, scale: 1 }}
                exit={{ rotate: 90, scale: 0.6 }}
                transition={{ duration: 0.25 }}
                className="thumb-active-icon dark"
              >
                <HiMoon />
              </motion.div>
            ) : (
              <motion.div
                key="light-icon"
                initial={{ rotate: 90, scale: 0.6 }}
                animate={{ rotate: 0, scale: 1 }}
                exit={{ rotate: -90, scale: 0.6 }}
                transition={{ duration: 0.25 }}
                className="thumb-active-icon light"
              >
                <HiSun />
              </motion.div>
            )}
            <div className="thumb-specular-glare" />
          </div>
        </motion.div>
      </div>

      {/* Outer 3D Neon Edge Ring */}
      <div className="toggle-outer-3d-rim" />
    </motion.button>
  );
};

export default ThemeToggle3D;
