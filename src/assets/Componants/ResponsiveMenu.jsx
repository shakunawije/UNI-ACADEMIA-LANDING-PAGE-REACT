import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaTwitter, FaFacebookSquare, FaPinterestP, FaInstagram, FaYoutube } from "react-icons/fa";
import { FiHome, FiMail, FiInfo, FiMessageSquare, FiUser, FiLogIn, FiLogOut } from "react-icons/fi";
import { Link } from 'react-router-dom';

export default function ResponsiveMenu({ open, onClose, scrollToSection }) {
    // State for menu items - now includes section IDs for scrolling
    const [menuItems] = React.useState([
        { id: 1, name: "Home", checked: false, path: "/", sectionId: "home" },
        { id: 2, name: "About", checked: false, path: null, sectionId: "about" },
        { id: 3, name: "Features", checked: false, path: null, sectionId: "software-features" },
        { id: 4, name: "Learn", checked: false, path: null, sectionId: "Learn" },
        { id: 5, name: "Faq", checked: true, path: null, sectionId: "faq" },
        // { id: 6, name: "Blog", checked: false, path: "/blog" }, // Regular link
        { id: 7, name: "Contact", checked: false, path: null, sectionId: "contact" },
    ]);

    // Handle menu item click
    const handleItemClick = (item) => {
        if (item.sectionId) {
            // Scroll to section if sectionId exists
            scrollToSection(item.sectionId);
        } else if (item.path) {
            // Regular navigation for paths
            onClose();
        }
    };

    return (
        <AnimatePresence mode="wait">
            {open && (
                <motion.div
                    initial={{ opacity: 0, x: "100%" }}
                    animate={{ opacity: 1, x: "10%" }}
                    exit={{ opacity: 0, x: "100%" }}
                    transition={{ duration: 0.2 }}
                    className="fixed top-[-0.01rem] right-0 w-[60%] h-screen bg-black z-[9999]"
                >
                    {/* Close Button */}
                    <div
                        className="absolute top-4 right-9 text-white text-2xl cursor-pointer transition-transform duration-700 hover:rotate-90"
                        onClick={onClose}
                    >
                        ✕
                    </div>

                    {/* Menu Content */}
                    <div className="p-8 pt-[7rem] flex flex-col justify-between h-full">
                        {/* Navigation */}
                        <nav>
                            <ul className="flex flex-col gap-4 text-white text-lg font-medium">
                                {menuItems.map((item) => (
                                    <li key={item.id} className="flex items-center pb-3">
                                        <div className="flex items-center w-full cursor-pointer">
                                            <span className="mr-2 text-gray-600">{item.icon}</span>
                                            {item.path && !item.sectionId ? (
                                                // Regular Link for external paths
                                                <Link
                                                    to={item.path}
                                                    className="hover:text-[#FF006E] transition-colors"
                                                    onClick={onClose}
                                                >
                                                    {item.name}
                                                </Link>
                                            ) : (
                                                // Button for scroll navigation
                                                <button
                                                    onClick={() => handleItemClick(item)}
                                                    className="hover:text-[#FF006E] transition-colors text-left"
                                                >
                                                    {item.name}
                                                </button>
                                            )}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}