import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Code2, Palette, Terminal, Globe, ArrowLeft, GraduationCap, Cpu, Briefcase, ExternalLink, X, Languages } from 'lucide-react';
import StickerPeel from './StickerPeel';
import './About.css';
import smartedLogo from '../assets/languages/smarted.jpg';
import intrainzLogo from '../assets/languages/intrainz-2.jpg';
import hitsLogo from '../assets/languages/hits.png';
import narayanaLogo from '../assets/languages/narayana-2.png';
import smartedCert from '../assets/languages/smarted_cert_new.jpg';
import intrainzCert from '../assets/languages/intrainz_internship_cert.jpg';
import campusLogo from '../assets/languages/campus-ama.jpg';
import ggcLogo from '../assets/languages/ggc.png';

const About = () => {
    const [selectedCert, setSelectedCert] = useState(null);
    const skills = [
        { icon: <Code2 size={24} />, title: 'Programming', desc: 'C, C++, Python, Solidity (Basic)', color: '#3b82f6' },
        { icon: <Globe size={24} />, title: 'Web Tech', desc: 'HTML, CSS, JavaScript, React', color: '#10b981' },
        { icon: <Terminal size={24} />, title: 'Databases', desc: 'Basic knowledge of MySQL', color: '#8b5cf6' },
        { icon: <Cpu size={24} />, title: 'IoT & Robotics', desc: 'ESP32, Arduino, Blynk IoT', color: '#f59e0b' },
    ];

    const education = [
        {
            degree: "Bachelor of Technology in Computer Science and Engineering",
            institution: "Hindustan Institute of Technology and Science, Chennai",
            logo: hitsLogo,
            duration: "2023 — 2027",
            desc: "Current CGPA: 9.08 / 10"
        },
        {
            degree: "Intermediate (Mathematics, Physics, Chemistry)",
            institution: "Narayana Junior College, Nellore",
            logo: narayanaLogo,
            duration: "2021 — 2023",
            desc: "Score: 886 / 1000"
        },
        {
            degree: "Secondary School Certificate (10th)",
            institution: "Narayana E-techno School, Sullurupeta",
            logo: narayanaLogo,
            duration: "2020 — 2021",
            desc: "Score: 587 / 600"
        }
    ];

    const experience = [
        {
            role: "ARTIFICIAL INTELLIGENCE INTERN",
            organization: "Smarted",
            logo: smartedLogo,
            duration: "July 2025 — Sep 2025",
            certificateUrl: smartedCert,
            highlights: [
                "Gained hands-on experience in data preprocessing and model training.",
                "Learned to apply AI techniques to solve simple real-world problems.",
                "Contributed to the development and testing of machine learning models by experimenting with various algorithms to enhance predictive accuracy."
            ]
        },
        {
            role: "FRONTEND WEB DEVELOPMENT INTERN",
            organization: "INTRAINZ",
            logo: intrainzLogo,
            duration: "June 2024 — Aug 2024",
            certificateUrl: intrainzCert,
            highlights: [
                "Developing responsive front-end features using HTML, CSS, JAVASCRIPT.",
                "Learned to design and build responsive Web pages and user-friendly interfaces.",
                "Engineered web interfaces for 8+ projects, optimizing user engagement by 22% and facilitating efficient communication via integrated chat modules."
            ]
        }
    ];

    const involvement = [
        {
            role: "CAMPUS AMBASSADOR",
            organization: "Google Student Ambassador @ HITS",
            logo: campusLogo,
            duration: "Sep 2025 — Dec 2025",
            highlights: [
                "Represented Google student programs and initiatives on campus.",
                "Promoted technology awareness and developer-focused activities.",
                "Organized campus workshops and tech events to promote Google products.",
                "Mentored peers in using Google technologies for projects and skill development."
            ]
        },
        {
            role: "TECHNICAL MEMBER",
            organization: "Google Genesis Club @ HITS",
            logo: ggcLogo,
            duration: "Sep 2025 — Dec 2025",
            highlights: [
                "Contributed to technical discussions, projects, and workshops.",
                "Assisted in organizing and supporting technical events.",
                "Revitalized legacy systems with modern solutions, improving workflow efficiency."
            ]
        }
    ];

    const spokenLanguages = [
        { icon: <Languages size={24} />, title: "Telugu", desc: "Native / Mother Tongue", color: "#f59e0b" },
        { icon: <Languages size={24} />, title: "Hindi", desc: "Professional Proficiency", color: "#10b981" },
        { icon: <Languages size={24} />, title: "English", desc: "Professional Proficiency", color: "#3b82f6" },
        { icon: <Languages size={24} />, title: "Tamil", desc: "Conversational", color: "#8b5cf6" }
    ];

    const techStack = [
        { name: "C", icon: "c" },
        { name: "C++", icon: "cpp" },
        { name: "Python", icon: "py" },
        { name: "Solidity", icon: "solidity" },
        { name: "HTML", icon: "html" },
        { name: "CSS", icon: "css" },
        { name: "JS", icon: "js" },
        { name: "React", icon: "react" },
        { name: "MySQL", icon: "mysql" },
        { name: "Arduino", icon: "arduino" },
        { name: "Java", icon: "java" }
    ];

    return (
        <section id="about" className="about-section">
            <div className="about-container">
                <Link to="/" className="back-home-btn">
                    <ArrowLeft size={18} />
                    <span>Back to Home</span>
                </Link>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="about-header"
                >
                    <h2 className="section-title">ABOUT ME</h2>
                    <div className="title-underline"></div>
                </motion.div>

                <div className="about-content">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                        className="about-text"
                    >
                        <h3 className="bio-title">Crafting digital experiences with precision and passion.</h3>
                        <p className="bio-description">
                            I am a creative developer focused on building highly interactive and performant web applications.
                            My approach combines technical excellence with aesthetic visual storytelling to create
                            memorable digital journeys.
                        </p>
                        <p className="bio-description">
                            Currently based in India, I'm constantly exploring new technologies and pushing the boundaries
                            of what's possible on the web. Whether it's complex 3D scenes or pixel-perfect interfaces,
                            I thrive on turning creative ideas into functional realities.
                        </p>
                    </motion.div>

                    <div className="about-skills">
                        {skills.map((skill, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.1 * index }}
                                viewport={{ once: true }}
                                className="skill-card"
                            >
                                <div className="skill-icon" style={{ color: skill.color }}>
                                    {skill.icon}
                                </div>
                                <h4 className="skill-title">{skill.title}</h4>
                                <p className="skill-desc">{skill.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="education-section">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="education-header"
                    >
                        <h3 className="tech-title" style={{ marginTop: '80px' }}>Education</h3>
                    </motion.div>

                    <div className="education-grid">
                        {education.map((edu, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: 0.1 * index }}
                                viewport={{ once: true }}
                                className="education-card"
                            >
                                <div className="edu-icon-wrapper">
                                    {edu.logo ? (
                                        <img src={edu.logo} alt={edu.institution} style={{ width: '100%', height: '100%', borderRadius: '10px', objectFit: 'contain' }} />
                                    ) : (
                                        <GraduationCap size={24} />
                                    )}
                                </div>
                                <div className="edu-content">
                                    <span className="edu-duration">{edu.duration}</span>
                                    <h4 className="edu-degree">{edu.degree}</h4>
                                    <p className="edu-institution">{edu.institution}</p>
                                    <p className="edu-desc">{edu.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="experience-section">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="education-header"
                    >
                        <h3 className="tech-title" style={{ marginTop: '80px' }}>Experience</h3>
                    </motion.div>

                    <div className="education-grid">
                        {experience.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 * index }}
                                viewport={{ once: true }}
                                className="education-card"
                            >
                                <div className="edu-icon-wrapper">
                                    {item.logo ? (
                                        <img src={item.logo} alt={item.organization} style={{ width: '100%', height: '100%', borderRadius: '10px', objectFit: 'contain' }} />
                                    ) : (
                                        <Briefcase size={24} />
                                    )}
                                </div>
                                <div className="edu-content">
                                    <span className="edu-duration">{item.duration}</span>
                                    <h4 className="edu-degree">{item.role}</h4>
                                    <p className="edu-institution" style={{ color: '#000', fontWeight: 'bold' }}>{item.organization}</p>
                                    <ul className="edu-highlights" style={{ marginTop: '12px', paddingLeft: '18px', color: '#6b7280', fontSize: '0.9rem', listStyleType: 'disc' }}>
                                        {item.highlights.map((point, i) => (
                                            <li key={i} style={{ marginBottom: '6px' }}>{point}</li>
                                        ))}
                                    </ul>
                                    {item.certificateUrl && (
                                        <button
                                            onClick={() => setSelectedCert(item.certificateUrl)}
                                            className="view-cert-btn"
                                        >
                                            <span>View Certificate</span>
                                            <ExternalLink size={14} />
                                        </button>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="involvement-section">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="education-header"
                    >
                        <h3 className="tech-title" style={{ marginTop: '80px' }}>Involvement</h3>
                    </motion.div>

                    <div className="education-grid">
                        {involvement.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 * index }}
                                viewport={{ once: true }}
                                className="education-card"
                            >
                                <div className="edu-icon-wrapper">
                                    {item.logo ? (
                                        <img src={item.logo} alt={item.organization} style={{ width: '100%', height: '100%', borderRadius: '10px', objectFit: 'contain' }} />
                                    ) : (
                                        <Briefcase size={24} />
                                    )}
                                </div>
                                <div className="edu-content">
                                    <span className="edu-duration">{item.duration}</span>
                                    <h4 className="edu-degree">{item.role}</h4>
                                    <p className="edu-institution" style={{ color: '#000', fontWeight: 'bold' }}>{item.organization}</p>
                                    <ul className="edu-highlights" style={{ marginTop: '12px', paddingLeft: '18px', color: '#6b7280', fontSize: '0.9rem', listStyleType: 'disc' }}>
                                        {item.highlights.map((point, i) => (
                                            <li key={i} style={{ marginBottom: '6px' }}>{point}</li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="tech-stack-section"
                >
                    <h3 className="tech-title">Technologies & Languages</h3>
                    <div className="sticker-board-grid">
                        {techStack.map((tech, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                transition={{
                                    duration: 0.4,
                                    delay: (index % 5) * 0.1, // Stagger by column
                                    ease: "easeOut"
                                }}
                                viewport={{ once: true, margin: "-50px" }}
                                className="sticker-cell"
                            >
                                <div className="sticker-desktop">
                                    <StickerPeel
                                        imageSrc={`https://skillicons.dev/icons?i=${tech.icon}`}
                                        width={75}
                                        rotate={0}
                                        peelBackHoverPct={30}
                                        peelBackActivePct={45}
                                        shadowIntensity={0.3}
                                        lightingIntensity={0.15}
                                        initialPosition="center"
                                    />
                                </div>
                                <img
                                    src={`https://skillicons.dev/icons?i=${tech.icon}`}
                                    className="sticker-mobile"
                                    alt={tech.name}
                                />
                                <span className="tech-sticker-label">{tech.name}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                <div className="languages-section">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="education-header"
                    >
                        <h3 className="tech-title" style={{ marginTop: '80px' }}>Languages I Speak</h3>
                    </motion.div>

                    <div className="about-skills">
                        {spokenLanguages.map((lang, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.1 * index }}
                                viewport={{ once: true }}
                                className="skill-card"
                            >
                                <div className="skill-icon" style={{ color: lang.color }}>
                                    {lang.icon}
                                </div>
                                <h4 className="skill-title">{lang.title}</h4>
                                <p className="skill-desc">{lang.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="about-stats"
                >
                    <div className="stat-item">
                        <span className="stat-value">2+</span>
                        <span className="stat-label">Years of Experience</span>
                    </div>
                    <div className="stat-divider"></div>
                    <div className="stat-item">
                        <span className="stat-value">10+</span>
                        <span className="stat-label">Projects Completed</span>
                    </div>
                </motion.div>
            </div>

            <AnimatePresence>
                {selectedCert && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="cert-modal-overlay"
                        onClick={() => setSelectedCert(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="cert-modal-content"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button className="cert-modal-close" onClick={() => setSelectedCert(null)}>
                                <X size={24} />
                            </button>
                            <img src={selectedCert} alt="Certificate Preview" className="cert-preview-img" />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default About;
