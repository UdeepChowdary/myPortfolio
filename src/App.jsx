import React, { useState, Suspense, useCallback } from 'react';
import { motion, AnimatePresence, MotionConfig, useReducedMotion } from 'framer-motion';
import { Routes, Route } from 'react-router-dom';
import { ReactLenis } from 'lenis/react';

import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import BackToTop from './components/BackToTop';
import NotFound from './components/NotFound';
import Home from './pages/Home';

const TacticalScene3D = React.lazy(() => import('./components/TacticalScene3D'));
const Terminal = React.lazy(() => import('./components/Terminal'));

const wasPreloaderShown = () => {
  try {
    return sessionStorage.getItem('preloaderShown') === '1';
  } catch {
    return true;
  }
};

function App() {
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  // The intro plays once per session instead of on every navigation/refresh.
  const [isLoading, setIsLoading] = useState(() => !wasPreloaderShown());
  const prefersReducedMotion = useReducedMotion();

  const openTerminal = useCallback(() => setIsTerminalOpen(true), []);
  const closeTerminal = useCallback(() => setIsTerminalOpen(false), []);

  const finishLoading = useCallback(() => {
    try {
      sessionStorage.setItem('preloaderShown', '1');
    } catch {
      // Ignore storage failures — the loader still completes.
    }
    setIsLoading(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis
        root
        options={{
          lerp: 0.08,          // smoothness — lower = silkier, 0.08 is cinematic
          duration: 1.4,       // scroll animation duration in seconds
          smoothWheel: !prefersReducedMotion,
          wheelMultiplier: 0.9,// slightly reduce wheel speed for more control
          touchMultiplier: 1.5,// natural touch feel
          infinite: false,
        }}
      >
        <AnimatePresence mode="wait">
          {isLoading ? (
            <Preloader key="preloader" onComplete={finishLoading} />
          ) : (
            <motion.div
              key="app-content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="app"
            >
              <a href="#main" className="skip-link">Skip to content</a>

              {/* Abstract background grid overlay + lazy 3D Tactical CAD Scene */}
              <div className="global-bg-texture"></div>
              <Suspense fallback={null}>
                <TacticalScene3D />
              </Suspense>

              <Navbar />
              <main id="main" style={{ position: 'relative', zIndex: 1 }}>
                <Routes>
                  <Route path="/" element={<Home onTerminalClick={openTerminal} />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
              <Suspense fallback={null}>
                <Terminal
                  isOpen={isTerminalOpen}
                  onClose={closeTerminal}
                  onOpen={openTerminal}
                />
              </Suspense>
              <BackToTop />
            </motion.div>
          )}
        </AnimatePresence>
      </ReactLenis>
    </MotionConfig>
  );
}

export default App;
