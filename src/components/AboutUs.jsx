import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import keenImg from "../assets/keen.png";
import logoKeen from "../assets/LogoKeen.png";
import heroSection from "../assets/herosection.png";
import servicesBg from "../assets/services-bg.jpg";
import services1 from "../assets/services1.jpg";
import services3 from "../assets/services3.jpg";
import services4 from "../assets/services4.jpg";
import services5 from "../assets/services5.jpg";
import services6 from "../assets/services6.jpg";
import services7 from "../assets/services7.jpg";
import bankProject from "../assets/project/bank.jpg";
import hospitalProject from "../assets/project/hospital.jpg";
import hotelProject from "../assets/project/hotel.jpg";
import lawProject from "../assets/project/law.jpg";
import conferenceImg from "../assets/ourprocess/conference.webp";
import shape from "../assets/shape.png";
import shape2 from "../assets/shape2.png";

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
    50% { transform: translateY(-20px) rotate(3deg); }
  }
  
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.7; }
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
  
  .animate-gradient-shift {
    animation: gradientShift 6s ease infinite;
    background-size: 200% 200%;
  }
  
  .animate-float {
    animation: float 6s ease-in-out infinite;
  }
  
  .animate-pulse-custom {
    animation: pulse 3s ease-in-out infinite;
  }
  
  .animation-delay-200 { animation-delay: 0.2s; opacity: 0; }
  .animation-delay-400 { animation-delay: 0.4s; opacity: 0; }
  .animation-delay-600 { animation-delay: 0.6s; opacity: 0; }
  .animation-delay-800 { animation-delay: 0.8s; opacity: 0; }
  .animation-delay-1000 { animation-delay: 1s; opacity: 0; }
  
  .text-shadow-elegant {
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
  
  .glass-effect {
    backdrop-filter: blur(20px);
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
  }
  
  .hover-lift {
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  .hover-lift:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  }
  
  .gradient-border {
    position: relative;
    background: linear-gradient(45deg, #3b82f6, #10b981, #8b5cf6);
    padding: 2px;
    border-radius: 16px;
  }
  
  .gradient-border::before {
    content: '';
    position: absolute;
    inset: 2px;
    background: white;
    border-radius: 14px;
  }
`;

const AboutUs = () => {
  const [counters, setCounters] = useState({
    experience: 0,
    projects: 0,
    clients: 0,
    awards: 0,
  });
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

  useEffect(() => {
    if (isVisible.stats) {
      const timer = setTimeout(() => {
        setCounters({
          experience: 20,
          projects: 500,
          clients: 250,
          awards: 15,
        });
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isVisible.stats]);

  return (
    <>
      <style>{customStyles}</style>

      <div className="relative bg-white overflow-hidden font-poppins">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0">
            <img
              src={heroSection}
              alt="KEEN Enterprises"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-slate-800/70 to-emerald-900/60"></div>
          </div>

          {/* Floating Elements */}
          <img
            src={shape}
            alt=""
            className="absolute top-20 left-20 w-32 h-32 opacity-20 animate-float"
          />
          <img
            src={shape2}
            alt=""
            className="absolute bottom-20 right-20 w-40 h-40 opacity-15 animate-float animation-delay-1000"
          />

          {/* Content */}
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
            <div className="space-y-8">
              {/* Logo */}
              <div className="animate-scale-in">
                <img
                  src={logoKeen}
                  alt="KEEN Enterprises Logo"
                  className="h-20 lg:h-24 mx-auto mb-8"
                />
              </div>

              {/* Badge */}
              <div className="animate-fade-in-up animation-delay-200">
                <div className="inline-flex items-center px-6 py-3 glass-effect rounded-full text-emerald-300 text-sm font-medium">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full mr-3 animate-pulse-custom"></span>
                  Established 2005 • 20+ Years of Design Excellence
                </div>
              </div>

              {/* Main Title */}
              <div className="animate-fade-in-up animation-delay-400">
                <h1 className="text-5xl lg:text-7xl xl:text-8xl font-black leading-tight tracking-tight text-white font-playfair text-shadow-elegant">
                  About{" "}
                  <span className="bg-gradient-to-r from-emerald-400 via-green-400 to-lime-400 bg-clip-text text-transparent animate-gradient-shift">
                    KEEN Enterprises
                  </span>
                </h1>
              </div>

              {/* Subtitle */}
              <div className="animate-fade-in-up animation-delay-600">
                <p className="text-xl lg:text-2xl text-slate-200 leading-relaxed max-w-4xl mx-auto font-light">
                  Transforming spaces through innovative design, exceptional
                  craftsmanship, and personalized solutions that reflect your
                  vision and lifestyle.
                </p>
              </div>

              {/* CTA Button */}
              <div className="animate-fade-in-up animation-delay-800">
                <button className="group relative px-8 py-4 bg-gradient-to-r from-emerald-500 to-green-500 text-white font-semibold rounded-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-105">
                  <span className="relative z-10">Discover Our Journey</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-lime-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse-custom"></div>
            </div>
          </div>
        </section>

        {/* Founder Section */}
        <section className="py-24 lg:py-32 bg-white relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-emerald-50 to-green-100 rounded-full opacity-30"></div>
            <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-slate-50 to-gray-100 rounded-full opacity-40"></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
            {/* Section Header */}
            <div className="text-center mb-20">
              <div className="animate-fade-in-up">
                <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200 rounded-full text-emerald-700 text-sm font-semibold mb-8 shadow-sm">
                  <svg
                    className="w-4 h-4 text-emerald-600"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Leadership Excellence
                </div>

                <h2 className="text-5xl lg:text-6xl font-black text-slate-900 leading-tight font-playfair mb-6">
                  Meet Our
                  <span className="block bg-gradient-to-r from-emerald-600 via-green-600 to-lime-600 bg-clip-text text-transparent">
                    Visionary Leader
                  </span>
                </h2>

                <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-green-500 mx-auto rounded-full"></div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Left - Founder Image */}
              <div className="animate-slide-in-left">
                <div className="relative">
                  {/* Background decoration */}
                  <div className="absolute -inset-6 bg-gradient-to-r from-emerald-100 via-green-50 to-lime-100 rounded-3xl transform rotate-3 opacity-50"></div>
                  <div className="absolute -inset-4 bg-gradient-to-r from-white to-emerald-50 rounded-2xl shadow-xl"></div>

                  <div className="relative bg-white rounded-2xl p-8 shadow-2xl border border-emerald-100">
                    <img
                      src={keenImg}
                      alt="Ms. Bindra Pradhan - Founder"
                      className="w-full max-w-sm mx-auto rounded-xl shadow-lg"
                    />

                    {/* Floating Badge */}
                    <div className="absolute -top-4 -right-4 bg-gradient-to-r from-emerald-500 to-green-500 text-white px-6 py-3 rounded-2xl shadow-lg transform rotate-3">
                      <div className="text-center">
                        <div className="text-2xl font-black">28+</div>
                        <div className="text-xs font-medium opacity-90">
                          Years Experience
                        </div>
                      </div>
                    </div>

                    {/* Qualification Badge */}
                    <div className="absolute -bottom-4 -left-4 bg-white border-2 border-emerald-200 px-4 py-2 rounded-xl shadow-lg">
                      <div className="text-xs text-emerald-700 font-semibold">
                        IPW New Delhi
                      </div>
                      <div className="text-xs text-slate-500">1995</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right - Founder Info */}
              <div className="space-y-8 animate-slide-in-right">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-4xl lg:text-5xl font-black text-slate-900 mb-3 font-playfair">
                      BINDRA PRADHAN
                    </h3>
                    <p className="text-xl text-emerald-600 font-semibold mb-2">
                      Managing Director & Principal Designer
                    </p>
                    <p className="text-lg text-slate-600 font-medium">
                      Founder & Chief Executive Officer
                    </p>
                  </div>

                  {/* Key Highlights */}
                  <div className="space-y-4">
                    <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl border-l-4 border-emerald-400">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-slate-700 leading-relaxed">
                        The company was founded by Ms. Bindra Pradhan. She has
                        been managing and leading the company as Managing
                        Director and Principal Designer.
                      </p>
                    </div>

                    <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-blue-50 to-slate-50 rounded-xl border-l-4 border-blue-400">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-slate-700 leading-relaxed">
                        She is one of the pioneers in the Nepalese Interior
                        Design Industry. She gained the qualification of
                        Interior Design from IPW, New Delhi in 1995.
                      </p>
                    </div>
                  </div>

                  {/* Achievement Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
                    <div className="bg-white p-6 rounded-xl shadow-lg border border-emerald-100 hover:shadow-xl transition-all duration-300 group">
                      <div className="text-emerald-600 mb-3 group-hover:scale-110 transition-transform duration-300">
                        <svg
                          className="w-8 h-8"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 2L3 7v11a2 2 0 002 2h10a2 2 0 002-2V7l-7-5zM10 18V8l6 4.5V18h-3v-4a1 1 0 00-1-1H8a1 1 0 00-1 1v4H4z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <h4 className="font-bold text-slate-900 mb-1">Pioneer</h4>
                      <p className="text-sm text-slate-600">
                        Nepal Interior Design Industry
                      </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-lg border border-blue-100 hover:shadow-xl transition-all duration-300 group">
                      <div className="text-blue-600 mb-3 group-hover:scale-110 transition-transform duration-300">
                        <svg
                          className="w-8 h-8"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <h4 className="font-bold text-slate-900 mb-1">
                        Qualified
                      </h4>
                      <p className="text-sm text-slate-600">
                        IPW New Delhi Graduate
                      </p>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="pt-6">
                    <Link
                      to="/bindra-pradhan"
                      className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-600 to-green-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                    >
                      <span>Learn More About Our Journey</span>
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
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default AboutUs;
