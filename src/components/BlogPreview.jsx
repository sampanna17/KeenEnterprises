import { Link } from "react-router-dom";

const BlogPreview = () => {
  // Recent blog posts for preview
  const recentBlogs = [
    {
      id: 1,
      title: "Modern Minimalist Living: Creating Serene Spaces",
      excerpt:
        "Discover how to transform your home into a peaceful sanctuary with minimalist design principles.",
      category: "Design Trends",
      author: "Sarah Mitchell",
      date: "March 15, 2025",
      readTime: "5 min read",
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      title: "Smart Home Integration for Modern Living",
      excerpt:
        "Seamlessly blend technology with design to create intelligent homes that adapt to your lifestyle.",
      category: "Technology",
      author: "David Thompson",
      date: "March 8, 2025",
      readTime: "8 min read",
      image:
        "https://images.unsplash.com/photo-1631679706909-1844bbd07221?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 3,
      title: "Color Psychology in Interior Spaces",
      excerpt:
        "Understanding how colors affect mood and productivity can help you create spaces that enhance well-being.",
      category: "Design Theory",
      author: "Emma Rodriguez",
      date: "March 10, 2025",
      readTime: "6 min read",
      image:
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <section
      id="blogs"
      className="py-20 bg-gradient-to-br from-stone-50 via-white to-emerald-50/30"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium mb-6">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            Latest Insights
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-stone-900 mb-6">
            Design <span className="text-emerald-600">Stories</span> & Tips
          </h2>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto leading-relaxed">
            Stay inspired with our latest design insights, trends, and expert
            advice for creating beautiful, functional spaces.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {recentBlogs.map((blog, index) => (
            <article
              key={blog.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="absolute top-6 left-6">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-emerald-700 text-xs font-medium rounded-full">
                    {blog.category}
                  </span>
                </div>

                {/* Animated elements */}
                <div className="absolute top-4 right-4 w-2 h-2 bg-emerald-400 rounded-full opacity-0 group-hover:opacity-100 animate-pulse"></div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-stone-600 mb-4">
                  <span className="flex items-center gap-2">
                    <div className="w-1 h-1 bg-emerald-500 rounded-full"></div>
                    {blog.author}
                  </span>
                  <span>{blog.date}</span>
                  <span>{blog.readTime}</span>
                </div>

                <h3 className="font-bold text-lg text-stone-900 mb-3 group-hover:text-emerald-700 transition-colors duration-300 line-clamp-2">
                  {blog.title}
                </h3>

                <p className="text-stone-600 text-sm leading-relaxed mb-6 line-clamp-3">
                  {blog.excerpt}
                </p>

                <Link
                  to="/blogs"
                  className="group/btn flex items-center gap-2 text-emerald-600 font-medium hover:text-emerald-700 transition-colors duration-300"
                >
                  Read More
                  <svg
                    className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform duration-300"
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
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* View All Blogs Button */}
        <div className="text-center">
          <Link
            to="/blogs"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-emerald-600 text-white rounded-full font-medium hover:bg-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            View All Articles
            <div className="flex gap-1">
              <div className="w-1.5 h-1.5 bg-white rounded-full animate-bounce"></div>
              <div
                className="w-1.5 h-1.5 bg-white rounded-full animate-bounce"
                style={{ animationDelay: "0.1s" }}
              ></div>
              <div
                className="w-1.5 h-1.5 bg-white rounded-full animate-bounce"
                style={{ animationDelay: "0.2s" }}
              ></div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BlogPreview;
