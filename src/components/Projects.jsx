
import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, ArrowLeft, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Projects.css';

const Projects = () => {
    const projects = [
        {
            title: "Google Genesis Club",
            description: "The official website for the Google Genesis Club @ HITS. Serves as a central hub for managing events, showcasing team members, and facilitating student community engagement.",
            image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tags: ["React", "Web Development", "Community"],
            github: "confidential",
            live: "https://googlegenesisclub-hits.com/"
        },
        {
            title: "ReServe – Donation Platform",
            description: "A web-based platform to manage food and clothes donations efficiently. Included separate modules for different donation sources like homes, hotels, and hostels to streamline the distribution process.",
            image: "https://images.unsplash.com/photo-1594708767771-a7502209ff51?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tags: ["HTML", "CSS", "JavaScript", "Firebase"],
            github: "https://github.com/Lijith1203/ReServe",
            live: "https://lijith1203.github.io/ReServe/"
        },
        {
            title: "IoT Smart Agriculture",
            description: "Developed a comprehensive system to monitor agricultural parameters using IoT devices. Integrated sensors with Arduino and NodeMCU for real-time data collection to optimize farming conditions.",
            image: "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tags: ["ESP32", "Arduino", "Blynk IoT", "C++"],
            github: null,
            live: null
        },
        {
            title: "IoT ATM Prototype",
            description: "Built an IoT-based ATM prototype to simulate secure transactions. Implemented robust user interaction and control mechanisms using the ESP32 microcontroller and Blynk platform.",
            image: "https://images.unsplash.com/photo-1518183214770-9cffbec72538?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tags: ["ESP32", "Arduino", "Blynk IoT", "Prototype"],
            github: "https://github.com/Lijith1203/Atm-using-esp-32",
            live: "https://lijith1203.github.io/Atm-using-esp-32/"
        },

    ];

    return (
        <section className="projects-section">
            <Link to="/" className="back-home-btn">
                <ArrowLeft size={18} />
                <span>Back to Home</span>
            </Link>

            <div className="projects-header">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="section-title">PROJECTS</h2>
                    <div className="title-underline"></div>
                </motion.div>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    style={{ marginTop: '20px', color: '#6b7280', fontSize: '1.1rem' }}
                >
                    A collection of my work and side explorations.
                </motion.p>
            </div>

            <div className="projects-grid">
                {projects.map((project, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                        className="project-card"
                    >
                        <div className="project-image-container">
                            <img
                                src={project.image}
                                alt={project.title}
                                className="project-image"
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = "https://placehold.co/800x600?text=" + encodeURIComponent(project.title);
                                }}
                            />
                            <div className="project-overlay">
                                {project.github === 'confidential' ? (
                                    <span className="confidential-badge">
                                        <Lock size={14} /> Confidential
                                    </span>
                                ) : project.github && (
                                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link-btn" title="View Code">
                                        <Github size={20} />
                                    </a>
                                )}
                                {project.live && (
                                    <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-link-btn" title="View Live Demo">
                                        <ExternalLink size={20} />
                                    </a>
                                )}
                            </div>
                        </div>
                        <div className="project-content">
                            <h3 className="project-title">{project.title}</h3>
                            <p className="project-desc">{project.description}</p>
                            <div className="project-tech">
                                {project.tags.map((tag, i) => (
                                    <span key={i} className="tech-tag">{tag}</span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Projects;
