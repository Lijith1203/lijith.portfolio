
import React from 'react';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-content">
                <p className="copyright">
                    © {currentYear} Lijith Talluru. All rights reserved.
                </p>
                <div className="footer-links">
                    <a href="mailto:tallurulijith2005@gmail.com" className="footer-link">Email</a>
                    <span className="separator">•</span>
                    <a href="https://linkedin.com/in/lijith-talluru-0ba609325" target="_blank" rel="noopener noreferrer" className="footer-link">LinkedIn</a>
                    <span className="separator">•</span>
                    <a href="https://github.com/Lijith1203" target="_blank" rel="noopener noreferrer" className="footer-link">GitHub</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
