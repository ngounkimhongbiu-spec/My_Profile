import { HashRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import { SoundProvider } from './context/SoundContext';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import SmoothScroll from './components/SmoothScroll/SmoothScroll';
import ScrollProgress from './components/ScrollProgress/ScrollProgress';
import ConstellationBackground from './components/ConstellationBackground/ConstellationBackground';
import Cursor from './components/Cursor/Cursor';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import CV from './components/CV/CV';
import AiChat from './components/AiChat/AiChat';

function Portfolio() {
  return (
    <SmoothScroll>
      <div className="app">
        <ScrollProgress />
        <ConstellationBackground />
        <Cursor />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
        <AiChat />
      </div>
    </SmoothScroll>
  );
}

function App() {
  return (
    <SoundProvider>
      <ThemeProvider>
        <LanguageProvider>
          <HashRouter>
            <Routes>
              <Route path="/" element={<Portfolio />} />
              <Route path="/cv" element={<CV />} />
            </Routes>
          </HashRouter>
        </LanguageProvider>
      </ThemeProvider>
    </SoundProvider>
  );
}

export default App;

