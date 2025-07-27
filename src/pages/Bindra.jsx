import React from "react";
import { Link } from "react-router-dom";
import heroSection from "../assets/herosection.png";
import LogoKeen from "../assets/LogoKeen.png";
import keenImg from "../assets/keen.png";
import servicesBg from "../assets/services-bg.jpg";
import shape from "../assets/shape.png";
import shape2 from "../assets/shape2.png";
import ellipse from "../assets/Ellipse 4.png";
import heroCircle from "../assets/herocircleimage.jpg";
import picA from "../assets/pic/a.jpg";
import picB from "../assets/pic/b.jpg";
import picC from "../assets/pic/c.jpg";
import picD from "../assets/pic/d.jpg";
import picE from "../assets/pic/e.jpg";
import picF from "../assets/pic/f.jpg";
import services1 from "../assets/services1.jpg";
import services3 from "../assets/services3.jpg";
import services5 from "../assets/services5.jpg";

const Bindra = () => {
  const customStyles = `
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800;900&family=Poppins:wght@300;400;500;600;700;800;900&display=swap');
    
    .font-playfair {
      font-family: 'Playfair Display', serif;
    }
    
    .font-poppins {
      font-family: 'Poppins', sans-serif;
    }
    
    .glass-effect {
      background: rgba(34, 197, 94, 0.15);
      backdrop-filter: blur(15px);
      border: 1px solid rgba(34, 197, 94, 0.3);
    }
    
    .glass-effect-white {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.2);
    }
    
    .text-shadow-elegant {
      text-shadow: 2px 4px 12px rgba(0, 0, 0, 0.4);
    }
    
    .green-gradient-bg {
      background: linear-gradient(135deg, #065f46 0%, #059669 25%, #10b981 50%, #34d399 75%, #6ee7b7 100%);
    }
    
    .animate-fade-in-up {
      animation: fadeInUp 0.8s ease-out forwards;
    }
    
    .animate-slide-in-left {
      animation: slideInLeft 1s ease-out forwards;
    }
    
    .animate-slide-in-right {
      animation: slideInRight 1s ease-out forwards;
    }
    
    .animate-scale-in {
      animation: scaleIn 0.6s ease-out forwards;
    }
    
    .animate-float {
      animation: float 6s ease-in-out infinite;
    }
    
    .animate-pulse-custom {
      animation: pulseCustom 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }
    
    .animate-gradient-shift {
      animation: gradientShift 4s ease-in-out infinite;
      background-size: 200% 200%;
    }
    
    .animate-rotate-slow {
      animation: rotateSlow 20s linear infinite;
    }
    
    .parallax-bg {
      background-attachment: fixed;
      background-position: center;
      background-repeat: no-repeat;
      background-size: cover;
    }
    
    .animation-delay-200 {
      animation-delay: 0.2s;
    }
    
    .animation-delay-400 {
      animation-delay: 0.4s;
    }
    
    .animation-delay-600 {
      animation-delay: 0.6s;
    }
    
    .animation-delay-800 {
      animation-delay: 0.8s;
    }
    
    .animation-delay-1000 {
      animation-delay: 1s;
    }
    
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
      0%, 100% {
        transform: translateY(0px);
      }
      50% {
        transform: translateY(-20px);
      }
    }
    
    @keyframes pulseCustom {
      0%, 100% {
        opacity: 1;
      }
      50% {
        opacity: 0.5;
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
    
    @keyframes rotateSlow {
      from {
        transform: rotate(0deg);
      }
      to {
        transform: rotate(360deg);
      }
    }
  `;

  return (
    <>
      <style>{customStyles}</style>

      <div className="relative bg-white overflow-hidden font-poppins">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={heroSection}
              alt="Bindra Pradhan Journey"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40"></div>
          </div>

          {/* Floating Design Elements */}
          <div className="absolute inset-0 overflow-hidden">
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
            <img
              src={ellipse}
              alt=""
              className="absolute top-1/2 left-10 w-24 h-24 opacity-30 animate-rotate-slow"
            />
            <div className="absolute top-32 right-32 w-20 h-20 bg-green-400/20 rounded-full animate-pulse-custom"></div>
            <div className="absolute bottom-40 left-40 w-16 h-16 bg-emerald-400/30 rounded-full animate-float animation-delay-600"></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
            <div className="space-y-8">
              <div className="animate-scale-in">
                <img
                  src={LogoKeen}
                  alt="KEEN Enterprises Logo"
                  className="h-16 lg:h-20 mx-auto mb-6 filter drop-shadow-lg"
                />
              </div>

              <div className="animate-fade-in-up animation-delay-200">
                <div className="inline-flex items-center px-8 py-4 glass-effect-white rounded-full text-green-200 text-sm font-medium shadow-lg">
                  <span className="w-3 h-3 bg-green-400 rounded-full mr-3 animate-pulse-custom shadow-lg"></span>
                  Pioneer • Visionary • Leader
                </div>
              </div>

              <div className="animate-fade-in-up animation-delay-400">
                <h1 className="text-5xl lg:text-7xl xl:text-8xl font-black leading-tight tracking-tight text-white font-playfair text-shadow-elegant">
                  BINDRA{" "}
                  <span className="bg-gradient-to-r from-green-300 via-emerald-300 to-lime-300 bg-clip-text text-transparent animate-gradient-shift">
                    PRADHAN
                  </span>
                </h1>
              </div>

              <div className="animate-fade-in-up animation-delay-600">
                <p className="text-xl lg:text-2xl text-green-100 leading-relaxed max-w-4xl mx-auto font-light">
                  The Journey of a Pioneering Interior Designer Who Transformed
                  Nepal's Design Landscape
                </p>
              </div>

              <div className="animate-fade-in-up animation-delay-800">
                <div className="flex flex-wrap justify-center gap-4 mt-8">
                  <div className="glass-effect-white px-6 py-3 rounded-lg">
                    <div className="text-2xl font-bold text-green-300">29+</div>
                    <div className="text-sm text-green-200">
                      Years Experience
                    </div>
                  </div>
                  <div className="glass-effect-white px-6 py-3 rounded-lg">
                    <div className="text-2xl font-bold text-green-300">
                      100+
                    </div>
                    <div className="text-sm text-green-200">
                      Projects Completed
                    </div>
                  </div>
                  <div className="glass-effect-white px-6 py-3 rounded-lg">
                    <div className="text-2xl font-bold text-green-300">15+</div>
                    <div className="text-sm text-green-200">Awards Won</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-green-300/70 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-green-300 rounded-full mt-2 animate-pulse-custom"></div>
            </div>
          </div>
        </section>

        {/* Professional Experience Section */}
        <section className="py-24 lg:py-32 bg-gradient-to-br from-green-50 to-emerald-50 relative overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-green-100 to-emerald-200 rounded-full opacity-40"></div>
            <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-emerald-100 to-green-200 rounded-full opacity-30"></div>
            <img
              src={shape}
              alt=""
              className="absolute top-20 right-20 w-24 h-24 opacity-10 animate-float animation-delay-400"
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-20">
              <div className="animate-fade-in-up">
                <div className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-green-100 to-emerald-100 border border-green-300 rounded-full text-green-800 text-sm font-semibold mb-8 shadow-lg">
                  <svg
                    className="w-5 h-5 text-green-700"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Professional Excellence
                </div>

                <h2 className="text-4xl lg:text-5xl font-black text-slate-900 leading-tight font-playfair mb-6">
                  <span className="bg-gradient-to-r from-green-700 via-emerald-700 to-green-800 bg-clip-text text-transparent">
                    PROFESSIONAL EXPERIENCE
                  </span>
                </h2>

                <div className="w-32 h-1 bg-gradient-to-r from-green-500 to-emerald-500 mx-auto rounded-full"></div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
              <div className="animate-slide-in-left">
                <div className="relative">
                  <div className="absolute -inset-6 bg-gradient-to-r from-green-100 via-emerald-50 to-lime-100 rounded-3xl transform rotate-3 opacity-60"></div>
                  <div className="absolute -inset-4 bg-gradient-to-r from-white to-green-50 rounded-2xl shadow-2xl"></div>

                  <div className="relative bg-white rounded-2xl p-8 shadow-2xl border border-green-200">
                    <img
                      src={keenImg}
                      alt="Ms. Bindra Pradhan"
                      className="w-full max-w-sm mx-auto rounded-xl shadow-lg"
                    />

                    <div className="absolute -top-4 -right-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-2xl shadow-lg transform rotate-3">
                      <div className="text-center">
                        <div className="text-2xl font-black">29+</div>
                        <div className="text-xs font-medium opacity-90">
                          Years Experience
                        </div>
                      </div>
                    </div>

                    <div className="absolute -bottom-4 -left-4 bg-white border-2 border-green-300 px-4 py-2 rounded-xl shadow-lg">
                      <div className="text-xs text-green-700 font-semibold">
                        Since 1995
                      </div>
                      <div className="text-xs text-slate-500">
                        IPW New Delhi
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-8 animate-slide-in-right">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-3xl lg:text-4xl font-black text-slate-900 mb-4 font-playfair">
                      PROFESSIONAL EXPERIENCE
                    </h3>
                    <div className="w-20 h-1 bg-gradient-to-r from-green-500 to-emerald-500 mb-6"></div>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-start gap-4 p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border-l-4 border-green-500 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                      <div className="w-4 h-4 bg-green-500 rounded-full mt-2 flex-shrink-0 shadow-lg"></div>
                      <div>
                        <h4 className="text-lg font-bold text-slate-900 mb-2">
                          Work in Interior Design
                        </h4>
                        <p className="text-slate-700 leading-relaxed font-medium">
                          Work in the field of interior design since 1995.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-6 bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl border-l-4 border-emerald-500 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                      <div className="w-4 h-4 bg-emerald-500 rounded-full mt-2 flex-shrink-0 shadow-lg"></div>
                      <div>
                        <h4 className="text-lg font-bold text-slate-900 mb-2">
                          Three Decades of Excellence
                        </h4>
                        <p className="text-slate-700 leading-relaxed font-medium">
                          Design, supervision, consultancy, project undertaking,
                          and management of numerous interior construction
                          projects for about three decades.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Achievement Gallery */}
                  <div className="grid grid-cols-3 gap-4 mt-8">
                    <div className="relative group overflow-hidden rounded-lg">
                      <img
                        src={picA}
                        alt="Achievement"
                        className="w-full h-20 object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-green-600/20 group-hover:bg-green-600/40 transition-all duration-300"></div>
                    </div>
                    <div className="relative group overflow-hidden rounded-lg">
                      <img
                        src={picB}
                        alt="Achievement"
                        className="w-full h-20 object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-green-600/20 group-hover:bg-green-600/40 transition-all duration-300"></div>
                    </div>
                    <div className="relative group overflow-hidden rounded-lg">
                      <img
                        src={picC}
                        alt="Achievement"
                        className="w-full h-20 object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-green-600/20 group-hover:bg-green-600/40 transition-all duration-300"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Association Section */}
        <section
          className="py-24 relative overflow-hidden"
          style={{
            backgroundImage: `linear-gradient(rgba(5, 150, 105, 0.05), rgba(16, 185, 129, 0.05)), url(${servicesBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-green-900/10 to-emerald-900/10"></div>

          <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="animate-fade-in-up">
                <div className="inline-flex items-center gap-2 px-8 py-4 glass-effect rounded-full text-green-800 text-sm font-semibold mb-8 shadow-lg">
                  <svg
                    className="w-5 h-5 text-green-700"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Professional Associations
                </div>

                <h2 className="text-4xl lg:text-5xl font-black text-white leading-tight font-playfair mb-6">
                  <span className="bg-gradient-to-r from-white via-green-200 to-emerald-200 bg-clip-text text-transparent">
                    ASSOCIATION
                  </span>
                </h2>
                <div className="w-32 h-1 bg-gradient-to-r from-green-500 to-emerald-500 mx-auto rounded-full"></div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Member of Fellow */}
              <div className="bg-white/95 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-green-200 hover:shadow-2xl transition-all duration-300 group transform hover:-translate-y-2">
                <div className="text-green-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                  <svg
                    className="w-12 h-12"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  Member of Fellow
                </h3>
                <p className="text-green-700 font-semibold mb-2">
                  Asia Pacific Space Designers Association
                </p>
                <p className="text-slate-600 font-medium">(APSDA)</p>
                <div className="absolute top-4 right-4 w-2 h-2 bg-green-400 rounded-full animate-pulse-custom"></div>
              </div>

              {/* Brand Ambassador */}
              <div className="bg-white/95 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-emerald-200 hover:shadow-2xl transition-all duration-300 group transform hover:-translate-y-2">
                <div className="text-emerald-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                  <svg
                    className="w-12 h-12"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  Brand Ambassador
                </h3>
                <p className="text-emerald-700 font-semibold mb-2">
                  Asia Designers Directory (ADD)
                </p>
                <p className="text-slate-600 font-medium">
                  A renowned design magazine in Singapore
                </p>
                <div className="absolute top-4 right-4 w-2 h-2 bg-emerald-400 rounded-full animate-pulse-custom"></div>
              </div>

              {/* President */}
              <div className="bg-white/95 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-green-300 hover:shadow-2xl transition-all duration-300 group transform hover:-translate-y-2">
                <div className="text-green-700 mb-4 group-hover:scale-110 transition-transform duration-300">
                  <svg
                    className="w-12 h-12"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732L14.146 12.8l-1.179 4.456a1 1 0 01-1.934 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732L9.854 7.2l1.179-4.456A1 1 0 0112 2z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  President
                </h3>
                <p className="text-green-700 font-semibold mb-2">
                  Interior Designers Association of Nepal
                </p>
                <p className="text-slate-600 font-medium">
                  (IDEA Nepal) - 2019 - 2023
                </p>
                <div className="absolute top-4 right-4 w-2 h-2 bg-green-400 rounded-full animate-pulse-custom"></div>
              </div>

              {/* Board Member */}
              <div className="bg-white/95 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-emerald-300 hover:shadow-2xl transition-all duration-300 group transform hover:-translate-y-2">
                <div className="text-emerald-700 mb-4 group-hover:scale-110 transition-transform duration-300">
                  <svg
                    className="w-12 h-12"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  Board Member
                </h3>
                <p className="text-emerald-700 font-semibold mb-2">
                  Asia Pacific Space Designers Association
                </p>
                <p className="text-slate-600 font-medium">
                  (APSDA) – (2019 – 2021) (2021- 2023)
                </p>
                <div className="absolute top-4 right-4 w-2 h-2 bg-emerald-400 rounded-full animate-pulse-custom"></div>
              </div>
            </div>

            {/* Portfolio Gallery */}
            <div className="mt-16">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="relative group overflow-hidden rounded-xl">
                  <img
                    src={services1}
                    alt="Portfolio"
                    className="w-full h-32 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-green-600/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
                </div>
                <div className="relative group overflow-hidden rounded-xl">
                  <img
                    src={services3}
                    alt="Portfolio"
                    className="w-full h-32 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-green-600/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
                </div>
                <div className="relative group overflow-hidden rounded-xl">
                  <img
                    src={services5}
                    alt="Portfolio"
                    className="w-full h-32 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-green-600/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
                </div>
                <div className="relative group overflow-hidden rounded-xl">
                  <img
                    src={picD}
                    alt="Portfolio"
                    className="w-full h-32 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-green-600/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Social Involvement Section */}
        <section className="py-24 bg-gradient-to-br from-green-50 to-emerald-100 relative overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <img
              src={heroCircle}
              alt=""
              className="absolute top-10 right-10 w-40 h-40 rounded-full opacity-10 animate-rotate-slow"
            />
            <div className="absolute bottom-20 left-20 w-32 h-32 bg-green-300/20 rounded-full animate-pulse-custom"></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="animate-fade-in-up">
                <div className="inline-flex items-center gap-2 px-8 py-4 bg-white/80 backdrop-blur-sm border border-green-300 rounded-full text-green-800 text-sm font-semibold mb-8 shadow-lg">
                  <svg
                    className="w-5 h-5 text-green-700"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Community Impact
                </div>

                <h2 className="text-4xl lg:text-5xl font-black text-slate-900 leading-tight font-playfair mb-6">
                  <span className="bg-gradient-to-r from-green-700 via-emerald-700 to-green-800 bg-clip-text text-transparent">
                    SOCIALLY ASSOCIATED
                  </span>
                </h2>
                <div className="w-32 h-1 bg-gradient-to-r from-green-500 to-emerald-500 mx-auto rounded-full"></div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <div className="relative bg-white/90 backdrop-blur-sm p-10 rounded-3xl border border-green-300 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
                <div className="absolute -top-4 -left-4 w-8 h-8 bg-green-500 rounded-full animate-pulse-custom"></div>
                <div className="text-green-600 mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg
                    className="w-12 h-12"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">
                  Founder Member
                </h3>
                <p className="text-slate-700 leading-relaxed text-lg">
                  Gambhirman Visho Niketan Foundation
                </p>

                <div className="mt-6 flex gap-3">
                  <img
                    src={picE}
                    alt="Foundation work"
                    className="w-16 h-16 rounded-lg object-cover shadow-md"
                  />
                  <img
                    src={picF}
                    alt="Foundation work"
                    className="w-16 h-16 rounded-lg object-cover shadow-md"
                  />
                </div>
              </div>

              <div className="relative bg-white/90 backdrop-blur-sm p-10 rounded-3xl border border-emerald-300 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-emerald-500 rounded-full animate-pulse-custom"></div>
                <div className="text-emerald-600 mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg
                    className="w-12 h-12"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">
                  Member
                </h3>
                <p className="text-slate-700 leading-relaxed text-lg">
                  Bidwait Samaj Nepal
                </p>

                <div className="mt-6 flex gap-3">
                  <img
                    src={picA}
                    alt="Social work"
                    className="w-16 h-16 rounded-lg object-cover shadow-md"
                  />
                  <img
                    src={picB}
                    alt="Social work"
                    className="w-16 h-16 rounded-lg object-cover shadow-md"
                  />
                </div>
              </div>
            </div>

            {/* Impact Numbers */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500 text-white rounded-full mb-4">
                  <svg
                    className="w-8 h-8"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="text-2xl font-bold text-green-700">500+</div>
                <div className="text-sm text-slate-600">Lives Impacted</div>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500 text-white rounded-full mb-4">
                  <svg
                    className="w-8 h-8"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="text-2xl font-bold text-emerald-700">10+</div>
                <div className="text-sm text-slate-600">Years Service</div>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-600 text-white rounded-full mb-4">
                  <svg
                    className="w-8 h-8"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
                  </svg>
                </div>
                <div className="text-2xl font-bold text-green-700">25+</div>
                <div className="text-sm text-slate-600">Community Projects</div>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-600 text-white rounded-full mb-4">
                  <svg
                    className="w-8 h-8"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="text-2xl font-bold text-emerald-700">5+</div>
                <div className="text-sm text-slate-600">Awards Received</div>
              </div>
            </div>
          </div>
        </section>

        {/* Other Involvement Section */}
        <section className="py-24 bg-white relative overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-20 -right-20 w-60 h-60 bg-gradient-to-br from-green-100 to-emerald-200 rounded-full opacity-30 animate-float"></div>
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-gradient-to-tr from-emerald-100 to-green-200 rounded-full opacity-20 animate-float animation-delay-1000"></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="animate-fade-in-up">
                <div className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-green-100 to-emerald-100 border border-green-300 rounded-full text-green-800 text-sm font-semibold mb-8 shadow-lg">
                  <svg
                    className="w-5 h-5 text-green-700"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Professional Activities
                </div>

                <h2 className="text-4xl lg:text-5xl font-black text-slate-900 leading-tight font-playfair mb-6">
                  <span className="bg-gradient-to-r from-green-700 via-emerald-700 to-green-800 bg-clip-text text-transparent">
                    OTHER INVOLVEMENT
                  </span>
                </h2>
                <div className="w-32 h-1 bg-gradient-to-r from-green-500 to-emerald-500 mx-auto rounded-full"></div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Lecture */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl shadow-lg border border-green-200 hover:shadow-xl transition-all duration-300 group transform hover:-translate-y-1">
                <div className="text-green-600 mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg
                    className="w-10 h-10"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h4 className="font-bold text-slate-900 mb-3 text-lg">
                  Academic Excellence
                </h4>
                <p className="text-slate-700 leading-relaxed">
                  Lecture in Colleges and institutes
                </p>
                <div className="mt-4 w-8 h-1 bg-green-400 rounded-full"></div>
              </div>

              {/* Columnist */}
              <div className="bg-gradient-to-br from-emerald-50 to-green-50 p-8 rounded-2xl shadow-lg border border-emerald-200 hover:shadow-xl transition-all duration-300 group transform hover:-translate-y-1">
                <div className="text-emerald-600 mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg
                    className="w-10 h-10"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h4 className="font-bold text-slate-900 mb-3 text-lg">
                  Published Writer
                </h4>
                <p className="text-slate-700 leading-relaxed">
                  Columnist / writer in magazines
                </p>
                <div className="mt-4 w-8 h-1 bg-emerald-400 rounded-full"></div>
              </div>

              {/* Speaker */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl shadow-lg border border-green-200 hover:shadow-xl transition-all duration-300 group transform hover:-translate-y-1">
                <div className="text-green-700 mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg
                    className="w-10 h-10"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 3a1 1 0 00-1.447-.894L8.763 6H5a3 3 0 000 6h3.763l7.79 3.894A1 1 0 0018 15V3z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h4 className="font-bold text-slate-900 mb-3 text-lg">
                  International Speaker
                </h4>
                <p className="text-slate-700 leading-relaxed">
                  Speaker/presenter in various international and domestic forums
                </p>
                <div className="mt-4 w-8 h-1 bg-green-600 rounded-full"></div>
              </div>

              {/* APSDA Judge */}
              <div className="bg-gradient-to-br from-emerald-50 to-green-50 p-8 rounded-2xl shadow-lg border border-emerald-200 hover:shadow-xl transition-all duration-300 group transform hover:-translate-y-1">
                <div className="text-emerald-700 mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg
                    className="w-10 h-10"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h4 className="font-bold text-slate-900 mb-3 text-lg">
                  APSDA Judge
                </h4>
                <p className="text-slate-700 leading-relaxed">
                  Past Judge/ Jury member in APSDA Awards
                </p>
                <div className="mt-4 w-8 h-1 bg-emerald-600 rounded-full"></div>
              </div>

              {/* ADYA Judge */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl shadow-lg border border-green-200 hover:shadow-xl transition-all duration-300 group transform hover:-translate-y-1">
                <div className="text-green-600 mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg
                    className="w-10 h-10"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h4 className="font-bold text-slate-900 mb-3 text-lg">
                  ADYA Awards 2025
                </h4>
                <p className="text-slate-700 leading-relaxed">
                  Judge / Jury member in ADYA Awards 2025 for interior design
                  category
                </p>
                <div className="mt-4 w-8 h-1 bg-green-500 rounded-full"></div>
              </div>

              {/* Future Judge */}
              <div className="bg-gradient-to-br from-emerald-50 to-green-50 p-8 rounded-2xl shadow-lg border border-emerald-200 hover:shadow-xl transition-all duration-300 group transform hover:-translate-y-1">
                <div className="text-emerald-600 mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg
                    className="w-10 h-10"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M3 6a3 3 0 013-3h10a1 1 0 01.8 1.6L14.25 8l2.55 3.4A1 1 0 0116 13H6a1 1 0 00-1 1v3a1 1 0 11-2 0V6z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h4 className="font-bold text-slate-900 mb-3 text-lg">
                  Upcoming Judge
                </h4>
                <p className="text-slate-700 leading-relaxed">
                  Judge / Jury member in future awards for interior design
                  category
                </p>
                <div className="mt-4 w-8 h-1 bg-emerald-500 rounded-full"></div>
              </div>
            </div>

            {/* Achievement Timeline */}
            <div className="mt-20">
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-8 rounded-3xl border border-green-200 shadow-lg">
                <h3 className="text-2xl font-bold text-center text-slate-900 mb-8">
                  Career Timeline
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-xl font-bold">1995</span>
                    </div>
                    <h4 className="font-semibold text-slate-900">
                      Started Career
                    </h4>
                    <p className="text-sm text-slate-600">
                      IPW New Delhi Graduate
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-xl font-bold">2005</span>
                    </div>
                    <h4 className="font-semibold text-slate-900">
                      Founded KEEN
                    </h4>
                    <p className="text-sm text-slate-600">
                      Established Company
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-xl font-bold">2025</span>
                    </div>
                    <h4 className="font-semibold text-slate-900">
                      Industry Leader
                    </h4>
                    <p className="text-sm text-slate-600">
                      29+ Years Excellence
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section
          className="py-24 relative overflow-hidden"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.7)), url(${heroCircle})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/30 to-emerald-900/30"></div>

          {/* Background Elements */}
          <div className="absolute inset-0 overflow-hidden">
            <img
              src={shape}
              alt=""
              className="absolute top-10 left-10 w-20 h-20 opacity-20 animate-float"
            />
            <img
              src={shape2}
              alt=""
              className="absolute bottom-10 right-10 w-24 h-24 opacity-15 animate-float animation-delay-600"
            />
            <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-white/10 rounded-full animate-pulse-custom"></div>
            <div className="absolute bottom-1/4 right-1/3 w-20 h-20 bg-green-300/20 rounded-full animate-float animation-delay-1000"></div>
          </div>

          <div className="relative max-w-6xl mx-auto px-6 lg:px-8 text-center text-white">
            <div className="animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/20 backdrop-blur-sm rounded-full text-green-200 text-sm font-medium mb-8">
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"
                    clipRule="evenodd"
                  />
                </svg>
                Ready to Transform Your Space?
              </div>

              <h2 className="text-4xl lg:text-6xl font-black leading-tight font-playfair mb-8">
                Inspired by{" "}
                <span className="bg-gradient-to-r from-green-200 to-emerald-200 bg-clip-text text-transparent">
                  Excellence?
                </span>
              </h2>

              <p className="text-xl lg:text-2xl text-green-100 mb-12 leading-relaxed max-w-4xl mx-auto">
                Join us in creating extraordinary spaces with the guidance of
                Nepal's pioneering interior design expert. Let's bring your
                vision to life with three decades of proven excellence.
              </p>

              {/* Achievement Highlights */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 max-w-4xl mx-auto">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-200 mb-1">
                    29+
                  </div>
                  <div className="text-sm text-green-300">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-200 mb-1">
                    500+
                  </div>
                  <div className="text-sm text-green-300">
                    Projects Completed
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-200 mb-1">
                    15+
                  </div>
                  <div className="text-sm text-green-300">Awards Won</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-200 mb-1">
                    100%
                  </div>
                  <div className="text-sm text-green-300">
                    Client Satisfaction
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link
                  to="/contact-us"
                  className="group px-10 py-5 bg-white text-green-700 font-bold rounded-full transition-all duration-300 hover:bg-green-50 hover:shadow-2xl hover:scale-105 transform"
                >
                  <span className="flex items-center justify-center gap-3">
                    Start Your Project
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
                  </span>
                </Link>
                <Link
                  to="/about-us"
                  className="group px-10 py-5 border-2 border-white text-white font-bold rounded-full transition-all duration-300 hover:bg-white hover:text-green-700 transform hover:scale-105"
                >
                  <span className="flex items-center justify-center gap-3">
                    Back to About Us
                    <svg
                      className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 16l-4-4m0 0l4-4m-4 4h18"
                      />
                    </svg>
                  </span>
                </Link>
              </div>

              {/* Contact Information */}
              <div className="mt-12 p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                  <div>
                    <div className="text-green-200 mb-2">
                      <svg
                        className="w-6 h-6 mx-auto"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                    </div>
                    <div className="text-white font-semibold">Email Us</div>
                    <div className="text-green-200 text-sm">
                      info@keenenterprises.com
                    </div>
                  </div>
                  <div>
                    <div className="text-green-200 mb-2">
                      <svg
                        className="w-6 h-6 mx-auto"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                      </svg>
                    </div>
                    <div className="text-white font-semibold">Call Us</div>
                    <div className="text-green-200 text-sm">+977-1-XXXXXXX</div>
                  </div>
                  <div>
                    <div className="text-green-200 mb-2">
                      <svg
                        className="w-6 h-6 mx-auto"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <div className="text-white font-semibold">Visit Us</div>
                    <div className="text-green-200 text-sm">
                      Kathmandu, Nepal
                    </div>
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

export default Bindra;
