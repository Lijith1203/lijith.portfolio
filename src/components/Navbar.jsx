import React, { useState, useEffect } from 'react';
import { useScroll, useMotionValueEvent } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const HomeIcon = ({ size = 24, color = "#000000" }) => {
    return (<svg width={size} height={size} viewBox={`0 0 24 24`} fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clipPath="url(#clip0_3261_13847)">
            <path d="M22.28 6.90994L20.89 7.22994C19.9 7.45994 19.12 8.22994 18.89 9.22994L18.57 10.6199C18.54 10.7599 18.32 10.7599 18.29 10.6199L17.97 9.22994C17.74 8.23994 16.97 7.45994 15.97 7.22994L14.58 6.90994C14.44 6.87994 14.44 6.65994 14.58 6.62994L15.97 6.30994C16.96 6.07994 17.74 5.30994 17.97 4.30994L18.29 2.91994C18.32 2.77994 18.54 2.77994 18.57 2.91994L18.89 4.30994C19.12 5.29994 19.89 6.07994 20.89 6.30994L22.28 6.62994C22.42 6.65994 22.42 6.87994 22.28 6.90994Z" stroke={color} strokeWidth="1.5" strokeMiterlimit="10" />
            <path d="M14.46 3.02005C13.02 1.90005 10.99 1.90005 9.55001 3.02005L3.55001 7.69005C2.58001 8.45005 2.01001 9.61005 2.01001 10.8501V18.0001C2.01001 20.2101 3.80001 22.0001 6.01001 22.0001H18.01C20.22 22.0001 22.01 20.2101 22.01 18.0001V10.8501" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M12 15V18" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        </g>
        <defs>
            <clipPath id="clip0_3261_13847">
                <rect width="24" height="24" fill="white" />
            </clipPath>
        </defs>
    </svg>);
};

const ProjectsIcon = ({ size = 24, color = "#000000" }) => {
    return (<svg width={size} height={size} viewBox={`0 0 24 24`} fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clipPath="url(#clip0_4418_3613)">
            <path d="M12.3701 8.88086H17.6201" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M6.37988 8.88086L7.12988 9.63086L9.37988 7.38086" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12.3701 15.8809H17.6201" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M6.37988 15.8809L7.12988 16.6309L9.37988 14.3809" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M2 12.95V15C2 20 4 22 9 22H15C20 22 22 20 22 15V9C22 4 20 2 15 2H9C4 2 2 4 2 9" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
            <clipPath id="clip0_4418_3613">
                <rect width="24" height="24" fill="white" />
            </clipPath>
        </defs>
    </svg>);
};

const AboutIcon = ({ size = 24, color = "#000000" }) => {
    return (<svg width={size} height={size} viewBox={`0 0 24 24`} fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clipPath="url(#clip0_3280_13122)">
            <path d="M19.75 16.77L18.67 17.02C17.9 17.2 17.29 17.8 17.11 18.57L16.86 19.65C16.84 19.76 16.67 19.76 16.64 19.65L16.39 18.57C16.21 17.8 15.61 17.19 14.84 17.01L13.76 16.76C13.65 16.74 13.65 16.57 13.76 16.54L14.84 16.29C15.61 16.11 16.22 15.51 16.4 14.74L16.65 13.66C16.67 13.55 16.84 13.55 16.87 13.66L17.12 14.74C17.3 15.51 17.9 16.12 18.67 16.3L19.75 16.55C19.86 16.57 19.86 16.74 19.75 16.77Z" stroke={color} strokeWidth="1.5" strokeMiterlimit="10" />
            <path d="M12 12C14.76 12 17 9.76 17 7C17 4.24 14.76 2 12 2C9.24 2 7 4.24 7 7C7 9.76 9.24 12 12 12Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12 15C7.25997 15 3.40997 18.13 3.40997 22" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M20.59 22.0001C20.59 21.0901 20.38 20.2301 19.99 19.4301" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
            <clipPath id="clip0_3280_13122">
                <rect width="24" height="24" fill="white" />
            </clipPath>
        </defs>
    </svg>);
};

