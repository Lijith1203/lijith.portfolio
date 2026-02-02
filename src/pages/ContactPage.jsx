
import React, { useEffect } from 'react';
import Contact from '../components/Contact';

const ContactPage = () => {
    // Ensure we start at the top of the page when navigating here
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div>
            <Contact />
        </div>
    );
};

export default ContactPage;
