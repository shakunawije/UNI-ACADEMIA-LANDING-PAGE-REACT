import React, { useState, useRef, useEffect } from 'react';
import { Calendar, User, Eye, MessageCircle, ArrowRight } from 'lucide-react';
import { FaArrowRight } from 'react-icons/fa';
import shop from '../image/shop.svg';
import pricebar from '../image/price_bar.svg';
import ui from '../image/ui.svg';
import setup from '../image/setup.svg';
import features from '../image/Features.png';
import price1 from '../image/price1.png';
import brand1 from '../image/brand_1.svg';
import brand2 from '../image/brand_2.svg';
import brand3 from '../image/brand_3.svg';
import brand4 from '../image/brand_4.svg';
import brand5 from '../image/brand_5.svg';
import brand6 from '../image/brand_6.svg';
import mainbg from '../image/hero_mainbg.jpg';
import posimg from '../image/hert.png';
import heroshape1 from '../image/heroshape1.svg';
import herosshape2 from '../image/heroshape2.svg';

import { Plus, Minus } from 'lucide-react';
import { BsLightningCharge } from "react-icons/bs";
import { HiOutlineBuildingOffice2 } from "react-icons/hi2";
import { TbCrown } from "react-icons/tb";
import contactimg from "../image/contactbg.png"
import Footeer from "./Footeer.jsx";
import { FaArrowUp } from 'react-icons/fa';
import Scrallupbtn from "./Scrallupbtn.jsx";


