import React, { useEffect, useRef, useState } from 'react';
import './NeuralXRay.css';

const NeuralXRay = () => {
  const [position, setPosition] = useState({ x: -1000, y: -1000 });
  const canvasRef = useRef(null);

  // Track mouse movement
  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Matrix Rain / Data Stream Canvas Effect
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    window.addEventListener('resize', resize);
    resize();

    // Characters for the data stream (binary + some tech symbols)
    const chars = '010101010189AEXZ<>[]{}#*+='
      .split('');
    const fontSize = 16;
    const columns = Math.ceil(canvas.width / fontSize);
    const drops = [];
    
    for (let x = 0; x < columns; x++) {
      drops[x] = Math.random() * canvas.height;
    }

    let lastTime = 0;
    const fps = 30; // Limit FPS for a slightly retro feel and better performance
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
        
        // Randomly make some characters the primary text color for depth
        if (Math.random() > 0.95) {
          ctx.fillStyle = textColor; 
        } else {
          ctx.fillStyle = redColor;
        }

        ctx.fillText(text, i * fontSize + (fontSize/2), drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.95) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    animationFrameId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div 
      className="neural-xray-container"
      style={{
        '--x': `${position.x}px`,
        '--y': `${position.y}px`
      }}
    >
      <canvas ref={canvasRef} className="neural-xray-canvas" />
    </div>
  );
};

export default NeuralXRay;
