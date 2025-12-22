import { useState, useEffect, useMemo } from "react";
import TopButton from "../components/common/Topbutton";
import HeroSection from "../components/portfolio/HeroSection";
import PortfolioSection from "../components/portfolio/PortfolioSection";

import living from "/Interior/Interior/sdff.jpg";
import kitchen from "/Interior/Interior/sv-kitchendiningarea.jpg";
import office from "/Interior/Interior/111.jpg";
import bedroom from "/Interior/Interior/res 1.jpg";
import dining from "/Interior/Interior/sv-kitchendiningarea.jpg";
import parquet from "/Interior/Interior/whiteparquet.jpg";
import bed2 from "/Interior/Interior/3.jpg";
import kitchen3D from "/Interior/Interior/Kitchen-2.jpg";
import kitchendining from "/Interior/Interior/sv-kitchendiningarea.jpg";

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [visibleItems, setVisibleItems] = useState(9);
  const [isLoading, setIsLoading] = useState(true);

  // -------------------------------
  // Portfolio Data (Memoized)
  // -------------------------------
  const portfolioItems = useMemo(
    () => [
      { id: 1, title: "Modern Living Room", category: "residential", image: living, description: "Contemporary living space with clean lines and natural materials", size: "small" },
      { id: 2, title: "Minimalist Kitchen", category: "residential", image: kitchen, description: "Sleek kitchen design with marble countertops and modern appliances", size: "small" },
      { id: 3, title: "Executive Office", category: "commercial", image: office, description: "Professional workspace with elegant furniture and lighting", size: "small" },
      { id: 4, title: "Luxury Bedroom", category: "residential", image: bedroom, description: "Sophisticated bedroom with premium textiles and ambient lighting", size: "small" },
      { id: 5, title: "Restaurant Interior", category: "commercial", image: "/Interior/Interior/suit1.jpg", description: "Warm and inviting dining space with contemporary design elements", size: "small" },
      { id: 6, title: "Bathroom Sanctuary", category: "residential", image: "/Interior/Interior/SV-Bathroom.jpg", description: "Spa-like bathroom with natural stone and modern fixtures", size: "medium" },
      { id: 7, title: "Boutique Store", category: "commercial", image: "/Interior/Interior/7.jpg", description: "Stylish retail space with creative product displays", size: "small" },
      { id: 8, title: "Garden Room", category: "residential", image: "/Interior/Interior/spa1.jpg", description: "Indoor-outdoor living space with abundant natural light", size: "small" },
      { id: 9, title: "Conference Room", category: "commercial", image: "/Interior/Interior/img.jpg", description: "Modern meeting space with state-of-the-art technology", size: "medium" },
      { id: 10, title: "Home Library", category: "residential", image: "/Interior/Interior/5.jpg", description: "Cozy reading nook with built-in shelving and comfortable seating", size: "small" },
      { id: 11, title: "Hotel Lobby", category: "commercial", image: "/Interior/Interior/3444.jpg", description: "Grand entrance with luxurious furnishings and dramatic lighting", size: "small" },
      { id: 12, title: "Dining Room", category: "residential", image: dining, description: "Elegant dining space perfect for entertaining guests", size: "medium" },
      // { id: 13, title: "Living Room 2", category: "residential", image: "/Interior/Interior/1.jpg", description: "Bright and airy living room with modern decor", size: "small" },
      // { id: 14, title: "Kitchen 2", category: "residential", image: "/Interior/Interior/2.jpg", description: "Functional kitchen with stylish finishes", size: "small" },
      // { id: 15, title: "Bedroom 2", category: "residential", image: bed2, description: "Cozy bedroom with soft lighting", size: "small" },
      // { id: 16, title: "Dining Area", category: "residential", image: "/Interior/Interior/4.jpg", description: "Spacious dining area for family gatherings", size: "small" },
      // { id: 17, title: "Modern Bath", category: "residential", image: "/Interior/Interior/6.jpg", description: "Modern bathroom with clean lines", size: "small" },
      // { id: 18, title: "Parquet Floor", category: "residential", image: parquet, description: "Elegant white parquet flooring", size: "small" },
      // { id: 19, title: "Kitchen 3D", category: "residential", image: kitchen3D, description: "3D kitchen visualization", size: "small", is3D: true },
      // { id: 20, title: "Living 3D", category: "residential", image: "/Interior/Interior/SV-living.jpg", description: "3D living room visualization", size: "medium", is3D: true },
      // { id: 21, title: "Dining 3D", category: "residential", image: "/Interior/Interior/SV-kitchen.jpg", description: "3D dining area visualization", size: "medium", is3D: true },
      // { id: 22, title: "Kitchen & Dining 3D", category: "residential", image: kitchendining, description: "3D kitchen and dining visualization", size: "medium", is3D: true },
    ],
    []
  );

  // -------------------------------
  // Category Filters (Memoized)
  // -------------------------------
  const categories = useMemo(() => {
    const residentialCount = portfolioItems.filter((i) => i.category === "residential").length;
    const commercialCount = portfolioItems.filter((i) => i.category === "commercial").length;

    return [
      { id: "all", name: "All Projects", count: portfolioItems.length },
      { id: "residential", name: "Residential", count: residentialCount },
      { id: "commercial", name: "Commercial", count: commercialCount },
    ];
  }, [portfolioItems]);

  // -------------------------------
  // Derived States
  // -------------------------------
  const filteredItems =
    activeFilter === "all"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeFilter);

  const displayedItems = filteredItems.slice(0, visibleItems);

  // -------------------------------
  // Effects
  // -------------------------------
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // -------------------------------
  // Helper Functions
  // -------------------------------
  const loadMore = () => setVisibleItems((prev) => prev + 6);

  const getSizeClass = (size) => {
    const sizeClasses = {
      large: "md:col-span-2 md:row-span-2",
      medium: "md:col-span-1 md:row-span-1",
      small: "md:col-span-1 md:row-span-1",
    };
    return sizeClasses[size] || sizeClasses.medium;
  };

  // -------------------------------
  // Loading Screen
  // -------------------------------
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-stone-50 via-sage-50 to-cream-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-emerald-200 border-t-emerald-500 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-stone-600 font-medium">Loading Portfolio...</p>
        </div>
      </div>
    );
  }

  // -------------------------------
  // UI
  // -------------------------------
  return (
    <>
      <HeroSection />
      <PortfolioSection />

      <div className="min-h-screen bg-gradient-to-br from-stone-50 via-sage-50 to-cream-50">
        {/* Hero */}
        <section className="py-10 lg:py-10 text-center relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-light text-stone-900 mb-6 leading-tight animate-fade-in">
              Our{" "}
              <span className="font-serif text-[#6B7F59]">
                Portfolio
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-stone-600 max-w-3xl mx-auto mb-8 font-light leading-relaxed">
              Discover our collection of thoughtfully designed spaces that blend
              functionality with aesthetic excellence. Each project tells a unique story.
            </p>
            <div className="w-24 h-1 bg-[#6B7F59] mx-auto rounded-full"></div>
          </div>
        </section>

        {/* Filter Tabs */}
        <section className="py-8 md:py-12 lg:py-14 border-b border-stone-200/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Mobile View - Horizontal Scroll with Better UX */}
            <div className="block sm:hidden ">
              <div className="relative">
                <div
                  className="flex overflow-x-auto  gap-3 flex-nowrap no-scrollbar"
                  style={{
                    scrollbarWidth: 'none',
                    msOverflowStyle: 'none'
                  }}
                >
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setActiveFilter(cat.id);
                        setVisibleItems(9);
                      }}
                      className={`group relative px-4 py-2.5 rounded-full font-medium text-xs tracking-wide transition-all duration-300 flex-shrink-0 min-w-max ${activeFilter === cat.id
                          ? "bg-[#6B7F59] text-white shadow-lg shadow-emerald-500/25"
                          : "bg-white text-stone-700 hover:text-emerald-600 shadow-sm hover:shadow-md border border-stone-200"
                        }`}
                    >
                      <span className="relative z-10">
                        {cat.name} ({cat.count})
                      </span>
                      {activeFilter !== cat.id && (
                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-50 to-green-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
                      )}
                    </button>
                  ))}
                </div>


              </div>
            </div>

            {/* Desktop View - Centered Grid */}
            <div className="hidden sm:flex flex-wrap justify-center gap-3">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveFilter(cat.id);
                    setVisibleItems(9);
                  }}
                  className={`group relative px-6 py-3 rounded-full font-medium text-sm tracking-wide transition-all duration-300 transform hover:scale-105 ${activeFilter === cat.id
                      ? "bg-[#6B7F59] text-white shadow-lg shadow-emerald-500/25"
                      : "bg-white text-stone-700 hover:text-emerald-600 shadow-sm hover:shadow-md border border-stone-200"
                    }`}
                >
                  <span className="relative z-10">
                    {cat.name} ({cat.count})
                  </span>
                  {activeFilter !== cat.id && (
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-50 to-green-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio Grid */}
        <section className="py-8 md:py-10 lg:py-12">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-fr">
              {displayedItems.map((item, index) => (
                <div
                  key={item.id}
                  style={{ animationDelay: `${index * 100}ms` }}
                  className={`group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer ${getSizeClass(item.size)}`}
                >
                  {/* Image */}
                  <div
                    className={`relative aspect-[4/5] overflow-hidden ${item.is3D
                      ? "shadow-2xl shadow-emerald-400/30 scale-105 rotate-[-2deg] hover:rotate-0 transition-transform duration-500"
                      : ""
                      }`}
                  >
                    {item.image.endsWith(".mp4") ? (
                      <video src={item.image} className="w-full h-full object-cover" controls muted />
                    ) : (
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    )}
                    {item.is3D && (
                      <span className="absolute top-3 left-3 bg-gradient-to-r from-emerald-500 to-green-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg z-20">
                        3D
                      </span>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="absolute inset-0 p-6 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                      <div className="text-white">
                        <h3 className="text-xl font-semibold mb-2 font-serif">{item.title}</h3>
                        <p className="text-sm text-stone-200 mb-3 leading-relaxed">{item.description}</p>
                        <span className="inline-block px-3 py-1 bg-emerald-500/90 rounded-full text-xs font-medium uppercase tracking-wide">
                          {item.category}
                        </span>
                      </div>
                    </div>
                    <div className="absolute inset-0 border-2 border-emerald-500/0 group-hover:border-emerald-500/50 transition-all duration-500 rounded-2xl"></div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-stone-900 mb-2 font-serif group-hover:text-emerald-600 transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-sm text-stone-600 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Load More */}
            {visibleItems < filteredItems.length && (
              <div className="text-center mt-16">
                <button
                  onClick={loadMore}
                  className="group relative px-8 py-4 bg-[#6B7F59] hover:bg-[#5C6E4E] text-white font-semibold text-sm tracking-wide rounded-full transition-all duration-300 transform hover:scale-105"
                >
                  <span className="relative z-10">Load More Projects</span>
                </button>
              </div>
            )}
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-[#318167] relative overflow-hidden">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-white mb-6 font-serif">
              Ready to Transform Your Space?
            </h2>
            <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8 leading-relaxed">
              Let's collaborate to create a space that reflects your vision and exceeds expectations.
            </p>
            <a
              href="#contact"
              className="group inline-block px-8 py-4 bg-white text-[#7A9063] font-semibold text-sm tracking-wide rounded-full transition-all duration-300 transform hover:scale-105"
            >
              Start Your Project
              <span className="ml-2 inline-block transform group-hover:translate-x-1 transition-transform duration-300">
                →
              </span>
            </a>
          </div>
        </section>

        <TopButton />
      </div>
    </>
  );
};

export default Portfolio;