const Hero = () => {

    const [isMonthly, setIsMonthly] = useState(true);

    const plans = [
        {
            name: 'Starter',
            description: 'For small business',
            icon:<BsLightningCharge className="text-black text-2xl" />,
            monthlyPrice: 24,
            yearlyPrice: 19,
            features: [
                'Only for one user',
                'Inventory management',
                'Sells report & analysis',
                'Extreme functionality',
                'Bar code scanning',
                'Free 24/7 support'
            ]
        },
        {
            name: 'Standard',
            description: 'For professionals',
            icon: <TbCrown className="text-black text-3xl" />,
            monthlyPrice: 50,
            yearlyPrice: 40,
            isPopular: true,
            features: [
                'Only for one user',
                'Inventory management',
                'Sells report & analysis',
                'Extreme functionality',
                'Bar code scanning',
                'Free 24/7 support'
            ]
        },
        {
            name: 'Professional',
            description: 'For enterprise level',
            icon:<HiOutlineBuildingOffice2 className="text-black text-2xl" />,
            monthlyPrice: 85,
            yearlyPrice: 68,
            features: [
                'Only for one user',
                'Inventory management',
                'Sells report & analysis',
                'Extreme functionality',
                'Bar code scanning',
                'Free 24/7 support'
            ]
        }
    ];


    // testemonial
    const [currentSlide, setCurrentSlide] = useState(0);
    const scrollContainerRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);

    const testimonials = [
        {
            id: 1,
            name: "Wizard Bona",
            company: "Volla Caffe",
            image: "/api/placeholder/60/60",
            text: "I am thrilled to share my experience with poze software. Their AI solutions have truly revolutionized the way businessesoperate. They have set a new standard in the industry. Highly recommended!",
            rating: 5
        },
        {
            id: 2,
            name: "Ansari Patron",
            company: "Green Lodge",
            image: "/api/placeholder/60/60",
            text: "I am thrilled to share my experience with poze software. Their AI solutions have truly revolutionized the way businessesoperate. They have set a new standard in the industry. Highly recommended!",
            rating: 4.5
        },
        {
            id: 3,
            name: "Tonima Mozeja",
            company: "Almas Market",
            image: "/api/placeholder/60/60",
            text: "I am thrilled to share my experience with poze software. Their AI solutions have truly revolutionized the way businessesoperate. They have set a new standard in the industry. Highly recommended!",
            rating: 5
        },
        {
            id: 4,
            name: "Wizard Bona",
            company: "Volla Caffe",
            image: "/api/placeholder/60/60",
            text: "I am thrilled to share my experience with poze software. Their AI solutions have truly revolutionized the way businessesoperate. They have set a new standard in the industry. Highly recommended!",
            rating: 5
        },
        {
            id: 5,
            name: "Sarah Johnson",
            company: "Tech Innovations",
            image: "/api/placeholder/60/60",
            text: "I am thrilled to share my experience with poze software. Their AI solutions have truly revolutionized the way businessesoperate. They have set a new standard in the industry. Highly recommended!",
            rating: 5
        },
        {
            id: 6,
            name: "Mike Chen",
            company: "Digital Solutions",
            image: "/api/placeholder/60/60",
            text: "I am thrilled to share my experience with poze software. Their AI solutions have truly revolutionized the way businessesoperate. They have set a new standard in the industry. Highly recommended!",
            rating: 4.5
        },
        {
            id: 7,
            name: "Mike Chen",
            company: "Digital Solutions",
            image: "/api/placeholder/60/60",
            text: "I am thrilled to share my experience with poze software. Their AI solutions have truly revolutionized the way businessesoperate. They have set a new standard in the industry. Highly recommended!",
            rating: 4.5
        },
        {
            id: 8,
            name: "Mike Chen",
            company: "Digital Solutions",
            image: "/api/placeholder/60/60",
            text: "I am thrilled to share my experience with poze software. Their AI solutions have truly revolutionized the way businessesoperate. They have set a new standard in the industry. Highly recommended!",
            rating: 4.5
        }
    ];

    // Mouse drag handlers
    const handleMouseDown = (e) => {
        setIsDragging(true);
        setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
        setScrollLeft(scrollContainerRef.current.scrollLeft);
        scrollContainerRef.current.style.cursor = 'grabbing';
    };

    const handleMouseLeave = () => {
        setIsDragging(false);
        if (scrollContainerRef.current) {
            scrollContainerRef.current.style.cursor = 'grab';
        }
    };

    const handleMouseUp = () => {
        setIsDragging(false);
        if (scrollContainerRef.current) {
            scrollContainerRef.current.style.cursor = 'grab';
        }
    };

    const handleMouseMove = (e) => {
        if (!isDragging) return;
        e.preventDefault();
        const x = e.pageX - scrollContainerRef.current.offsetLeft;
        const walk = (x - startX) * 2; // Scroll speed multiplier
        scrollContainerRef.current.scrollLeft = scrollLeft - walk;
    };

    const totalSlides = testimonials.length;

    useEffect(() => {
        const container = scrollContainerRef.current;
        if (!container) return;

        const handleWheel = (e) => {
            // Prevent default vertical scroll
            e.preventDefault();

            // Convert vertical scroll to horizontal
            const scrollAmount = e.deltaY;
            container.scrollLeft += scrollAmount;
        };

        // Add wheel event listener
        container.addEventListener('wheel', handleWheel, { passive: false });

        // Cleanup
        return () => {
            container.removeEventListener('wheel', handleWheel);
        };
    }, []);
    const slidesToShow = {
        mobile: 1,
        tablet: 2,
        desktop: 3,
        large: 4
    };

    const scrollToSlide = (slideIndex) => {
        if (scrollContainerRef.current) {
            const container = scrollContainerRef.current;
            const firstCard = container.querySelector('.testimonial-card');
            if (firstCard) {
                const cardWidth = firstCard.offsetWidth;
                const gap = 24; // 6 in Tailwind is 24px
                const scrollPosition = slideIndex * (cardWidth + gap);
                container.scrollTo({
                    left: scrollPosition,
                    behavior: 'smooth'
                });
            }
        }
        setCurrentSlide(slideIndex);
    };

    const nextSlide = () => {
        const nextIndex = currentSlide < totalSlides - 1 ? currentSlide + 1 : 0;
        scrollToSlide(nextIndex);
    };

    const prevSlide = () => {
        const prevIndex = currentSlide > 0 ? currentSlide - 1 : totalSlides - 1;
        scrollToSlide(prevIndex);
    };

    const renderStars = (rating) => {
        const stars = [];
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;

        for (let i = 0; i < fullStars; i++) {
            stars.push(
                <span key={i} className="text-blue-500 text-lg">★</span>
            );
        }

        if (hasHalfStar) {
            stars.push(
                <span key="half" className="text-blue-500 text-lg">☆</span>
            );
        }

        const remainingStars = 5 - Math.ceil(rating);
        for (let i = 0; i < remainingStars; i++) {
            stars.push(
                <span key={`empty-${i}`} className="text-gray-300 text-lg">★</span>
            );
        }

        return stars;
    };

    // logo section
    const partners = [
        { name: "Miniopal", logo: brand1 },
        { name: "Secure IT", logo: brand2 },
        { name: "Webklrak", logo: brand3 },
        { name: "Techno", logo: brand4 },
        { name: "Retro", logo: brand5 },
        { name: "Nextmola", logo: brand6 }
    ];



    const [openItem, setOpenItem] = useState(0); // First item open by default

