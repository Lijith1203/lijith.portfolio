import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Typewriter from 'typewriter-effect';
import { ArrowRight, Download } from 'lucide-react';
import profilePic from '../assets/images/profile.jpg';
import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero-section">
            <div className="hero-background" />

            <div className="hero-main">
                {/* Top Row: Name and Profile Image arranged perfectly together */}
                <div className="hero-top-row">
                    <div className="hero-title-wrapper">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="hero-title"
                        >
                            <div className="title-row">
                                {"TALLURU".split("").map((char, i) => (
                                    <motion.span
                                        key={i}
                                        className="hover-char"
                                        whileHover={{ y: -8, scale: 1.05 }}
                                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                                    >
                                        {char}
                                    </motion.span>
                                ))}
                            </div>
                            <div className="title-row">
                                {"LIJITH".split("").map((char, i) => (
                                    <motion.span
                                        key={i}
                                        className="hover-char"
                                        whileHover={{ y: -8, scale: 1.05 }}
                                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                                    >
                                        {char}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.h1>

                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="tagline-container"
                        >
                            <span className="tagline-dot"></span>
                            <div className="hero-tagline">
                                <Typewriter
                                    options={{
                                        strings: ['WEB DEVELOPER', 'WEB DESIGNER'],
                                        autoStart: true,
                                        loop: true,
                                        delay: 75,
                                        deleteSpeed: 50,
                                        wrapperClassName: 'typewriter-text',
                                        cursorClassName: 'typewriter-cursor'
                                    }}
                                />
                            </div>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="hero-image-container"
                    >
                        <div className="profile-placeholder">
                            <div className="placeholder-inner">
                                <img src={profilePic} alt="Talluru Lijith" className="profile-img" />
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Bottom Row: Actions and Socials arranged below the text block */}
                <div className="hero-bottom-row">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="hero-buttons"
                    >
                        <Link to="/about" style={{ textDecoration: 'none' }}>
                            <button className="btn-minimal-primary">
                                About Me <ArrowRight size={18} />
                            </button>
                        </Link>
                        <button className="btn-minimal-secondary">
                            Resume <Download size={18} />
                        </button>
                    </motion.div>


                </div>
            </div>
        </section>
    );
};

export default Hero;
