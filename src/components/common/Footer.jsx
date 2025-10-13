const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white text-gray-800 relative overflow-hidden border-t border-gray-200">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-3">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-green-50 to-transparent transform -skew-y-1"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-10">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="text-3xl font-serif font-normal text-[#191993] mb-4">
                KEEN ENTERPRISES
              </h3>
              <p className="text-lg text-[#6B7F59] font-medium mb-2">
                a space designing and interior solution organization
              </p>
              <p className="text-gray-600 leading-relaxed max-w-md">
                Transforming spaces with innovative interior design solutions.
                We create beautiful, functional environments that reflect your
                unique style and enhance your lifestyle.
              </p>
            </div>

            {/* Social Media - Optimized with minimal SVG paths */}
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-12 h-12 bg-[#6B7F59]  hover:from-green-600 hover:to-green-700 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg text-white"
                aria-label="LinkedIn"
              >
                <svg className="w-6 h-6 " fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-12 h-12 bg-[#6B7F59] hover:from-emerald-600 hover:to-emerald-700 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg text-white"
                aria-label="Twitter"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-12 h-12 bg-[#6B7F59] hover:to-teal-700 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg text-white"
                aria-label="Instagram"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.618 5.367 11.985 11.988 11.985s11.985-5.367 11.985-11.985C24.002 5.367 18.635.001 12.017.001zm6.624 18.611c-.862.862-2.026 1.336-3.277 1.336H8.636c-1.251 0-2.415-.474-3.277-1.336-.862-.862-1.336-2.026-1.336-3.277V8.636c0-1.251.474-2.415 1.336-3.277.862-.862 2.026-1.336 3.277-1.336h6.728c1.251 0 2.415.474 3.277 1.336.862.862 1.336 2.026 1.336 3.277v6.698c0 1.251-.474 2.415-1.336 3.277z" />
                  <path d="M12.017 5.838c-3.403 0-6.149 2.746-6.149 6.149s2.746 6.149 6.149 6.149 6.149-2.746 6.149-6.149-2.746-6.149-6.149-6.149zm0 10.149c-2.209 0-4-1.791-4-4s1.791-4 4-4 4 1.791 4 4-1.791 4-4 4z" />
                  <circle cx="18.406" cy="5.594" r="1.44" />
                </svg>
              </a>
              <a
                href="#"
                className="w-12 h-12 bg-[#6B7F59] rounded-xl flex items-center justify-center text-white transition-all duration-300 hover:scale-110 hover:shadow-lg"
                aria-label="Pinterest"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-6 h-6"
                >
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 4.993 3.047 9.27 7.354 11.025-.102-.936-.194-2.372.04-3.39.213-.916 1.365-5.838 1.365-5.838s-.348-.698-.348-1.725c0-1.617.938-2.83 2.105-2.83 0 .001 1.477-.063 1.477 1.864 0 1.098-.7 2.742-1.06 4.262-.3 1.26.637 2.284 1.883 2.284 2.26 0 3.984-2.385 3.984-5.823 0-3.05-2.193-5.18-5.33-5.18-3.63 0-5.759 2.717-5.759 5.52 0 1.095.42 2.27.945 2.908.104.125.12.235.088.36-.1.414-.323 1.286-.366 1.456-.058.243-.184.292-.43.178-1.6-.735-2.603-2.967-2.603-4.782 0-3.86 2.814-7.421 8.105-7.421 4.26 0 7.566 3.04 7.566 7.115 0 4.223-2.665 7.63-6.358 7.63-1.245 0-2.415-.65-2.816-1.418l-.76 2.883c-.278 1.076-1.027 2.424-1.528 3.246A11.977 11.977 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0Z" />
                </svg>
              </a>

            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xl font-semibold mb-8 text-gray-800 relative">
              Services
              <div className="absolute -bottom-2 left-0 w-12 h-1 bg-[#6B7F59] rounded-full"></div>
            </h4>
            <ul className="space-y-4">
              {[
                "Residential Design",
                "Commercial Spaces",
                "Kitchen & Bath",
                "Space Planning",
                "3D Visualization"
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-[#6B7F59] transition-colors duration-200 flex items-center group"
                  >
                    <span className="w-2 h-2 bg-[#6B7F59] rounded-full mr-3 group-hover:bg-green-600 transition-colors duration-200"></span>
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-xl font-semibold mb-8 text-gray-800 relative">
              Contact Us
              <div className="absolute -bottom-2 left-0 w-12 h-1 bg-[#6B7F59] rounded-full"></div>
            </h4>
            <div className="space-y-6">
              {[
                {
                  icon: (
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                    </svg>
                  ),
                  bg: "bg-[#6B7F59] ",
                  label: "Email Address",
                  content: (
                    <>
                      <a
                        href="mailto:director@designbybindra.com"
                        className="text-gray-700 hover:text-green-600 transition-colors duration-200"
                      >
                        director@designbybindra.com
                      </a>
                      <br />
                      <a
                        href="mailto:bindra.pradhan@gmail.com"
                        className="text-gray-700 hover:text-green-600 transition-colors duration-200"
                      >
                        bindra.pradhan@gmail.com
                      </a>
                    </>
                  )
                },
                {
                  icon: (
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ),
                  bg: "bg-[#6B7F59] ",
                  label: "Website",
                  content: (
                    <a
                      href="https://www.designbybindra.com"
                      className="text-gray-700 hover:text-green-600 transition-colors duration-200"
                    >
                      www.designbybindra.com
                    </a>
                  )
                },
                {
                  icon: (
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                    </svg>
                  ),
                  bg: "bg-[#6B7F59] ",
                  label: "Phone Number",
                  content: (
                    <a
                      href="tel:+919201201220"
                      className="text-gray-700 hover:text-green-600 transition-colors duration-200"
                    >
                      +977 985-1037516

                    </a>
                  )
                },
                {
                  icon: (
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                  ),
                  bg: "bg-[#6B7F59] ",
                  label: "Address",
                  content: <p className="text-gray-700">Bafal, Bava Khwarlgauti Lalitpur</p>
                }
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className={`w-10 h-10 bg-gradient-to-r ${item.bg} rounded-lg flex items-center justify-center flex-shrink-0`}>
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">{item.label}</p>
                    {item.content}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-gray-300 pt-12 mb-12">
          <div className="max-w-2xl mx-auto text-center">
            <h4 className="text-2xl font-semibold mb-4 text-gray-800">
              Stay Updated with Our Latest Designs
            </h4>
            <p className="text-gray-600 mb-8">
              Subscribe to our newsletter for design insights, project
              showcases, and exclusive offers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                id="newsletterEmail"
                name="newsletterEmail"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 bg-gray-50 border border-gray-300 rounded-xl text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
              />

              <button className="px-8 py-4 bg-[#6B7F59] text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-xl transform hover:scale-105">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-300 pt-8 flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
          <div className="text-gray-600 text-sm text-center lg:text-left">
            © {currentYear} Keen Enterprises. All rights reserved.
          </div>

          {/* Powered by EOSWebSolution */}
          <div className="text-center">
            <p className="text-gray-600 text-sm">
              Powered by{" "}
              <span className="bg-[#6B7F59] bg-clip-text text-transparent font-semibold">
                EosWebSolutions
              </span>
            </p>
          </div>

          <div className="flex space-x-6 text-sm">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-gray-600 hover:text-green-600 transition-colors duration-200"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;