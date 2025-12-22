import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const Project = () => {
  const [isVisible, setIsVisible] = useState({});
  const [showMoreWorks, setShowMoreWorks] = useState(false);
  const observerRef = useRef(null);
  const navigate = useNavigate()

  const handleStartProject = () => {
    navigate("/contact-us")
    setTimeout(() => {
      const contactSection = document.getElementById("contact-form")
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    }, 100)
  }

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

    const elements = document.querySelectorAll('[id^="work-"]');
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, [showMoreWorks]);

  const featuredWorks = [
    {
      id: "corporate-office",
      type: "CORPORATE OFFICE DESIGN",
      description: "Complete interior design and renovation for leading financial institutions",
      icon: "🏢",
      color: "bg-gradient-to-br from-blue-50 to-blue-100",
      borderColor: "border-blue-200",
      textColor: "text-blue-600",
      iconBg: "bg-blue-100"
    },
    {
      id: "bank-branches",
      type: "BANK BRANCH DESIGN",
      description: "Modern branch offices and priority banking lounges with optimal workflow",
      icon: "🏦",
      color: "bg-gradient-to-br from-emerald-50 to-green-100",
      borderColor: "border-emerald-200",
      textColor: "text-emerald-600",
      iconBg: "bg-emerald-100"
    },
    {
      id: "head-office",
      type: "HEAD OFFICE DESIGN",
      description: "Executive offices and administrative spaces for corporate headquarters",
      icon: "🎯",
      color: "bg-gradient-to-br from-purple-50 to-purple-100",
      borderColor: "border-purple-200",
      textColor: "text-purple-600",
      iconBg: "bg-purple-100"
    },
    {
      id: "insurance-office",
      type: "INSURANCE OFFICE DESIGN",
      description: "Professional spaces for insurance companies with client meeting areas",
      icon: "🛡️",
      color: "bg-gradient-to-br from-amber-50 to-amber-100",
      borderColor: "border-amber-200",
      textColor: "text-amber-600",
      iconBg: "bg-amber-100"
    },
  ];

  const additionalWorks = [
    {
      id: "financial-institution",
      type: "FINANCIAL INSTITUTION DESIGN",
      description: "Complete design solutions for various financial service providers",
      icon: "💰",
      color: "bg-gradient-to-br from-teal-50 to-cyan-100",
      borderColor: "border-teal-200",
      textColor: "text-teal-600",
      iconBg: "bg-teal-100"
    },
    {
      id: "development-bank",
      type: "DEVELOPMENT BANK DESIGN",
      description: "Modern banking facilities for development banks across regions",
      icon: "📈",
      color: "bg-gradient-to-br from-rose-50 to-pink-100",
      borderColor: "border-rose-200",
      textColor: "text-rose-600",
      iconBg: "bg-rose-100"
    },
    {
      id: "multi-branch",
      type: "MULTI-BRANCH PROJECTS",
      description: "Consistent design implementation across multiple branch locations",
      icon: "🌐",
      color: "bg-gradient-to-br from-violet-50 to-violet-100",
      borderColor: "border-violet-200",
      textColor: "text-violet-600",
      iconBg: "bg-violet-100"
    },
    {
      id: "premium-lounges",
      type: "PREMIUM BANKING LOUNGES",
      description: "Exclusive VIP and priority banking areas with luxury finishes",
      icon: "⭐",
      color: "bg-gradient-to-br from-yellow-50 to-yellow-100",
      borderColor: "border-yellow-200",
      textColor: "text-yellow-600",
      iconBg: "bg-yellow-100"
    },
  ];

  const workTypes = ["Corporate Office", "Bank Branches", "Head Office", "Insurance Office", "Financial Institutions"];

  const renderWorkCard = (work, index, isFeatured = false) => (
    <div
      key={work.id}
      id={`work-${work.id}`}
      className={`
        group relative overflow-hidden rounded-2xl 
        ${work.color} ${work.borderColor} border
        transition-all duration-500 hover:scale-[1.02] hover:-translate-y-2
        shadow-lg hover:shadow-2xl
        ${isVisible[`work-${work.id}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
      `}
      style={{ 
        transitionDelay: `${index * 100}ms`,
        transitionProperty: 'opacity, transform'
      }}
    >
      {/* Accent border on left */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#6B7F59] to-[#8AA67A]"></div>
      
      <div className="p-8 flex flex-col h-full">
        {/* Icon Section */}
        <div className="mb-6">
          <div className={`inline-flex p-4 rounded-xl ${work.iconBg} mb-4 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
            <span className="text-3xl">{work.icon}</span>
          </div>
        </div>

        {/* Work Type */}
        <h3 className={`font-playfair text-2xl font-bold ${work.textColor} mb-4 leading-tight`}>
          {work.type}
        </h3>

        {/* Description */}
        <p className="font-inter text-gray-600 text-sm leading-relaxed mb-6 flex-1">
          {work.description}
        </p>

        {/* Bottom indicator */}
        <div className="mt-auto pt-6 border-t border-gray-200/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></div>
              <span className="font-inter text-xs text-gray-500">
                Specialized Service
              </span>
            </div>
            <svg className="w-5 h-5 text-gray-400 group-hover:text-[#6B7F59] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-[#6B7F59]/10 to-[#8AA67A]/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-[#6B7F59]/10 to-[#8AA67A]/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="mb-8">
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#6B7F59]/10 to-[#8AA67A]/10 rounded-full mb-6">
              <span className="font-inter text-[#6B7F59] text-sm font-semibold tracking-wide uppercase">
                OUR EXPERTISE PORTFOLIO
              </span>
            </div>

            <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6B7F59] to-[#8AA67A]">
                FEATURED WORK
              </span>
              <br />
              <span className="text-gray-800">CATEGORIES</span>
            </h1>

            <div className="w-32 h-1.5 bg-gradient-to-r from-[#6B7F59] to-[#8AA67A] mx-auto rounded-full mb-8"></div>

            <p className="font-inter text-gray-600 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed">
              Specializing in sophisticated commercial interiors for Nepal's leading financial sector. 
              Our portfolio showcases diverse expertise in creating functional, beautiful spaces.
            </p>
          </div>
        </div>

        {/* Work Types Section */}
        <div className="text-center mb-12">
          <h3 className="font-inter text-lg font-semibold text-gray-700 mb-6">
            SPECIALIZED SERVICES
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {workTypes.map((type, index) => (
              <span
                key={index}
                className="px-5 py-2.5 bg-white backdrop-blur-sm border border-[#6B7F59]/20 rounded-full font-inter text-gray-700 font-medium hover:bg-[#6B7F59] hover:text-white hover:border-[#6B7F59] transition-all duration-300"
              >
                {type}
              </span>
            ))}
          </div>
        </div>

        {/* Featured Works Grid */}
        <div className="mb-16">
          <h2 className="font-playfair text-3xl font-bold text-center text-gray-800 mb-12">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6B7F59] to-[#8AA67A]">
              FEATURED PROJECT TYPES
            </span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
            {featuredWorks.map((work, index) =>
              renderWorkCard(work, index, true)
            )}
          </div>
        </div>

        {/* Show More Button */}
        <div className="text-center mb-16">
          <button
            onClick={() => setShowMoreWorks(!showMoreWorks)}
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-[#6B7F59] to-[#8AA67A] text-white font-inter font-semibold rounded-full hover:shadow-xl hover:scale-105 transition-all duration-300"
          >
            <span className="mr-3">
              {showMoreWorks ? "Show Less Categories" : "View More Work Types"}
            </span>
            <svg
              className={`w-5 h-5 transition-transform duration-300 ${showMoreWorks ? "rotate-180" : ""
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

        {/* Additional Works - Expandable */}
        <div className={`transition-all duration-500 overflow-hidden ${showMoreWorks ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"}`}>
          <h3 className="font-playfair text-3xl font-bold text-center text-gray-800 mb-12">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6B7F59] to-[#8AA67A]">
              ADDITIONAL EXPERTISE
            </span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {additionalWorks.map((work, index) =>
              renderWorkCard(work, index + 4, false)
            )}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-[#6B7F59] to-[#8AA67A] rounded-3xl p-8 sm:p-12 mb-16">
          <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-white mb-4">
            Transform Your Commercial Space
          </h3>
          <p className="font-inter text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Experience the same professional excellence that has made us the preferred choice for Nepal's leading financial institutions.
          </p>
          <button 
            onClick={handleStartProject} 
            className="inline-flex items-center px-8 py-4 bg-white text-[#6B7F59] font-inter font-semibold rounded-full hover:bg-gray-50 transition-all duration-300 hover:scale-105 shadow-lg"
          >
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
        <div className="mt-8 text-center">
          <div className="inline-flex items-center justify-center space-x-3">
            <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-[#6B7F59]"></div>
            <div className="w-3 h-3 bg-[#6B7F59] rounded-full"></div>
            <div className="font-inter text-[#6B7F59] text-sm font-medium tracking-wider">
              KEEN ENTERPRISES • PROFESSIONAL INTERIORS
            </div>
            <div className="w-3 h-3 bg-[#6B7F59] rounded-full"></div>
            <div className="w-12 h-0.5 bg-gradient-to-l from-transparent to-[#6B7F59]"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Project;