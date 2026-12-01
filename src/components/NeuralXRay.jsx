import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import './NeuralXRay.css';

const POINTER_QUERY = '(hover: hover) and (pointer: fine)';

const NeuralXRay = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  // Track the pointer by writing CSS variables directly — no React state, so
  // moving the mouse never re-renders the tree.
  useEffect(() => {
    if (prefersReducedMotion) return;
    if (!window.matchMedia(POINTER_QUERY).matches) return;

    const handleMouseMove = (event) => {
      const el = containerRef.current;
      if (!el) return;
      el.style.setProperty('--x', `${event.clientX}px`);
      el.style.setProperty('--y', `${event.clientY}px`);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [prefersReducedMotion]);

  // Matrix rain / data stream canvas effect
  useEffect(() => {
    if (prefersReducedMotion) return;
    if (!window.matchMedia(POINTER_QUERY).matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animationFrameId = null;
    let lastTime = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Characters for the data stream (binary + some tech symbols)
    const chars = '010101010189AEXZ<>[]{}#*+='.split('');
    const fontSize = 16;

    let columns = Math.ceil(canvas.width / fontSize);
    let drops = Array.from({ length: columns }, () => Math.random() * canvas.height);

    const resetColumns = () => {
      columns = Math.ceil(canvas.width / fontSize);
      drops = Array.from({ length: columns }, () => Math.random() * canvas.height);
    };
    window.addEventListener('resize', resetColumns);

    const fps = 30;
    const interval = 1000 / fps;

    const draw = (currentTime) => {
      animationFrameId = requestAnimationFrame(draw);

      const deltaTime = currentTime - lastTime;
      if (deltaTime < interval) return;
      lastTime = currentTime - (deltaTime % interval);

      const isLight = document.documentElement.getAttribute('data-theme') === 'light';

      // Semi-transparent fade to create trails (matches theme background)
      ctx.fillStyle = isLight ? 'rgba(247, 247, 244, 0.15)' : 'rgba(8, 8, 8, 0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const redColor = isLight ? '#D71920' : '#FF2B2B';
      const textColor = isLight ? '#101010' : '#F4F4F0';

      ctx.font = `500 ${fontSize}px "IBM Plex Mono", monospace`;
      ctx.textAlign = 'center';

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillStyle = Math.random() > 0.95 ? textColor : redColor;
        ctx.fillText(text, i * fontSize + (fontSize / 2), drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.95) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const start = () => {
      if (animationFrameId !== null) return;
      lastTime = 0;
      animationFrameId = requestAnimationFrame(draw);
    };
    const stop = () => {
      if (animationFrameId === null) return;
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    };
    const handleVisibility = () => (document.hidden ? stop() : start());

    start();
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      stop();
      window.removeEventListener('resize', resize);
      window.removeEventListener('resize', resetColumns);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      className="neural-xray-container"
      style={{ '--x': '-1000px', '--y': '-1000px' }}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="neural-xray-canvas" />
    </div>
  );
};

export default NeuralXRay;
