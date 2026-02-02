import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import logo from '../assets/logo.png';
import './Welcome.css';

const Welcome = ({ onComplete }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let startTime = null;
        const totalDuration = 3500; // Total time for counter

        const updateCount = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const elapsed = timestamp - startTime;
            const progress = Math.min(elapsed / totalDuration, 1);

            // Easing: easeOutExpo
            const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            setCount(Math.floor(easeProgress * 100));

            if (progress < 1) {
                requestAnimationFrame(updateCount);
            } else {
                setTimeout(() => {
                    onComplete();
                }, 1000);
            }
        };

        const animationFrame = requestAnimationFrame(updateCount);
        return () => cancelAnimationFrame(animationFrame);
    }, [onComplete]);

    return (
        <motion.div
            className="welcome-container"
            initial={{ opacity: 1 }}
            exit={{
                y: "-100%", // Slide up like a curtain
                transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
            }}
        >
            {/* Top decorative header */}
            <div className="welcome-top" style={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: 'Inter', fontSize: '0.9rem', color: '#666' }}>Lijith's Portfolio</span>
                <span style={{ fontFamily: 'Inter', fontSize: '0.9rem', color: '#666' }}>© 2026</span>
            </div>

            {/* Center Counter */}
            <div className="welcome-center">
                <motion.img
                    src={logo}
                    alt="Logo"
                    className="welcome-logo"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    style={{ height: '60px', marginBottom: '2rem' }}
                />
                <motion.h1
                    className="counter-text"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    {count}%
                </motion.h1>
            </div>

            {/* Bottom Status */}
            <div className="welcome-bottom">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <span>System Booting...</span>
                    <span>v2.0.0</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
                    <div className="loading-bar-container">
                        <motion.div
                            className="loading-bar"
                            initial={{ width: '0%' }}
                            animate={{ width: `${count}%` }}
                            transition={{ ease: "linear" }}
                        />
                    </div>
                    <span>Loading Assets</span>
                </div>
            </div>
        </motion.div>
    );
};

export default Welcome;
