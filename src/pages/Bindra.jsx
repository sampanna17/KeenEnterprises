
import { Link } from "react-router-dom";
import shape from "../assets/shape.png";
import shape2 from "../assets/shape2.png";
import heroCircle from "../assets/herocircleimage.jpg";
import Home from "../components/bindra/bindra_hero";
import Project from "../components/bindra/bindra_project";
import Expertise from "../components/bindra/bindra-expertise";
import LeadershipPage from "../components/bindra/bindra_leadership";
import Awards from "../components/bindra/bindra_award";
import GivingBack from "../components/bindra/bindra_giving";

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

      <div className="relative bg-white overflow-hidden ">
        <Home />
        <Project />
        <Expertise />
        <LeadershipPage />
        <Awards />
        <GivingBack />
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
