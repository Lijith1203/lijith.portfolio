import React, { useEffect } from 'react';
import About from '../components/About';

const AboutPage = () => {
    // Ensure we start at the top of the page when navigating here
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div>
            <About />
        </div>
    );
};

export default AboutPage;
