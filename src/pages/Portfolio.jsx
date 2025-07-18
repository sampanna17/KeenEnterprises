import { useState, useEffect } from "react";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import TopButton from "../components/common/Topbutton";

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [visibleItems, setVisibleItems] = useState(9);
  const [isLoading, setIsLoading] = useState(true);

  // Portfolio items with realistic interior design images from Unsplash
  // All images from Interior/Interior/ folder, with some marked as 3D
  const portfolioItems = [
    {
      id: 1,
      title: "Modern Living Room",
      category: "residential",
      image: "/Interior/Interior/1_Photo - 1.jpg",
      description:
        "Contemporary living space with clean lines and natural materials",
      size: "large",
    },
    {
      id: 2,
      title: "Minimalist Kitchen",
      category: "residential",
      image: "/Interior/Interior/1_Photo - 2.jpg",
      description:
        "Sleek kitchen design with marble countertops and modern appliances",
      size: "medium",
    },
    {
      id: 3,
      title: "Executive Office",
      category: "commercial",
      image: "/Interior/Interior/1_Photo - 3.jpg",
      description: "Professional workspace with elegant furniture and lighting",
      size: "medium",
      is3D: true,
    },
    {
      id: 4,
      title: "Luxury Bedroom",
      category: "residential",
      image: "/Interior/Interior/1_Photo - 5.jpg",
      description:
        "Sophisticated bedroom with premium textiles and ambient lighting",
      size: "large",
    },
    {
      id: 5,
      title: "Restaurant Interior",
      category: "commercial",
      image: "/Interior/Interior/SV-Dinning.jpg",
      description:
        "Warm and inviting dining space with contemporary design elements",
      size: "small",
    },
    {
      id: 6,
      title: "Bathroom Sanctuary",
      category: "residential",
      image: "/Interior/Interior/SV-Bathroom.jpg",
      description: "Spa-like bathroom with natural stone and modern fixtures",
      size: "medium",
      is3D: true,
    },
    {
      id: 7,
      title: "Boutique Store",
      category: "commercial",
      image: "/Interior/Interior/7.jpg",
      description: "Stylish retail space with creative product displays",
      size: "small",
    },
    {
      id: 8,
      title: "Garden Room",
      category: "residential",
      image: "/Interior/Interior/plan2.jpg",
      description: "Indoor-outdoor living space with abundant natural light",
      size: "large",
    },
    {
      id: 9,
      title: "Conference Room",
      category: "commercial",
      image: "/Interior/Interior/344.jpg",
      description: "Modern meeting space with state-of-the-art technology",
      size: "medium",
    },
    {
      id: 10,
      title: "Home Library",
      category: "residential",
      image: "/Interior/Interior/5.jpg",
      description:
        "Cozy reading nook with built-in shelving and comfortable seating",
      size: "large",
      is3D: true,
    },
    {
      id: 11,
      title: "Hotel Lobby",
      category: "commercial",
      image: "/Interior/Interior/3444.jpg",
      description:
        "Grand entrance with luxurious furnishings and dramatic lighting",
      size: "small",
    },
    {
      id: 12,
      title: "Dining Room",
      category: "residential",
      image: "/Interior/Interior/SV-kitchen dining area.jpg",
      description: "Elegant dining space perfect for entertaining guests",
      size: "medium",
    },
    {
      id: 13,
      title: "Living Room 2",
      category: "residential",
      image: "/Interior/Interior/1.jpg",
      description: "Bright and airy living room with modern decor",
      size: "medium",
    },
    {
      id: 14,
      title: "Kitchen 2",
      category: "residential",
      image: "/Interior/Interior/2.jpg",
      description: "Functional kitchen with stylish finishes",
      size: "medium",
    },
    {
      id: 15,
      title: "Bedroom 2",
      category: "residential",
      image: "/Interior/Interior/3 (1).jpg",
      description: "Cozy bedroom with soft lighting",
      size: "medium",
      is3D: true,
    },
    {
      id: 16,
      title: "Dining Area",
      category: "residential",
      image: "/Interior/Interior/4.jpg",
      description: "Spacious dining area for family gatherings",
      size: "medium",
    },
    {
      id: 17,
      title: "Modern Bath",
      category: "residential",
      image: "/Interior/Interior/6.jpg",
      description: "Modern bathroom with clean lines",
      size: "medium",
    },
    {
      id: 18,
      title: "Parquet Floor",
      category: "residential",
      image: "/Interior/Interior/white parquet.jpg",
      description: "Elegant white parquet flooring",
      size: "small",
    },
    {
      id: 19,
      title: "Kitchen 3D",
      category: "residential",
      image: "/Interior/Interior/Kitchen -2.jpg",
      description: "3D kitchen visualization",
      size: "medium",
      is3D: true,
    },
    {
      id: 20,
      title: "Living 3D",
      category: "residential",
      image: "/Interior/Interior/SV-living.jpg",
      description: "3D living room visualization",
      size: "medium",
      is3D: true,
    },
    {
      id: 21,
      title: "Dining 3D",
      category: "residential",
      image: "/Interior/Interior/SV-kitchen.jpg",
      description: "3D dining area visualization",
      size: "medium",
      is3D: true,
    },
    {
      id: 22,
      title: "Kitchen & Dining 3D",
      category: "residential",
      image: "/Interior/Interior/SV-kitchen dining area.jpg",
      description: "3D kitchen and dining visualization",
      size: "medium",
      is3D: true,
    },
    {
      id: 23,
      title: "Animation Still",
      category: "residential",
      image: "/Interior/Interior/Final animation full hd.mp4",
      description: "Still from 3D animation",
      size: "medium",
      is3D: true,
    },
  ];

  const categories = [
    { id: "all", name: "All Projects", count: portfolioItems.length },
    {
      id: "residential",
      name: "Residential",
      count: portfolioItems.filter((item) => item.category === "residential")
        .length,
    },
    {
      id: "commercial",
      name: "Commercial",
      count: portfolioItems.filter((item) => item.category === "commercial")
        .length,
    },
  ];

  const filteredItems =
    activeFilter === "all"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeFilter);

  const displayedItems = filteredItems.slice(0, visibleItems);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const loadMore = () => {
    setVisibleItems((prev) => prev + 6);
  };

  const getSizeClass = (size) => {
    switch (size) {
      case "large":
        return "md:col-span-2 md:row-span-2";
      case "medium":
        return "md:col-span-1 md:row-span-1";
      case "small":
        return "md:col-span-1 md:row-span-1";
      default:
        return "md:col-span-1 md:row-span-1";
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-stone-50 via-sage-50 to-cream-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-emerald-200 border-t-emerald-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-stone-600 font-medium">Loading Portfolio...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-sage-50 to-cream-50">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-green-500/10"></div>
        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <div className="animate-fade-in">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-light text-stone-900 mb-6 leading-tight">
              Our{" "}
              <span className="font-serif bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
                Portfolio
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-stone-600 max-w-3xl mx-auto mb-8 font-light leading-relaxed">
              Discover our collection of thoughtfully designed spaces that blend
              functionality with aesthetic excellence. Each project tells a
              unique story of transformation.
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-green-500 mx-auto rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8 border-b border-stone-200/50">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <button
                key={category.id}
                onClick={() => {
                  setActiveFilter(category.id);
                  setVisibleItems(9);
                }}
                className={`group relative px-6 py-3 rounded-full font-medium text-sm tracking-wide transition-all duration-300 transform hover:scale-105 ${
                  activeFilter === category.id
                    ? "bg-gradient-to-r from-emerald-500 to-green-500 text-white shadow-lg shadow-emerald-500/25"
                    : "bg-white text-stone-700 hover:text-emerald-600 shadow-sm hover:shadow-md border border-stone-200"
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <span className="relative z-10">
                  {category.name} ({category.count})
                </span>
                {activeFilter !== category.id && (
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-50 to-green-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-fr">
            {displayedItems.map((item, index) => (
              <div
                key={item.id}
                className={`group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer ${getSizeClass(
                  item.size
                )}`}
                style={{
                  animationDelay: `${index * 100}ms`,
                  animation: "fadeIn 0.8s ease-out forwards",
                }}
              >
                {/* Image Container */}
                <div
                  className={`relative aspect-[4/5] overflow-hidden ${
                    item.is3D
                      ? "shadow-2xl shadow-emerald-400/30 scale-105 rotate-[-2deg] hover:rotate-0 transition-transform duration-500"
                      : ""
                  }`}
                >
                  {item.image.endsWith(".mp4") ? (
                    <video
                      src={item.image}
                      className="w-full h-full object-cover"
                      controls
                      muted
                    />
                  ) : (
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                  )}
                  {/* 3D Badge */}
                  {item.is3D && (
                    <span className="absolute top-3 left-3 bg-gradient-to-r from-emerald-500 to-green-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg z-20">
                      3D
                    </span>
                  )}
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  {/* Content Overlay */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                    <div className="text-white">
                      <h3 className="text-xl font-semibold mb-2 font-serif">
                        {item.title}
                      </h3>
                      <p className="text-sm text-stone-200 leading-relaxed mb-3">
                        {item.description}
                      </p>
                      <span className="inline-block px-3 py-1 bg-emerald-500/90 rounded-full text-xs font-medium uppercase tracking-wide">
                        {item.category}
                      </span>
                    </div>
                  </div>
                  {/* Hover Border */}
                  <div className="absolute inset-0 border-2 border-emerald-500/0 group-hover:border-emerald-500/50 transition-all duration-500 rounded-2xl"></div>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-stone-900 mb-2 font-serif group-hover:text-emerald-600 transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Load More Button */}
          {visibleItems < filteredItems.length && (
            <div className="text-center mt-16">
              <button
                onClick={loadMore}
                className="group relative px-8 py-4 bg-gradient-to-r from-emerald-500 to-green-500 text-white font-semibold text-sm tracking-wide rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl hover:shadow-emerald-500/25 border border-emerald-500/20 overflow-hidden"
              >
                <span className="relative z-10">Load More Projects</span>
                <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-emerald-500 to-green-500 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-white mb-6 font-serif">
            Ready to Transform Your Space?
          </h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8 leading-relaxed">
            Let's collaborate to create a space that reflects your vision and
            exceeds your expectations.
          </p>
          <a
            href="#contact"
            className="group inline-block px-8 py-4 bg-white text-emerald-600 font-semibold text-sm tracking-wide rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl hover:bg-stone-50"
          >
            Start Your Project
            <span className="ml-2 inline-block transform group-hover:translate-x-1 transition-transform duration-300">
              →
            </span>
          </a>
        </div>
      </section>

      <Footer />
      <TopButton />
    </div>
  );
};

export default Portfolio;
