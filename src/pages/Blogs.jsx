import { useState } from "react"
import TopButton from "../components/common/Topbutton"

const Blogs = () => {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [visibleBlogs, setVisibleBlogs] = useState(6)
  const [searchTerm, setSearchTerm] = useState("")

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
      id: 6,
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
      id: 7,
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
      id: 8,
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
      id: 9,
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
    {
      id: 10,
      title: "Spatial Alchemy: Transforming Small Spaces into Grand Experiences",
      excerpt: "Master the art of maximizing perception and functionality in compact environments through strategic design choices and optical illusions.",
      category: "Space Optimization",
      author: "Oliver Schmidt",
      date: "June 22, 2025",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      featured: false,
      tags: ["Small Spaces", "Optimization", "Illusion"],
      color: "slate"
    },
    {
      id: 11,
      title: "Textural Dialogues: The Language of Materials in Interior Design",
      excerpt: "Explore how the interplay of different materials and textures creates depth, character, and sensory richness in living spaces.",
      category: "Material Design",
      author: "Isabelle Moreau",
      date: "June 20, 2025",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1537726235470-8504e3beef77?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      featured: true,
      tags: ["Textures", "Materials", "Sensory"],
      color: "amber"
    },
    {
      id: 12,
      title: "The Psychology of Flow: Designing for Movement and Harmony",
      excerpt: "Understand how spatial arrangement and circulation patterns influence our movement, mood, and overall experience within a space.",
      category: "Architectural Psychology",
      author: "Dr. Kenji Tanaka",
      date: "June 18, 2025",
      readTime: "9 min read",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      featured: false,
      tags: ["Flow", "Movement", "Harmony"],
      color: "cyan"
    },
    {
      id: 13,
      title: "Curated Collections: The Art of Displaying Personal Treasures",
      excerpt: "Learn how to showcase collections and personal artifacts in ways that tell your unique story while maintaining aesthetic cohesion.",
      category: "Styling & Curation",
      author: "Eleanor Vance",
      date: "June 16, 2025",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      featured: false,
      tags: ["Collections", "Personalization", "Storytelling"],
      color: "violet"
    },
    {
      id: 14,
      title: "Acoustic Architecture: Designing for Sonic Comfort",
      excerpt: "Discover how strategic acoustic design can transform noisy environments into serene sanctuaries through innovative materials and layouts.",
      category: "Sensory Design",
      author: "Professor Samuel Reed",
      date: "June 14, 2025",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      featured: false,
      tags: ["Acoustics", "Comfort", "Wellness"],
      color: "lime"
    },
    {
      id: 15,
      title: "Future Nostalgia: The Return of Organic Modernism",
      excerpt: "Witness the resurgence of organic forms and natural materials in contemporary design, creating spaces that feel both futuristic and timeless.",
      category: "Design Trends",
      author: "Clara Rodriguez",
      date: "June 12, 2025",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      featured: true,
      tags: ["Organic", "Modernism", "Trends"],
      color: "stone"
    }
  ]

  // Enhanced filtering with search functionality
  const featuredBlogs = blogPosts.slice(0, 3)

  const filteredBlogs = blogPosts.slice(3).filter((blog) => {
    const matchesCategory = selectedCategory === "All" || blog.category === selectedCategory
    const matchesSearch =
      searchTerm === "" ||
      blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const displayedBlogs = filteredBlogs.slice(0, visibleBlogs)

  const loadMore = () => {
    setVisibleBlogs((prev) => prev + 6)
  }

  const BlogCard = ({ blog, featured = false }) => {
    if (featured) {
      return (
        <article className="group relative bg-white rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-2 border border-neutral-100 hover:border-neutral-200 transition-all duration-300">
          {/* Clean Featured Layout */}
          <div className="lg:flex lg:h-[350px]">
            {/* Simplified Image Section */}
            <div className="relative lg:w-1/2 overflow-hidden">
              <img
                src={blog.image || "/placeholder.svg"}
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
                      <div className="font-medium text-neutral-800">{blog.author}</div>
                      <div className="text-xs text-neutral-500">{blog.readTime}</div>
                    </div>
                  </div>
                  <time className="text-xs text-neutral-400">{blog.date}</time>
                </div>

                {/* Clean title and excerpt */}
                <div className="space-y-3">
                  <h3 className="text-xl lg:text-2xl font-bold text-neutral-900 leading-tight group-hover:text-emerald-600 transition-colors duration-300">
                    {blog.title}
                  </h3>
                  <p className="text-neutral-600 leading-relaxed line-clamp-3 group-hover:text-neutral-700 transition-colors duration-300">
                    {blog.excerpt}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {blog.tags.slice(0, 3).map((tag, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-neutral-100 text-neutral-600 text-xs rounded-md hover:bg-emerald-100 hover:text-emerald-700 transition-colors duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Clean CTA */}
              <div className="mt-6">
                <button className="text-emerald-600 font-medium hover:text-emerald-700 transition-colors duration-300 flex items-center gap-2 group/btn">
                  Read Full Article
                  <svg
                    className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </article>
      )
    }

    // Clean Regular Card
    return (
      <article className="group relative bg-white rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-2 border border-neutral-100 hover:border-neutral-200 transition-all duration-300">
        {/* Simplified Image Section */}
        <div className="relative overflow-hidden">
          <div className="aspect-[16/10] overflow-hidden">
            <img
              src={blog.image || "/placeholder.svg"}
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
              <span className="font-medium text-neutral-700">{blog.author}</span>
              <span>•</span>
              <span>{blog.readTime}</span>
            </div>
            <time className="text-xs text-neutral-400">{blog.date}</time>
          </div>

          {/* Clean title */}
          <h3 className="text-lg font-semibold text-neutral-900 mb-3 leading-snug line-clamp-2 group-hover:text-emerald-600 transition-colors duration-300">
            {blog.title}
          </h3>

          {/* Simplified excerpt */}
          <p className="text-neutral-600 text-sm leading-relaxed mb-6 line-clamp-2 group-hover:text-neutral-700 transition-colors duration-300">
            {blog.excerpt}
          </p>

          {/* Clean CTA */}
          <div className="flex items-center justify-between">
            <button className="text-emerald-600 font-medium text-sm hover:text-emerald-700 transition-colors duration-300 flex items-center gap-1 group/btn">
              Read More
              <svg
                className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>

            {/* Simple tags */}
            <div className="flex gap-1">
              {blog.tags.slice(0, 2).map((tag, i) => (
                <span
                  key={i}
                  className="px-2 py-1 bg-neutral-100 text-neutral-600 text-xs rounded-md hover:bg-emerald-100 hover:text-emerald-700 transition-colors duration-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-white to-neutral-100">
      {/* Enhanced Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        {/* Dynamic Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 via-neutral-800 to-emerald-900"></div>

        {/* Animated Pattern Overlay */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Floating Geometric Elements */}
        <div className="absolute top-20 right-20 w-32 h-32 border-2 border-emerald-400/20 rounded-3xl rotate-45"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-emerald-500/10 rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border-2 border-white/10 rounded-xl rotate-12"></div>

        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full text-sm font-medium mb-12">
            <div className="relative">
              <div className="w-3 h-3 bg-emerald-400 rounded-full"></div>
            </div>
            Curated Interior Design Insights
          </div>

          {/* Main Title with Gradient */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-8 leading-tight">
            Design
            <span className="block text-transparent bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text">
              Chronicles
            </span>
            <span className="block text-3xl md:text-4xl lg:text-5xl font-light text-neutral-300 mt-4">
              Where Inspiration Meets Innovation
            </span>
          </h1>

          {/* Enhanced Description */}
          <p className="text-xl lg:text-2xl text-neutral-300 max-w-4xl mx-auto leading-relaxed mb-12">
            Immerse yourself in a world of cutting-edge design philosophy,
            <span className="text-emerald-300 font-medium"> sustainable innovation</span>, and timeless elegance that
            transforms spaces into extraordinary experiences.
          </p>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full p-1">
            <div className="w-1 h-3 bg-white/50 rounded-full mx-auto"></div>
          </div>
        </div>
      </section>

      {/* Enhanced Featured Articles */}
      {featuredBlogs.length > 0 && (
        <section className="py-20 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 rounded-full text-sm font-semibold mb-6">
              <div className="relative">
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
              </div>
              Editor's Choice
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-neutral-900 mb-6">
              Featured
              <span className="text-transparent bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text">
                {" "}
                Insights
              </span>
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
              Handpicked articles that showcase the pinnacle of contemporary design thinking and innovation
            </p>
          </div>

          <div className="space-y-12">
            {featuredBlogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} featured={true} />
            ))}
          </div>
        </section>
      )}

      {/* Enhanced Blog Grid */}
      <section className="py-20 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {displayedBlogs.length > 0 ? (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
              {displayedBlogs.map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
            </div>

            {/* Enhanced Load More Button */}
            {visibleBlogs < filteredBlogs.length && (
              <div className="text-center mt-20">
                <button
                  onClick={loadMore}
                  className="group relative px-12 py-6 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-2xl font-semibold text-lg hover:shadow-2xl hover:shadow-emerald-200/50 overflow-hidden transition-all duration-300 hover:scale-105"
                >
                  <span className="relative z-10 flex items-center gap-4">
                    Load More Insights
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                  </span>
                  <div className="absolute inset-0 bg-white/10 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-neutral-900 mb-4">No Articles Found</h3>
            <p className="text-neutral-600 mb-8">Try adjusting your search or browse our featured articles above.</p>
            <button
              onClick={() => {
                setSearchTerm("")
                setSelectedCategory("All")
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
          <div className="absolute top-20 right-20 w-40 h-40 border border-emerald-400/20 rounded-full"></div>
          <div className="absolute bottom-20 left-20 w-32 h-32 bg-emerald-500/10 rounded-full"></div>
          <div className="absolute top-1/2 left-1/3 w-20 h-20 border-2 border-white/10 rounded-2xl rotate-45"></div>
          <div className="absolute bottom-1/3 right-1/3 w-16 h-16 bg-white/5 rounded-full"></div>
        </div>

        {/* Pattern Overlay */}
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="newsletter-grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#newsletter-grid)" />
          </svg>
        </div>

        <div className="relative max-w-5xl mx-auto text-center px-6 sm:px-8 lg:px-12">
          {/* Badge */}
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-emerald-500/20 backdrop-blur-sm border border-emerald-400/30 text-emerald-300 rounded-full text-sm font-semibold mb-12">
            <div className="relative">
              <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
            </div>
            Exclusive Design Updates
          </div>

          {/* Title */}
          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-8 leading-tight">
            Stay Ahead of
            <span className="block text-transparent bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text">
              Design Evolution
            </span>
          </h2>

          {/* Description */}
          <p className="text-xl lg:text-2xl text-neutral-300 mb-12 leading-relaxed max-w-3xl mx-auto">
            Join our community of design enthusiasts and receive curated insights, exclusive project reveals, and early
            access to our latest design innovations.
          </p>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center hover:scale-105 transition-transform duration-300 group">
              <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-500/30 transition-colors duration-300">
                <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-emerald-300 transition-colors duration-300">
                Weekly Insights
              </h3>
              <p className="text-neutral-400 text-sm group-hover:text-neutral-300 transition-colors duration-300">
                Curated design trends and innovations
              </p>
            </div>
            <div className="text-center hover:scale-105 transition-transform duration-300 group">
              <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-500/30 transition-colors duration-300">
                <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-emerald-300 transition-colors duration-300">
                Exclusive Access
              </h3>
              <p className="text-neutral-400 text-sm group-hover:text-neutral-300 transition-colors duration-300">
                First look at new projects and concepts
              </p>
            </div>
            <div className="text-center hover:scale-105 transition-transform duration-300 group">
              <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-500/30 transition-colors duration-300">
                <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-emerald-300 transition-colors duration-300">
                Expert Tips
              </h3>
              <p className="text-neutral-400 text-sm group-hover:text-neutral-300 transition-colors duration-300">
                Professional design advice and tutorials
              </p>
            </div>
          </div>
        </div>
      </section>
      <TopButton />
    </div>
  )
}

export default Blogs
