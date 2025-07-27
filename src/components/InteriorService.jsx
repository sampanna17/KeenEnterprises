import { useState, useEffect, useRef } from "react";
import services3 from "../assets/services3.jpg";
import services4 from "../assets/services4.jpg";
import services5 from "../assets/services5.jpg";
import services6 from "../assets/services6.jpg";
import services7 from "../assets/services7.jpg";
import services8 from "../assets/services8.jpg";
import picA from "../assets/pic/a.jpg";
import picB from "../assets/pic/b.jpg";
import conference from "../assets/ourprocess/conference.webp";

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
  
  .service-card {
    transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
    backdrop-filter: blur(20px);
    position: relative;
    overflow: hidden;
  }
  
  .service-card:hover {
    transform: translateY(-12px) scale(1.02);
    box-shadow: 0 30px 60px rgba(16, 185, 129, 0.15), 0 10px 30px rgba(0, 0, 0, 0.1);
  }
  
  .service-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
    transition: left 0.6s ease-in-out;
  }
  
  .service-card:hover::before {
    left: 100%;
  }
  
  .service-image {
    transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  }
  
  .service-card:hover .service-image {
    transform: scale(1.08) rotate(1deg);
  }
  
  .service-content {
    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  }
  
  .service-card:hover .service-content {
    transform: translateY(-4px);
  }
  
  .service-icon {
    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  }
  
  .service-card:hover .service-icon {
    transform: scale(1.1) rotate(5deg);
    filter: drop-shadow(0 4px 8px rgba(16, 185, 129, 0.3));
  }
  
  .service-title {
    transition: all 0.3s ease;
  }
  
  .service-card:hover .service-title {
    color: #047857;
    transform: translateX(4px);
  }
  
  .accent-line {
    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  }
  
  .service-card:hover .accent-line {
    width: 80px;
    background: linear-gradient(135deg, #10b981, #059669, #047857);
  }
`;

const InteriorService = () => {
  const [isVisible, setIsVisible] = useState({});
  const observerRef = useRef(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1, rootMargin: "50px" }
    );

    const elements = document.querySelectorAll("[data-animate]");
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  const services = [
    {
      id: "space-planning",
      title: "SPACE PLANNING",
      description: "Furniture layout for optimal use of space.",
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
            d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M8 21v-4a2 2 0 012-2h4a2 2 0 012 2v4"
          />
        </svg>
      ),
      image: services3,
      delay: "animation-delay-200",
    },
    {
      id: "preliminary-drawings",
      title: "PRELIMINARY DRAWINGS AND VISUALIZATIONS",
      items: [
        "Development of preliminary drawings.",
        "3D visualizations for better client understanding.",
        "Revit models for detailed planning.",
        "Animated design",
      ],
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
      image: conference,
      delay: "animation-delay-400",
    },
    {
      id: "detail-design",
      title: "DETAIL DESIGN",
      items: [
        "Furniture detailing and customization.",
        "Ceiling design, including patterns and treatments.",
        "Flooring patterns and material selection.",
        "Wall and window treatments.",
        "Partition designs for functional and aesthetic divisions.",
        "Electrical layout and strategic light placement.",
        "Placement of equipment, accessories, and decorative items.",
      ],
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
            d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
          />
        </svg>
      ),
      image: services7,
      delay: "animation-delay-600",
    },
  ];

  return (
    <>
      <style>{customStyles}</style>

      <section className="py-16 lg:py-20 bg-gradient-to-br from-white via-green-50/20 to-stone-50/30 relative overflow-hidden font-inter">
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-br from-green-100/30 to-emerald-200/30 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-gradient-to-tr from-stone-100/30 to-gray-200/30 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-green-50/10 to-emerald-50/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-12">
            <div
              id="service-header"
              data-animate
              className={`animate-fade-in-up ${
                isVisible["service-header"] ? "animate-fade-in-up" : "opacity-0"
              }`}
            >
              {/* Company Name */}
              <div className="flex items-center justify-center mb-4">
                <div className="w-0 h-0 border-l-[25px] border-l-transparent border-r-[25px] border-r-transparent border-b-[40px] border-b-gradient-to-r from-blue-600 to-blue-700 mr-3 drop-shadow-md"></div>
                <span className="text-green-600 font-semibold text-base tracking-wider font-inter uppercase">
                  KEEN ENTERPRISES
                </span>
              </div>

              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-black leading-tight tracking-tight text-stone-800 font-playfair mb-4">
                INTERIOR DESIGN <span className="gradient-text">SERVICES</span>
              </h1>
              <div className="w-24 h-1 bg-gradient-to-r from-green-600 to-emerald-500 rounded-full mx-auto"></div>
            </div>
          </div>

          {/* Services Grid */}
          <div className="space-y-8">
            {services.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                data-animate
                className={`
                  service-card rounded-3xl relative overflow-hidden group
                  animate-slide-in-${index % 2 === 0 ? "left" : "right"} ${
                  service.delay
                }
                  ${
                    isVisible[service.id]
                      ? `animate-slide-in-${index % 2 === 0 ? "left" : "right"}`
                      : "opacity-0"
                  }
                  bg-white/90 backdrop-blur-xl shadow-xl hover:shadow-2xl
                  border border-green-100/50 hover:border-green-200/70
                `}
              >
                {/* Gradient Border Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 via-transparent to-emerald-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div
                  className={`grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8 p-6 lg:p-8 relative z-10 ${
                    index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
                  }`}
                >
                  {/* Content Section */}
                  <div
                    className={`lg:col-span-3 flex flex-col justify-center service-content ${
                      index % 2 === 1 ? "lg:col-start-3" : ""
                    }`}
                  >
                    {/* Icon */}
                    <div className="mb-4 service-icon">
                      <div className="inline-flex p-3 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl shadow-sm border border-green-100">
                        {service.icon}
                      </div>
                    </div>

                    {/* Title */}
                    <h2 className="text-2xl lg:text-3xl font-bold text-stone-800 mb-4 font-inter leading-tight service-title">
                      {service.title}
                    </h2>

                    {/* Description or Items */}
                    {service.description ? (
                      <p className="text-gray-600 text-base lg:text-lg leading-relaxed font-light mb-6">
                        {service.description}
                      </p>
                    ) : (
                      <ul className="space-y-3 mb-6">
                        {service.items.map((item, itemIndex) => (
                          <li
                            key={itemIndex}
                            className="flex items-start text-gray-600 text-base lg:text-lg leading-relaxed group"
                          >
                            <div className="w-2 h-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mt-2.5 mr-4 flex-shrink-0 transition-all duration-300 group-hover:scale-125"></div>
                            <span className="font-light transition-colors duration-300 group-hover:text-gray-800">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Accent Line */}
                    <div className="accent-line w-16 h-1 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"></div>
                  </div>

                  {/* Image Section */}
                  <div
                    className={`lg:col-span-2 relative ${
                      index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""
                    }`}
                  >
                    <div className="relative h-72 lg:h-80 rounded-2xl overflow-hidden shadow-lg service-image group">
                      {/* Main Image */}
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-1"
                      />

                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent group-hover:from-black/70 transition-all duration-500"></div>

                      {/* Content Overlay */}
                      <div className="absolute inset-0 flex items-end p-6">
                        <div className="text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                          <div className="flex items-center space-x-3 mb-2">
                            <div className="w-8 h-8 bg-white/20 rounded-lg backdrop-blur-sm flex items-center justify-center">
                              <svg
                                className="w-5 h-5 text-white"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                {service.title.includes("SPACE") ? (
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                                  />
                                ) : service.title.includes("PRELIMINARY") ? (
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2"
                                  />
                                ) : (
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a1 1 0 01-1-1V9a1 1 0 011-1h1a2 2 0 100-4H4a1 1 0 01-1-1V5a1 1 0 011-1h3a1 1 0 001-1V4z"
                                  />
                                )}
                              </svg>
                            </div>
                            <span className="text-sm font-medium text-white/90 uppercase tracking-wide">
                              {service.title.includes("SPACE")
                                ? "Floor Planning"
                                : service.title.includes("PRELIMINARY")
                                ? "3D Visualization"
                                : "Design Specifications"}
                            </span>
                          </div>
                          <p className="text-white/80 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                            Professional interior design solutions tailored to
                            your needs
                          </p>
                        </div>
                      </div>

                      {/* Corner Accent */}
                      <div className="absolute top-4 right-4 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="w-3 h-3 bg-gradient-to-br from-green-400 to-emerald-400 rounded-full shadow-md"></div>
                      </div>

                      {/* Premium Border Effect */}
                      <div className="absolute inset-0 rounded-2xl border-2 border-transparent bg-gradient-to-r from-green-500/20 via-transparent to-emerald-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    </div>
                  </div>
                </div>

                {/* Professional Shimmer Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/8 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default InteriorService;
