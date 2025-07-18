import { useState, useEffect } from "react";

const Slider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const services = [
    {
      id: 1,
      title: "Living Room",
      description:
        "Modern & comfortable living spaces that reflect your lifestyle",
      icon: "🛋️",
      color: "from-blue-500 to-blue-600",
      hoverColor: "from-blue-400 to-blue-500",
      bgPattern: "bg-gradient-to-br from-blue-50 to-blue-100",
    },
    {
      id: 2,
      title: "Bedroom",
      description:
        "Serene & luxurious bedrooms for perfect rest and relaxation",
      icon: "🛏️",
      color: "from-purple-500 to-purple-600",
      hoverColor: "from-purple-400 to-purple-500",
      bgPattern: "bg-gradient-to-br from-purple-50 to-purple-100",
    },
    {
      id: 3,
      title: "Kitchen",
      description:
        "Functional & stylish kitchens that inspire culinary creativity",
      icon: "🍳",
      color: "from-orange-500 to-orange-600",
      hoverColor: "from-orange-400 to-orange-500",
      bgPattern: "bg-gradient-to-br from-orange-50 to-orange-100",
    },
    {
      id: 4,
      title: "Bathroom",
      description:
        "Spa-like bathrooms with elegant fixtures and modern amenities",
      icon: "🛁",
      color: "from-teal-500 to-teal-600",
      hoverColor: "from-teal-400 to-teal-500",
      bgPattern: "bg-gradient-to-br from-teal-50 to-teal-100",
    },
    {
      id: 5,
      title: "Office",
      description: "Productive & inspiring workspaces for maximum creativity",
      icon: "💼",
      color: "from-indigo-500 to-indigo-600",
      hoverColor: "from-indigo-400 to-indigo-500",
      bgPattern: "bg-gradient-to-br from-indigo-50 to-indigo-100",
    },
    {
      id: 6,
      title: "Dining Room",
      description:
        "Elegant dining spaces perfect for entertaining and gathering",
      icon: "🍽️",
      color: "from-emerald-500 to-emerald-600",
      hoverColor: "from-emerald-400 to-emerald-500",
      bgPattern: "bg-gradient-to-br from-emerald-50 to-emerald-100",
    },
  ];

  // Auto-slide functionality
  useEffect(() => {
    if (!isPaused) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % services.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isPaused, services.length]);

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-gray-900 to-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent)] pointer-events-none"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(34,197,94,0.1),transparent)] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Our{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
              Services
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Transform every corner of your home with our comprehensive interior
            design solutions
          </p>
        </div>

        {/* Auto-Hover Text Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-12">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`text-center transition-all duration-700 transform ${
                index === currentSlide
                  ? `scale-110 text-white ${
                      service.color.includes("blue")
                        ? "text-shadow-blue"
                        : service.color.includes("purple")
                        ? "text-shadow-purple"
                        : service.color.includes("orange")
                        ? "text-shadow-orange"
                        : service.color.includes("teal")
                        ? "text-shadow-teal"
                        : service.color.includes("indigo")
                        ? "text-shadow-indigo"
                        : "text-shadow-emerald"
                    }`
                  : "scale-100 text-gray-400"
              }`}
            >
              {/* Service Icon */}
              <div
                className={`text-5xl mb-4 transition-all duration-700 ${
                  index === currentSlide
                    ? "animate-pulse filter drop-shadow-lg"
                    : ""
                }`}
              >
                {service.icon}
              </div>

              {/* Service Name */}
              <h3
                className={`text-xl lg:text-2xl font-bold tracking-wide transition-all duration-700 ${
                  index === currentSlide
                    ? `bg-gradient-to-r ${service.color} bg-clip-text text-transparent filter drop-shadow-lg`
                    : "text-gray-400"
                }`}
              >
                {service.title}
              </h3>

              {/* LED Glow Effect */}
              {index === currentSlide && (
                <div
                  className={`absolute inset-0 rounded-full bg-gradient-to-r ${service.color} opacity-20 blur-3xl animate-pulse -z-10`}
                ></div>
              )}
            </div>
          ))}
        </div>

        {/* Current Service Description */}
        <div className="text-center mt-16">
          <div className="max-w-4xl mx-auto">
            <p className="text-2xl text-gray-300 leading-relaxed transition-all duration-700 transform">
              <span
                className={`bg-gradient-to-r ${services[currentSlide].color} bg-clip-text text-transparent font-semibold`}
              >
                {services[currentSlide].title}:
              </span>{" "}
              {services[currentSlide].description}
            </p>
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="flex justify-center mt-12">
          <div className="flex space-x-3">
            {services.map((_, index) => (
              <div
                key={index}
                className={`h-2 rounded-full transition-all duration-500 ${
                  index === currentSlide
                    ? "w-12 bg-emerald-400 shadow-lg shadow-emerald-400/50"
                    : "w-2 bg-gray-600"
                }`}
              ></div>
            ))}
          </div>
        </div>

        {/* Auto-play Status */}
        <div className="flex items-center justify-center mt-8">
          <div
            className={`flex items-center space-x-2 text-sm ${
              isPaused ? "text-gray-400" : "text-emerald-400"
            }`}
          >
            <div
              className={`w-2 h-2 rounded-full ${
                isPaused ? "bg-gray-400" : "bg-emerald-400 animate-pulse"
              }`}
            ></div>
            <span>{isPaused ? "Paused" : "Auto-highlighting"}</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .text-shadow-blue {
          text-shadow: 0 0 20px rgba(59, 130, 246, 0.8);
        }
        .text-shadow-purple {
          text-shadow: 0 0 20px rgba(147, 51, 234, 0.8);
        }
        .text-shadow-orange {
          text-shadow: 0 0 20px rgba(249, 115, 22, 0.8);
        }
        .text-shadow-teal {
          text-shadow: 0 0 20px rgba(20, 184, 166, 0.8);
        }
        .text-shadow-indigo {
          text-shadow: 0 0 20px rgba(99, 102, 241, 0.8);
        }
        .text-shadow-emerald {
          text-shadow: 0 0 20px rgba(16, 185, 129, 0.8);
        }
      `}</style>
    </section>
  );
};

export default Slider;