const faqData = [
    {
        question: "What is Uni Academia and how does it work?",
        answer: "Uni Academia is a fully online learning platform offering academic support and industry-led technical training. Students can access expert guidance, assignment support, research mentoring, and professional courses from anywhere in the world."
    },
    {
        question: "Do I need qualifications to enroll in technical courses?",
        answer: "No. Uni Academia courses are designed for beginners, university students, and professionals. Each course starts from the fundamentals and gradually moves to advanced levels, ensuring anyone can follow and succeed."
    },
    {
        question: "How does academic support (Uni Works) help students?",
        answer: "Our academic support team offers personalized guidance for assignments, thesis, essays, research assistance, proofreading, formatting, and presentation preparation to help students excel in university coursework."
    },
    {
        question: "Are the courses self-paced or instructor-led?",
        answer: "Uni Academia provides both self-paced modules and instructor-led live sessions depending on the course. Students can learn at their convenience with recorded lessons and join live classes when available."
    },
    {
        question: "Do I receive a certificate after completing a course?",
        answer: "Yes. Upon successful completion of any technical course, you will receive an industry-recognized digital certificate that enhances your academic and professional profile."
    }
];

const toggleItem = (index) => {
    setOpenItem(openItem === index ? null : index);
};

    // Contacct form
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        mobile: "",
        subject: "",
        projectDetails: "",
    })

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log("Form submitted:", formData)
        // Add your form submission logic here
        alert("Message sent successfully!")

        // Reset form
        setFormData({
            fullName: "",
            email: "",
            mobile: "",
            subject: "",
            projectDetails: "",
        })
    }


    
    return (
        <>

            <style>
                {`
@keyframes leftRightBounce {
  0%   { transform: rotate(0deg) translateX(0); }
  25%  { transform: rotate(0deg) translateX(-20px); }
  50%  { transform: rotate(0deg) translateX(0); }
  75%  { transform: rotate(0deg) translateX(20px); }
  100% { transform: rotate(0deg) translateX(0); }
}
.animate-left-right-bounce {
  animation: leftRightBounce 3s ease-in-out infinite;
}
`}
            </style>
            <section className="z-50 relative">
                <Scrallupbtn />
            </section>

            <section id="home" className="relative overflow-hidden bg-white lg:ml-4 lg:mt-4 lg:mr-4  lg:rounded-[28px]   z-20 ">
                {/* Background Image */}
                <div className="h-[80%]">
                    <div className="absolute inset-0 z-0">
                        <img
                            src={mainbg}
                            alt="Hero background"
                            className="w-full h-[75%] md:h-[60%] 2xl:h-[55%] object-cover rounded-[28px] rounded-t-none  "
                        />

                    </div>

                </div>

                {/* Content Container */}
                <div className="container mx-auto px-4 py-20 md:py-[0rem] lg:py-[0rem]  relative z-10">
                    {/* Text Content */}
                    <div className="text-center max-w-[68rem] 2xl:max-w-[85%] mx-auto my-[7rem] md:my-0 ">
                        <h1 className="text-[42px] md:text-5xl lg:text-[83px]  max-w-[90%] md:max-w-[90%] 2xl:max-w-[100%] mx-auto font-bold text-blue-700 md:mb-6 leading-tight 2xl:leading-tight 2xl:pt-12">
                            A Complete Online Learning Hub for Every Student & Professional
                        </h1>
                        <p className="text-[21px] md:text-2xl font-bold text-black mb-11 mt-[1.7rem] leading-tight ">
                            Advance your academic journey and build technical ski'lls through expert-led guidance and globally recognized online courses.
                        </p>

                        {/* Buttons */}
                        <div className="btn flex flex-row  max-[380px]:flex-col  justify-center gap-4 mb-16 md:mb-24 rouned">
                            <button
                                className="px-8 py-3   relative  text-white font-semibold rounded-full   overflow-hidden bg-black transition-all duration-500 before:absolute before:inset-0 before:bg-gradient-to-r before:from-blue-600 before:to-blue-700 before:translate-x-[-100%] hover:before:translate-x-0 before:transition-transform before:duration-500 before:z-0 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                                <span className="relative z-10"> Start Learning</span>

                            </button>
                            <button
                                className="px-8 py-3   relative  text-white font-semibold rounded-full   overflow-hidden bg-[#0069af] transition-all duration-500 before:absolute before:inset-0 before:bg-gradient-to-r before:from-black before:to-black before:translate-x-[-100%] hover:before:translate-x-0 before:transition-transform before:duration-500 before:z-0 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500">
                                <span className="relative z-10">Join a Program</span>
                            </button>
                        </div>
                    </div>

                    {/* Hero Image */}
                    <div className="flex justify-center">
                        <img
                            src={posimg}
                            alt="POS system interface"
                            className="relative  max-w-full  w-full md:max-w-9xl lg:max-w-[85rem]  mb-10 md:mb-0 2xl:mt-[-7rem] mt-[-5.5rem] "
                        />
                    </div>
                </div>

                {/* Decorative Shapes */}
                <div className="absolute top-[34rem] left-[20rem] hidden lg:block">
                    <img
                        src={heroshape1}
                        alt="Decoration"
                        style={{
                            width: '1.5rem',
                            height: '1.5rem',
                            animation: 'leftRightBounce 5s ease-in-out infinite'
                        }}
                    />
                </div>
                <div className="absolute top-[24rem] right-[10rem] hidden lg:block">
                    <img
                        src={herosshape2}
                        alt="Decoration"
                        style={{
                            width: '1.5rem',
                            height: '1.5rem',
                            animation: 'leftRightBounce 5s ease-in-out infinite'
                        }}
                    />
                </div>

            </section>




     <section id="about" className="relative pb-20 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
    {/* Background decorative elements */}
    <div className="absolute top-0 right-0 w-64 h-64 bg-orange-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
    <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
    
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
           
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                About <span className="text-blue-500">Uni Academia</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Uni Academia is a specialized, fully online educational institute dedicated to bridging the gap between theoretical knowledge and professional excellence. We were established with a single goal: to empower students and professionals worldwide to achieve academic success and master the technical skills required for career growth.
            </p>
        </div>

 {/* Main Content Section */}
<div className="space-y-16 mb-20">
   

    
    <div className="grid lg:grid-cols-2 gap-12">
        {/* Mission */}
        <div className="bg-gradient-to-br from-orange-50 to-white rounded-xl p-8 border-l-4 border-orange-500">
            <div className="inline-block bg-orange-500 text-white px-4 py-1 rounded-md text-sm font-semibold mb-4">
                Mission
            </div>
            <p className="text-lg text-gray-700 leading-relaxed">
                To democratize <strong>academic support</strong> and <strong>technical proficiency</strong> across all communities, ensuring no student or professional is left behind in Sri Lanka's educational transformation journey.
            </p>
           
        </div>

        {/* Our Impact */}
        <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-8 border-l-4 border-blue-500">
            <div className="inline-block bg-blue-500 text-white px-4 py-1 rounded-md text-sm font-semibold mb-4">
                Vision
            </div>
            <p className="text-lg text-gray-700 leading-relaxed">
                Empowering Sri Lanka's academic and professional community with quality education, practical skills development, and career advancement opportunities.
            </p>
        </div>
    </div>

    {/* TURNING DATA INTO DECISIONS style section */}
    <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            TURNING <span className="text-orange-600">ACADEMIC POTENTIAL</span> INTO <span className="text-blue-600">PROFESSIONAL EXCELLENCE</span>
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed mb-8">
            Education is more than just coursework; it's the foundation for professional success. Don't just complete assignments; master the skills that matter. With us, you'll gain precision in academic writing, develop technical expertise for the modern workplace, and connect with mentors and peers who will elevate your career journey. Join our online community, engage with experts across all disciplines, and unlock your potential with industry-relevant education.
        </p>
        
        
    </div>

    {/* Dual-Focus Platform in clean layout */}
    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
            <div className="inline-block bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-1 rounded-md text-sm font-semibold mb-4">
                Academic Support
            </div>
            <p className="text-gray-700">
                Expert guidance, writing and editing assistance, research mentorship, and specialized help with theses and essays to ensure students excel in their university coursework (the "Uni Works").
            </p>
        </div>
        
        <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
            <div className="inline-block bg-gradient-to-r from-orange-500 to-orange-600 text-white px-4 py-1 rounded-md text-sm font-semibold mb-4">
                Technical Courses
            </div>
            <p className="text-gray-700">
                Industry-led training in high-demand software and standards, such as AutoCAD, SAP2000, BS Codes, and Eurocodes, providing career-ready skills for engineering and technical sectors.
            </p>
        </div>
    </div>
</div>



        {/* Core Values Section */}
        <div className="mb-20">
            <div className="text-center mb-12">
                <div className="inline-flex items-center px-4 py-2 bg-orange-50 rounded-full mb-4">
               
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                    Our <span className="text-orange-500">Core Values</span>
                </h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                    The principles that guide everything we do at Uni Academia
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Excellence */}
                <div className="group bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl hover:border-orange-300 border border-gray-100 hover:translate-y-[-5px] transition-all duration-300">
                  
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors">Excellence</h3>
                    <p className="text-gray-600">
                        Upholding the highest standards in both academic instruction and technical training.
                    </p>
                </div>

                {/* Integrity */}
                <div className="group bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl hover:border-blue-300 border border-gray-100 hover:translate-y-[-5px] transition-all duration-300">
                   
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">Integrity</h3>
                    <p className="text-gray-600">
                        Providing honest, ethical, and reliable guidance and support to all our students.
                    </p>
                </div>

                {/* Innovation */}
                <div className="group bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl hover:border-blue-300 border border-gray-100 hover:translate-y-[-5px] transition-all duration-300">
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">Innovation</h3>
                    <p className="text-gray-600">
                        Continuously updating our curriculum to reflect the latest industry standards and academic best practices.
                    </p>
                </div>

                {/* Empowerment */}
                <div className="group bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl hover:border-orange-300 border border-gray-100 hover:translate-y-[-5px] transition-all duration-300">
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors">Empowerment</h3>
                    <p className="text-gray-600">
                        Giving students the knowledge and confidence to take control of their academic and professional futures.
                    </p>
                </div>
            </div>
        </div>

        {/* Call to Action */}
        <div className="group bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-8 md:p-12 text-center text-white hover:shadow-2xl hover:from-orange-600 hover:to-orange-700 transition-all duration-300">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Bridge Theory with Practice?
            </h2>
            <p className="text-orange-100 text-lg mb-8 max-w-2xl mx-auto">
                Join thousands of students and professionals who have elevated their academic and career journeys with Uni Academia
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="#" className="px-8 py-4 bg-white text-orange-600 font-bold rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
                    Explore Our Programs
                </a>
                <a href="#" className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-all duration-300">
                    Contact Our Team
                </a>
            </div>
        </div>
    </div>

    {/* Add to your global CSS or Tailwind config for blob animation */}
    <style jsx>{`
        @keyframes blob {
            0% { transform: translate(0px, 0px) scale(1); }
            33% { transform: translate(30px, -50px) scale(1.1); }
            66% { transform: translate(-20px, 20px) scale(0.9); }
            100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
            animation: blob 7s infinite;
        }
        .animation-delay-2000 {
            animation-delay: 2s;
        }
    `}</style>
