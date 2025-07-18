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
    <header className="relative z-50 bg-white/90 backdrop-blur-md border-b border-stone-200/30 shadow-sm">
      <nav className="flex justify-between items-center max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-3 lg:py-5 gap-2">
        {/* Brand Logo */}
        <div className="brand group cursor-pointer flex items-center gap-2 sm:gap-4">
          <Link to="/" className="flex items-center gap-2 sm:gap-4">
            <img
              src="/Interior/Interior/logo.png"
              alt="Keen Enterprise Logo"
              className="h-11 w-auto sm:h-13 lg:h-14 transition-transform duration-300 group-hover:scale-105 drop-shadow-md"
              style={{ maxWidth: "48px" }}
            />
            <div className="flex flex-col justify-center">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-light text-stone-900 tracking-wide relative leading-tight">
                <span className="font-serif bg-gradient-to-r from-stone-900 to-stone-700 bg-clip-text text-transparent">
                  Keen
                </span>
                <span className="font-sans font-medium ml-1 bg-gradient-to-r from-emerald-600 to-emerald-500 bg-clip-text text-transparent">
                  Enterprise
                </span>
                <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-500 to-emerald-400 group-hover:w-full transition-all duration-700 ease-out"></div>
              </h1>
              <p className="text-xs text-stone-600 font-light tracking-[0.2em] uppercase mt-1 hidden sm:block opacity-80">
                Interior Design Studio
              </p>
            </div>
            <span className="sr-only">
              Keen Enterprise - Interior Design Studio
            </span>
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-2">
          <ul className="flex list-none items-center">
            {navigationItems.map((item, index) => (
              <li key={item.name}>
                {item.isExternal ? (
                  <a
                    href={item.href}
                    className="relative px-3 py-2.5 text-stone-700 font-medium text-sm tracking-wide transition-all duration-300 hover:text-emerald-600 group rounded-lg hover:bg-emerald-50/50 whitespace-nowrap"
                  >
                    {item.name}
                    <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-emerald-500 to-emerald-400 group-hover:w-6 transition-all duration-300 rounded-full"></span>
                  </a>
                ) : (
                  <Link
                    to={item.href}
                    className={`relative px-3 py-2.5 font-medium text-sm tracking-wide transition-all duration-300 group rounded-lg hover:bg-emerald-50/50 whitespace-nowrap ${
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
          <div className="ml-4">
            <a
              href="#consultation"
              className="group relative px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-emerald-500 text-white font-semibold text-sm tracking-wide rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl hover:shadow-emerald-500/25 border border-emerald-500/20 overflow-hidden whitespace-nowrap"
            >
              <span className="relative z-10">Free Consultation</span>
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </a>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="lg:hidden relative w-10 h-10 flex items-center justify-center rounded-full bg-stone-100/80 hover:bg-stone-200/80 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 group"
          aria-label="Toggle menu"
        >
          <div className="w-6 h-5 flex flex-col justify-center items-center">
            <span
              className={`w-full h-0.5 bg-stone-700 rounded-full transition-all duration-300 transform origin-center ${
                isMenuOpen ? "rotate-45 translate-y-0.5" : "translate-y-[-4px]"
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
                  : "translate-y-[4px]"
              }`}
            ></span>
          </div>
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`lg:hidden fixed inset-0 bg-black/20 backdrop-blur-sm transition-all duration-300 z-40 ${
          isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsMenuOpen(false)}
      ></div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed top-0 right-0 h-full w-72 max-w-[80vw] bg-white/95 backdrop-blur-md shadow-2xl border-l border-stone-200/50 transition-all duration-500 ease-out z-50 ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Mobile Menu Header */}
          <div className="flex items-center justify-between p-6 border-b border-stone-200/50">
            <h2 className="text-xl font-semibold text-stone-900">Navigation</h2>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-stone-100 hover:bg-stone-200 transition-colors duration-200"
            >
              <span className="sr-only">Close menu</span>
              <svg
                className="w-5 h-5 text-stone-600"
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
            <ul className="flex flex-col p-4 space-y-1">
              {navigationItems.map((item, index) => (
                <li key={item.name}>
                  {item.isExternal ? (
                    <a
                      href={item.href}
                      className="block text-stone-700 font-medium text-base tracking-wide transition-all duration-300 hover:text-emerald-600 hover:bg-emerald-50/50 px-4 py-3 rounded-lg group"
                      onClick={() => setIsMenuOpen(false)}
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <span className="flex items-center justify-between">
                        {item.name}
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
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </span>
                    </a>
                  ) : (
                    <Link
                      to={item.href}
                      className={`block font-medium text-base tracking-wide transition-all duration-300 hover:bg-emerald-50/50 px-4 py-3 rounded-lg group ${
                        location.pathname === item.href
                          ? "text-emerald-600 bg-emerald-50/50"
                          : "text-stone-700 hover:text-emerald-600"
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <span className="flex items-center justify-between">
                        {item.name}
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
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Mobile CTA */}
          <div className="p-4 border-t border-stone-200/50">
            <a
              href="#consultation"
              className="block w-full text-center bg-gradient-to-r from-emerald-600 to-emerald-500 text-white font-semibold text-base tracking-wide rounded-lg hover:from-emerald-500 hover:to-emerald-400 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-emerald-500/25 px-4 py-3 transform hover:scale-[1.02]"
              onClick={() => setIsMenuOpen(false)}
            >
              Free Consultation
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