const ContactIcon = ({ size = 24, color = "#000000" }) => {
    return (<svg width={size} height={size} viewBox={`0 0 24 24`} fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clipPath="url(#clip0_4418_7624)">
            <path d="M17 21.75H7C2.59 21.75 1.25 20.41 1.25 16V8C1.25 3.59 2.59 2.25 7 2.25H17C21.41 2.25 22.75 3.59 22.75 8V16C22.75 20.41 21.41 21.75 17 21.75ZM7 3.75C3.42 3.75 2.75 4.43 2.75 8V16C2.75 19.57 3.42 20.25 7 20.25H17C20.58 20.25 21.25 19.57 21.25 16V8C21.25 4.43 20.58 3.75 17 3.75H7Z" fill={color} />
            <path d="M19 8.75H14C13.59 8.75 13.25 8.41 13.25 8C13.25 7.59 13.59 7.25 14 7.25H19C19.41 7.25 19.75 7.59 19.75 8C19.75 8.41 19.41 8.75 19 8.75Z" fill={color} />
            <path d="M19 12.75H15C14.59 12.75 14.25 12.41 14.25 12C14.25 11.59 14.59 11.25 15 11.25H19C19.41 11.25 19.75 11.59 19.75 12C19.75 12.41 19.41 12.75 19 12.75Z" fill={color} />
            <path d="M19 16.75H17C16.59 16.75 16.25 16.41 16.25 16C16.25 15.59 16.59 15.25 17 15.25H19C19.41 15.25 19.75 15.59 19.75 16C19.75 16.41 19.41 16.75 19 16.75Z" fill={color} />
            <path d="M8.49994 12.0399C7.08994 12.0399 5.93994 10.8899 5.93994 9.47992C5.93994 8.06992 7.08994 6.91992 8.49994 6.91992C9.90994 6.91992 11.0599 8.06992 11.0599 9.47992C11.0599 10.8899 9.90994 12.0399 8.49994 12.0399ZM8.49994 8.41992C7.91994 8.41992 7.43994 8.89992 7.43994 9.47992C7.43994 10.0599 7.91994 10.5399 8.49994 10.5399C9.07994 10.5399 9.55994 10.0599 9.55994 9.47992C9.55994 8.89992 9.07994 8.41992 8.49994 8.41992Z" fill={color} />
            <path d="M11.9999 17.0798C11.6199 17.0798 11.2899 16.7898 11.2499 16.3998C11.1399 15.3198 10.2699 14.4498 9.17991 14.3498C8.71991 14.3098 8.25991 14.3098 7.79991 14.3498C6.70991 14.4498 5.83991 15.3098 5.72991 16.3998C5.68991 16.8098 5.31991 17.1198 4.90991 17.0698C4.49991 17.0298 4.19991 16.6598 4.23991 16.2498C4.41991 14.4498 5.84991 13.0198 7.65991 12.8598C8.20991 12.8098 8.76991 12.8098 9.31991 12.8598C11.1199 13.0298 12.5599 14.4598 12.7399 16.2498C12.7799 16.6598 12.4799 17.0298 12.0699 17.0698C12.0499 17.0798 12.0199 17.0798 11.9999 17.0798Z" fill={color} />
        </g>
        <defs>
            <clipPath id="clip0_4418_7624">
                <rect width="24" height="24" fill="white" />
            </clipPath>
        </defs>
    </svg>);
};

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isHidden, setIsHidden] = useState(false);
    const { scrollY } = useScroll();
    const location = useLocation();

    // Close menu when location changes
    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    // High speed scroll handling
    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious() || 0;
        if (latest > previous && latest > 150) {
            setIsHidden(true);
            setIsOpen(false);
        } else if (latest < previous) {
            setIsHidden(false);
        }
    });

    const navItems = [
        { icon: <HomeIcon size={18} color="currentColor" />, label: 'Home', href: '/' },
        { icon: <ProjectsIcon size={18} color="currentColor" />, label: 'Projects', href: '/projects' },
        { icon: <AboutIcon size={18} color="currentColor" />, label: 'About', href: '/about' },
        { icon: <ContactIcon size={18} color="currentColor" />, label: 'Contact', href: '/contact' },
    ];



    return (
        <div className={`navbar-container ${isHidden ? 'nav-hidden' : ''}`}>
            <div
                className={`island-pill ${isOpen ? 'island-expanded' : 'island-collapsed'}`}
                onClick={() => setIsOpen(!isOpen)}
            >
                {/* Collapsed content - Always present but hidden/visible via CSS */}
                <div className="content-side collapsed-view">
                    <span className="brand-text">LIJITH'S SPACE</span>
                    <Menu size={16} className="icon-menu" />
                </div>

                {/* Expanded content - Always present but hidden/visible via CSS */}
                <div className="content-side expanded-view">
                    <div className="nav-links-group" onClick={(e) => e.stopPropagation()}>
                        {navItems.map((item, i) => (
                            <Link key={i} to={item.href} className="nav-token">
                                {item.icon}
                                <span className="token-label">{item.label}</span>
                            </Link>
                        ))}
                    </div>

                    <button className="island-close" onClick={(e) => {
                        e.stopPropagation();
                        setIsOpen(false);
                    }}>
                        <X size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
