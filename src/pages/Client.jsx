import { useState, useEffect, useRef } from "react";
import Project from "../components/Project";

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
  
  @keyframes float {
    0%, 100% {
      transform: translateY(0px);
    }
    50% {
      transform: translateY(-10px);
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
  
  .animate-float {
    animation: float 3s ease-in-out infinite;
  }
  
  .animation-delay-200 { animation-delay: 0.2s; opacity: 0; }
  .animation-delay-400 { animation-delay: 0.4s; opacity: 0; }
  .animation-delay-600 { animation-delay: 0.6s; opacity: 0; }
  .animation-delay-800 { animation-delay: 0.8s; opacity: 0; }
  .animation-delay-1000 { animation-delay: 1s; opacity: 0; }
  .animation-delay-1200 { animation-delay: 1.2s; opacity: 0; }
  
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
  }
  
  .client-card:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 25px 50px rgba(16, 185, 129, 0.15), 0 8px 25px rgba(0, 0, 0, 0.1);
    border-color: rgba(16, 185, 129, 0.3);
  }
  
  .client-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
    transition: left 0.6s ease-in-out;
  }
  
  .client-card:hover::before {
    left: 100%;
  }
  
  .client-image {
    transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  }
  
  .client-card:hover .client-image {
    transform: scale(1.05);
    filter: brightness(1.1) saturate(1.2);
  }
  
  .image-overlay {
    transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  }
  
  .client-card:hover .image-overlay {
    opacity: 0.1 !important;
  }
  
  .client-content {
    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  }
  
  .client-card:hover .client-content {
    transform: translateY(-4px);
  }
  
  .client-title {
    transition: all 0.3s ease;
  }
  
  .client-card:hover .client-title {
    color: #047857;
    transform: translateX(4px);
  }
  
  .more-info-btn {
    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    position: relative;
    overflow: hidden;
  }
  
  .more-info-btn::before {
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
  
  .more-info-btn:hover::before {
    left: 0;
  }
  
  .more-info-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(16, 185, 129, 0.3);
    color: white;
  }
  
  .detail-expanded {
    max-height: 2000px;
    opacity: 1;
    transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
  }
  
  .detail-collapsed {
    max-height: 0;
    opacity: 0;
    overflow: hidden;
    transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
  }
  
  .accent-line {
    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  }
  
  .client-card:hover .accent-line {
    width: 80px;
    background: linear-gradient(135deg, #10b981, #059669, #047857);
  }
  
  .process-step {
    position: relative;
  }
  
  .process-step::after {
    content: '';
    position: absolute;
    top: 50%;
    right: -2rem;
    width: 2rem;
    height: 2px;
    background: linear-gradient(90deg, #10b981, #059669);
    transform: translateY(-50%);
    opacity: 0.3;
  }
  
  .process-step:last-child::after {
    display: none;
  }
  
  .grid-pattern {
    background-image: radial-gradient(circle at 1px 1px, rgba(16, 185, 129, 0.1) 1px, transparent 0);
    background-size: 20px 20px;
  }
`;

const Client = () => {
  const [isVisible, setIsVisible] = useState({});
  const [showMoreInfo, setShowMoreInfo] = useState(false);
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

    const elements = document.querySelectorAll('[id^="client-"]');
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, [showMoreInfo]);

  const mainSteps = [
    {
      id: "interaction",
      title: "CLIENT INTERACTION",
      description: "Building strong relationships through understanding",
      points: [
        "Understand client requirements and preferences",
        "Discuss their vision, lifestyle, and budget",
      ],
      image: "/src/assets/ourprocess/conference.webp",
      icon: (
        <svg
          className="w-16 h-16 text-green-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      ),
      delay: "animation-delay-200",
    },
    {
      id: "analysis",
      title: "SPACE ANALYSIS",
      description: "Comprehensive site assessment and planning",
      points: [
        "Inspect the site to assess existing conditions",
        "Take accurate measurements of the space",
      ],
      image: "/src/assets/ourprocess/a22.jpg",
      icon: (
        <svg
          className="w-16 h-16 text-green-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
      ),
      delay: "animation-delay-400",
    },
    {
      id: "layout",
      title: "CONCEPTUAL LAYOUT",
      description: "Creating preliminary design solutions",
      points: [
        "Develop a preliminary layout based on client input",
        "Present the layout to the client for feedback and discussion",
      ],
      image: "/src/assets/ourprocess/cc.jpg",
      icon: (
        <svg
          className="w-16 h-16 text-green-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      ),
      delay: "animation-delay-600",
    },
    {
      id: "finalization",
      title: "SPACE LAYOUT FINALIZATION",
      description: "Refining design based on client feedback",
      points: [
        "Incorporate client feedback into the layout",
        "Finalize the approved layout",
      ],
      image: "/src/assets/ourprocess/aab.jpg",
      icon: (
        <svg
          className="w-16 h-16 text-green-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      delay: "animation-delay-800",
    },
  ];

  const detailSteps = [
    {
      id: "design-finalization",
      title: "DESIGN FINALIZATION",
      description: "Completing the comprehensive design package",
      points: [
        "Present the detailed design to the client",
        "Refine based on final feedback",
      ],
      image: "/src/assets/pic/a.jpg",
      delay: "animation-delay-200",
    },
    {
      id: "material-collection",
      title: "SPECIFICATION AND MATERIAL COLLECTION",
      description: "Curating materials and finishes",
      points: [
        "Prepare a list of materials, fixtures, and finishes",
        "Assist the client in collecting samples and making informed choices",
      ],
      image: "/src/assets/pic/b.jpg",
      delay: "animation-delay-400",
    },
  ];

  const designDetails = [
    "Wall Treatments: Paints, textures, or paneling",
    "Window and Door Treatments: Styles, materials, and finishes",
    "Ceiling Design: Patterns, moldings, or other architectural details",
    "Flooring Design: Materials, patterns, and finishes",
    "Electrical Design: Placement of outlets, switches, and wiring pathways",
    "Color Combinations: Harmonizing the palette for aesthetics and mood",
    "Lighting Design: Layered lighting solutions (ambient, task, and accent)",
    "Fixture Placement: Optimized arrangement of furnishings and fittings",
    "Decorative Elements: Selection and positioning of décor items",
  ];

  const renderProcessStep = (step) => (
    <div
      key={step.id}
      id={`client-${step.id}`}
      className={`client-card bg-white/80 backdrop-blur-xl rounded-xl p-6 text-center h-full process-step overflow-hidden ${
        isVisible[`client-${step.id}`]
          ? `animate-fade-in-up ${step.delay}`
          : "opacity-0"
      }`}
    >
      {/* Background Image */}
      {step.image && (
        <div className="absolute inset-0 opacity-10 image-overlay">
          <img
            src={step.image}
            alt={step.title}
            className="w-full h-full object-cover rounded-xl client-image"
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
        </div>
      )}

      <div className="client-content relative z-10">
        <div className="mb-4">{step.icon}</div>

        <div className="accent-line w-12 h-1 bg-gradient-to-r from-green-500 to-green-600 mx-auto mb-4 rounded-full"></div>

        <h3 className="client-title font-playfair text-lg font-bold text-gray-800 mb-3 leading-tight">
          {step.title}
        </h3>

        <p className="font-inter text-gray-600 text-sm mb-4 leading-relaxed">
          {step.description}
        </p>

        <ul className="space-y-2 text-left">
          {step.points.map((point, index) => (
            <li key={index} className="flex items-start">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
              <span className="font-inter text-gray-600 text-xs leading-relaxed">
                {point}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-green-50/30 to-emerald-50/50 py-16 relative overflow-hidden">
      {/* Hero Background Image */}
      <div className="absolute inset-0 opacity-5">
        <img
          src="/src/assets/services-bg.jpg"
          alt="Client Services Background"
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.style.display = "none";
          }}
        />
      </div>

      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-green-200/20 to-emerald-200/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-float"></div>
      <div
        className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-green-200/20 to-emerald-200/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 animate-float"
        style={{ animationDelay: "1s" }}
      ></div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 grid-pattern opacity-30"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 bg-green-100/50 rounded-full mb-6">
            <span className="font-inter text-green-700 text-sm font-medium tracking-wide uppercase">
              KEEN ENTERPRISES
            </span>
          </div>

          <h2 className="font-playfair text-4xl lg:text-5xl font-bold mb-4">
            <span className="gradient-text">CLIENTS</span>
          </h2>

          <h3 className="font-inter text-xl lg:text-2xl text-gray-600 mb-6 font-medium">
            ENGAGEMENT METHODOLOGY FOR DESIGN
          </h3>

          <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-emerald-600 mx-auto rounded-full mb-8"></div>

          <p className="font-inter text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
            Our systematic approach ensures every client receives personalized
            attention and exceptional design solutions tailored to their unique
            needs.
          </p>
        </div>

        {/* Main Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {mainSteps.map(renderProcessStep)}
        </div>

        {/* More Information Button */}
        <div className="text-center mb-12">
          <button
            onClick={() => setShowMoreInfo(!showMoreInfo)}
            className="more-info-btn inline-flex items-center px-8 py-4 bg-white border-2 border-green-500 text-green-700 font-inter font-semibold rounded-full relative z-10 transition-all duration-300"
          >
            <span className="mr-2">
              {showMoreInfo ? "Show Less Information" : "More Information"}
            </span>
            <svg
              className={`w-5 h-5 transition-transform duration-300 ${
                showMoreInfo ? "rotate-180" : ""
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

        {/* Detailed Information - Expandable */}
        <div className={showMoreInfo ? "detail-expanded" : "detail-collapsed"}>
          {/* Additional Process Steps */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {detailSteps.map((step) => (
              <div
                key={step.id}
                id={`client-${step.id}`}
                className={`client-card bg-white/80 backdrop-blur-xl rounded-xl p-8 overflow-hidden relative ${
                  isVisible[`client-${step.id}`]
                    ? `animate-slide-in-left ${step.delay}`
                    : "opacity-0"
                }`}
              >
                {/* Background Image */}
                {step.image && (
                  <div className="absolute inset-0 opacity-5">
                    <img
                      src={step.image}
                      alt={step.title}
                      className="w-full h-full object-cover rounded-xl"
                      onError={(e) => {
                        e.target.style.display = "none";
                      }}
                    />
                  </div>
                )}

                <div className="relative z-10">
                  <div className="accent-line w-16 h-1 bg-gradient-to-r from-green-500 to-green-600 mb-6 rounded-full"></div>

                  <h3 className="client-title font-playfair text-2xl font-bold text-gray-800 mb-4 leading-tight">
                    {step.title}
                  </h3>

                  <p className="font-inter text-gray-600 text-base mb-4 leading-relaxed">
                    {step.description}
                  </p>

                  <ul className="space-y-3">
                    {step.points.map((point, index) => (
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
            ))}
          </div>

          {/* Detail Design Development Section */}
          <div
            id="client-design-details"
            className={`client-card bg-white/80 backdrop-blur-xl rounded-xl p-8 mb-8 overflow-hidden relative ${
              isVisible["client-design-details"]
                ? "animate-fade-in-up animation-delay-600"
                : "opacity-0"
            }`}
          >
            {/* Background Image */}
            <div className="absolute inset-0 opacity-5">
              <img
                src="/src/assets/pic/c.jpg"
                alt="Design Development"
                className="w-full h-full object-cover rounded-xl"
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
            </div>

            <div className="relative z-10">
              <div className="text-center mb-8">
                <h3 className="font-playfair text-3xl font-bold text-gray-800 mb-4">
                  DETAIL DESIGN DEVELOPMENT
                </h3>
                <div className="w-20 h-1 bg-gradient-to-r from-green-500 to-emerald-600 mx-auto rounded-full mb-4"></div>
                <p className="font-inter text-gray-600 text-base">
                  Create comprehensive designs, including:
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {designDetails.map((detail, index) => (
                  <div
                    key={index}
                    className="flex items-start p-4 bg-green-50/50 rounded-lg"
                  >
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="font-inter text-gray-700 text-sm leading-relaxed">
                      {detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Note Section */}
          <div
            id="client-note"
            className={`client-card bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-8 border-l-4 border-green-500 ${
              isVisible["client-note"]
                ? "animate-slide-in-right animation-delay-800"
                : "opacity-0"
            }`}
          >
            <h4 className="font-playfair text-2xl font-bold text-gray-800 mb-4">
              NOTE
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <span className="font-inter text-gray-700 text-sm leading-relaxed">
                  At every stage, we provide recommendations and explain all
                  available options to the client.
                </span>
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <span className="font-inter text-gray-700 text-sm leading-relaxed">
                  The final design is created after thorough discussions to
                  ensure alignment with the client's expectations.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom decorative element */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-2">
            <div className="w-8 h-0.5 bg-gradient-to-r from-transparent to-green-500"></div>
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <div className="w-8 h-0.5 bg-gradient-to-l from-transparent to-green-500"></div>
          </div>
        </div>
      </div>
      <Project />
    </div>
  );
};

export default Client;
