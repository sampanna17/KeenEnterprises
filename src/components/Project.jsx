import React, { useState, useEffect, useRef } from "react";

// Custom styles for professional design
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
      transform: translateX(-60px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes slideInRight {
    from {
      opacity: 0;
      transform: translateX(60px);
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
  
  @keyframes float {
    0%, 100% {
      transform: translateY(0px);
    }
    50% {
      transform: translateY(-15px);
    }
  }
  
  @keyframes shimmer {
    0% {
      background-position: -200% 0;
    }
    100% {
      background-position: 200% 0;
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
  
  .animate-float {
    animation: float 4s ease-in-out infinite;
  }
  
  .animation-delay-200 { animation-delay: 0.2s; opacity: 0; }
  .animation-delay-400 { animation-delay: 0.4s; opacity: 0; }
  .animation-delay-600 { animation-delay: 0.6s; opacity: 0; }
  .animation-delay-800 { animation-delay: 0.8s; opacity: 0; }
  .animation-delay-1000 { animation-delay: 1s; opacity: 0; }
  .animation-delay-1200 { animation-delay: 1.2s; opacity: 0; }
  .animation-delay-1400 { animation-delay: 1.4s; opacity: 0; }
  .animation-delay-1600 { animation-delay: 1.6s; opacity: 0; }
  
  .gradient-text {
    background: linear-gradient(135deg, #10b981, #059669, #047857);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  .client-card {
    transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    backdrop-filter: blur(20px);
    position: relative;
    overflow: hidden;
    border: 1px solid rgba(16, 185, 129, 0.1);
    background: rgba(255, 255, 255, 0.95);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  }
  
  .client-card:hover {
    transform: translateY(-12px) scale(1.02);
    box-shadow: 0 35px 70px rgba(16, 185, 129, 0.15), 0 15px 35px rgba(0, 0, 0, 0.1);
    border-color: rgba(16, 185, 129, 0.3);
  }
  
  .client-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(16, 185, 129, 0.05), transparent);
    transition: left 0.8s ease-in-out;
    z-index: 2;
    pointer-events: none;
  }
  
  .client-card:hover::before {
    left: 100%;
  }
  
  .premium-card {
    background: linear-gradient(135deg, rgba(16, 185, 129, 0.03), rgba(5, 150, 105, 0.02));
    border: 2px solid rgba(16, 185, 129, 0.15);
    box-shadow: 0 8px 32px rgba(16, 185, 129, 0.1);
  }
  
  .premium-card:hover {
    background: linear-gradient(135deg, rgba(16, 185, 129, 0.08), rgba(5, 150, 105, 0.05));
    border-color: rgba(16, 185, 129, 0.3);
    transform: translateY(-16px) scale(1.03);
    box-shadow: 0 40px 80px rgba(16, 185, 129, 0.2), 0 20px 40px rgba(0, 0, 0, 0.15);
  }
  
  .client-image {
    transition: all 0.7s cubic-bezier(0.16, 1, 0.3, 1);
    filter: brightness(0.9) contrast(1.1);
  }
  
  .client-card:hover .client-image {
    filter: brightness(1.1) contrast(1.2) saturate(1.1);
    transform: scale(1.1);
  }
  
  .client-logo {
    transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  }
  
  .client-card:hover .client-logo {
    transform: scale(1.1) rotate(2deg);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3);
  }
  
  .line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  
  .show-more-btn {
    transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
    position: relative;
    overflow: hidden;
    background: linear-gradient(135deg, #10b981, #059669);
  }
  
  .show-more-btn::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #059669, #047857);
    transition: left 0.5s ease-in-out;
    z-index: -1;
  }
  
  .show-more-btn:hover::before {
    left: 0;
  }
  
  .show-more-btn:hover {
    transform: translateY(-4px);
    box-shadow: 0 20px 40px rgba(16, 185, 129, 0.3);
  }
  
  .stats-card {
    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  }
  
  .stats-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 30px rgba(16, 185, 129, 0.1);
  }
  
  .expandable-section {
    max-height: 0;
    opacity: 0;
    overflow: hidden;
    transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
  }
  
  .expandable-section.expanded {
    max-height: 2000px;
    opacity: 1;
  }
  
  .sector-badge {
    transition: all 0.3s ease;
  }
  
  .sector-badge:hover {
    transform: scale(1.05);
    background: linear-gradient(135deg, #10b981, #059669);
    color: white;
  }
  
  .grid-pattern {
    background-image: radial-gradient(circle at 1px 1px, rgba(16, 185, 129, 0.1) 1px, transparent 0);
    background-size: 25px 25px;
  }
  
  .shimmer-effect {
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
    background-size: 200% 100%;
    animation: shimmer 2s infinite;
  }
`;

const Project = () => {
  const [isVisible, setIsVisible] = useState({});
  const [showMoreClients, setShowMoreClients] = useState(false);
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

    const elements = document.querySelectorAll('[id^="project-"]');
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, [showMoreClients]);

  const mainClients = [
    {
      id: "mega-bank",
      name: "MEGA BANK NEPAL LIMITED",
      type: "CORPORATE OFFICE",
      location: "KANTIPATH, KATHMANDU",
      sector: "Banking",
      premium: true,
      description: "Complete corporate office interior design and renovation",
      image: "/src/assets/services3.jpg",
      color: "from-blue-500 to-blue-600",
    },
    {
      id: "sunrise-bank",
      name: "SUNRISE BANK LIMITED",
      type: "MULTIPLE BRANCHES",
      location: "Sankhamul, Sita Paila, Hetauda & More",
      sector: "Banking",
      premium: true,
      description: "Branch offices and priority banking lounge design",
      image: "/src/assets/services4.jpg",
      color: "from-orange-500 to-red-600",
    },
    {
      id: "prudential",
      name: "PRUDENTIAL INSURANCE CO LTD",
      type: "CORPORATE OFFICE",
      location: "KAMALADI, KATHMANDU",
      sector: "Insurance",
      premium: true,
      description: "Modern corporate office space design",
      image: "/src/assets/services5.jpg",
      color: "from-purple-500 to-indigo-600",
    },
    {
      id: "dcbl-bank",
      name: "DCBL BANK LTD",
      type: "HEAD OFFICE & BRANCHES",
      location: "KAMALADI, KATHMANDU",
      sector: "Banking",
      premium: true,
      description: "Head office and multiple branch extensions",
      image: "/src/assets/services6.jpg",
      color: "from-teal-500 to-cyan-600",
    },
  ];

  const additionalClients = [
    {
      id: "shangrila",
      name: "SHANGRILA DEVELOPMENT BANK LIMITED",
      type: "HEAD OFFICE & BRANCHES",
      location: "BHARATPUR & NEW ROAD BRANCH",
      sector: "Banking",
      description: "Complete banking facility design",
      image: "/src/assets/services7.jpg",
      color: "from-emerald-500 to-green-600",
    },
    {
      id: "oriental",
      name: "ORIENTAL INSURANCE OFFICE",
      type: "CORPORATE OFFICE",
      location: "KANTIPATH, KATHMANDU",
      sector: "Insurance",
      description: "Professional insurance office design",
      image: "/src/assets/services8.jpg",
      color: "from-amber-500 to-yellow-600",
    },
    {
      id: "gurans",
      name: "GURANS INSURANCE CO LTD",
      type: "CORPORATE OFFICE",
      location: "TIN KUNE, KATHMANDU",
      sector: "Insurance",
      description: "Modern insurance office interior",
      image: "/src/assets/services9.jpg",
      color: "from-rose-500 to-pink-600",
    },
    {
      id: "kasthamandap",
      name: "KASTHAMANDAP DEVELOPMENT BANK LTD",
      type: "CORPORATE OFFICE & BRANCHES",
      location: "TAMARAKAR PLAZA & MULTIPLE BRANCHES",
      sector: "Banking",
      description: "Comprehensive banking facility design",
      image: "/src/assets/services10.jpg",
      color: "from-violet-500 to-purple-600",
    },
    {
      id: "ime",
      name: "IME FINANCIAL INSTITUTION LTD",
      type: "CORPORATE OFFICE & MAIN BRANCH",
      location: "PANI POKHARI, KATHMANDU",
      sector: "Financial Services",
      description: "Complete financial institution design",
      image: "/src/assets/services11.jpg",
      color: "from-slate-500 to-gray-600",
    },
  ];

  const stats = [
    { number: "15+", label: "Major Clients", icon: "🏢" },
    { number: "25+", label: "Projects Completed", icon: "✅" },
    { number: "3", label: "Sectors Served", icon: "🎯" },
    { number: "100%", label: "Client Satisfaction", icon: "⭐" },
  ];

  const sectors = ["Banking", "Insurance", "Financial Services"];

  const renderClientCard = (client, index, isPremium = false) => (
    <div
      key={client.id}
      id={`project-${client.id}`}
      className={`client-card ${
        isPremium ? "premium-card" : ""
      } rounded-3xl overflow-hidden h-full group ${
        isVisible[`project-${client.id}`]
          ? `animate-fade-in-up animation-delay-${200 + index * 200}`
          : "opacity-0"
      }`}
    >
      {/* Card Image Header */}
      <div className="relative h-48 overflow-hidden z-10">
        <img
          src={client.image}
          alt={client.name}
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 client-image"
          onError={(e) => {
            e.target.src =
              "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop&crop=entropy&auto=format&q=80";
          }}
        />

        {/* Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-20"></div>

        {/* Premium Badge */}
        {isPremium && (
          <div className="absolute top-4 right-4 z-30">
            <div className="flex items-center space-x-2 bg-white/20 backdrop-blur-lg rounded-full px-3 py-1">
              <div className="w-2 h-2 bg-amber-400 rounded-full shimmer-effect"></div>
              <span className="text-white text-xs font-semibold">PREMIUM</span>
            </div>
          </div>
        )}

        {/* Sector Badge */}
        <div className="absolute top-4 left-4 z-30">
          <div
            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-lg ${
              isPremium
                ? "bg-white/20 text-white border border-white/30"
                : "bg-green-500/20 text-white border border-green-400/30"
            }`}
          >
            {client.sector}
          </div>
        </div>

        {/* Floating Logo */}
        <div className="absolute bottom-4 left-4 z-30">
          <div
            className={`w-16 h-16 bg-gradient-to-br ${
              client.color || "from-green-500 to-emerald-600"
            } rounded-2xl flex items-center justify-center client-logo backdrop-blur-lg shadow-2xl`}
          >
            <span className="text-white font-bold text-sm">
              {client.name
                .split(" ")
                .map((word) => word[0])
                .join("")
                .substring(0, 2)}
            </span>
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6 bg-white/95 backdrop-blur-xl relative z-20">
        {/* Client Name */}
        <h3 className="font-playfair text-lg font-bold text-gray-800 mb-2 leading-tight line-clamp-2">
          {client.name}
        </h3>

        {/* Project Type */}
        <div className="flex items-center mb-3">
          <div
            className={`w-1 h-4 bg-gradient-to-b ${
              client.color || "from-green-500 to-emerald-600"
            } rounded-full mr-3`}
          ></div>
          <p className="font-inter text-gray-600 font-medium text-sm">
            {client.type}
          </p>
        </div>

        {/* Location */}
        <div className="flex items-center mb-4">
          <svg
            className="w-4 h-4 text-gray-400 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          <p className="font-inter text-gray-500 text-xs leading-relaxed line-clamp-2">
            {client.location}
          </p>
        </div>

        {/* Description */}
        <p className="font-inter text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2">
          {client.description}
        </p>

        {/* Bottom Elements */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          {/* Accent Line */}
          <div
            className={`w-12 h-1 bg-gradient-to-r ${
              client.color || "from-green-500 to-emerald-600"
            } rounded-full`}
          ></div>

          {/* View Project Button */}
          <button className="inline-flex items-center text-gray-400 hover:text-gray-600 transition-colors duration-300 group/btn">
            <span className="font-inter text-xs font-medium mr-2">
              View Project
            </span>
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Hover Glow Effect */}
      <div
        className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl bg-gradient-to-r ${
          client.color || "from-green-500/10 to-emerald-600/10"
        } blur-xl z-0`}
      ></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-green-50/30 to-emerald-50/50 py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-green-200/20 to-emerald-200/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-float"></div>
      <div
        className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-green-200/20 to-emerald-200/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 animate-float"
        style={{ animationDelay: "2s" }}
      ></div>

      {/* Additional floating elements */}
      <div
        className="absolute top-1/4 right-1/4 w-32 h-32 bg-gradient-to-br from-blue-200/10 to-purple-200/10 rounded-full blur-2xl animate-float"
        style={{ animationDelay: "1s" }}
      ></div>
      <div
        className="absolute bottom-1/4 left-1/4 w-24 h-24 bg-gradient-to-br from-orange-200/10 to-red-200/10 rounded-full blur-2xl animate-float"
        style={{ animationDelay: "3s" }}
      ></div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 grid-pattern opacity-20"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div
            id="project-header"
            className={
              isVisible["project-header"] ? "animate-fade-in-up" : "opacity-0"
            }
          >
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-100 to-emerald-100 rounded-full mb-8">
              <span className="font-inter text-green-700 text-sm font-semibold tracking-wide uppercase">
                PORTFOLIO OF EXCELLENCE
              </span>
            </div>

            <h2 className="font-playfair text-5xl lg:text-6xl font-bold mb-6">
              <span className="gradient-text">NOTABLE PROJECTS</span>
              <br />
              <span className="text-gray-700">& CLIENTS</span>
            </h2>

            <div className="w-32 h-1.5 bg-gradient-to-r from-green-500 to-emerald-600 mx-auto rounded-full mb-8"></div>

            <p className="font-inter text-gray-600 text-xl max-w-4xl mx-auto leading-relaxed">
              Trusted by leading financial institutions and corporate entities
              across Nepal. Our portfolio showcases a diverse range of
              successful projects that demonstrate our expertise in creating
              sophisticated, functional spaces.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div
          id="project-stats"
          className={`grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16 ${
            isVisible["project-stats"]
              ? "animate-scale-in animation-delay-400"
              : "opacity-0"
          }`}
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className="stats-card bg-white/80 backdrop-blur-xl rounded-2xl p-6 text-center"
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="font-playfair text-3xl font-bold text-gray-800 mb-1">
                {stat.number}
              </div>
              <div className="font-inter text-gray-600 text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Sectors Badge */}
        <div
          id="project-sectors"
          className={`text-center mb-12 ${
            isVisible["project-sectors"]
              ? "animate-fade-in-up animation-delay-600"
              : "opacity-0"
          }`}
        >
          <h3 className="font-inter text-lg font-semibold text-gray-700 mb-4">
            SECTORS WE SERVE
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {sectors.map((sector, index) => (
              <span
                key={index}
                className="sector-badge px-6 py-3 bg-white/80 backdrop-blur-xl border border-green-200 rounded-full font-inter text-gray-700 font-medium"
              >
                {sector}
              </span>
            ))}
          </div>
        </div>

        {/* Main Clients Grid */}
        <div className="mb-12">
          <h3
            id="project-main-title"
            className={`font-playfair text-3xl font-bold text-center text-gray-800 mb-12 ${
              isVisible["project-main-title"]
                ? "animate-slide-in-left animation-delay-800"
                : "opacity-0"
            }`}
          >
            FEATURED CLIENTS
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
            {mainClients.map((client, index) =>
              renderClientCard(client, index, true)
            )}
          </div>
        </div>

        {/* Show More Button */}
        <div className="text-center mb-12">
          <button
            onClick={() => setShowMoreClients(!showMoreClients)}
            className="show-more-btn inline-flex items-center px-10 py-4 text-white font-inter font-semibold rounded-full relative z-10 transition-all duration-500"
          >
            <span className="mr-3">
              {showMoreClients ? "Show Less Clients" : "Show More Clients"}
            </span>
            <svg
              className={`w-6 h-6 transition-transform duration-300 ${
                showMoreClients ? "rotate-180" : ""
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

        {/* Additional Clients - Expandable */}
        <div
          className={`expandable-section ${showMoreClients ? "expanded" : ""}`}
        >
          <h3 className="font-playfair text-3xl font-bold text-center text-gray-800 mb-12">
            ADDITIONAL CLIENTS
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {additionalClients.map((client, index) =>
              renderClientCard(client, index, false)
            )}
          </div>
        </div>

        {/* Call to Action */}
        <div
          id="project-cta"
          className={`text-center bg-gradient-to-r from-green-500 to-emerald-600 rounded-3xl p-12 ${
            isVisible["project-cta"]
              ? "animate-scale-in animation-delay-1200"
              : "opacity-0"
          }`}
        >
          <h3 className="font-playfair text-3xl font-bold text-white mb-4">
            Ready to Join Our Elite Clientele?
          </h3>
          <p className="font-inter text-green-100 text-lg mb-8 max-w-2xl mx-auto">
            Experience the same level of excellence that has made us the
            preferred choice for Nepal's leading financial institutions.
          </p>
          <button className="inline-flex items-center px-8 py-4 bg-white text-green-600 font-inter font-semibold rounded-full hover:bg-green-50 transition-all duration-300">
            Start Your Project
            <svg
              className="w-5 h-5 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </button>
        </div>

        {/* Bottom decorative element */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-3">
            <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-green-500"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <div className="font-inter text-green-600 text-sm font-medium">
              KEEN ENTERPRISES
            </div>
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <div className="w-12 h-0.5 bg-gradient-to-l from-transparent to-green-500"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Project;