</section>


      {/* Software Key Features */}
<section
    id="software-features"
    className="m-auto px-4 sm:px-6 lg:px-8 bg-white w-[100%] 2xl:max-w-[70%] md:max-w-[90%] 2xl:mt-14"
>
    <div className="max-w-7xl mx-auto">
        <div className="flex flex-col xl:flex-row gap-8 lg:gap-12">
            
            {/* Left Side - Image */}
            <div className="xl:w-1/2">
                <img
                    src={features}
                    alt="Software Features"
                    className="w-[90%] h-[70%] object-cover rounded-xl mt-[50px] ml-5 md:ml-10"
                />
            </div>

            {/* Right Side - Features Grid */}
            <div className="xl:w-1/2">
                <div className="mb-8">
                    <h2 className="text-lg font-medium text-[#0045da] mb-3">
                        Academic & Technical Key Features
                    </h2>
                    <p className="text-[32px] 2xl:text-[3.2rem] font-bold text-black leading-tight max-w-3xl md:max-w-7xl mb-5">
                        High-quality learning tools designed to support your academic and professional grow
                    </p>
                </div>

                {/* 2x2 Grid of Feature Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 mb-[5rem] mt-[2.5rem]">

                    {/* Card 01 */}
                    <div className="bg-white rounded-xl hover:bg-gray-100 transition-all duration-300 mb-10 transform hover:-translate-y-2 hover:shadow-xl p-4">
                        <div className="text-xl font-bold text-white bg-[#ff7b00] w-11 h-11 flex items-center justify-center rounded-full mb-3">
                            01
                        </div>
                        <h3 className="text-xl md:text-xl font-semibold text-black mb-2">
                            Academic Support
                        </h3>
                        <p className="text-gray-600 text-sm md:text-[17px]">
                            Get clear guidance for assignments, reports, essays, and research with expert feedback.
                        </p>
                    </div>

                    {/* Card 02 */}
                    <div className="bg-white rounded-xl hover:bg-gray-100 transition-all duration-300 mb-10 transform hover:-translate-y-2 hover:shadow-xl p-4">
                        <div className="text-xl font-bold text-white bg-[#ff7b00] w-11 h-11 flex items-center justify-center rounded-full mb-3">
                            02
                        </div>
                        <h3 className="text-xl md:text-xl font-semibold text-black mb-2">
                            Technical Skill Training
                        </h3>
                        <p className="text-gray-600 text-sm md:text-[17px]">
                            Learn industry-demand software and standards through structured, easy-to-follow online lessons.
                        </p>
                    </div>

                    {/* Card 03 */}
                    <div className="bg-white rounded-xl hover:bg-gray-100 transition-all duration-300 mb-10 transform hover:-translate-y-2 hover:shadow-xl p-4">
                        <div className="text-xl font-bold text-white bg-[#ff7b00] w-11 h-11 flex items-center justify-center rounded-full mb-3">
                            03
                        </div>
                        <h3 className="text-xl md:text-xl font-semibold text-black mb-2">
                            Progress Tracking & Feedback
                        </h3>
                        <p className="text-gray-600 text-sm md:text-[17px]">
                           Monitor your learning progress with regular evaluations, guidance notes, and personalized improvement tips.
                        </p>
                    </div>

                    {/* Card 04 */}
                    <div className="bg-white rounded-xl hover:bg-gray-100 transition-all duration-300 mb-10 transform hover:-translate-y-2 hover:shadow-xl p-4">
                        <div className="text-xl font-bold text-white bg-[#ff7b00] w-11 h-11 flex items-center justify-center rounded-full mb-3">
                            04
                        </div>
                        <h3 className="text-xl md:text-xl font-semibold text-black mb-2">
                            Secure Online Learning
                        </h3>
                        <p className="text-gray-600 text-sm md:text-[17px]">
                            Enjoy a safe, reliable, distraction-free platform built for smooth learning anytime, anywhere.
                        </p>
                    </div>

                </div>
            </div>
        </div>
    </div> 
