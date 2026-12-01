import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import './Preloader.css';

const Preloader = ({ onComplete }) => {
    const [counter, setCounter] = useState(0);

    useEffect(() => {
        // Short, cinematic counter. Caps at ~700ms so it can't delay first paint.
        let count = 0;
        let completeTimer;
        const interval = setInterval(() => {
            count += Math.floor(Math.random() * 7) + 5;

            if (count >= 100) {
                setCounter(100);
                clearInterval(interval);
                completeTimer = setTimeout(onComplete, 180);
            } else {
                setCounter(count);
            }
        }, 24);

        return () => {
            clearInterval(interval);
            clearTimeout(completeTimer);
        };
    }, [onComplete]);

    return (
        <motion.div 
            className="preloader-container"
            initial={{ y: 0 }}
            exit={{ 
                y: '-100vh', 
                transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2 } 
            }}
        >
            <div className="preloader-content">
                <div className="preloader-logs">
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        [SYS.BOOT] INITIALIZING NEURAL KERNEL...
                    </motion.div>
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: counter > 40 ? 1 : 0 }}
                    >
                        [MOD.LOAD] ALLOCATING MEMORY...
                    </motion.div>
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: counter > 80 ? 1 : 0 }}
                    >
                        [NET.SYNC] ESTABLISHING HANDSHAKE...
                    </motion.div>
                </div>
                
                <div className="preloader-counter">
                    <span className="counter-number">{counter.toString().padStart(3, '0')}</span>
                    <span className="counter-percent">%</span>
                </div>

                <div className="preloader-progress-container">
                    <div 
                        className="preloader-progress-bar" 
                        style={{ width: `${counter}%` }}
                    ></div>
                </div>
            </div>
            
            {/* Cinematic corners */}
            <div className="pl-corner tl"></div>
            <div className="pl-corner tr"></div>
            <div className="pl-corner bl"></div>
            <div className="pl-corner br"></div>
        </motion.div>
    );
};

export default Preloader;
