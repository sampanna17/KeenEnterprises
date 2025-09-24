import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import keenImg from "../../assets/keen.png";
import logoKeen from "../../assets/LogoKeen.png";
import heroSection from "../../assets/herosection.png";  
import shape from "../../assets/shape.png";
import shape2 from "../../assets/shape2.png";

// Custom styles for modern elegant design
const customStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&family=Playfair+Display:wght@400;500;600;700;800;900&family=Poppins:wght@100;200;300;400;500;600;700;800;900&display=swap');
  
  .font-inter { font-family: 'Inter', sans-serif; }
  .font-playfair { font-family: 'Playfair Display', serif; }
  .font-poppins { font-family: 'Poppins', sans-serif; }
  
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes slideInLeft {
    from {
      opacity: 0;
      transform: translateX(-30px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes slideInRight {
    from {
      opacity: 0;
      transform: translateX(30px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes scaleIn {
    from {
      opacity: 0;
      transform: scale(0.9);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
  
  @keyframes gradientShift {
    0%, 100% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
  }
  
  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-10px) rotate(2deg); }
  }
  
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.8; }
  }
  
  .animate-fade-in-up {
    animation: fadeInUp 0.8s ease-out forwards;
  }
  
  .animate-slide-in-left {
    animation: slideInLeft 0.8s ease-out forwards;
  }
  
  .animate-slide-in-right {
    animation: slideInRight 0.8s ease-out forwards;
  }
  
  .animate-scale-in {
    animation: scaleIn 0.6s ease-out forwards;
  }
  
  .animate-gradient-shift {
    animation: gradientShift 8s ease infinite;
    background-size: 200% 200%;
  }
  
  .animate-float {
    animation: float 8s ease-in-out infinite;
  }
  
  .animate-pulse-custom {
    animation: pulse 4s ease-in-out infinite;
  }
  
  .animation-delay-200 { animation-delay: 0.2s; opacity: 0; }
  .animation-delay-400 { animation-delay: 0.4s; opacity: 0; }
  .animation-delay-600 { animation-delay: 0.6s; opacity: 0; }
  .animation-delay-800 { animation-delay: 0.8s; opacity: 0; }
  
  .text-shadow-elegant {
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
  
  .glass-effect {
    backdrop-filter: blur(16px);
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.12);
  }
  
  .hover-lift {
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s ease;
  }
  
  .hover-lift:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
  }
`;

const AboutUs = () => {
  const [isVisible, setIsVisible] = useState({});
  const observerRef = useRef(null);
  const animationRef = useRef(null);

  // Cleanup animation frame on unmount - FIXED VERSION
  useEffect(() => {
    // Store the current value in a variable inside the effect
    const currentAnimationRef = animationRef.current;
    
    return () => {
      if (currentAnimationRef) {
        cancelAnimationFrame(currentAnimationRef);
      }
    };
  }, []);

  // Intersection Observer for animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "50px",
    };

    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setIsVisible((prev) => ({ 
            ...prev, 
            [entry.target.dataset.section]: true 
          }));
        }
      });
    }, observerOptions);

    const sections = document.querySelectorAll("[data-section]");
    sections.forEach((section) => {
      if (observerRef.current) {
        observerRef.current.observe(section);
      }
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  // Smooth scroll handler
  const handleSmoothScroll = (e) => {
    e.preventDefault();
    const target = document.getElementById('founder-section');
    if (target) {
      target.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <>
      <style>{customStyles}</style>

      <div className="relative bg-white overflow-hidden font-poppins">
        {/* Hero Section */}
        <section 
          className="relative min-h-screen flex items-center justify-center overflow-hidden"
          data-section="hero"
        >
          {/* Background Image with Overlay */}
          <div className="absolute inset-0">
            <img
              src={heroSection}
              alt="KEEN Enterprises"
              className="w-full h-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900/85 via-slate-800/75 to-emerald-900/65"></div>
          </div>

          {/* Floating Elements */}
          <img
            src={shape}
            alt="Decorative shape"
            className="absolute top-20 left-20 w-24 h-24 opacity-20 animate-float pointer-events-none"
            loading="lazy"
          />
          <img
            src={shape2}
            alt="Decorative shape"
            className="absolute bottom-20 right-20 w-32 h-32 opacity-15 animate-float animation-delay-800 pointer-events-none"
            loading="lazy"
          />

          {/* Content */}
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="space-y-6 sm:space-y-8">
              {/* Logo */}
              <div className={`${isVisible.hero ? 'animate-scale-in' : 'opacity-0'}`}>
                <img
                  src={logoKeen}
                  alt="KEEN Enterprises Logo"
                  className="h-16 sm:h-20 lg:h-24 mx-auto mb-6 sm:mb-8"
                  loading="eager"
                />
              </div>

              {/* Badge */}
              <div className={`${isVisible.hero ? 'animate-fade-in-up animation-delay-200' : 'opacity-0'}`}>
                <div className="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 glass-effect rounded-full text-emerald-300 text-sm font-medium">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full mr-2 sm:mr-3 animate-pulse-custom"></span>
                  Established 2005 • 20+ Years of Design Excellence
                </div>
              </div>

              {/* Main Title */}
              <div className={`${isVisible.hero ? 'animate-fade-in-up animation-delay-400' : 'opacity-0'}`}>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-tight tracking-tight text-white font-playfair text-shadow-elegant">
                  About{" "}
                  <span className="bg-gradient-to-r from-emerald-400 via-green-400 to-lime-400 bg-clip-text text-transparent animate-gradient-shift">
                    KEEN Enterprises
                  </span>
                </h1>
              </div>

              {/* Subtitle */}
              <div className={`${isVisible.hero ? 'animate-fade-in-up animation-delay-600' : 'opacity-0'}`}>
                <p className="text-lg sm:text-xl lg:text-2xl text-slate-200 leading-relaxed max-w-3xl mx-auto font-light px-4">
                  Transforming spaces through innovative design, exceptional
                  craftsmanship, and personalized solutions that reflect your
                  vision and lifestyle.
                </p>
              </div>

              {/* CTA Button */}
              <div className={`${isVisible.hero ? 'animate-fade-in-up animation-delay-800' : 'opacity-0'}`}>
                <button 
                  onClick={handleSmoothScroll}
                  className="group relative px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-emerald-500 to-green-500 text-white font-semibold rounded-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:scale-105 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-slate-900"
                >
                  <span className="relative z-10">Discover Our Journey</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-lime-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-white/50 rounded-full flex justify-center">
              <div className="w-1 h-2 sm:h-3 bg-white rounded-full mt-2 animate-pulse-custom"></div>
            </div>
          </div>
        </section>

        {/* Founder Section */}
        <section 
          id="founder-section"
          className="py-16 sm:py-20 lg:py-24 bg-white relative overflow-hidden"
          data-section="founder"
        >
          {/* Decorative Elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-32 -right-32 w-64 h-64 bg-gradient-to-br from-emerald-50 to-green-100 rounded-full opacity-30"></div>
            <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-gradient-to-tr from-slate-50 to-gray-100 rounded-full opacity-40"></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="text-center mb-12 sm:mb-16 lg:mb-20">
              <div className={`${isVisible.founder ? 'animate-fade-in-up' : 'opacity-0'}`}>
                <div className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200 rounded-full text-emerald-700 text-sm font-semibold mb-6 sm:mb-8 shadow-sm">
                  <svg
                    className="w-4 h-4 text-emerald-600"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Leadership Excellence
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-tight font-playfair mb-4 sm:mb-6">
                  Meet Our
                  <span className="block bg-gradient-to-r from-emerald-600 via-green-600 to-lime-600 bg-clip-text text-transparent">
                    Visionary Leader
                  </span>
                </h2>

                <div className="w-20 h-1 bg-gradient-to-r from-emerald-500 to-green-500 mx-auto rounded-full"></div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left - Founder Image */}
              <div className={`${isVisible.founder ? 'animate-slide-in-left' : 'opacity-0'}`}>
                <div className="relative">
                  {/* Background decoration */}
                  <div className="absolute -inset-4 sm:-inset-6 bg-gradient-to-r from-emerald-100 via-green-50 to-lime-100 rounded-2xl sm:rounded-3xl transform rotate-2 opacity-50"></div>
                  <div className="absolute -inset-3 sm:-inset-4 bg-gradient-to-r from-white to-emerald-50 rounded-xl sm:rounded-2xl shadow-lg"></div>

                  <div className="relative bg-white rounded-xl sm:rounded-2xl p-6 sm:p-8 shadow-xl border border-emerald-100">
                    <img
                      src={keenImg}
                      alt="Ms. Bindra Pradhan - Founder of KEEN Enterprises"
                      className="w-full max-w-xs sm:max-w-sm mx-auto rounded-lg sm:rounded-xl shadow-lg"
                      loading="lazy"
                    />

                    {/* Floating Badge */}
                    <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 bg-gradient-to-r from-emerald-500 to-green-500 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl sm:rounded-2xl shadow-lg transform rotate-2">
                      <div className="text-center">
                        <div className="text-xl sm:text-2xl font-black">28+</div>
                        <div className="text-xs font-medium opacity-90">
                          Years Experience
                        </div>
                      </div>
                    </div>

                    {/* Qualification Badge */}
                    <div className="absolute -bottom-3 -left-3 sm:-bottom-4 sm:-left-4 bg-white border-2 border-emerald-200 px-3 sm:px-4 py-1 sm:py-2 rounded-lg sm:rounded-xl shadow-lg">
                      <div className="text-xs text-emerald-700 font-semibold">
                        IPW New Delhi
                      </div>
                      <div className="text-xs text-slate-500">1995</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right - Founder Info */}
              <div className={`space-y-6 sm:space-y-8 ${isVisible.founder ? 'animate-slide-in-right' : 'opacity-0'}`}>
                <div className="space-y-4 sm:space-y-6">
                  <div>
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 mb-2 sm:mb-3 font-playfair">
                      BINDRA PRADHAN
                    </h3>
                    <p className="text-lg sm:text-xl text-emerald-600 font-semibold mb-1 sm:mb-2">
                      Managing Director & Principal Designer
                    </p>
                    <p className="text-base sm:text-lg text-slate-600 font-medium">
                      Founder & Chief Executive Officer
                    </p>
                  </div>

                  {/* Key Highlights */}
                  <div className="space-y-3 sm:space-y-4">
                    <div className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg sm:rounded-xl border-l-4 border-emerald-400">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
                        The company was founded by Ms. Bindra Pradhan. She has
                        been managing and leading the company as Managing
                        Director and Principal Designer.
                      </p>
                    </div>

                    <div className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 bg-gradient-to-r from-blue-50 to-slate-50 rounded-lg sm:rounded-xl border-l-4 border-blue-400">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
                        She is one of the pioneers in the Nepalese Interior
                        Design Industry. She gained the qualification of
                        Interior Design from IPW, New Delhi in 1995.
                      </p>
                    </div>
                  </div>

                  {/* Achievement Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-4 sm:pt-6">
                    <div className="bg-white p-4 sm:p-6 rounded-lg sm:rounded-xl shadow-md border border-emerald-100 hover-lift group">
                      <div className="text-emerald-600 mb-2 sm:mb-3 group-hover:scale-110 transition-transform duration-300">
                        <svg
                          className="w-6 h-6 sm:w-8 sm:h-8"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 2L3 7v11a2 2 0 002 2h10a2 2 0 002-2V7l-7-5zM10 18V8l6 4.5V18h-3v-4a1 1 0 00-1-1H8a1 1 0 00-1 1v4H4z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <h4 className="font-bold text-slate-900 mb-1 text-sm sm:text-base">Pioneer</h4>
                      <p className="text-xs sm:text-sm text-slate-600">
                        Nepal Interior Design Industry
                      </p>
                    </div>

                    <div className="bg-white p-4 sm:p-6 rounded-lg sm:rounded-xl shadow-md border border-blue-100 hover-lift group">
                      <div className="text-blue-600 mb-2 sm:mb-3 group-hover:scale-110 transition-transform duration-300">
                        <svg
                          className="w-6 h-6 sm:w-8 sm:h-8"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                          aria-hidden="true"
                        >
                          <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <h4 className="font-bold text-slate-900 mb-1 text-sm sm:text-base">
                        Qualified
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600">
                        IPW New Delhi Graduate
                      </p>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="pt-4 sm:pt-6">
                    <Link
                      to="/bindra-pradhan"
                      className="group inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-emerald-600 to-green-600 text-white font-semibold rounded-lg sm:rounded-xl shadow-lg hover-lift transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
                    >
                      <span className="text-sm sm:text-base">Learn More About Our Journey</span>
                      <svg
                        className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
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
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default AboutUs;