</section>


<section id="Learn">
    <div className="bg-white px-4 sm:px-6 lg:px-8 overflow-x-hidden">
        <div className="max-w-[100%] 2xl:max-w-[70%] mx-auto flex flex-col xl:flex-row gap-8 md:gap-12">

            {/* Image Section - Slide from Right */}
            <div className="xl:w-1/2 xl:order-2 flex items-center justify-center mb-10 animate-slide-right">
                <div className="md:h-[35rem]">
                    <img
                        src={price1}
                        alt="Pricing Visual"
                        className="xl:h-[80%] h-full object-cover xl:mt-[90px] md:ml-10"
                    />
                </div>
            </div>

            {/* Content Section - Slide from Left */}
            <div className="flex flex-col justify-center xl:w-1/2 xl:order-1 min-h-[50vh] py-8 animate-slide-left">

                {/* Small Heading */}
                <h1 className="text-[18px] font-medium text-[#0045da]  mb-3 animate-fade-up">
                    Who Can Learn With Uni Academia
                </h1>

                {/* Main Heading */}
                <h2 className="text-[32px] xl:text-[3.2rem] font-bold text-black leading-tight max-w-3xl md:max-w-7xl mb-5 animate-fade-up delay-1">
                    Our platform is designed to support a wide range of students and professionals.
                </h2>

                {/* Two Column List */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-[1.6rem]">

                    {/* Column 01 */}
                    <div className="space-y-3">
                        {[
                            'University Students',
                            'Diploma & HND Students',
                            'Research Scholars',
                            'Engineers & Technicians'
                        ].map((item, index) => (
                            <div
                                key={index}
                                className={`flex items-center group transition-all duration-300 animate-fade-up delay-${index + 1}`}
                            >
                                <div className="w-[25px] h-[25px] rounded-full border-2 border-gray-400 flex items-center justify-center mr-2 
                                    transition-all duration-300 group-hover:border-orange-500 group-hover:scale-110">
                                    <FaArrowRight className="text-gray-600 text-sm group-hover:text-orange-500 group-hover:translate-x-1 transition-all duration-300" />
                                </div>

                                <p className="text-[22px] lg:text-[23px] font-medium text-gray-500 group-hover:text-black transition-all duration-300">
                                    {item}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Column 02 */}
                    <div className="space-y-3">
                        {[
                            'Working Professionals',
                            'Architects & Designers',
                            'Job Seekers',
                            'International Students'
                        ].map((item, index) => (
                            <div
                                key={index}
                                className={`flex items-center group transition-all duration-300 animate-fade-up delay-${index + 1}`}
                            >
                                <div className="w-[25px] h-[25px] rounded-full border-2 border-gray-400 flex items-center justify-center mr-2
                                    transition-all duration-300 group-hover:border-orange-500 group-hover:scale-110">
                                    <FaArrowRight className="text-gray-600 text-sm group-hover:text-orange-500 group-hover:translate-x-1 transition-all duration-300" />
                                </div>

                                <p className="text-[22px] lg:text-[23px] font-medium text-gray-500 group-hover:text-black transition-all duration-300">
                                    {item}
                                </p>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </div>
    </div>
</section>









          

           


  {/* Uni Academia Banner Section - Dark Theme */}
<section className="bg-white-900 flex justify-center items-center py-16">
  <div className="relative w-full md:w-[90%] max-w-[95%] md:max-w-5xl bg-blue-600 rounded-2xl shadow-2xl overflow-hidden p-10 md:p-16 text-center">
    
    {/* Decorative Circles */}
    <div className="absolute top-5 left-5 w-16 h-16 border-2 border-orange-500 rounded-full opacity-20"></div>
    <div className="absolute bottom-10 right-10 w-24 h-24 border-2 border-orange-500 rounded-full opacity-15"></div>
    <div className="absolute top-32 right-20 w-12 h-12 border-2 border-orange-500 rounded-full opacity-20"></div>

    {/* Content */}
    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
      Elevate Your Academic & Technical Skills <br /> with <span className="text-black">Uni Academia Online!</span>
    </h1>

    <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto mb-10">
      Gain expert academic guidance and industry-led technical training from the comfort of your home. Unlock career-ready skills and excel in your studies with Uni Academia’s fully online courses.
    </p>

    {/* Action Buttons */}
    <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
   
      <button className="px-8 py-3 bg-orange-500 text-white rounded-full font-medium hover:bg-orange-600 transition-all duration-300">
        Enroll Now
      </button>
    </div>
  </div>
</section>


          {/* FAQ Section – Uni Academia New Design */}
<section id="faq" className="bg-gray-50 py-20">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header Section */}
        <div className="text-center mb-14">
            <p className="text-blue-500 text-sm font-semibold tracking-wide uppercase">
                Frequently Asked Questions
            </p>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 leading-tight">
                Answers to Your Common Questions
            </h1>

            <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-lg">
                Find clear explanations about our academic support, online training, and enrollment process.
            </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-5 max-w-[95%] mx-auto">
            {faqData.map((item, index) => (
                <div
                    key={index}
                    className="bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300"
                >
                    {/* Question Header */}
                    <button
                        onClick={() => toggleItem(index)}
                        className="w-full px-6 py-6 flex items-center justify-between text-left"
                    >
                        <h3 className="text-lg md:text-xl font-semibold text-gray-900">
                            {item.question}
                        </h3>

                        <span className={`transition-transform duration-300 ${openItem === index ? "rotate-180" : ""}`}>
                            {openItem === index ? (
                                <Minus className="w-7 h-7 text-orange-500" />
                            ) : (
                                <Plus className="w-7 h-7 text-gray-600" />
                            )}
                        </span>
                    </button>

                    {/* Answer */}
                    <div
                        className={`transition-all duration-300 overflow-hidden ${
                            openItem === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                        }`}
                    >
                        <div className="px-6 pb-6 text-gray-600 text-base leading-relaxed">
                            {item.answer}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
</section>


{/*Contacct section*/}
            <section  id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 z-50">
                <div className="max-w-7xl mx-auto 2xl:w-[70%]">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                        {/* Left Side - Image and Stats */}
                        <div className="relative order-1 lg:order-1 flex justify-center items-center ">
                            <img src={contactimg} alt="Contact" className="h-[20rem] md:h-[30rem] lg:h-[25rem] " />
                        </div>

                        {/* Right Side - Contact Form */}
                        <div className="order-2 lg:order-2">
                            <div className="mb-8">
                                <p className="text-blue-600 font-semibold text-[18px] mb-3 uppercase tracking-wide">Contact Us</p>
                                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
                                    Get in Touch! Reach Out to Us Today
                                </h2>
                            </div>

                            {/* Contact Form */}
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <input
                                            type="text"
                                            name="fullName"
                                            value={formData.fullName}
                                            onChange={handleInputChange}
                                            placeholder="Full Name*"
                                            className="w-full px-4 py-3  mb-3  border border-gray-400 rounded-lg focus:ring- focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors bg-white"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            placeholder="Email*"
                                            className="w-full px-4 py-3 border border-gray-400 rounded-lg focus:ring- focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors bg-white"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <input
                                            type="tel"
                                            name="mobile"
                                            value={formData.mobile}
                                            onChange={handleInputChange}
                                            placeholder="Mobile*"
                                            className="w-full px-4   mb-3  py-3 border border-gray-400 rounded-lg focus:ring- focus:ring-orange-500 focus:border-orange-500 outline-none transition-colors bg-white"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <input
                                            type="text"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleInputChange}
                                            placeholder="Subject*"
                                            className="w-full px-4  mb-3 py-3 border border-gray-400 rounded-lg focus:ring- focus:ring-orange-500 focus:border-orange-500 outline-none transition-colors bg-white"
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                <textarea
                    name="projectDetails"
                    value={formData.projectDetails}
                    onChange={handleInputChange}
                    placeholder="Write Project Details*"
                    rows={5}
                    className="w-full px-4 py-3 border mb-5 border-gray-400 rounded-lg focus:ring- focus:ring-orange-500 focus:border-orange-500 outline-none transition-colors resize-none bg-white"
                    required
                />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full md:w-0  md:px-4 py-3    bg-orange-500 text-white font-semibold rounded-full  relative overflow-hidden   transition-all duration-500 before:absolute before:inset-0 before:bg-gradient-to-r before:from-black before:to-black before:translate-x-[-100%] hover:before:translate-x-0 before:transition-transform before:duration-500 before:z-0 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 min-w-[160px]"
                                >
                                    <span className="relative z-10">Send Message</span>
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>


            <section className="z-0">
                <Footeer/>
            </section>
        </>

    )
};
export default Hero;