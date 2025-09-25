import { useState, useEffect, useRef } from "react";
import services1 from "../../assets/services1.jpg";
import services3 from "../../assets/services3.jpg";
import services4 from "../../assets/services4.jpg";
import services5 from "../../assets/services5.jpg";
import { Link } from "react-router-dom";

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
  
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
  }
  
  @keyframes shimmer {
    0% { background-position: -1000px 0; }
    100% { background-position: 1000px 0; }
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
    animation: float 3s ease-in-out infinite;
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
  
  .hover-lift {
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  .hover-lift:hover {
    transform: translateY(-8px);
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
  }
  
  .glass-card {
    backdrop-filter: blur(20px);
    background: rgba(255, 255, 255, 0.8);
    border: 1px solid rgba(255, 255, 255, 0.3);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  }
  
  .shimmer-effect {
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.6),
      transparent
    );
    background-size: 1000px 100%;
    animation: shimmer 2s infinite;
  }
`;

const Principles = () => {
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

  const principles = [
    {
      id: "interior-design",
      title: "INTERIOR DESIGN",
      description:
        "Expert space planning solutions with custom layouts, 2D and 3D designs, photorealistic renders, and more to optimize and transform your space.",
      bgColor: "bg-gradient-to-br from-slate-900 to-gray-800",
      textColor: "text-white",
      image: services1,
      delay: "animation-delay-200",
    },
    {
      id: "consultancy",
      title: "CONSULTANCY",
      description:
        "Expert advice on optimizing space with strategic use of color, lighting, patterns, textures, and decor to enhance functionality and aesthetics.",
      bgColor: "bg-gradient-to-br from-white to-gray-50",
      textColor: "text-gray-800",
      image: services3,
      delay: "animation-delay-400",
    },
    {
      id: "project-management",
      title: "PROJECT MANAGEMENT",
      description:
        "Seamless interior construction project planning, execution, and administration with precise control to achieve exceptional and desired outcomes.",
      bgColor: "bg-gradient-to-br from-gray-800 to-slate-700",
      textColor: "text-white",
      image: services4,
      delay: "animation-delay-600",
    },
    {
      id: "turnkey-project",
      title: "TURNKEY PROJECT CONSTRUCTION UNDERTAKING",
      description:
        "Transforming your envisioned designs into reality through comprehensive interior construction.",
      bgColor: "bg-gradient-to-br from-gray-100 to-white",
      textColor: "text-gray-800",
      image: services5,
      delay: "animation-delay-800",
    },
  ];

  return (
    <>
      <style>{customStyles}</style>

      <section className="py-24 lg:py-32 bg-gradient-to-br from-stone-50 via-gray-50 to-green-50 relative overflow-hidden font-poppins">
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-green-100/40 to-emerald-200/40 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-stone-100/40 to-gray-200/40 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-green-50/30 to-emerald-100/30 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-20">
            <div
              id="principles-header"
              data-animate
              className={`animate-fade-in-up ${isVisible["principles-header"]
                  ? "animate-fade-in-up"
                  : "opacity-0"
                }`}
            >
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-sm border border-green-200/50 rounded-full text-green-700 text-sm font-sans font-base mb-8 shadow-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                Core Excellence
              </div>

              <h1 className="text-4xl lg:text-5xl xl:text-6xl leading-tight tracking-tight text-stone-800 font-playfair font-medium mb-8">
                PRINCIPAL <span className="text-[#81946B]">FUNCTIONS</span>{" "}
                <span className="text-stone-600">&</span>{" "}
                <span className="text-[#81946B]">CORE</span> ACTIVITIES
              </h1>

              <div className="flex items-center justify-center gap-4 mb-8">
                <div className="h-px bg-gradient-to-r from-transparent via-green-500 to-transparent w-24"></div>
                <div className="text-xl font-bold gradient-text font-playfair">
                  INTERIOR SPACE SOLUTION
                </div>
                <div className="h-px bg-gradient-to-r from-transparent via-green-500 to-transparent w-24"></div>
              </div>

              <p className="text-lg text-stone-600 leading-relaxed max-w-3xl mx-auto font-light">
                Comprehensive design solutions that transform spaces through
                innovative planning, expert consultation, and seamless project
                execution from concept to completion.
              </p>
            </div>
          </div>

          {/* Principles Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {principles.map((principle) => (
              <div
                key={principle.id}
                id={principle.id}
                data-animate
                className={`
                  group hover-lift rounded-2xl relative overflow-hidden shadow-lg hover:shadow-xl
                  animate-scale-in ${principle.delay}
                  ${isVisible[principle.id] ? "animate-scale-in" : "opacity-0"}
                  border border-gray-200/50 bg-white
                `}
              >
                {/* Background Image with Professional Overlay */}
                <div className="absolute inset-0">
                  <img
                    src={principle.image}
                    alt={principle.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Professional Dark Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20"></div>
                  {/* Subtle Pattern Overlay */}
                  <div className="absolute inset-0 opacity-10">
                    <div
                      className="w-full h-full bg-repeat"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M0 0h20v20H0z'/%3E%3C/g%3E%3C/svg%3E")`,
                        backgroundSize: "20px 20px",
                      }}
                    ></div>
                  </div>
                </div>

                {/* Premium Glass Effect on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 backdrop-blur-[1px]"></div>

                {/* Professional Content Layout */}
                <div className="relative z-10 p-8 lg:p-10 h-full flex flex-col justify-end min-h-[400px] text-white">
                  {/* Title with Professional Typography */}
                  <div className="mb-6">
                    <h3 className="text-xl lg:text-2xl font-bold font-inter leading-tight tracking-wide mb-2">
                      {principle.title}
                    </h3>
                    {/* Elegant Divider */}
                    <div className="w-12 h-0.5 bg-gradient-to-r from-white to-transparent"></div>
                  </div>

                  {/* Professional Description */}
                  <div>
                    <p className="text-sm lg:text-base leading-relaxed font-light text-gray-100 font-inter">
                      {principle.description}
                    </p>
                  </div>

                  {/* Professional Corner Elements */}
                  <div className="absolute top-6 right-6">
                    <div className="w-8 h-8 border border-white/30 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full opacity-70"></div>
                    </div>
                  </div>
                </div>

                {/* Subtle Professional Hover Effect */}
                <div className="absolute inset-0 rounded-2xl ring-1 ring-black/5 group-hover:ring-black/10 transition-all duration-300"></div>
              </div>
            ))}
          </div>

          {/* Bottom Call to Action */}
          <div
            id="principles-cta"
            data-animate
            className={`
    text-center mt-20 animate-fade-in-up animation-delay-1000
    ${isVisible["principles-cta"] ? "animate-fade-in-up" : "opacity-0"}
  `}
          >
            <Link
              to="/process"
              className="inline-flex items-center gap-4 px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group"
            >
              <span>Explore Our Complete Services</span>
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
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
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Principles;
