import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null); // Desktop dropdown
  const [activeMobileDropdown, setActiveMobileDropdown] = useState(null); // Mobile dropdown
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const location = useLocation();
  const navRef = useRef(null);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const toggleDropdown = (dropdownName) => {
    setActiveDropdown(activeDropdown === dropdownName ? null : dropdownName);
  };

  const toggleMobileDropdown = (dropdownName) => {
    setActiveMobileDropdown(
      activeMobileDropdown === dropdownName ? null : dropdownName
    );
  };

  // Scroll handling effect
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
 
      // Only start hiding navbar after scrolling down a bit (100px threshold)
      if (currentScrollY > 100) {
        if (currentScrollY > lastScrollY) {
          // Scrolling down
          setIsVisible(false);
        } else {
          // Scrolling up
          setIsVisible(true);
        }
      } else {
        // At the top of the page, always show navbar
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    // Throttle scroll events for better performance
    let ticking = false;
    const throttledScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", throttledScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", throttledScroll);
    };
  }, [lastScrollY]);

  // Close dropdowns when clicking outside (desktop only)
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".dropdown-container")) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close dropdowns and mobile menu on route change
  useEffect(() => {
    setActiveDropdown(null);
    setActiveMobileDropdown(null);
    setIsMenuOpen(false);
  }, [location]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  }, [isMenuOpen]);

  const navigationItems = [{ name: "About Us", href: "/about-us" }];

  const dropdowns = {
    services: {
      title: "Services",
      items: [
        { name: "What We Offer", href: "/what-we-offer" },
        { name: "Process", href: "/process" },
      ],
    },
    resources: {
      title: "Resources",
      items: [
        { name: "Tools and Tips", href: "/tools-and-tips" },
        { name: "Valued Clients", href: "/valued-clients" },
      ],
    },
    contact: {
      title: "Contact",
      items: [
        { name: "Join Our Team", href: "/join-our-team" },
        { name: "Contact Us", href: "/contact-us" },
      ],
    },
  };

  const handleMobileLinkClick = () => {
    setIsMenuOpen(false);
    setActiveMobileDropdown(null);
  };

  return (
    <>
      <header 
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-stone-200/30 shadow-sm transition-transform duration-300 ease-in-out ${
          isVisible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <nav className="flex justify-between items-center max-w-7xl mx-auto px-3 sm:px-6 md:px-8 lg:px-12 py-2 sm:py-3 lg:py-5 gap-2">
          {/* Logo */}
          <div className="brand group flex items-center gap-2 sm:gap-3 md:gap-4 flex-shrink-0">
            <Link to="/" className="flex items-center gap-2 sm:gap-3 md:gap-4">
              <img
                src="/Interior/Interior/logo.png"
                alt="Keen Enterprise Logo"
                className="h-8 w-auto sm:h-10 md:h-12 lg:h-14 transition-transform duration-500 ease-in-out group-hover:scale-110"
                style={{ maxWidth: "none" }}
              />
              <div className="flex flex-col justify-center min-w-0">
                <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-light text-stone-900 tracking-wide relative leading-tight">
                  <span className="font-serif bg-gradient-to-r from-stone-900 to-stone-700 bg-clip-text text-transparent">
                    Keen
                  </span>
                  <span className="font-sans font-medium ml-0.5 sm:ml-1 bg-gradient-to-r from-emerald-600 to-emerald-500 bg-clip-text text-transparent">
                    Enterprises
                  </span>
                  {/* Hover underline */}
                  <div className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-500 to-emerald-400 group-hover:w-full transition-all duration-500 ease-out rounded-full"></div>
                </h1>
                <p className="text-xs text-stone-600 font-light tracking-[0.15em] sm:tracking-[0.2em] uppercase mt-0.5 sm:mt-1 hidden sm:block opacity-80">
                  Interior Design Studio
                </p>
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className=" font-playfair hidden md:flex items-center gap-1 lg:gap-2 flex-1 justify-end">
            <ul className="flex list-none items-center">
              {navigationItems.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className={`relative px-2 lg:px-3 py-2.5 font-medium text-xs lg:text-sm tracking-wide transition-all duration-300 group rounded-lg hover:bg-emerald-50/50 whitespace-nowrap ${
                      location.pathname === item.href
                        ? "text-emerald-600"
                        : "text-stone-700 hover:text-emerald-600"
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}

              {Object.entries(dropdowns).map(([key, dropdown]) => (
                <li key={key} className="dropdown-container relative">
                  <button
                    onClick={() => toggleDropdown(key)}
                    className={`relative px-2 lg:px-3 py-2.5 font-medium text-xs lg:text-sm tracking-wide transition-all duration-300 group rounded-lg hover:bg-emerald-50/50 whitespace-nowrap flex items-center ${
                      activeDropdown === key
                        ? "text-emerald-600"
                        : "text-stone-700 hover:text-emerald-600"
                    }`}
                  >
                    {dropdown.title}
                    <svg
                      className={`ml-1 w-3 h-3 transition-transform duration-300 ${
                        activeDropdown === key ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>

                  {activeDropdown === key && (
                    <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-lg shadow-xl border border-stone-200/50 py-2 z-50 animate-fadeIn">
                      {dropdown.items.map((item) => (
                        <Link
                          key={item.name}
                          to={item.href}
                          className="block px-4 py-2 text-sm text-stone-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors duration-200"
                          onClick={() => setActiveDropdown(null)}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>

            {/* Desktop CTA */}
            <div className="ml-2 lg:ml-4">
              <a
                href="#consultation"
                className="group relative px-3 lg:px-5 py-2 lg:py-2.5 bg-gradient-to-r from-emerald-600 to-emerald-500 text-white font-semibold text-xs lg:text-sm tracking-wide rounded-full transition-all duration-500 hover:scale-105 shadow-md hover:shadow-xl border border-emerald-500/20 overflow-hidden"
              >
                Free Consultation
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden relative w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-stone-100/80 hover:bg-stone-200/80 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
            aria-label="Toggle menu"
          >
            <div className="w-5 h-4 sm:w-6 sm:h-5 flex flex-col justify-center items-center">
              <span
                className={`w-full h-0.5 bg-stone-700 rounded-full transition-all duration-300 transform origin-center ${
                  isMenuOpen ? "rotate-45 translate-y-0.5" : "translate-y-[-3px] sm:translate-y-[-4px]"
                }`}
              ></span>
              <span
                className={`w-full h-0.5 bg-stone-700 rounded-full transition-all duration-300 ${
                  isMenuOpen ? "opacity-0 scale-0" : "opacity-100 scale-100"
                }`}
              ></span>
              <span
                className={`w-full h-0.5 bg-stone-700 rounded-full transition-all duration-300 transform origin-center ${
                  isMenuOpen ? "-rotate-45 translate-y-[-2px]" : "translate-y-[3px] sm:translate-y-[4px]"
                }`}
              ></span>
            </div>
          </button>
        </nav>
      </header>

      {/* Spacer to prevent content from being hidden behind fixed navbar */}
      <div className="h-[70px] sm:h-[80px] md:h-[90px] lg:h-[110px]"></div>

      {/* Mobile Menu Overlay */}
      <div
        className={`md:hidden fixed inset-0 bg-black/20 backdrop-blur-sm transition-all duration-300 z-40 ${
          isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsMenuOpen(false)}
      ></div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed top-0 right-0 h-screen w-4/5 max-w-sm bg-white shadow-2xl z-50 transition-transform duration-300 ease-in-out overflow-y-auto ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-stone-200/50 flex-shrink-0">
            <h2 className="text-lg font-semibold text-stone-900">Navigation</h2>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-stone-100 hover:bg-stone-200"
            >
              <svg
                className="w-4 h-4 text-stone-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>

          {/* Scrollable Items */}
          <div className="flex-1 overflow-y-auto py-4 px-4">
            <ul className="space-y-2">
              {navigationItems.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className="block px-4 py-2 text-stone-700 rounded-lg hover:bg-emerald-50"
                    onClick={handleMobileLinkClick}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}

              {Object.entries(dropdowns).map(([key, dropdown]) => (
                <li key={key}>
                  <button
                    onClick={() => toggleMobileDropdown(key)}
                    className="w-full text-left px-4 py-2 text-stone-700 rounded-lg hover:bg-emerald-50 flex justify-between items-center"
                  >
                    {dropdown.title}
                    <svg
                      className={`w-4 h-4 transition-transform duration-300 ${
                        activeMobileDropdown === key ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
                    </svg>
                  </button>
                  {activeMobileDropdown === key && (
                    <ul className="pl-6 mt-1 space-y-1">
                      {dropdown.items.map((item) => (
                        <li key={item.name}>
                          <Link
                            to={item.href}
                            className="block px-4 py-2 text-stone-700 rounded-lg hover:bg-emerald-50"
                            onClick={handleMobileLinkClick}
                          >
                            {item.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="p-4 border-t border-stone-200/30 bg-white">
            <a
              href="#consultation"
              className="block w-full text-center bg-gradient-to-r from-emerald-600 to-emerald-500 text-white font-semibold text-sm tracking-wide rounded-lg transition-all duration-300 px-4 py-3"
              onClick={handleMobileLinkClick}
            >
              Free Consultation
            </a>
          </div>
        </div>
      </div>

      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fadeIn { animation: fadeIn 0.3s ease-out forwards; }
        `}
      </style>
    </>
  );
};

export default Navbar;