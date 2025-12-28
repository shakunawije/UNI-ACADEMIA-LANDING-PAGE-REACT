import React, { useState } from 'react';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin, BookOpen, Users, Briefcase, Target, Eye, Award, Shield, Zap, Heart } from 'lucide-react';


const Footer = () => {
    const [email, setEmail] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Newsletter signup:', email);
        setEmail('');
    };

    const scrollToSection = (sectionId) => {
        const el = document.getElementById(sectionId);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <div className="relative">
            <footer className="relative bg-[#1f51f7] text-white overflow-hidden">

                

                <div className="container mx-auto max-[70%] px-6 py-16 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

                        {/* Brand / About Section */}
                        <div className="lg:col-span-4">
                            <h2 className="text-3xl font-bold mb-6">
                                <span className="text-orange-400">Uni</span> Academia
                            </h2>

                            <p className="text-gray-300 text-[16px] leading-relaxed mb-8 max-w-sm">
                                A Complete Online Learning Hub for Every Student & Professional. 
                                Advance your academic journey and build technical skills through expert-led guidance and globally recognized online courses.
                            </p>

                            {/* Contact Information */}
                            <div className="space-y-4 mb-6">
                                <div className="flex items-start">
                                    <MapPin className="w-5 h-5 text-orange-400 mt-1 mr-3 flex-shrink-0" />
                                    <div>
                                        <p className="text-white text-sm font-medium">222/1 Aluthwewa, Karambe, Maho </p>
                                        <p className="text-white text-xs">Online platform accessible worldwide</p>
                                    </div>
                                </div>
                                <div className="flex items-center">
                                    <Phone className="w-5 h-5 text-orange-400 mr-3 flex-shrink-0" />
                                    <p className="text-white text-sm">+94 70 213 0961</p>
                                </div>
                                <div className="flex items-center">
                                    <Mail className="w-5 h-5 text-orange-400 mr-3 flex-shrink-0" />
                                    <p className="text-white text-sm">uni.academia1213@gmail.com</p>
                                </div>
                            </div>

                            {/* Social Links */}
                            <div className="flex space-x-4">
                                {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                                    <a key={i} href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-400 transition duration-300">
                                        <Icon className="w-5 h-5 text-white" />
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Academic Links */}
                        <div className="lg:col-span-2">
                            <h3 className="text-[20px] font-semibold mb-6 text-orange-400">Academics</h3>
                            <ul className="space-y-3">
                                <li><button onClick={() => scrollToSection('programs')} className="footer-link hover:text-orange-400 transition">Explore Our Programs</button></li>
                                <li><button onClick={() => scrollToSection('about')} className="footer-link hover:text-orange-400 transition">About Uni Academia</button></li>
                                <li><button onClick={() => scrollToSection('features')} className="footer-link hover:text-orange-400 transition">Software Features</button></li>
                                <li><button onClick={() => scrollToSection('faq')} className="footer-link hover:text-orange-400 transition">FAQs</button></li>
                                <li><button onClick={() => scrollToSection('pricing')} className="footer-link hover:text-orange-400 transition">Pricing</button></li>
                            </ul>
                        </div>

                        {/* Support & Services Links */}
                        <div className="lg:col-span-2">
                            <h3 className="text-[20px] font-semibold mb-6 text-orange-400">Services</h3>
                            <ul className="space-y-3">
                                <li><button onClick={() => scrollToSection('academic-support')} className="footer-link hover:text-orange-400 transition">Academic Support</button></li>
                                <li><button onClick={() => scrollToSection('technical-courses')} className="footer-link hover:text-orange-400 transition">Technical Courses</button></li>
                                <li><button onClick={() => scrollToSection('values')} className="footer-link hover:text-orange-400 transition">Our Core Values</button></li>
                                <li><button onClick={() => scrollToSection('audience')} className="footer-link hover:text-orange-400 transition">Who Can Learn</button></li>
                                <li><a href="#contact" className="footer-link hover:text-orange-400 transition">Contact Our Team</a></li>
                            </ul>
                        </div>

                        {/* Categories & Newsletter */}
                        <div className="lg:col-span-4">
                           
                            
                          

                            {/* Newsletter */}
                            <div>
                                <h3 className="text-[20px] font-semibold mb-4 text-orange-400">Stay Updated</h3>
                                <p className="text-gray-300 text-sm mb-4 max-w-xs">
                                    Subscribe for updates on new courses, academic resources, and professional training.
                                </p>

                                <form onSubmit={handleSubmit} className="flex">
                                    <div className="relative w-full">
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="Your email address"
                                            className="w-full px-4 py-3 pr-24 bg-gray-900 text-white rounded-lg border border-gray-700 focus:outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400 placeholder-gray-400 text-sm"
                                            required
                                        />
                                        <button
                                            type="submit"
                                            className="absolute right-1 top-1 bottom-1 px-4 bg-orange-500 text-white rounded-md flex items-center gap-1 hover:bg-orange-600 transition"
                                        >
                                            Subscribe
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>

                   

             {/* Bottom */}
<div className="border-t border-white mt-12 pt-8">
    <div className="text-center space-y-4">
        <div>
            <p className="text-white text-sm">
                © 2021 Uni Academia. All Rights Reserved.
            </p>
            <p className="text-white text-xs mt-2">
                A Complete Online Learning Hub for Every Student & Professional
            </p>
        </div>
        <div>
            <p className="text-white text-sm">
                Designed by <span className="text-orange-400">Shakuna Wijekoon</span>
            </p>
        </div>
    </div>
</div>
                </div>
            </footer>
        </div>
    );
};

export default Footer;