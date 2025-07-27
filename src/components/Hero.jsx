import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Image carousel for background
  const backgroundImages = [
    "/Interior/Interior/1.jpg",
    "/Interior/Interior/3.jpg",
    "/Interior/Interior/5.jpg",
    "/Interior/Interior/img.jpg",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(
        (prevIndex) => (prevIndex + 1) % backgroundImages.length
      );
    }, 6000); // Slower transition for elegance

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const highlights = [
    {
      title: "Interior Design",
      description: "Custom spaces that reflect your unique style and vision",
      number: "01",
    },
    {
      title: "Consultancy",
      description: "Expert guidance from concept to final implementation",
      number: "02",
    },
    {
      title: "Project Management",
      description: "Seamless coordination ensuring timely delivery",
      number: "03",
    },
    {
      title: "Turnkey Solutions",
      description: "Complete end-to-end construction and design services",
      number: "04",
    },
  ];

  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen overflow-hidden bg-black">
      {/* Enhanced Dynamic Background Carousel */}
      <div className="absolute inset-0">
        {backgroundImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-[2000ms] ease-in-out ${
              index === currentImageIndex
                ? "opacity-100 scale-100"
                : "opacity-0 scale-105"
            }`}
          >
            <img
              src={image}
              alt={`Interior design showcase ${index + 1}`}
              className="w-full h-full object-cover brightness-75"
            />
          </div>
        ))}
        {/* Sophisticated overlay gradients */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/40 to-black/80"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/50"></div>

        {/* Animated overlay particles */}
        <div className="absolute inset-0 opacity-20">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="absolute w-64 h-64 bg-gradient-radial from-emerald-500/10 to-transparent rounded-full blur-3xl animate-pulse"
              style={{
                left: `${20 + i * 30}%`,
                top: `${30 + i * 20}%`,
                animationDelay: `${i * 2}s`,
                animationDuration: "4s",
              }}
            />
          ))}
        </div>
      </div>

      {/* Main Content with staggered animations */}
      <div className="relative z-20 min-h-screen flex flex-col">
        {/* Hero Header with improved animations */}
        <div className="flex-1 flex flex-col justify-center items-center px-6 py-20 text-center">
          {/* Animated Main Title */}
          <div
            className={`transform transition-all duration-1500 delay-300 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <h1 className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold text-white mb-8 tracking-tight leading-none">
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-emerald-200 via-emerald-300 to-teal-200 bg-clip-text text-transparent animate-gradient-x">
                  Keen Enterprise
                </span>
                <div className="absolute -inset-1 bg-gradient-to-r from-emerald-400/20 to-teal-400/20 blur-lg opacity-50 animate-pulse"></div>
              </span>
              <br />
              <span className="text-white/80 text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-semibold tracking-wider">
                Pvt Ltd
              </span>
            </h1>
          </div>

          {/* Enhanced Subtitle */}
          <div
            className={`transform transition-all duration-1500 delay-500 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <p className="text-2xl md:text-3xl lg:text-4xl text-white/90 font-medium mb-8 max-w-5xl leading-relaxed tracking-wide">
              Crafting{" "}
              <span className="text-emerald-300 font-semibold">
                extraordinary spaces
              </span>{" "}
              through
              <br className="hidden md:block" />
              innovative design & flawless execution
            </p>
          </div>

          {/* Enhanced ISO Badge */}
          <div
            className={`transform transition-all duration-1500 delay-700 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <div className="mb-12 group">
              <div className="bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-xl border border-emerald-300/40 rounded-full px-8 py-4 hover:border-emerald-300/60 transition-all duration-500 shadow-2xl">
                <span className="text-emerald-200 font-medium text-base tracking-wider flex items-center gap-3">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                  ISO VERIFIED EXCELLENCE
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                </span>
              </div>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div
            className={`transform transition-all duration-1500 delay-900 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
              <button className="group relative overflow-hidden bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-medium py-4 px-10 rounded-full transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-emerald-500/25">
                <span className="relative z-10">Explore Our Work</span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </button>
              <button
                className="group border-2 border-white/30 text-white hover:bg-white hover:text-black font-medium py-4 px-10 rounded-full transition-all duration-500 hover:scale-105 backdrop-blur-sm"
                onClick={() => navigate("/contact-us")}
              >
                <span className="flex items-center gap-2">
                  Start Consultation
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="group-hover:translate-x-1 transition-transform duration-300"
                  >
                    <path
                      d="M7 17L17 7M17 7H7M17 7V17"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Redesigned Expertise Section */}
        <div className="px-6 py-20">
          <div className="max-w-7xl mx-auto">
            {/* Enhanced Section Header */}
            <div
              className={`text-center mb-20 transform transition-all duration-1500 delay-1100 ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
            >
              <div className="inline-flex items-center gap-4 mb-8">
                <div className="w-20 h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent"></div>
                <span className="text-emerald-300 font-light text-base uppercase tracking-[0.3em] px-4 py-2 border border-emerald-400/30 rounded-full backdrop-blur-sm">
                  Our Expertise
                </span>
                <div className="w-20 h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent"></div>
              </div>
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-medium text-white mb-8 tracking-tight leading-tight">
                Where{" "}
                <span className="relative">
                  <span className="bg-gradient-to-r from-emerald-200 to-teal-300 bg-clip-text text-transparent font-semibold">
                    Innovation
                  </span>
                  <div className="absolute -inset-2 bg-gradient-to-r from-emerald-400/10 to-teal-400/10 blur-2xl rounded-lg"></div>
                </span>
                <br />
                Meets Elegance
              </h2>
              <p className="text-xl md:text-2xl text-white/70 max-w-4xl mx-auto leading-relaxed font-normal">
                We transform visions into reality through sophisticated design
                solutions that blend aesthetic excellence with functional
                brilliance
              </p>
            </div>

            {/* Enhanced Expertise Grid with staggered animations */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {highlights.map((highlight, index) => (
                <div
                  key={index}
                  className={`group relative transform transition-all duration-1000 ${
                    isVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-12 opacity-0"
                  }`}
                  style={{ transitionDelay: `${1300 + index * 200}ms` }}
                >
                  {/* Enhanced Card */}
                  <div className="relative h-full bg-gradient-to-br from-white/5 via-white/10 to-emerald-900/20 border border-white/20 rounded-3xl p-8 hover:bg-gradient-to-br hover:from-emerald-500/10 hover:to-teal-500/10 transition-all duration-700 backdrop-blur-xl overflow-hidden shadow-2xl group-hover:shadow-emerald-500/20 group-hover:border-emerald-400/40 group-hover:-translate-y-2">
                    {/* Floating Background Elements */}
                    <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-emerald-400/10 to-teal-400/10 rounded-full blur-2xl group-hover:scale-150 group-hover:opacity-20 transition-all duration-1000"></div>
                    <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-teal-400/5 to-emerald-400/5 rounded-full blur-3xl group-hover:scale-125 transition-all duration-1000"></div>

                    {/* Enhanced Number Badge */}
                    <div className="relative mb-8">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl border border-emerald-400/30 bg-gradient-to-br from-emerald-400/5 to-teal-400/5 group-hover:border-emerald-400/70 group-hover:bg-gradient-to-br group-hover:from-emerald-400/20 group-hover:to-teal-400/20 transition-all duration-700 group-hover:scale-110 backdrop-blur-sm animate-float">
                        <span className="text-2xl font-medium text-emerald-300 group-hover:text-emerald-200 transition-all duration-500 group-hover:scale-110">
                          {highlight.number}
                        </span>
                      </div>
                    </div>

                    {/* Enhanced Content */}
                    <div className="relative z-10 space-y-6">
                      <h3 className="text-2xl font-medium text-white mb-4 group-hover:text-emerald-50 transition-colors duration-500 leading-tight tracking-wide">
                        {highlight.title}
                      </h3>
                      <p className="text-white/60 leading-relaxed text-base group-hover:text-white/80 transition-colors duration-500 mb-8 font-normal">
                        {highlight.description}
                      </p>

                      {/* Enhanced Learn More Link */}
                      <div className="flex items-center gap-3 text-emerald-300 text-base font-medium opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:translate-x-2 cursor-pointer">
                        <span className="border-b border-emerald-300/50 group-hover:border-emerald-300 transition-colors duration-300">
                          Discover More
                        </span>
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          className="group-hover:translate-x-2 transition-transform duration-500"
                        >
                          <path
                            d="M7 17L17 7M17 7H7M17 7V17"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </div>

                    {/* Enhanced Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/10 via-transparent to-teal-900/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl"></div>
                  </div>

                  {/* Enhanced Connection Lines */}
                  {index < highlights.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-px bg-gradient-to-r from-emerald-400/20 to-transparent transform -translate-y-1/2 group-hover:from-emerald-400/50 transition-all duration-700">
                      <div className="absolute right-0 w-1 h-1 bg-emerald-400/40 rounded-full animate-pulse"></div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Enhanced Media Showcase Section */}
        <div className="px-6 py-20">
          <div className="max-w-7xl mx-auto">
            <div
              className={`transform transition-all duration-1500 delay-1500 ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
            >
              {/* Section Header */}
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-semibold text-white mb-6 tracking-wide">
                  Our{" "}
                  <span className="text-emerald-300 font-bold">
                    Creative Process
                  </span>
                </h2>
                <p className="text-xl text-white/60 max-w-3xl mx-auto font-medium">
                  Experience the journey from concept to completion
                </p>
              </div>

              <div className="grid lg:grid-cols-3 gap-8">
                {/* Enhanced Video Player */}
                <div className="lg:col-span-2 relative rounded-3xl overflow-hidden group cursor-pointer bg-gradient-to-br from-black/40 to-black/60 backdrop-blur-xl border border-white/20 shadow-2xl hover:shadow-emerald-500/20 transition-all duration-700">
                  {!isVideoPlaying ? (
                    <>
                      <img
                        src="/Interior/Interior/SV-living.jpg"
                        alt="Interior design video preview"
                        className="w-full h-80 lg:h-96 object-cover transition-transform duration-700 group-hover:scale-105"
                        style={{ objectFit: "cover" }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-center justify-center">
                        <button
                          onClick={() => setIsVideoPlaying(true)}
                          className="bg-white/10 hover:bg-white/20 backdrop-blur-xl text-white rounded-full p-8 transition-all duration-500 hover:scale-110 border border-white/30 group-hover:border-emerald-400/50 shadow-2xl"
                        >
                          <svg
                            width="40"
                            height="40"
                            viewBox="0 0 24 24"
                            fill="none"
                          >
                            <path d="M8 5V19L19 12L8 5Z" fill="currentColor" />
                          </svg>
                        </button>
                      </div>
                      <div className="absolute bottom-6 left-6 right-6">
                        <div className="bg-black/60 backdrop-blur-xl rounded-2xl px-6 py-4 border border-white/20">
                          <h3 className="text-white text-lg font-medium mb-2">
                            Our Design Journey
                          </h3>
                          <p className="text-white/70 text-sm font-light">
                            Watch how we transform spaces through innovative
                            design
                          </p>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="relative">
                      <video
                        src="../Interior/Interior/Finalanimationfullhd.mp4"
                        title="Interior Design Process Video"
                        className="w-full h-80 lg:h-96"
                        autoPlay
                        muted
                        controls
                      />
                      <button
                        onClick={() => setIsVideoPlaying(false)}
                        className="absolute top-6 right-6 bg-black/60 hover:bg-black/80 text-white rounded-full p-3 transition-all duration-300 backdrop-blur-sm border border-white/20"
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <path
                            d="M18 6L6 18M6 6L18 18"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    </div>
                  )}
                </div>

                {/* Enhanced Stats & Gallery */}
                <div className="space-y-6">
                  {/* Project Stats */}
                  <div className="bg-gradient-to-br from-white/5 to-white/10 border border-white/20 rounded-3xl p-8 backdrop-blur-xl shadow-xl hover:shadow-emerald-500/10 transition-all duration-500">
                    <h3 className="text-2xl font-light text-white mb-8 text-center">
                      Our Impact
                    </h3>
                    <div className="grid grid-cols-2 gap-8">
                      <div className="text-center group">
                        <div className="text-4xl font-thin text-emerald-300 mb-3 group-hover:scale-110 transition-transform duration-300">
                          500+
                        </div>
                        <div className="text-white/60 text-sm uppercase tracking-wider font-light">
                          Projects Completed
                        </div>
                      </div>
                      <div className="text-center group">
                        <div className="text-4xl font-thin text-emerald-300 mb-3 group-hover:scale-110 transition-transform duration-300">
                          15+
                        </div>
                        <div className="text-white/60 text-sm uppercase tracking-wider font-light">
                          Years Experience
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Enhanced Photo Gallery */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-2xl overflow-hidden border border-white/20 group bg-gradient-to-br from-white/5 to-transparent backdrop-blur-sm">
                      <img
                        src="/Interior/Interior/SV-living.jpg"
                        alt="Modern living room design"
                        className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                    <div className="rounded-2xl overflow-hidden border border-white/20 group bg-gradient-to-br from-white/5 to-transparent backdrop-blur-sm">
                      <img
                        src="/Interior/Interior/SV-kitchen.jpg"
                        alt="Contemporary kitchen design"
                        className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Floating Elements */}
      <div className="absolute top-20 right-10 w-40 h-40 hidden lg:block opacity-30">
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full"
          style={{ animation: "spin 30s linear infinite" }}
        >
          <defs>
            <path
              id="circle"
              d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
            />
            <linearGradient
              id="textGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#14b8a6" />
            </linearGradient>
          </defs>
          <text
            className="text-sm font-light tracking-wider fill-current"
            style={{ fill: "url(#textGradient)" }}
          >
            <textPath href="#circle">
              Design • Build • Transform • Innovate • Design • Build • Transform
              • Innovate •
            </textPath>
          </text>
        </svg>
      </div>

      {/* Additional floating elements for ambiance */}
      <div className="absolute bottom-20 left-10 w-20 h-20 hidden lg:block opacity-20">
        <div className="w-full h-full bg-gradient-to-br from-emerald-400/20 to-teal-400/20 rounded-full blur-xl animate-pulse"></div>
      </div>

      <div className="absolute top-1/3 left-20 w-32 h-32 hidden xl:block opacity-10">
        <div
          className="w-full h-full bg-gradient-to-br from-teal-400/30 to-emerald-400/30 rounded-full blur-2xl"
          style={{ animation: "pulse 3s ease-in-out infinite" }}
        ></div>
      </div>

      {/* Custom styles for animations */}
      <style jsx>{`
        @keyframes gradient-x {
          0%,
          100% {
            background-size: 200% 200%;
            background-position: left center;
          }
          50% {
            background-size: 200% 200%;
            background-position: right center;
          }
        }

        .animate-gradient-x {
          animation: gradient-x 3s ease infinite;
        }

        .bg-gradient-radial {
          background: radial-gradient(circle, var(--tw-gradient-stops));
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

        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;
