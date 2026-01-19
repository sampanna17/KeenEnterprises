import { useState } from "react"
import TopButton from "../components/common/Topbutton"
import AYDA from "../assets/Blog/AYDA.png"
import Book from "../assets/Blog/Book.png"
import FUEL from "../assets/Blog/FUEL.png"
import Entrepreneurs from "../assets/Blog/Entrepreneurs.png"
import Project from "../assets/Blog/Project.png"
import Space from "../assets/Blog/Space.png"
import APSDA from "../assets/Blog/APSDA.png"
import Cultural from "../assets/Blog/Cultural.png"
import Botanical from "../assets/Blog/Botanical.png"
import Inauguration from "../assets/Blog/Inauguration.png"
import Knowledge from "../assets/Blog/Knowledge.png"
import SIDS from "../assets/Blog/SIDS.png"
import ACOF from "../assets/Blog/ACOF.png"
import Pacific from "../assets/Blog/Pacific.png"
import MTC from "../assets/Blog/MTC.png"

const Blogs = () => {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [visibleBlogs, setVisibleBlogs] = useState(6)
  const [searchTerm, setSearchTerm] = useState("")
  const [expandedPosts, setExpandedPosts] = useState({})

  const blogPosts = [
    {
      id: 1,
      title: "AYDA Awards",
      excerpt: "AYDA Awards concluded in June 2025 in Tokyo, Japan. I'm honored to have been part of this remarkable event...",
      fullContent: "AYDA Awards concluded in June 2025 in Tokyo, Japan. I'm honored to have been part of this remarkable event, grateful for the kind words of appreciation from Nippon Paints, Japan. The students' designs were truly impressive, showcasing exceptional talent and creativity, and highlighting key themes like sustainability, community engagement, and cultural connection. As a judge, it was inspiring to see the next generation of designers in action. The AYDA Design Awards was a valuable learning experience for all involved, and I appreciate Nippon Paint's efforts in organizing such a unique and impactful program, contributing significantly to the design industry. Thanks for the opportunity to be a part of it!",
      category: "Awards & Recognition",
      date: "June 2025",
      image: AYDA,  
      featured: true,
      tags: ["Awards", "International", "Student Design"]
    },
    {
      id: 2,
      title: "Book Signing Event",
      excerpt: "I had the immense joy of attending the book signing event of my dear childhood friend, Sangita Swechcha...",
      fullContent: "I had the immense joy of attending the book signing event of my dear childhood friend, Sangita Swechcha, someone I've cherished for years. I'm beyond proud of her incredible achievement and overwhelmed by the brilliance of her work. Celebrating her success feels extra special because of the bond we've shared since our early days. Congratulations, Sangita, on this proud moment - here's to friendship and inspiring journeys!",
      category: "Events",
      date: "March 22, 2025",
      image: Book,
      featured: false,
      tags: ["Book Launch", "Celebration", "Friendship"]
    },
    {
      id: 3,
      title: "FUEL FOR THE FIRE: Words to Keep the Freshers enthusiastic",
      excerpt: "I had the pleasure of sharing my journey as an interior designer with a group of fresh undergrads...",
      fullContent: "I had the pleasure of sharing my journey as an interior designer with a group of fresh undergrads. It was awesome to break down what Interior Design is all about and how it differs from other fields. In a nutshell, Interior Design is a unique blend of art, science, maths, and management.",
      category: "Education & Mentoring",
      date: "March 2025",
      image: FUEL,
      featured: true,
      tags: ["Mentoring", "Students", "Career Guidance"]
    },
    {
      id: 4,
      title: "Today's Entrepreneurs for Better Tomorrow",
      excerpt: "It was a truly joyful experience to share ideas, experiences, and insights with the active, enthusiastic...",
      fullContent: "It was a truly joyful experience to share ideas, experiences, and insights with the active, enthusiastic, and highly participative bachelor's students of St. Xavier's College, Maitighar, one of Nepal's most prestigious institutions. As a panellist and motivator for the program themed 'Today's Entrepreneurs for a Better Tomorrow,' I emphasized that entrepreneurship is not just about individual success but also about driving positive change in society, the community, the country, and the world. It is about leveraging one's skills and creativity to build innovative businesses. Nepal holds immense opportunities for young entrepreneurs to create impact and drive progress. उद्यमशील बनौं, समृद्ध नेपाल बनाऔं!",
      category: "Entrepreneurship",
      date: "Feb 23, 2025",
      image: Entrepreneurs,
      featured: true,
      tags: ["Entrepreneurship", "Students", "Motivation"]
    },
    {
      id: 5,
      title: "Project Presentation by Students at School of Engineering, Kathmandu University",
      excerpt: "It was a fantastic experience serving as a mentor and jury member for the Project Presentation Program...",
      fullContent: "It was a fantastic experience serving as a mentor and jury member for the Project Presentation Program of B. Arch students from the School of Engineering, Kathmandu University. I am truly admired with the students' impressive demonstration, enthusiasm, excellent presentation skills, and a strong grasp of their subjects. I truly appreciate the commitment of Kathmandu University to maintaining high educational standards. Wishing all the students the very best in their academic and professional journeys!",
      category: "Education & Mentoring",
      date: "Feb 11, 2025",
      image: Project,
      featured: false,
      tags: ["University", "Architecture", "Jury"]
    },
    {
      id: 6,
      title: "Space Design Expo",
      excerpt: "I had wonderful day with aspiring future designers at the SPACE & DESIGN EXPO VOL IV, organized by IIFT...",
      fullContent: "I had wonderful day with aspiring future designers at the SPACE & DESIGN EXPO VOL IV, organized by IIFT. It was inspiring to see their dedication and creativity. I was glad to share my ideas and thoughts on professional design, creativity, and learning, and encouraged them to collaborate with Interior Designers Association of Nepal. Wishing them all the best for their journey ahead!",
      category: "Events",
      date: "January 2025",
      image: Space,
      featured: false,
      tags: ["Expo", "Design Education", "Future Designers"]
    },
    {
      id: 7,
      title: "APSDA Awards - October 2023 Singapore",
      excerpt: "It was an absolute delight to share the moment with the talented winners of the APSDA Awards...",
      fullContent: "It was an absolute delight to share the moment with the talented winners of the APSDA Awards - October 2023 in Singapore! As a Board Member and Judge of the program, I was honored to be a part of this incredible celebration of design excellence. Kudos to the winners for their outstanding work, and thank you to APSDA for recognizing and showcasing the best in the industry.",
      category: "Awards & Recognition",
      date: "October 2023",
      image: APSDA,
      featured: false,
      tags: ["APSDA", "Awards", "International"]
    },
    {
      id: 8,
      title: "A Cultural Museum Design Concept at Visho Niketan High School",
      excerpt: "It was a unique pleasure to share my skills and expertise at my alma mater...",
      fullContent: "It was a unique pleasure to share my skills and expertise at my alma mater. I had the opportunity to present my design concept for a cultural museum at Visho Niketan High School, and I'm thrilled to say it was a great experience! I want to extend my appreciation to the school management for their innovative and unique idea to establish a cultural museum.",
      category: "Projects",
      date: "2023",
      image: Cultural,
      featured: false,
      tags: ["Museum Design", "Alma Mater", "Cultural"]
    },
    {
      id: 9,
      title: "Botanical Art exhibition",
      excerpt: "It was a truly lovely evening spent with the talented Ms. Nira Joshi Pradhan at her art exhibition...",
      fullContent: "It was a truly lovely evening spent with the talented Ms. Nira Joshi Pradhan at her art exhibition at Babar Mahal Revisited, Kathmandu. Her collection of beautiful artworks was absolutely stunning, and I loved soaking in the creativity and energy of the space.",
      category: "Events",
      date: "2023",
      image: Botanical,
      featured: false,
      tags: ["Art Exhibition", "Culture", "Networking"]
    },
    {
      id: 10,
      title: "Inauguration of YALA KOSELI GHAR",
      excerpt: "Congratulations Lalitpur Metropolitan City and Lalitpur Hastakala Sangh for inauguration...",
      fullContent: "Congratulations Lalitpur Metropolitan City and Lalitpur Hastakala Sangh for inauguration of 'YALA KOSELI GHAR' - an appropriate destination for handicrafts suitable for interior design and decoration. Very pleased to be part of the project. Briefing Mayor of the city Mr. Chiribabu Maharjan design concept.",
      category: "Projects",
      date: "2023",
      image: Inauguration,
      featured: false,
      tags: ["Handicrafts", "Cultural", "Government Project"]
    },
    {
      id: 11,
      title: "Knowledge Review of Students at KU School of Architecture & Design",
      excerpt: "As a jury, enjoyed 'Knowledge Review' with students of KU School of Architecture & Design...",
      fullContent: "As a jury, enjoyed 'Knowledge Review' with students of KU School of Architecture & Design, Kathmandu University, Dhulikhel. I always adore my profession 'INTERIOR DESIGN' and love to share my experience and knowledge.",
      category: "Education & Mentoring",
      date: "Dec 11, 2022",
      image: Knowledge,
      featured: false,
      tags: ["Knowledge Review", "Students", "Jury"]
    },
    {
      id: 12,
      title: "SIDS program - meeting Ms. Indranee Rajah, Finance Minister of Singapore",
      excerpt: "I had the honor of meeting Ms. Indranee Rajah, Finance Minister of Singapore...",
      fullContent: "I had the honor of meeting Ms. Indranee Rajah, Finance Minister of Singapore, and was thrilled to share some of my Nepalese handicraft-inspired Interior Design concepts and ideas with her. It was fantastic to get her insights, and appreciation from such a respected leader is truly motivating. Big thanks to SIDS and Mr. Keat Ong for making this connection possible.",
      category: "International",
      date: "2022",
      image: SIDS,
      featured: false,
      tags: ["Singapore", "International", "Handicrafts"]
    },
    {
      id: 13,
      title: "ACOF Membership: Recognition of My Commitment to APSDA as a Board Member (2019-2021 & 2021-2023)",
      excerpt: "A recognition of my commitment and contribution to APSDA as a Board Member for two terms...",
      fullContent: "A recognition of my commitment and contribution to APSDA as a Board Member for two terms (2019-2021 & 2021-2023). This membership acknowledges the dedication and service to advancing interior design standards across the Asia Pacific region.",
      category: "Awards & Recognition",
      date: "2023",
      image: ACOF,
      featured: false,
      tags: ["APSDA", "Board Member", "Recognition"]
    },
    {
      id: 14,
      title: "Asia Pacific Interior Design Symposium 2022",
      excerpt: "It was very nice to be part of the Asia Pacific Interior Design Symposium 2022...",
      fullContent: "It was very nice to be part of the Asia Pacific Interior Design Symposium 2022 'Disruptions to Future Interior Design Practice' as a Panelist. Yes, Creativity and functionality are the souls of the design. Having said that on another side, the design is affected by many other factors such as people's culture, environment, ecology, fashion, technology, rules, regulations, and so on. The new evolution and or changes in these factors will create disruption in the design sector. Amongst such factors, I shared my thoughts on Challenges to our Future Interior Design Practice from the Economy.",
      category: "Conferences",
      date: "2022",
      image: Pacific,
      featured: false,
      tags: ["Symposium", "Panelist", "Future Design"]
    },
    {
      id: 15,
      title: "MTC online Talk: Malaysia & Nepal – Market Opportunities and Challenges",
      excerpt: "Had a wonderful experience to make a presentation on the program 'MTC online Talk...",
      fullContent: "Had a wonderful experience to make a presentation on the program 'MTC online Talk: Malaysia & Nepal – Market Opportunities and Challenges' organized by Malaysia Timber Council. The fruitful interaction with timber and wooden products merchants and manufacturer from Malaysia and Officials of Malaysia Timber Corporation in Q & A session made the program more meaningful in elaborating Nepalese Interior Design Sector. Believe, such program will be helpful in bilateral trade and exchanging ideas between two countries, two societies and stakeholders of the design sector.",
      category: "International",
      date: "2022",
      image: MTC,
      featured: false,
      tags: ["Malaysia", "Timber", "International Trade"]
    }
  ]

  const categories = ["All", "Awards & Recognition", "Events", "Education & Mentoring", "Entrepreneurship", "Projects", "International", "Conferences"]

  // Enhanced filtering with search functionality
  const featuredBlogs = blogPosts.filter(blog => blog.featured)

  const filteredBlogs = blogPosts.filter((blog) => {
    const matchesCategory = selectedCategory === "All" || blog.category === selectedCategory
    const matchesSearch =
      searchTerm === "" ||
      blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.fullContent.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const displayedBlogs = filteredBlogs.filter(blog => !blog.featured).slice(0, visibleBlogs)

  const loadMore = () => {
    setVisibleBlogs((prev) => prev + 6)
  }

  const toggleExpand = (id) => {
    setExpandedPosts(prev => ({
      ...prev,
      [id]: !prev[id]
    }))
  }

  const BlogCard = ({ blog, featured = false }) => {
    const isExpanded = expandedPosts[blog.id]
    
    if (featured) {
      return (
        <article className="group relative bg-white rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-2 border border-neutral-100 hover:border-neutral-200 transition-all duration-300">
          {/* Clean Featured Layout */}
          <div className="lg:flex lg:min-h-[350px]">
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
                {/* Date info */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
                      <span className="text-emerald-700 font-medium text-sm">
                        BP
                      </span>
                    </div>
                    <div>
                      <div className="font-medium text-neutral-800">Bindra Pradhan</div>
                      <div className="text-xs text-neutral-500">Principal Designer</div>
                    </div>
                  </div>
                  <time className="text-xs text-neutral-400">{blog.date}</time>
                </div>

                {/* Clean title and excerpt */}
                <div className="space-y-3">
                  <h3 className="text-xl lg:text-2xl font-bold text-neutral-900 leading-tight group-hover:text-emerald-600 transition-colors duration-300">
                    {blog.title}
                  </h3>
                  <div className="space-y-2">
                    <p className="text-neutral-600 leading-relaxed group-hover:text-neutral-700 transition-colors duration-300">
                      {isExpanded ? blog.fullContent : blog.excerpt}
                    </p>
                    <button
                      onClick={() => toggleExpand(blog.id)}
                      className="text-emerald-600 font-medium hover:text-emerald-700 transition-colors duration-300 flex items-center gap-1 text-sm"
                    >
                      {isExpanded ? 'Read Less' : 'Read More'}
                      <svg
                        className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  </div>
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
          {/* Author info */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-sm text-neutral-500">
              <span className="font-medium text-neutral-700">Bindra Pradhan</span>
            </div>
            <time className="text-xs text-neutral-400">{blog.date}</time>
          </div>

          {/* Clean title */}
          <h3 className="text-lg font-semibold text-neutral-900 mb-3 leading-snug line-clamp-2 group-hover:text-emerald-600 transition-colors duration-300">
            {blog.title}
          </h3>

          {/* Content with Read More toggle */}
          <div className="space-y-2">
            <p className="text-neutral-600 text-sm leading-relaxed group-hover:text-neutral-700 transition-colors duration-300">
              {isExpanded ? blog.fullContent : blog.excerpt}
            </p>
            <button
              onClick={() => toggleExpand(blog.id)}
              className="text-emerald-600 font-medium text-sm hover:text-emerald-700 transition-colors duration-300 flex items-center gap-1"
            >
              {isExpanded ? 'Read Less' : 'Read More'}
              <svg
                className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          {/* Simple tags */}
          <div className="flex gap-1 mt-4">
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
            Professional Journey & Experiences
          </div>

          {/* Main Title with Gradient */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-8 leading-tight">
            Bindra's
            <span className="block text-transparent bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text">
              Chronicles
            </span>
            <span className="block text-3xl md:text-4xl lg:text-5xl font-light text-neutral-300 mt-4">
              Professional Journey & Design Experiences
            </span>
          </h1>

          {/* Enhanced Description */}
          <p className="text-xl lg:text-2xl text-neutral-300 max-w-4xl mx-auto leading-relaxed mb-12">
            Sharing insights from awards, mentoring, projects, and international engagements that shape the world of interior design
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search experiences, events, or categories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-6 py-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              />
              <svg
                className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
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
              Recent Highlights
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-neutral-900 mb-6">
              Featured
              <span className="text-transparent bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text">
                {" "}
                Experiences
              </span>
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
              Recent professional engagements and recognitions
            </p>
          </div>

          <div className="space-y-12">
            {featuredBlogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} featured={true} />
            ))}
          </div>
        </section>
      )}

      {/* Category Filter */}
      <div className="sticky top-0 z-10 border-b border-gray-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category)
                  setVisibleBlogs(6)
                  setSearchTerm("")
                  setExpandedPosts({})
                }}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Enhanced Blog Grid */}
      <section className="py-20 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {displayedBlogs.length > 0 ? (
          <>
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-neutral-900">
                {selectedCategory === 'All' ? 'All Professional Experiences' : selectedCategory}
              </h3>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
              {displayedBlogs.map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
            </div>

            {/* Enhanced Load More Button */}
            {visibleBlogs < filteredBlogs.filter(blog => !blog.featured).length && (
              <div className="text-center mt-20">
                <button
                  onClick={loadMore}
                  className="group relative px-12 py-6 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-2xl font-semibold text-lg hover:shadow-2xl hover:shadow-emerald-200/50 overflow-hidden transition-all duration-300 hover:scale-105"
                >
                  <span className="relative z-10 flex items-center gap-4">
                    Load More Experiences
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
            <h3 className="text-2xl font-bold text-neutral-900 mb-4">No Experiences Found</h3>
            <p className="text-neutral-600 mb-8">Try adjusting your search or browse different categories</p>
            <button
              onClick={() => {
                setSearchTerm("")
                setSelectedCategory("All")
                setVisibleBlogs(6)
                setExpandedPosts({})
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
            Professional Updates
          </div>

          {/* Title */}
          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-8 leading-tight">
            Stay Connected with
            <span className="block text-transparent bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text">
              Professional Journey
            </span>
          </h2>

          {/* Description */}
          <p className="text-xl lg:text-2xl text-neutral-300 mb-12 leading-relaxed max-w-3xl mx-auto">
            Follow my professional journey, upcoming events, design insights, and contributions to the interior design community.
          </p>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center hover:scale-105 transition-transform duration-300 group">
              <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-500/30 transition-colors duration-300">
                <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-emerald-300 transition-colors duration-300">
                Event Updates
              </h3>
              <p className="text-neutral-400 text-sm group-hover:text-neutral-300 transition-colors duration-300">
                Upcoming talks, jury panels, and exhibitions
              </p>
            </div>
            <div className="text-center hover:scale-105 transition-transform duration-300 group">
              <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-500/30 transition-colors duration-300">
                <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-emerald-300 transition-colors duration-300">
                Project Insights
              </h3>
              <p className="text-neutral-400 text-sm group-hover:text-neutral-300 transition-colors duration-300">
                Design concepts and professional projects
              </p>
            </div>
            <div className="text-center hover:scale-105 transition-transform duration-300 group">
              <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-500/30 transition-colors duration-300">
                <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-emerald-300 transition-colors duration-300">
                Community Engagement
              </h3>
              <p className="text-neutral-400 text-sm group-hover:text-neutral-300 transition-colors duration-300">
                Mentoring and industry collaborations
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