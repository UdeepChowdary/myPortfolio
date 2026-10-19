import React, { useState, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Routes, Route } from 'react-router-dom';
import { ReactLenis } from 'lenis/react';

import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import BackToTop from './components/BackToTop';
import NotFound from './components/NotFound';
import Home from './pages/Home';
import NeuralXRay from './components/NeuralXRay';

const Terminal = React.lazy(() => import('./components/Terminal'));

function App() {
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.08,          // smoothness — lower = silkier, 0.08 is cinematic
        duration: 1.4,       // scroll animation duration in seconds
        smoothWheel: true,   // smooth mouse wheel
        wheelMultiplier: 0.9,// slightly reduce wheel speed for more control
        touchMultiplier: 1.5,// natural touch feel
        infinite: false,
      }}
    >
      <AnimatePresence mode="wait">
        {isLoading ? (
          <Preloader key="preloader" onComplete={() => setIsLoading(false)} />
        ) : (
          <motion.div
            key="app-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="app"
          >
            {/* Abstract background grid overlay */}
            <div className="global-bg-texture"></div>
            <NeuralXRay />

            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<Home onTerminalClick={() => setIsTerminalOpen(true)} />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Suspense fallback={null}>
              <Terminal 
                isOpen={isTerminalOpen} 
                onClose={() => setIsTerminalOpen(false)} 
                onOpen={() => setIsTerminalOpen(true)} 
              />
            </Suspense>
            <BackToTop />
          </motion.div>
        )}
      </AnimatePresence>
    </ReactLenis>
  );
}

export default App;
