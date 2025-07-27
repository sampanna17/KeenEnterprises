import React, { useState, useEffect, useRef } from "react";
import services1 from "../assets/services1.jpg";
import services2 from "../assets/services2.png";
import services3 from "../assets/services3.jpg";
import services4 from "../assets/services4.jpg";
import services5 from "../assets/services5.jpg";
import services6 from "../assets/services6.jpg";

// Custom styles for modern elegant design
const customStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&family=Playfair+Display:wght@400;500;600;700;800;900&family=Poppins:wght@100;200;300;400;500;600;700;800;900&display=swap');
  
  .font-inter { font-family: 'Inter', sans-serif; }
  .font-playfair { font-family: 'Playfair Display', serif; }
  .font-poppins { font-family: 'Poppins', sans-serif; }
  
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(50px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes slideInLeft {
    from {
      opacity: 0;
      transform: translateX(-50px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes slideInRight {
    from {
      opacity: 0;
      transform: translateX(50px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes scaleIn {
    from {
      opacity: 0;
      transform: scale(0.8);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
  
  @keyframes pulse {
    0%, 100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.05);
    }
  }
  
  .animate-fade-in-up {
    animation: fadeInUp 1s ease-out forwards;
  }
  
  .animate-slide-in-left {
    animation: slideInLeft 1s ease-out forwards;
  }
  
  .animate-slide-in-right {
    animation: slideInRight 1s ease-out forwards;
  }
  
  .animate-scale-in {
    animation: scaleIn 0.8s ease-out forwards;
  }
  
  .animate-pulse {
    animation: pulse 2s infinite;
  }
  
  .animation-delay-200 { animation-delay: 0.2s; opacity: 0; }
  .animation-delay-400 { animation-delay: 0.4s; opacity: 0; }
  .animation-delay-600 { animation-delay: 0.6s; opacity: 0; }
  .animation-delay-800 { animation-delay: 0.8s; opacity: 0; }
  
  .gradient-text {
    background: linear-gradient(135deg, #10b981, #059669, #047857);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  .sector-card {
    transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    backdrop-filter: blur(20px);
    position: relative;
    overflow: hidden;
    border: 1px solid rgba(16, 185, 129, 0.1);
  }
  
  .sector-card:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 25px 50px rgba(16, 185, 129, 0.15), 0 8px 25px rgba(0, 0, 0, 0.1);
    border-color: rgba(16, 185, 129, 0.3);
  }
  
  .sector-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
    transition: left 0.6s ease-in-out;
  }
  
  .sector-card:hover::before {
    left: 100%;
  }
  
  .sector-image {
    transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  }
  
  .sector-card:hover .sector-image {
    transform: scale(1.1);
    filter: brightness(1.1) saturate(1.2);
  }
  
  .sector-content {
    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  }
  
  .sector-card:hover .sector-content {
    transform: translateY(-4px);
  }
  
  .sector-title {
    transition: all 0.3s ease;
  }
  
  .sector-card:hover .sector-title {
    color: #047857;
    transform: translateX(4px);
  }
  
  .more-sectors-btn {
    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    position: relative;
    overflow: hidden;
  }
  
  .more-sectors-btn::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #10b981, #059669);
    transition: left 0.4s ease-in-out;
    z-index: -1;
  }
  
  .more-sectors-btn:hover::before {
    left: 0;
  }
  
  .more-sectors-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(16, 185, 129, 0.3);
    color: white;
  }
  
  .sector-expanded {
    max-height: 2000px;
    opacity: 1;
    transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
  }
  
  .sector-collapsed {
    max-height: 0;
    opacity: 0;
    overflow: hidden;
    transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
  }
  
  .accent-line {
    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  }
  
  .sector-card:hover .accent-line {
    width: 80px;
    background: linear-gradient(135deg, #10b981, #059669, #047857);
  }
`;

const Sector = () => {
  const [isVisible, setIsVisible] = useState({});
  const [showMoreSectors, setShowMoreSectors] = useState(false);
  const observerRef = useRef(null);

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = customStyles;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('[id^="sector-"]');
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, [showMoreSectors]);

  const mainSectors = [
    {
      id: "residential",
      title: "RESIDENTIAL INTERIOR DESIGN",
      description:
        "Designing spaces in homes (houses, apartments, quarters) including living rooms, bedrooms, kitchens, bathrooms, and more.",
      points: [
        "Focus on creating comfortable, aesthetically pleasing, and functional living environments.",
      ],
      image: services1,
      delay: "animation-delay-200",
    },
    {
      id: "office-space",
      title: "OFFICE SPACE",
      description:
        "Design of working spaces and service delivery centers for Private Offices, Government Offices, Non-Government Offices.",
      points: [
        "The design considers functionality, branding, and user experience.",
      ],
      image: services2,
      delay: "animation-delay-400",
    },
  ];

  const additionalSectors = [
    {
      id: "hospitality",
      title: "HOSPITALITY DESIGN",
      description: "Design on spaces like hotels, resorts, and restaurants.",
      points: [
        "Focus on creating an inviting, luxurious, and practical environment for guests.",
      ],
      image: services3,
      delay: "animation-delay-200",
    },
    {
      id: "healthcare",
      title: "HEALTHCARE DESIGN",
      description:
        "It involves designing hospitals, clinics, and other healthcare facilities.",
      points: [
        "It emphasizes functionality, safety, and the well-being of patients, while also considering aesthetics.",
      ],
      image: services4,
      delay: "animation-delay-400",
    },
    {
      id: "retail",
      title: "RETAIL DESIGN",
      description:
        "Deals with designing stores, boutiques, and shopping malls.",
      points: [
        "Focusing on customer experience, product display, and brand identity.",
        "Example: A high-end fashion store with elegant display cases, mirrors, and soft lighting to highlight luxury clothing and accessories.",
      ],
      image: services5,
      delay: "animation-delay-600",
    },
  ];

  const renderSectorCard = (sector) => (
    <div
      key={sector.id}
      id={`sector-${sector.id}`}
      className={`sector-card bg-white/70 backdrop-blur-xl rounded-2xl p-8 h-full ${
        isVisible[`sector-${sector.id}`]
          ? `animate-fade-in-up ${sector.delay}`
          : "opacity-0"
      }`}
    >
      <div className="relative overflow-hidden rounded-xl mb-6 h-64">
        <img
          src={sector.image}
          alt={sector.title}
          className="sector-image w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
      </div>

      <div className="sector-content">
        <div className="accent-line w-12 h-1 bg-gradient-to-r from-green-500 to-green-600 mb-4 rounded-full"></div>

        <h3 className="sector-title font-playfair text-xl font-bold text-gray-800 mb-4 leading-tight">
          {sector.title}
        </h3>

        <p className="font-inter text-gray-600 leading-relaxed mb-4 text-sm">
          {sector.description}
        </p>

        <ul className="space-y-2">
          {sector.points.map((point, index) => (
            <li key={index} className="flex items-start">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
              <span className="font-inter text-gray-600 text-sm leading-relaxed">
                {point}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-green-50/30 to-emerald-50/50 py-20 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-green-200/20 to-emerald-200/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-green-200/20 to-emerald-200/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-green-100/50 rounded-full mb-6">
            <span className="font-inter text-green-700 text-sm font-medium tracking-wide uppercase">
              KEEN ENTERPRISES
            </span>
          </div>

          <h2 className="font-playfair text-5xl lg:text-6xl font-bold mb-6">
            <span className="gradient-text">SECTORS</span>
          </h2>

          <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-emerald-600 mx-auto rounded-full mb-8"></div>

          <p className="font-inter text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
            Discover our comprehensive range of design solutions across various
            sectors, each tailored to meet specific industry requirements and
            aesthetic preferences.
          </p>
        </div>

        {/* Main Sectors Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {mainSectors.map(renderSectorCard)}
        </div>

        {/* More Sectors Button */}
        <div className="text-center mb-12">
          <button
            onClick={() => setShowMoreSectors(!showMoreSectors)}
            className="more-sectors-btn inline-flex items-center px-8 py-4 bg-white border-2 border-green-500 text-green-700 font-inter font-semibold rounded-full relative z-10 transition-all duration-300"
          >
            <span className="mr-2">
              {showMoreSectors ? "Show Less Sectors" : "More Sectors"}
            </span>
            <svg
              className={`w-5 h-5 transition-transform duration-300 ${
                showMoreSectors ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
        </div>

        {/* Additional Sectors - Expandable */}
        <div
          className={showMoreSectors ? "sector-expanded" : "sector-collapsed"}
        >
          <div className="grid lg:grid-cols-3 gap-8">
            {additionalSectors.map(renderSectorCard)}
          </div>
        </div>

        {/* Bottom decorative element */}
        <div className="mt-20 text-center">
          <div className="inline-flex items-center space-x-2">
            <div className="w-8 h-0.5 bg-gradient-to-r from-transparent to-green-500"></div>
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <div className="w-8 h-0.5 bg-gradient-to-l from-transparent to-green-500"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sector;
