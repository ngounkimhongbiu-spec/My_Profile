import { useEffect, useRef } from 'react';
import './ConstellationBackground.css';

const ConstellationBackground = () => {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener('resize', resize);

    const handleMouseMove = (e) => {
      mouseRef.current = {
        x: e.clientX,
        y: e.clientY,
      };
      document.body.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.body.style.setProperty('--mouse-y', `${e.clientY}px`);
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Generate responsive particle constellation nodes
    const particleCount = window.innerWidth < 768 ? 55 : 110;
    const width = window.innerWidth;
    const height = window.innerHeight;

    particlesRef.current = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 0.8,
      baseAlpha: Math.random() * 0.45 + 0.2,
      color: Math.random() > 0.4 ? '0, 240, 255' : '99, 102, 241',
    }));

    const draw = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      const particles = particlesRef.current;
      const mouse = mouseRef.current;

      // Update and draw particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        // Interactive mouse gravity repulsion
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          const force = (150 - dist) / 150;
          p.x -= (dx / dist) * force * 1.6;
          p.y -= (dy / dist) * force * 1.6;
        }

        const particleColor = isLight
          ? p.color === '0, 240, 255'
            ? '6, 182, 212'
            : '99, 102, 241'
          : p.color;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${particleColor}, ${isLight ? p.baseAlpha * 1.2 : p.baseAlpha})`;
        ctx.shadowColor = `rgba(${particleColor}, ${isLight ? 0.4 : 0.8})`;
        ctx.shadowBlur = isLight ? 4 : 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Connections between nearby particles
      const maxDist = 135;
      const lineBaseColor = isLight ? '99, 102, 241' : '0, 240, 255';
      const lineAlpha = isLight ? 0.18 : 0.13;
      const mouseLineAlpha = isLight ? 0.35 : 0.25;

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDist) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${lineBaseColor}, ${lineAlpha * (1 - dist / maxDist)})`;
            ctx.lineWidth = 0.65;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }

        // Connection to mouse cursor
        const mdx = particles[i].x - mouse.x;
        const mdy = particles[i].y - mouse.y;
        const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mDist < 170) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(${lineBaseColor}, ${mouseLineAlpha * (1 - mDist / 170)})`;
          ctx.lineWidth = 0.85;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="global-constellation-wrapper" aria-hidden="true">
      <div className="global-mouse-spotlight" />
      <canvas ref={canvasRef} className="global-constellation-canvas" />

      {/* Deep Cyber Ambient Glow Orbs */}
      <div className="global-ambient-orb orb-top-cyan" />
      <div className="global-ambient-orb orb-mid-indigo" />
      <div className="global-ambient-orb orb-bot-purple" />
      <div className="global-cyber-grid-overlay" />
    </div>
  );
};

export default ConstellationBackground;
