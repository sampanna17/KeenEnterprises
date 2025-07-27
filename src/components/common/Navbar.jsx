import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navigationItems = [
    { name: "About Us", href: "/about-us", isExternal: false },
    { name: "Services", href: "/services", isExternal: false },
    { name: "Process", href: "/process", isExternal: false },
    { name: "Valued Clients", href: "/valued-clients", isExternal: false },
    { name: "Contact Us", href: "/contact-us", isExternal: false },
    { name: "Join Our Team", href: "/join-our-team", isExternal: false },
    { name: "Tools and Tips", href: "/tools-and-tips", isExternal: false },
  ];

  return (
    <header className="relative z-[55] bg-white/90 backdrop-blur-md border-b border-stone-200/30 shadow-sm">
      <nav className="flex justify-between items-center max-w-7xl mx-auto px-3 sm:px-6 md:px-8 lg:px-12 py-2 sm:py-3 lg:py-5 gap-2">
        {/* Brand Logo */}
        <div className="brand group cursor-pointer flex items-center gap-2 sm:gap-3 md:gap-4 flex-shrink-0">
          <Link to="/" className="flex items-center gap-2 sm:gap-3 md:gap-4">
            <img
              src="/Interior/Interior/logo.png"
              alt="Keen Enterprise Logo"
              className="h-8 w-auto sm:h-10 md:h-12 lg:h-14 transition-transform duration-300 group-hover:scale-105 drop-shadow-md"
              style={{ maxWidth: "none" }}
            />
            <div className="flex flex-col justify-center min-w-0">
              <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-light text-stone-900 tracking-wide relative leading-tight">
                <span className="font-serif bg-gradient-to-r from-stone-900 to-stone-700 bg-clip-text text-transparent">
                  Keen
                </span>
                <span className="font-sans font-medium ml-0.5 sm:ml-1 bg-gradient-to-r from-emerald-600 to-emerald-500 bg-clip-text text-transparent">
                  Enterprise
                </span>
                <div className="absolute -bottom-0.5 sm:-bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-500 to-emerald-400 group-hover:w-full transition-all duration-700 ease-out"></div>
              </h1>
              <p className="text-xs text-stone-600 font-light tracking-[0.15em] sm:tracking-[0.2em] uppercase mt-0.5 sm:mt-1 hidden sm:block opacity-80">
                Interior Design Studio
              </p>
            </div>
            <span className="sr-only">
              Keen Enterprise - Interior Design Studio
            </span>
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-1 lg:gap-2 flex-1 justify-end">
          <ul className="flex list-none items-center">
            {navigationItems.map((item, index) => (
              <li key={item.name}>
                {item.isExternal ? (
                  <a
                    href={item.href}
                    className="relative px-2 lg:px-3 py-2.5 text-stone-700 font-medium text-xs lg:text-sm tracking-wide transition-all duration-300 hover:text-emerald-600 group rounded-lg hover:bg-emerald-50/50 whitespace-nowrap"
                  >
                    {item.name}
                    <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-emerald-500 to-emerald-400 group-hover:w-6 transition-all duration-300 rounded-full"></span>
                  </a>
                ) : (
                  <Link
                    to={item.href}
                    className={`relative px-2 lg:px-3 py-2.5 font-medium text-xs lg:text-sm tracking-wide transition-all duration-300 group rounded-lg hover:bg-emerald-50/50 whitespace-nowrap ${
                      location.pathname === item.href
                        ? "text-emerald-600"
                        : "text-stone-700 hover:text-emerald-600"
                    }`}
                  >
                    {item.name}
                    <span
                      className={`absolute bottom-1 left-1/2 transform -translate-x-1/2 h-0.5 bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-300 rounded-full ${
                        location.pathname === item.href
                          ? "w-6"
                          : "w-0 group-hover:w-6"
                      }`}
                    ></span>
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {/* Desktop CTA Button */}
          <div className="ml-2 lg:ml-4">
            <a
              href="#consultation"
              className="group relative px-3 lg:px-5 py-2 lg:py-2.5 bg-gradient-to-r from-emerald-600 to-emerald-500 text-white font-semibold text-xs lg:text-sm tracking-wide rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl hover:shadow-emerald-500/25 border border-emerald-500/20 overflow-hidden whitespace-nowrap"
            >
              <span className="relative z-10">Free Consultation</span>
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </a>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden relative w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-stone-100/80 hover:bg-stone-200/80 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 group flex-shrink-0"
          aria-label="Toggle menu"
        >
          <div className="w-5 h-4 sm:w-6 sm:h-5 flex flex-col justify-center items-center">
            <span
              className={`w-full h-0.5 bg-stone-700 rounded-full transition-all duration-300 transform origin-center ${
                isMenuOpen
                  ? "rotate-45 translate-y-0.5"
                  : "translate-y-[-3px] sm:translate-y-[-4px]"
              }`}
            ></span>
            <span
              className={`w-full h-0.5 bg-stone-700 rounded-full transition-all duration-300 ${
                isMenuOpen ? "opacity-0 scale-0" : "opacity-100 scale-100"
              }`}
            ></span>
            <span
              className={`w-full h-0.5 bg-stone-700 rounded-full transition-all duration-300 transform origin-center ${
                isMenuOpen
                  ? "-rotate-45 translate-y-[-2px]"
                  : "translate-y-[3px] sm:translate-y-[4px]"
              }`}
            ></span>
          </div>
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`md:hidden fixed inset-0 bg-black/20 backdrop-blur-sm transition-all duration-300 z-[60] ${
          isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsMenuOpen(false)}
      ></div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed top-0 right-0 h-full w-64 sm:w-72 max-w-[85vw] bg-white shadow-2xl border-l border-stone-200/50 transition-all duration-500 ease-out z-[70] ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Mobile Menu Header */}
          <div className="flex items-center justify-between p-4 sm:p-6 border-b border-stone-200/50 flex-shrink-0">
            <h2 className="text-lg sm:text-xl font-semibold text-stone-900">
              Navigation
            </h2>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-stone-100 hover:bg-stone-200 transition-colors duration-200 touch-manipulation"
            >
              <span className="sr-only">Close menu</span>
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5 text-stone-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Mobile Menu Items */}
          <div className="flex-1 overflow-y-auto">
            <div className="px-6 py-8">
              {/* Welcome Message */}
              <div className="mb-8">
                <h3 className="text-sm font-medium text-stone-500 uppercase tracking-wider mb-2">
                  Explore Our Services
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  Discover our comprehensive interior design solutions
                </p>
              </div>

              {/* Navigation Links */}
              <nav className="space-y-2">
                {navigationItems.map((item, index) => (
                  <div
                    key={item.name}
                    className="opacity-100 transform translate-x-0"
                  >
                    {item.isExternal ? (
                      <a
                        href={item.href}
                        className="group flex items-center justify-between w-full px-4 py-4 rounded-xl bg-gradient-to-r from-stone-50 to-stone-100/50 hover:from-emerald-50 hover:to-emerald-100/50 border border-stone-200/50 hover:border-emerald-200 transition-all duration-300 hover:shadow-md hover:shadow-emerald-500/10"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <span className="flex items-center space-x-3">
                          <div className="w-2 h-2 rounded-full bg-emerald-500 opacity-60 group-hover:opacity-100 transition-opacity duration-300"></div>
                          <span className="font-medium text-stone-700 group-hover:text-emerald-700 transition-colors duration-300">
                            {item.name}
                          </span>
                        </span>
                        <svg
                          className="w-4 h-4 text-stone-400 group-hover:text-emerald-500 transform group-hover:translate-x-1 transition-all duration-300"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                          />
                        </svg>
                      </a>
                    ) : (
                      <Link
                        to={item.href}
                        className={`group flex items-center justify-between w-full px-4 py-4 rounded-xl border transition-all duration-300 hover:shadow-md ${
                          location.pathname === item.href
                            ? "bg-gradient-to-r from-emerald-50 to-emerald-100/70 border-emerald-200 shadow-emerald-500/10"
                            : "bg-gradient-to-r from-stone-50 to-stone-100/50 hover:from-emerald-50 hover:to-emerald-100/50 border-stone-200/50 hover:border-emerald-200 hover:shadow-emerald-500/10"
                        }`}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <span className="flex items-center space-x-3">
                          <div
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${
                              location.pathname === item.href
                                ? "bg-emerald-500"
                                : "bg-emerald-500 opacity-60 group-hover:opacity-100"
                            }`}
                          ></div>
                          <span
                            className={`font-medium transition-colors duration-300 ${
                              location.pathname === item.href
                                ? "text-emerald-700"
                                : "text-stone-700 group-hover:text-emerald-700"
                            }`}
                          >
                            {item.name}
                          </span>
                        </span>
                        <svg
                          className={`w-4 h-4 transform transition-all duration-300 ${
                            location.pathname === item.href
                              ? "text-emerald-500 translate-x-1"
                              : "text-stone-400 group-hover:text-emerald-500 group-hover:translate-x-1"
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </Link>
                    )}
                  </div>
                ))}
              </nav>

              {/* Contact Info */}
              <div className="mt-8 pt-6 border-t border-stone-200/50">
                <div className="text-center">
                  <p className="text-xs font-medium text-stone-500 uppercase tracking-wider mb-2">
                    Ready to Start?
                  </p>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    Transform your space with our expert design team
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile CTA */}
          <div className="px-6 py-6 border-t border-stone-200/30 bg-gradient-to-b from-transparent to-stone-50/30">
            <a
              href="#consultation"
              className="group relative block w-full text-center bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-600 text-white font-semibold text-base tracking-wide rounded-2xl transition-all duration-500 shadow-lg hover:shadow-xl hover:shadow-emerald-500/30 px-6 py-4 transform hover:scale-[1.02] active:scale-[0.98] overflow-hidden"
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="relative z-10 flex items-center justify-center space-x-2">
                <svg
                  className="w-5 h-5 transition-transform duration-300 group-hover:rotate-12"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
                <span>Free Consultation</span>
              </span>

              {/* Animated background */}
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-emerald-400 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Shimmer effect */}
              <div className="absolute inset-0 -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-1000 ease-out"></div>
            </a>

            {/* Support text */}
            <p className="text-center text-xs text-stone-500 mt-3 font-light">
              No commitment • Free quote • Expert advice
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
