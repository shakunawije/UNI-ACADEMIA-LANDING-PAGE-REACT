import React, { useState, useEffect } from 'react';
import { FaArrowUp } from 'react-icons/fa';

const ScrollUpButton = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const checkScrollPosition = () => {
            const heroSection = document.getElementById('home');
            if (!heroSection) return;

            const heroHeight = heroSection.offsetHeight;
            const currentScrollPos = window.pageYOffset;

            // Show button if scrolled past hero section, hide if not
            setIsVisible(currentScrollPos > heroHeight);
        };

        // Initial check in case page loads with scroll position
        checkScrollPosition();

        // Add event listener
        window.addEventListener('scroll', checkScrollPosition);

        // Cleanup function
        return () => window.removeEventListener('scroll', checkScrollPosition);
    }, []);

    const scrollToTop = () => {
        const homeSection = document.getElementById('home');
        if (homeSection) {
            homeSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    };

    return (
        <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className={`
        fixed bottom-6 right-6
        bg-orange-500 hover:bg-orange-600
        text-white p-4 rounded-full shadow-lg
        transition-all duration-300 ease-in-out
        transform
        ${isVisible ?
                'opacity-100 translate-y-0 hover:scale-110' :
                'opacity-0 translate-y-10 pointer-events-none'
            }
        focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-opacity-50
        z-50
      `}
        >
            <FaArrowUp className="w-5 h-5" />
        </button>
    );
};

export default ScrollUpButton;