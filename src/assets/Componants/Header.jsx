import React, { useState, useEffect, useRef } from 'react';
import { NavbarMenu } from '../Mockdata/data';
import { IoMdMenu } from 'react-icons/io';
import logo from "../image/uni.png"
import { FaComments, FaSignInAlt, FaUserCircle, FaChevronDown } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import ResponsiveMenu from './ResponsiveMenu.jsx';
import '../styles.css'

const Header = () => {
    const [open, setOpen] = useState(false);
    const [showLoginModal, setShowLoginModal] = useState(false);
    const [showCategoriesDropdown, setShowCategoriesDropdown] = useState(false);
    const [showOTPModal, setShowOTPModal] = useState(false);
    const [showFinalStepModal, setShowFinalStepModal] = useState(false);
    const [phoneNumber, setPhoneNumber] = useState('');
    const [countryCode, setCountryCode] = useState('+94');
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [otpTimer, setOtpTimer] = useState(0);
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [lastScrollY, setLastScrollY] = useState(0);
    const [showHeader, setShowHeader] = useState(true);

    const dropdownRef = useRef();
    const categoriesRef = useRef();
    const otpInputRefs = useRef([]);
    const headerRef = useRef();

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                setShowHeader(false);
            } else {
                setShowHeader(true);
            }
            setLastScrollY(currentScrollY);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [lastScrollY]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (categoriesRef.current && !categoriesRef.current.contains(event.target)) {
                setShowCategoriesDropdown(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        if (showOTPModal && otpTimer > 0) {
            const timer = setTimeout(() => setOtpTimer(otpTimer - 1), 1000);
            return () => clearTimeout(timer);
        }
    }, [otpTimer, showOTPModal]);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
        setOpen(false); // Close mobile menu if open
    };

    // Define navigation items with their IDs
    const navItems = [
        { id: 'home', title: 'Home' },
        { id: 'about', title: 'About' },
        { id: 'software-features', title: 'Features' },
     
        { id: 'Learn', title: 'Learn' },
        { id: 'faq', title: 'Faq' },
        { id: 'contact', title: 'Contact' }
    ];

    return (
        <>
            <motion.div
                ref={headerRef}
                className="fixed top-7 xl:top-12 lg:top left-0 right-0 mx-auto z-50 w-[95%] 2xl:max-w-[85%] max-w-[1400px] bg-black shadow-md rounded-full items-center justify-center h-[5rem]"
                animate={{
                    y: showHeader ? 0 : -100,
                    opacity: showHeader ? 1 : 0
                }}
                transition={{
                    type: "spring",
                    damping: 20,
                    stiffness: 300
                }}
            >
                <div className="flex py-4 px-6 md:px-4 md:px-[20px] w-full mt-1 md:mt-0">

 {/* Logo */}
    <div
        className="flex items-center gap-2 md:ml-2 cursor-pointer"
        onClick={() => scrollToSection('home')}
    >
        <img
    src={logo}
    alt="Uni Academia"
    className="h-10 w-auto"
/>
    </div>

                    {/* Desktop Menu */}
                    <div className="hidden xl:block ml-auto p-1">
                        <ul className="flex gap-2 text-white mt-1 px-[0px] text-lg mr-[7rem]">
                            {navItems.map((item) => (
                                <li key={item.id} className="relative">
                                    <button
                                        onClick={() => scrollToSection(item.id)}
                                        className="inline-flex items-center gap- py-1 px-3 hover:text-blue-500 transition-colors font-semibold"
                                    >
                                        {item.title}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="loginbtn flex items-center space-x-4 justify-center mt-1 ml-auto md:ml-[32rem] lg:ml-[46rem] xl:ml-0">
                    

                    

                        {/* Mobile Menu Icon - shown only below lg size */}
                        <div className="xl:hidden ml-16" onClick={() => setOpen(!open)}>
                            <IoMdMenu className="text-4xl text-white" />
                        </div>
                    </div>
                </div>

                {/* Mobile Sidebar */}
                <ResponsiveMenu
                    open={open}
                    onClose={() => setOpen(false)}
                    scrollToSection={scrollToSection}
                    navItems={navItems}
                />
            </motion.div>
        </>
    );
};

export default Header;