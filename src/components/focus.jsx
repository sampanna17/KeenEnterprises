import { useState, useEffect, useRef } from "react";
import services6 from "../assets/services6.jpg";
import services7 from "../assets/services7.jpg";
import services8 from "../assets/services8.jpg";
import services9 from "../assets/services9.jpg";
import services10 from "../assets/services10.jpg";
import services11 from "../assets/services11.jpg";
import services12 from "../assets/services12.jpg";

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
  
  .hover-lift {
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  .hover-lift:hover {
    transform: translateY(-8px);
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
  }
`;

const Focus = () => {
  const [isVisible, setIsVisible] = useState({});
  const [showExtended, setShowExtended] = useState(false);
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

  const mainFocusAreas = [
    {
      id: "design-philosophy",
      title: "DESIGN PHILOSOPHY",
      description:
        "We create spaces that are both beautiful and functional. We believe in achieving a perfect balance between aesthetics and practicality",
      image: services6,
      delay: "animation-delay-200",
    },
    {
      id: "client-focused",
      title: "CLIENT-FOCUSED APPROACH",
      description:
        "Our designs are not one-size-fits-all. We take the time to understand your unique aspirations and needs, crafting solutions that perfectly reflect your vision.",
      image: services7,
      delay: "animation-delay-400",
    },
    {
      id: "innovation-core",
      title: "INNOVATION AT THE CORE",
      description:
        "We're passionate about pushing boundaries and incorporating cutting-edge technology and concepts into every project we undertake.",
      image: services8,
      delay: "animation-delay-600",
    },
    {
      id: "maximizing-potential",
      title: "MAXIMIZING POTENTIAL",
      description:
        "We believe in optimizing space utilization for your needs without compromising on functionality.",
      image: services9,
      delay: "animation-delay-800",
    },
  ];

  const extendedFocusAreas = [
    {
      id: "cost-conscious",
      title: "COST-CONSCIOUS SOLUTIONS",
      description:
        "We understand budgetary constraints and are committed to delivering high-quality, innovative designs that are also cost-effective.",
      image: services10,
      delay: "animation-delay-200",
    },
    {
      id: "seamless-execution",
      title: "SEAMLESS EXECUTION",
      description:
        "We prioritize meticulous project management, ensuring a smooth and efficient process from the initial concept to the final completion",
      image: services11,
      delay: "animation-delay-400",
    },
    {
      id: "sustainable-design",
      title: "SUSTAINABLE DESIGN",
      description:
        "We always promote and encourage creating eco-friendly spaces using sustainable materials, energy-efficient systems, and practices that reduce environmental impact",
      image: services12,
      delay: "animation-delay-600",
    },
  ];

  return (
    <>
      <style>{customStyles}</style>

      <section className="py-24 lg:py-32 bg-gradient-to-br from-gray-50 via-white to-green-50 relative overflow-hidden font-inter">
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-green-100/40 to-emerald-200/40 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-stone-100/40 to-gray-200/40 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-20">
            <div
              id="focus-header"
              data-animate
              className={`animate-fade-in-up ${
                isVisible["focus-header"] ? "animate-fade-in-up" : "opacity-0"
              }`}
            >
              <h1 className="text-6xl lg:text-7xl xl:text-8xl font-black leading-tight tracking-tight text-stone-700 font-playfair mb-16">
                OUR <span className="gradient-text">FOCUS</span>
              </h1>
            </div>
          </div>

          {/* Main Focus Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
            {mainFocusAreas.map((focus, index) => (
              <div
                key={focus.id}
                id={focus.id}
                data-animate
                className={`
                  group hover-lift rounded-3xl relative overflow-hidden h-[400px]
                  animate-scale-in ${focus.delay}
                  ${isVisible[focus.id] ? "animate-scale-in" : "opacity-0"}
                  shadow-2xl hover:shadow-3xl transition-all duration-500
                  border border-white/20
                `}
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img
                    src={focus.image}
                    alt={focus.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Professional Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20"></div>
                  {/* Secondary Overlay for Enhanced Text Readability */}
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/30 to-slate-900/40"></div>
                </div>

                {/* Elegant Border Animation */}
                <div className="absolute inset-0 rounded-3xl border-2 border-transparent bg-gradient-to-r from-emerald-500/20 via-transparent to-slate-500/20 group-hover:from-emerald-400/40 group-hover:to-slate-400/40 transition-all duration-500"></div>

                {/* Content Container */}
                <div className="relative z-10 h-full flex flex-col justify-end p-8 lg:p-10">
                  {/* Title Section */}
                  <div className="mb-6">
                    <h3 className="text-2xl lg:text-3xl font-bold font-inter leading-tight text-white mb-4 tracking-wide">
                      {focus.title}
                    </h3>
                    {/* Elegant Accent Line */}
                    <div className="w-16 h-1 bg-gradient-to-r from-emerald-400 to-green-300 rounded-full"></div>
                  </div>

                  {/* Description */}
                  <div className="space-y-4">
                    <p className="text-gray-100 text-base lg:text-lg leading-relaxed font-light">
                      {focus.description}
                    </p>
                  </div>

                  {/* Premium Corner Decoration */}
                  <div className="absolute top-8 right-8">
                    <div className="w-3 h-3 bg-gradient-to-br from-emerald-400 to-green-300 rounded-full shadow-lg"></div>
                  </div>

                  {/* Hover Effect Shimmer */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out"></div>
                </div>
              </div>
            ))}
          </div>

          {/* Extended Focus Areas (Conditionally Rendered) */}
          {showExtended && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 mb-16">
              {extendedFocusAreas.map((focus, index) => (
                <div
                  key={focus.id}
                  id={focus.id}
                  data-animate
                  className={`
                    group hover-lift rounded-3xl relative overflow-hidden h-[320px]
                    animate-scale-in ${focus.delay}
                    shadow-2xl hover:shadow-3xl transition-all duration-500
                    border border-white/20
                  `}
                >
                  {/* Background Image */}
                  <div className="absolute inset-0">
                    <img
                      src={focus.image}
                      alt={focus.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* Professional Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20"></div>
                    {/* Secondary Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/30 to-slate-900/40"></div>
                  </div>

                  {/* Elegant Border Animation */}
                  <div className="absolute inset-0 rounded-3xl border-2 border-transparent bg-gradient-to-r from-emerald-500/20 via-transparent to-slate-500/20 group-hover:from-emerald-400/40 group-hover:to-slate-400/40 transition-all duration-500"></div>

                  {/* Content Container */}
                  <div className="relative z-10 h-full flex flex-col justify-end p-6 lg:p-8">
                    {/* Title Section */}
                    <div className="mb-4">
                      <h3 className="text-xl lg:text-2xl font-bold font-inter leading-tight text-white mb-3 tracking-wide">
                        {focus.title}
                      </h3>
                      {/* Elegant Accent Line */}
                      <div className="w-12 h-0.5 bg-gradient-to-r from-emerald-400 to-green-300 rounded-full"></div>
                    </div>

                    {/* Description */}
                    <div>
                      <p className="text-gray-100 text-sm lg:text-base leading-relaxed font-light">
                        {focus.description}
                      </p>
                    </div>

                    {/* Premium Corner Decoration */}
                    <div className="absolute top-6 right-6">
                      <div className="w-2.5 h-2.5 bg-gradient-to-br from-emerald-400 to-green-300 rounded-full shadow-lg"></div>
                    </div>

                    {/* Hover Effect Shimmer */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out"></div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Explore More Button */}
          <div className="text-center">
            <button
              onClick={() => setShowExtended(!showExtended)}
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group font-inter"
            >
              <span>{showExtended ? "Show Less" : "Explore More"}</span>
              <svg
                className={`w-5 h-5 transition-transform duration-300 ${
                  showExtended ? "rotate-180" : "group-hover:translate-x-1"
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {showExtended ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 15l7-7 7 7"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Focus;
