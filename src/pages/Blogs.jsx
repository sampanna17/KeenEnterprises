import { useState, useEffect, useRef } from "react";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import TopButton from "../components/common/Topbutton";

const Blogs = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [visibleBlogs, setVisibleBlogs] = useState(6);
  const [animatedItems, setAnimatedItems] = useState(new Set());
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);

  // Enhanced blog data with more sophisticated content
  const blogPosts = [
    {
      id: 1,
      title: "The Art of Minimalist Luxury: Redefining Modern Elegance",
      excerpt:
        "Explore how the marriage of minimalism and luxury creates timeless interiors that speak volumes through understated sophistication and carefully curated elements.",
      category: "Design Philosophy",
      author: "Elena Marchetti",
      date: "July 12, 2025",
      readTime: "8 min read",
      image:
        "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      featured: true,
      tags: ["Luxury", "Minimalism", "Modern"],
      color: "emerald",
    },
    {
      id: 2,
      title: "Sustainable Opulence: The Future of Conscious Design",
      excerpt:
        "Discover how eco-conscious materials and sustainable practices are revolutionizing luxury interior design without compromising on aesthetic appeal.",
      category: "Sustainability",
      author: "Marcus Chen",
      date: "July 10, 2025",
      readTime: "6 min read",
      image:
        "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      featured: false,
      tags: ["Sustainability", "Eco-Design", "Innovation"],
      color: "teal",
    },
    {
      id: 3,
      title: "Chromatic Psychology: The Science of Color in Spatial Design",
      excerpt:
        "Delve into the profound impact of color theory on human psychology and learn how strategic color palettes can transform both mood and perception.",
      category: "Design Theory",
      author: "Dr. Sophia Rivera",
      date: "July 8, 2025",
      readTime: "10 min read",
      image:
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      featured: true,
      tags: ["Color Theory", "Psychology", "Wellness"],
      color: "purple",
    },
    {
      id: 4,
      title: "Intelligent Spaces: Where Technology Meets Timeless Design",
      excerpt:
        "Navigate the seamless integration of smart home technology with classical design principles to create homes that are both beautiful and brilliantly functional.",
      category: "Smart Design",
      author: "Alexander Kim",
      date: "July 6, 2025",
      readTime: "7 min read",
      image:
        "https://images.unsplash.com/photo-1631679706909-1844bbd07221?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      featured: false,
      tags: ["Technology", "Innovation", "Future"],
      color: "blue",
    },
    {
      id: 5,
      title: "Micro-Luxury: Maximizing Impact in Compact Spaces",
      excerpt:
        "Master the art of creating luxurious, functional environments within limited square footage through innovative design strategies and spatial optimization.",
      category: "Space Optimization",
      author: "Isabella Torres",
      date: "July 4, 2025",
      readTime: "5 min read",
      image:
        "https://images.unsplash.com/photo-1566908829077-85d2c3c8cf57?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      featured: false,
      tags: ["Small Spaces", "Efficiency", "Urban"],
      color: "amber",
    },
    {
      id: 6,
      title: "Culinary Sanctuaries: The Evolution of Kitchen Design",
      excerpt:
        "Witness the transformation of kitchens from purely functional spaces to the heart of modern homes, where culinary artistry meets design excellence.",
      category: "Kitchen Design",
      author: "Chef Roberto Blanc",
      date: "July 2, 2025",
      readTime: "9 min read",
      image:
        "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      featured: false,
      tags: ["Kitchen", "Functionality", "Lifestyle"],
      color: "orange",
    },
    {
      id: 7,
      title: "Biophilic Sanctuaries: Nature as the Ultimate Designer",
      excerpt:
        "Explore how biophilic design principles create healing environments that reconnect us with nature while enhancing our physical and mental well-being.",
      category: "Wellness Design",
      author: "Dr. Maya Patel",
      date: "June 30, 2025",
      readTime: "8 min read",
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      featured: false,
      tags: ["Biophilia", "Wellness", "Nature"],
      color: "green",
    },
    {
      id: 8,
      title: "Illuminated Narratives: The Poetry of Architectural Lighting",
      excerpt:
        "Understand how masterful lighting design creates emotional depth and visual drama, transforming ordinary spaces into extraordinary experiences.",
      category: "Lighting Design",
      author: "Lumière Dubois",
      date: "June 28, 2025",
      readTime: "7 min read",
      image:
        "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      featured: false,
      tags: ["Lighting", "Atmosphere", "Drama"],
      color: "yellow",
    },
    {
      id: 9,
      title: "Temporal Fusion: When Heritage Meets Contemporary Vision",
      excerpt:
        "Learn the delicate art of blending historical elements with modern design sensibilities to create spaces that honor the past while embracing the future.",
      category: "Heritage Design",
      author: "Victoria Ashworth",
      date: "June 26, 2025",
      readTime: "6 min read",
      image:
        "https://images.unsplash.com/photo-1565182999561-18d7dc61c393?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      featured: false,
      tags: ["Heritage", "Contemporary", "Fusion"],
      color: "rose",
    },
    {
      id: 10,
      title: "Artisan Renaissance: Celebrating Handcrafted Excellence",
      excerpt:
        "Discover how contemporary designers are reviving traditional craftsmanship and artisanal techniques to create unique, soul-filled interiors.",
      category: "Craftsmanship",
      author: "Lorenzo Bianchi",
      date: "June 24, 2025",
      readTime: "8 min read",
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      featured: false,
      tags: ["Artisan", "Handcraft", "Tradition"],
      color: "indigo",
    },
  ];

  const categories = [
    "All",
    "Design Philosophy",
    "Sustainability",
    "Design Theory",
    "Smart Design",
    "Space Optimization",
    "Kitchen Design",
    "Wellness Design",
    "Lighting Design",
    "Heritage Design",
    "Craftsmanship",
  ];

  // Enhanced filtering with search functionality
  const filteredBlogs = blogPosts.filter((blog) => {
    const matchesCategory =
      selectedCategory === "All" || blog.category === selectedCategory;
    const matchesSearch =
      searchTerm === "" ||
      blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      );
    return matchesCategory && matchesSearch;
  });

  const displayedBlogs = filteredBlogs.slice(0, visibleBlogs);
  const featuredBlogs = blogPosts.filter((blog) => blog.featured);

  // Mouse movement tracking for parallax effects
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Enhanced intersection observer with staggered animations for all elements
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.dataset.delay || 0;
            setTimeout(() => {
              setAnimatedItems(
                (prev) => new Set([...prev, entry.target.dataset.id])
              );
            }, delay);
          }
        });
      },
      { threshold: 0.1, rootMargin: "100px" }
    );

    // Observe all animated elements
    const animatedElements = document.querySelectorAll("[data-animate]");
    animatedElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [displayedBlogs]);

  const loadMore = () => {
    setVisibleBlogs((prev) => prev + 6);
  };

  // Color mapping for dynamic theming
  const getColorClasses = (color) => {
    const colorMap = {
      emerald: "from-emerald-500 to-emerald-600 ring-emerald-200",
      teal: "from-teal-500 to-teal-600 ring-teal-200",
      purple: "from-purple-500 to-purple-600 ring-purple-200",
      blue: "from-blue-500 to-blue-600 ring-blue-200",
      amber: "from-amber-500 to-amber-600 ring-amber-200",
      orange: "from-orange-500 to-orange-600 ring-orange-200",
      green: "from-green-500 to-green-600 ring-green-200",
      yellow: "from-yellow-500 to-yellow-600 ring-yellow-200",
      rose: "from-rose-500 to-rose-600 ring-rose-200",
      indigo: "from-indigo-500 to-indigo-600 ring-indigo-200",
    };
    return colorMap[color] || colorMap.emerald;
  };

  const BlogCard = ({ blog, index, featured = false }) => {
    const isAnimated = animatedItems.has(blog.id.toString());
    const colorClasses = getColorClasses(blog.color);

    if (featured) {
      return (
        <article
          data-id={blog.id}
          data-blog-item
          data-animate
          className={`group relative bg-white rounded-2xl overflow-hidden transition-all duration-700 transform ${
            isAnimated
              ? "translate-y-0 opacity-100 scale-100"
              : "translate-y-12 opacity-0 scale-95"
          } hover:shadow-xl hover:-translate-y-2 border border-neutral-100 hover:border-neutral-200`}
          style={{ transitionDelay: `${index * 200}ms` }}
        >
          {/* Clean Featured Layout */}
          <div className="lg:flex lg:h-[350px]">
            {/* Simplified Image Section */}
            <div className="relative lg:w-1/2 overflow-hidden">
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-64 lg:h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Subtle overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>

              {/* Clean category badge */}
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-white/95 backdrop-blur-sm text-neutral-700 text-sm font-medium rounded-full shadow-sm">
                  {blog.category}
                </span>
              </div>

              {/* Featured indicator */}
              <div className="absolute top-4 right-4">
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
              </div>
            </div>

            {/* Clean Content Section */}
            <div className="lg:w-1/2 p-6 lg:p-8 flex flex-col justify-between">
              <div className="space-y-4">
                {/* Simplified author info */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                      <span className="text-emerald-700 font-medium text-sm">
                        {blog.author
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                    <div>
                      <div className="font-medium text-neutral-800">
                        {blog.author}
                      </div>
                      <div className="text-xs text-neutral-500">
                        {blog.readTime}
                      </div>
                    </div>
                  </div>
                  <time className="text-xs text-neutral-400">{blog.date}</time>
                </div>

                {/* Clean title and excerpt */}
                <div className="space-y-3">
                  <h3 className="text-xl lg:text-2xl font-bold text-neutral-900 leading-tight group-hover:text-emerald-600 transition-all duration-500 transform group-hover:scale-[1.02]">
                    {blog.title}
                  </h3>
                  <p className="text-neutral-600 leading-relaxed line-clamp-3 transition-all duration-300 group-hover:text-neutral-700">
                    {blog.excerpt}
                  </p>
                </div>

                {/* Tags with staggered animation */}
                <div className="flex flex-wrap gap-2">
                  {blog.tags.slice(0, 3).map((tag, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-neutral-100 text-neutral-600 text-xs rounded-md transition-all duration-300 hover:bg-emerald-100 hover:text-emerald-700 transform hover:scale-105 opacity-0 animate-tag-in"
                      style={{ animationDelay: `${i * 150}ms` }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Clean CTA */}
              <div className="mt-6">
                <button className="text-emerald-600 font-medium hover:text-emerald-700 transition-all duration-300 flex items-center gap-2 group/btn transform hover:scale-105">
                  Read Full Article
                  <svg
                    className="w-4 h-4 transform transition-all duration-300 group-hover/btn:translate-x-1 group-hover/btn:scale-110"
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
                </button>
              </div>
            </div>
          </div>
        </article>
      );
    }

    // Clean Regular Card
    return (
      <article
        data-id={blog.id}
        data-blog-item
        data-animate
        className={`group relative bg-white rounded-2xl overflow-hidden transition-all duration-700 transform ${
          isAnimated
            ? "translate-y-0 opacity-100 scale-100"
            : "translate-y-12 opacity-0 scale-95"
        } hover:shadow-xl hover:-translate-y-2 border border-neutral-100 hover:border-neutral-200`}
        style={{ transitionDelay: `${index * 150}ms` }}
      >
        {/* Simplified Image Section */}
        <div className="relative overflow-hidden">
          <div className="aspect-[16/10] overflow-hidden">
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          {/* Subtle overlay on hover */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300"></div>

          {/* Simple category badge */}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 bg-white/95 backdrop-blur-sm text-neutral-700 text-xs font-medium rounded-full shadow-sm">
              {blog.category}
            </span>
          </div>
        </div>

        {/* Clean Content Section */}
        <div className="p-6">
          {/* Simplified meta info */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-sm text-neutral-500">
              <span className="font-medium text-neutral-700">
                {blog.author}
              </span>
              <span>•</span>
              <span>{blog.readTime}</span>
            </div>
            <time className="text-xs text-neutral-400">{blog.date}</time>
          </div>

          {/* Clean title */}
          <h3 className="text-lg font-semibold text-neutral-900 mb-3 leading-snug line-clamp-2 group-hover:text-emerald-600 transition-all duration-500 transform group-hover:scale-[1.02]">
            {blog.title}
          </h3>

          {/* Simplified excerpt */}
          <p className="text-neutral-600 text-sm leading-relaxed mb-6 line-clamp-2 transition-all duration-300 group-hover:text-neutral-700">
            {blog.excerpt}
          </p>

          {/* Clean CTA */}
          <div className="flex items-center justify-between transform transition-all duration-300 group-hover:translate-x-1">
            <button className="text-emerald-600 font-medium text-sm hover:text-emerald-700 transition-all duration-300 flex items-center gap-1 group/btn transform hover:scale-105">
              Read More
              <svg
                className="w-4 h-4 transform transition-all duration-300 group-hover/btn:translate-x-1 group-hover/btn:scale-110"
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
            </button>

            {/* Simple tags with animation */}
            <div className="flex gap-1">
              {blog.tags.slice(0, 2).map((tag, i) => (
                <span
                  key={i}
                  className="px-2 py-1 bg-neutral-100 text-neutral-600 text-xs rounded-md transition-all duration-300 hover:bg-emerald-100 hover:text-emerald-700 transform hover:scale-105"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-white to-neutral-100">
      <Navbar />

      {/* Enhanced Hero Section with Parallax */}
      <section
        ref={heroRef}
        className="relative py-20 lg:py-32 overflow-hidden"
      >
        {/* Dynamic Background with Mouse Movement */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-neutral-900 via-neutral-800 to-emerald-900 transition-all duration-1000"
          style={{
            transform: `translate(${mousePosition.x * 0.02}px, ${
              mousePosition.y * 0.02
            }px)`,
          }}
        ></div>

        {/* Animated Pattern Overlay */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="grid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 40 0 L 0 0 0 40"
                  fill="none"
                  stroke="white"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Floating Geometric Elements */}
        <div className="absolute top-20 right-20 w-32 h-32 border-2 border-emerald-400/20 rounded-3xl rotate-45 animate-float"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-emerald-500/10 rounded-full animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border-2 border-white/10 rounded-xl rotate-12 animate-spin-slow"></div>

        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          {/* Animated Badge */}
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full text-sm font-medium mb-12 animate-slideDown">
            <div className="relative">
              <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
              <div className="absolute inset-0 w-3 h-3 bg-emerald-400 rounded-full animate-ping"></div>
            </div>
            Curated Interior Design Insights
            <svg
              className="w-4 h-4"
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
          </div>

          {/* Main Title with Gradient */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-8 leading-tight animate-slideUp">
            Design
            <span className="block text-transparent bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text animate-gradient">
              Chronicles
            </span>
            <span className="block text-3xl md:text-4xl lg:text-5xl font-light text-neutral-300 mt-4">
              Where Inspiration Meets Innovation
            </span>
          </h1>

          {/* Enhanced Description */}
          <p
            className="text-xl lg:text-2xl text-neutral-300 max-w-4xl mx-auto leading-relaxed animate-slideUp mb-12"
            style={{ animationDelay: "0.3s" }}
          >
            Immerse yourself in a world of cutting-edge design philosophy,
            <span className="text-emerald-300 font-medium">
              {" "}
              sustainable innovation
            </span>
            , and timeless elegance that transforms spaces into extraordinary
            experiences.
          </p>

          {/* Enhanced Search Bar */}
          <div
            className="max-w-2xl mx-auto mb-8 animate-slideUp"
            style={{ animationDelay: "0.5s" }}
          >
            <div className="relative">
              <input
                type="text"
                placeholder="Search design insights, trends, or inspiration..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-8 py-5 pl-14 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white placeholder-neutral-300 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition-all duration-300"
              />
              <svg
                className="absolute left-5 top-1/2 transform -translate-y-1/2 w-6 h-6 text-neutral-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-neutral-300 hover:text-white transition-colors duration-200"
                >
                  <svg
                    className="w-5 h-5"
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
              )}
            </div>
          </div>

          {/* Stats Section */}
          <div
            className="grid grid-cols-3 gap-8 max-w-2xl mx-auto animate-slideUp"
            style={{ animationDelay: "0.7s" }}
          >
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-400 mb-2">
                50+
              </div>
              <div className="text-sm text-neutral-400">Expert Articles</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-400 mb-2">
                10k+
              </div>
              <div className="text-sm text-neutral-400">Design Enthusiasts</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-400 mb-2">5+</div>
              <div className="text-sm text-neutral-400">Years Experience</div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full p-1">
            <div className="w-1 h-3 bg-white/50 rounded-full mx-auto animate-scroll"></div>
          </div>
        </div>
      </section>

      {/* Enhanced Featured Articles with Animations */}
      {featuredBlogs.length > 0 && (
        <section className="py-20 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div
            className="text-center mb-16 opacity-0 transform translate-y-8 animate-fade-in-up"
            data-animate
            data-id="featured-header"
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 rounded-full text-sm font-semibold mb-6 transform hover:scale-105 transition-all duration-300">
              <div className="relative">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <div className="absolute inset-0 w-2 h-2 bg-emerald-500 rounded-full animate-ping"></div>
              </div>
              Editor's Choice
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-neutral-900 mb-6 transform hover:scale-[1.02] transition-all duration-300">
              Featured
              <span className="text-transparent bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text animate-gradient">
                {" "}
                Insights
              </span>
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
              Handpicked articles that showcase the pinnacle of contemporary
              design thinking and innovation
            </p>
          </div>

          <div className="space-y-12">
            {featuredBlogs.map((blog, index) => (
              <BlogCard
                key={blog.id}
                blog={blog}
                index={index}
                featured={true}
              />
            ))}
          </div>
        </section>
      )}

      {/* Enhanced Category Filter with Animations */}
      <section className="py-16 bg-gradient-to-r from-neutral-50 to-neutral-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div
            className="text-center mb-12 opacity-0 transform translate-y-8 animate-fade-in-up"
            data-animate
            data-id="category-header"
          >
            <h3 className="text-2xl font-bold text-neutral-900 mb-4 transform hover:scale-[1.02] transition-all duration-300">
              Explore by{" "}
              <span className="text-emerald-600 animate-pulse">Category</span>
            </h3>
            <p className="text-neutral-600">
              Discover content tailored to your specific design interests
            </p>
          </div>

          <div
            className="flex flex-wrap gap-4 justify-center opacity-0 transform translate-y-8 animate-fade-in-up"
            data-animate
            data-id="category-buttons"
            style={{ animationDelay: "200ms" }}
          >
            {categories.map((category, index) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`group relative px-8 py-4 rounded-2xl text-sm font-semibold transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-xl shadow-emerald-200/50 animate-pulse-gentle"
                    : "bg-white text-neutral-700 hover:bg-neutral-50 hover:text-emerald-600 border border-neutral-200 hover:border-emerald-200 hover:shadow-lg"
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <span className="relative z-10 flex items-center gap-2 transform transition-all duration-300 group-hover:scale-105">
                  {category}
                  {selectedCategory === category && (
                    <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                  )}
                </span>
                {selectedCategory === category && (
                  <div className="absolute inset-0 bg-white/10 rounded-2xl animate-shimmer"></div>
                )}
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/0 to-teal-600/0 group-hover:from-emerald-600/5 group-hover:to-teal-600/5 rounded-2xl transition-all duration-300"></div>
              </button>
            ))}
          </div>

          {/* Results Counter with Animation */}
          <div
            className="text-center mt-8 opacity-0 transform translate-y-4 animate-fade-in-up"
            data-animate
            data-id="results-counter"
            style={{ animationDelay: "400ms" }}
          >
            <p className="text-neutral-600 transform hover:scale-105 transition-all duration-300">
              Showing{" "}
              <span className="font-semibold text-emerald-600 animate-count-up">
                {filteredBlogs.length}
              </span>{" "}
              articles
              {selectedCategory !== "All" && (
                <span className="animate-slide-in">
                  {" "}
                  in <span className="font-semibold">{selectedCategory}</span>
                </span>
              )}
              {searchTerm && (
                <span className="animate-slide-in">
                  {" "}
                  matching "
                  <span className="font-semibold text-emerald-600">
                    {searchTerm}
                  </span>
                  "
                </span>
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Enhanced Blog Grid */}
      <section className="py-20 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {displayedBlogs.length > 0 ? (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
              {displayedBlogs.map((blog, index) => (
                <BlogCard key={blog.id} blog={blog} index={index} />
              ))}
            </div>

            {/* Enhanced Load More Button */}
            {visibleBlogs < filteredBlogs.length && (
              <div className="text-center mt-20">
                <button
                  onClick={loadMore}
                  className="group relative px-12 py-6 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-2xl font-semibold text-lg transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-emerald-200/50 overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-4">
                    Load More Insights
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-white rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-white rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                  </span>
                  <div className="absolute inset-0 bg-white/10 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                  <div className="absolute -top-1 -left-1 w-2 h-2 bg-white/30 rounded-full group-hover:animate-ping"></div>
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-12 h-12 text-neutral-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-neutral-900 mb-4">
              No Articles Found
            </h3>
            <p className="text-neutral-600 mb-8">
              Try adjusting your search or browse our featured articles above.
            </p>
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("All");
              }}
              className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* Enhanced Newsletter Section */}
      <section className="relative py-24 bg-gradient-to-br from-neutral-900 via-neutral-800 to-emerald-900 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-40 h-40 border border-emerald-400/20 rounded-full animate-spin-slow"></div>
          <div className="absolute bottom-20 left-20 w-32 h-32 bg-emerald-500/10 rounded-full animate-float"></div>
          <div className="absolute top-1/2 left-1/3 w-20 h-20 border-2 border-white/10 rounded-2xl rotate-45 animate-float-delayed"></div>
          <div className="absolute bottom-1/3 right-1/3 w-16 h-16 bg-white/5 rounded-full animate-pulse"></div>
        </div>

        {/* Pattern Overlay */}
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="newsletter-grid"
                width="60"
                height="60"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 60 0 L 0 0 0 60"
                  fill="none"
                  stroke="white"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#newsletter-grid)" />
          </svg>
        </div>

        <div className="relative max-w-5xl mx-auto text-center px-6 sm:px-8 lg:px-12">
          {/* Animated Badge */}
          <div
            className="inline-flex items-center gap-3 px-6 py-3 bg-emerald-500/20 backdrop-blur-sm border border-emerald-400/30 text-emerald-300 rounded-full text-sm font-semibold mb-12 opacity-0 transform translate-y-8 animate-fade-in-up hover:scale-105 transition-all duration-300"
            data-animate
            data-id="newsletter-badge"
          >
            <div className="relative">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <div className="absolute inset-0 w-2 h-2 bg-emerald-400 rounded-full animate-ping"></div>
            </div>
            Exclusive Design Updates
          </div>

          {/* Animated Title */}
          <h2
            className="text-4xl lg:text-6xl font-bold text-white mb-8 leading-tight opacity-0 transform translate-y-8 animate-fade-in-up hover:scale-[1.02] transition-all duration-500"
            data-animate
            data-id="newsletter-title"
            style={{ animationDelay: "200ms" }}
          >
            Stay Ahead of
            <span className="block text-transparent bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text animate-gradient">
              Design Evolution
            </span>
          </h2>

          {/* Animated Description */}
          <p
            className="text-xl lg:text-2xl text-neutral-300 mb-12 leading-relaxed max-w-3xl mx-auto opacity-0 transform translate-y-8 animate-fade-in-up"
            data-animate
            data-id="newsletter-description"
            style={{ animationDelay: "400ms" }}
          >
            Join our community of design enthusiasts and receive curated
            insights, exclusive project reveals, and early access to our latest
            design innovations.
          </p>

          {/* Enhanced Newsletter Form with Animation */}
          <div
            className="max-w-2xl mx-auto mb-12 opacity-0 transform translate-y-8 animate-fade-in-up"
            data-animate
            data-id="newsletter-form"
            style={{ animationDelay: "600ms" }}
          >
            <div className="flex flex-col sm:flex-row gap-4 p-2 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 hover:border-white/30 transition-all duration-300 transform hover:scale-[1.02]">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 bg-transparent text-white placeholder-neutral-300 focus:outline-none text-lg transition-all duration-300 focus:scale-[1.02]"
              />
              <button className="group px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl font-semibold transition-all duration-500 transform hover:scale-105 hover:shadow-xl hover:-translate-y-1">
                <span className="flex items-center gap-3">
                  Subscribe Now
                  <svg
                    className="w-5 h-5 transform group-hover:translate-x-1 group-hover:scale-110 transition-all duration-300"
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
              </button>
            </div>
          </div>

          {/* Animated Features Grid */}
          <div
            className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto opacity-0 transform translate-y-8 animate-fade-in-up"
            data-animate
            data-id="newsletter-features"
            style={{ animationDelay: "800ms" }}
          >
            <div className="text-center transform hover:scale-105 hover:-translate-y-2 transition-all duration-500 group">
              <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-500/30 transition-all duration-300 group-hover:rotate-6">
                <svg
                  className="w-8 h-8 text-emerald-400 group-hover:scale-110 transition-all duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-emerald-300 transition-all duration-300">
                Weekly Insights
              </h3>
              <p className="text-neutral-400 text-sm group-hover:text-neutral-300 transition-all duration-300">
                Curated design trends and innovations
              </p>
            </div>
            <div
              className="text-center transform hover:scale-105 hover:-translate-y-2 transition-all duration-500 group"
              style={{ animationDelay: "1000ms" }}
            >
              <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-500/30 transition-all duration-300 group-hover:rotate-6">
                <svg
                  className="w-8 h-8 text-emerald-400 group-hover:scale-110 transition-all duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-emerald-300 transition-all duration-300">
                Exclusive Access
              </h3>
              <p className="text-neutral-400 text-sm group-hover:text-neutral-300 transition-all duration-300">
                First look at new projects and concepts
              </p>
            </div>
            <div
              className="text-center transform hover:scale-105 hover:-translate-y-2 transition-all duration-500 group"
              style={{ animationDelay: "1200ms" }}
            >
              <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-500/30 transition-all duration-300 group-hover:rotate-6">
                <svg
                  className="w-8 h-8 text-emerald-400 group-hover:scale-110 transition-all duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-emerald-300 transition-all duration-300">
                Expert Tips
              </h3>
              <p className="text-neutral-400 text-sm group-hover:text-neutral-300 transition-all duration-300">
                Professional design advice and tutorials
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <TopButton />
    </div>
  );
};

// Enhanced custom animations and styles
const styles = `
  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateY(-30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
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

  @keyframes fadeInScale {
    from {
      opacity: 0;
      transform: scale(0.95);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  @keyframes tagIn {
    from {
      opacity: 0;
      transform: translateY(10px) scale(0.9);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateX(-20px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  @keyframes pulseGentle {
    0%, 100% {
      transform: scale(1);
      opacity: 1;
    }
    50% {
      transform: scale(1.02);
      opacity: 0.9;
    }
  }

  @keyframes shimmer {
    0% {
      transform: translateX(-100%);
    }
    100% {
      transform: translateX(100%);
    }
  }

  @keyframes countUp {
    from {
      transform: scale(0.8);
    }
    to {
      transform: scale(1);
    }
  }

  @keyframes float {
    0%, 100% {
      transform: translateY(0px) rotate(0deg);
    }
    50% {
      transform: translateY(-20px) rotate(5deg);
    }
  }

  @keyframes float-delayed {
    0%, 100% {
      transform: translateY(0px) rotate(0deg);
    }
    50% {
      transform: translateY(-15px) rotate(-5deg);
    }
  }

  @keyframes spin-slow {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  @keyframes gradient {
    0%, 100% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
  }

  @keyframes scroll {
    0% {
      transform: translateY(0);
      opacity: 0;
    }
    50% {
      opacity: 1;
    }
    100% {
      transform: translateY(12px);
      opacity: 0;
    }
  }

  @keyframes bounceIn {
    0% {
      opacity: 0;
      transform: scale(0.3) translateY(-50px);
    }
    50% {
      opacity: 1;
      transform: scale(1.1);
    }
    70% {
      transform: scale(0.9);
    }
    100% {
      opacity: 1;
      transform: scale(1) translateY(0);
    }
  }

  @keyframes rotateIn {
    from {
      opacity: 0;
      transform: rotate(-360deg) scale(0.5);
    }
    to {
      opacity: 1;
      transform: rotate(0deg) scale(1);
    }
  }
  
  .animate-slideDown {
    animation: slideDown 0.8s ease-out;
  }
  
  .animate-slideUp {
    animation: slideUp 0.8s ease-out;
  }

  .animate-fade-in-up {
    animation: fadeInUp 0.8s ease-out forwards;
  }

  .animate-fade-in-scale {
    animation: fadeInScale 0.6s ease-out forwards;
  }

  .animate-tag-in {
    animation: tagIn 0.5s ease-out forwards;
  }

  .animate-slide-in {
    animation: slideIn 0.4s ease-out;
  }

  .animate-pulse-gentle {
    animation: pulseGentle 2s ease-in-out infinite;
  }

  .animate-shimmer {
    animation: shimmer 2s ease-in-out infinite;
  }

  .animate-count-up {
    animation: countUp 0.6s ease-out;
  }

  .animate-bounce-in {
    animation: bounceIn 0.8s ease-out;
  }

  .animate-rotate-in {
    animation: rotateIn 0.8s ease-out;
  }

  .animate-float {
    animation: float 6s ease-in-out infinite;
  }

  .animate-float-delayed {
    animation: float-delayed 8s ease-in-out infinite;
    animation-delay: 2s;
  }

  .animate-spin-slow {
    animation: spin-slow 20s linear infinite;
  }

  .animate-gradient {
    background-size: 200% 200%;
    animation: gradient 3s ease infinite;
  }

  .animate-scroll {
    animation: scroll 2s infinite;
  }

  .line-clamp-3 {
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  /* Staggered animation classes */
  [data-animate] {
    transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
  }

  /* Smooth hover transitions for all interactive elements */
  button, a, [role="button"] {
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }

  /* Custom scrollbar */
  ::-webkit-scrollbar {
    width: 8px;
  }

  ::-webkit-scrollbar-track {
    background: #f1f5f9;
  }

  ::-webkit-scrollbar-thumb {
    background: linear-gradient(180deg, #10b981, #059669);
    border-radius: 4px;
    transition: background 0.3s ease;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: linear-gradient(180deg, #059669, #047857);
  }

  /* Enhanced smooth transitions for all elements */
  * {
    transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 200ms;
  }

  /* Reduce motion for users who prefer it */
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }

  /* Enhanced focus states for accessibility */
  *:focus-visible {
    outline: 2px solid #10b981;
    outline-offset: 2px;
    border-radius: 8px;
  }

  /* Smooth page transitions */
  .page-transition {
    transition: opacity 0.3s ease-in-out, transform 0.3s ease-in-out;
  }
`;

// Inject styles
if (typeof document !== "undefined") {
  const styleElement = document.createElement("style");
  styleElement.textContent = styles;
  document.head.appendChild(styleElement);
}

export default Blogs;
