import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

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
    }, 5000);

    return () => clearInterval(interval);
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

  const keyConcepts = [
    "Functionality",
    "Space Optimization",
    "Resource Efficiency",
    "Perfect Combinations",
    "Client-Focused Solutions",
  ];

  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Dynamic Background Carousel */}
      <div className="absolute inset-0">
        {backgroundImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentImageIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={image}
              alt={`Interior design showcase ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-20 min-h-screen flex flex-col">
        {/* Hero Header */}
        <div className="flex-1 flex flex-col justify-center items-center px-6 py-20 text-center">
          {/* Main Title */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-emerald-300 to-teal-200 bg-clip-text text-transparent">
              Keen Enterprise
            </span>
            <br />
            <span className="text-white/90 text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-light">
              Pvt Ltd
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl lg:text-3xl text-emerald-100 font-light mb-12 max-w-4xl leading-relaxed">
            A name for space planning and design solutions
          </p>

          {/* ISO Badge */}
          <div className="mb-8 bg-white/10 backdrop-blur-md border border-emerald-300/30 rounded-full px-6 py-3">
            <span className="text-emerald-200 font-semibold text-sm tracking-wider">
              ✓ ISO VERIFIED COMPANY
            </span>
          </div>
        </div>

        {/* Our Expertise Section - Redesigned */}
        <div className="px-6 py-16">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-3 mb-6">
                <div className="w-12 h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent"></div>
                <span className="text-emerald-400 font-medium text-sm uppercase tracking-[0.2em]">
                  What We Do
                </span>
                <div className="w-12 h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent"></div>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extralight text-white mb-6 tracking-tight">
                Our{" "}
                <span className="bg-gradient-to-r from-emerald-300 to-teal-300 bg-clip-text text-transparent font-light">
                  Expertise
                </span>
              </h2>
              <p className="text-lg md:text-xl text-white/60 max-w-3xl mx-auto leading-relaxed font-light">
                We blend creativity with functionality to deliver exceptional
                interior solutions that transform spaces into experiences
              </p>
            </div>

            {/* Expertise Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {highlights.map((highlight, index) => (
                <div key={index} className="group relative">
                  {/* Card */}
                  <div className="relative h-full bg-gradient-to-br from-emerald-900/80 via-emerald-800/70 to-teal-900/80 border border-emerald-400/30 rounded-2xl p-8 hover:bg-gradient-to-br hover:from-emerald-800/90 hover:to-teal-800/90 transition-all duration-500 backdrop-blur-md overflow-hidden shadow-lg">
                    {/* Floating Accent */}
                    <div className="absolute -top-2 -right-2 w-16 h-16 bg-gradient-to-br from-emerald-400/20 to-teal-400/20 rounded-full blur-xl group-hover:scale-150 transition-transform duration-700"></div>

                    {/* Number Badge */}
                    <div className="relative mb-6">
                      <div className="inline-flex items-center justify-center w-14 h-14 rounded-full border border-emerald-400/30 bg-gradient-to-br from-emerald-400/10 to-teal-400/10 group-hover:border-emerald-400/60 group-hover:bg-gradient-to-br group-hover:from-emerald-400/20 group-hover:to-teal-400/20 transition-all duration-500">
                        <span className="text-xl font-light text-emerald-300 group-hover:text-emerald-200 transition-colors duration-300">
                          {highlight.number}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="relative z-10">
                      <h3 className="text-xl font-medium text-white mb-4 group-hover:text-emerald-50 transition-colors duration-300 leading-tight">
                        {highlight.title}
                      </h3>
                      <p className="text-white/70 leading-relaxed text-sm group-hover:text-white/90 transition-colors duration-300 mb-6">
                        {highlight.description}
                      </p>

                      {/* Learn More Link */}
                      <div className="flex items-center gap-2 text-emerald-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-2">
                        <span>Learn More</span>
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
                      </div>
                    </div>

                    {/* Subtle Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
                  </div>

                  {/* Connection Line (for larger screens) */}
                  {index < highlights.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-px bg-gradient-to-r from-emerald-400/30 to-transparent transform -translate-y-1/2 group-hover:from-emerald-400/60 transition-colors duration-500"></div>
                  )}
                </div>
              ))}
            </div>

            {/* Bottom CTA */}
            <div className="text-center mt-16">
              <div className="inline-flex items-center gap-4 bg-gradient-to-r from-white/5 to-white/10 border border-white/10 rounded-full px-8 py-4 backdrop-blur-md hover:from-white/10 hover:to-white/15 transition-all duration-300 group cursor-pointer">
                <span className="text-white font-medium">
                  Explore All Services
                </span>
                <div className="w-8 h-8 rounded-full bg-emerald-400/20 flex items-center justify-center group-hover:bg-emerald-400/30 transition-colors duration-300">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="text-emerald-400 group-hover:translate-x-0.5 transition-transform duration-300"
                  >
                    <path
                      d="M9 18L15 12L9 6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Key Concepts & Media Section */}
        <div className="px-6 py-12">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
            {/* Key Concepts */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-light text-white mb-3 tracking-wide">
                  Key Concepts
                </h2>
                <div className="w-16 h-px bg-emerald-400 mb-8"></div>
                <p className="text-white/70 text-lg leading-relaxed mb-8">
                  Our design philosophy is built on fundamental principles that
                  ensure every project delivers exceptional results.
                </p>
              </div>

              <div className="space-y-3">
                {keyConcepts.map((concept, index) => (
                  <div
                    key={index}
                    className="group flex items-center space-x-4 bg-gradient-to-r from-emerald-900/80 via-emerald-800/70 to-teal-900/80 border border-emerald-400/30 rounded-lg p-4 hover:from-emerald-800/90 hover:to-teal-800/90 transition-all duration-300 backdrop-blur-sm shadow-md"
                  >
                    <div className="flex-shrink-0 w-8 h-8 rounded-full border border-emerald-400/30 flex items-center justify-center group-hover:border-emerald-400 transition-colors duration-300">
                      <span className="text-emerald-400 text-sm font-medium">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <span className="text-white font-medium text-lg group-hover:text-emerald-100 transition-colors duration-300">
                      {concept}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Media Section */}
            <div className="space-y-6">
              {/* Video Player */}
              <div className="relative rounded-2xl overflow-hidden group cursor-pointer bg-black/20 backdrop-blur-md border border-white/10">
                {!isVideoPlaying ? (
                  <>
                    <img
                      src="/Interior/Interior/SV-living.jpg"
                      alt="Interior design video preview"
                      className="w-full h-64 object-cover"
                      style={{ objectFit: "cover" }}
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <button
                        onClick={() => setIsVideoPlaying(true)}
                        className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white rounded-full p-6 transition-all duration-300 hover:scale-110 border border-white/20"
                      >
                        <svg
                          width="32"
                          height="32"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <path d="M8 5V19L19 12L8 5Z" fill="currentColor" />
                        </svg>
                      </button>
                    </div>
                    <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm rounded-lg px-3 py-1">
                      <span className="text-white text-sm font-medium">
                        Watch Our Design Process
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="relative">
                    <video
                      src="../Interior/Interior/Finalanimationfullhd.mp4"
                      title="Interior Design Process Video"
                      className="w-full h-64"
                      autoPlay
                      muted
                      controls
                    />
                    <button
                      onClick={() => setIsVideoPlaying(false)}
                      className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-all duration-300"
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

              {/* Photo Gallery Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl overflow-hidden border border-white/10 group">
                  <img
                    src="/Interior/Interior/SV-living.jpg"
                    alt="Modern living room design"
                    className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="rounded-xl overflow-hidden border border-white/10 group">
                  <img
                    src="/Interior/Interior/SV-kitchen.jpg"
                    alt="Contemporary kitchen design"
                    className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>

              {/* Project Stats */}
              <div className="bg-white/5 border border-white/10 rounded-lg p-6 backdrop-blur-sm">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-light text-emerald-400 mb-1">
                      500+
                    </div>
                    <div className="text-white/70 text-xs uppercase tracking-wider">
                      Projects
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-light text-emerald-400 mb-1">
                      15+
                    </div>
                    <div className="text-white/70 text-xs uppercase tracking-wider">
                      Years
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="px-6 py-16 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Transform Your Space?
            </h2>
            <p className="text-xl text-emerald-100 mb-8">
              Let's create something extraordinary together
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 hover:scale-105 shadow-xl">
                Start Your Project
              </button>
              <button
                className="border-2 border-emerald-400 text-emerald-400 hover:bg-emerald-400 hover:text-white font-bold py-4 px-8 rounded-full transition-all duration-300 hover:scale-105"
                onClick={() => navigate("/portfolio")}
              >
                View Portfolio
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 right-10 w-32 h-32 lg:block hidden">
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full animate-spin opacity-50"
          style={{ animation: "spin 20s linear infinite" }}
        >
          <defs>
            <path
              id="circle"
              d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
            />
          </defs>
          <text className="fill-emerald-300 text-sm font-medium tracking-wider">
            <textPath href="#circle">
              Design • Build • Transform • Design • Build • Transform •
            </textPath>
          </text>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
