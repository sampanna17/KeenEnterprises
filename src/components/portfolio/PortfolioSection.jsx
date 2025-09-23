import { motion } from "framer-motion";
import { ArrowDown, GalleryHorizontalEnd } from "lucide-react";
import CardCarousel from "./CardCarousel";
import {Link} from 'react-router-dom'

const PortfolioSection = () => {
  return (
    <motion.section
      id="portfolio"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="relative bg-gradient-to-b from-white via-gray-50 to-white py-12 pb-5 px-6 md:px-12 mt-15 overflow-hidden"
    >
      <div className="flex flex-col items-center text-center max-w-6xl mx-auto">

        {/* Top Badge */}
        <motion.div

          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex items-center gap-3 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium mb-2 shadow-sm"
        >
          <GalleryHorizontalEnd className="w-5 h-5" />
          Interior Design Showcase
        </motion.div>

        {/* Main Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-[2.5rem] md:text-[4rem] font-semibold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-900 to-lime-600"
        >
          Explore Our Design Gallery
        </motion.h2>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-gray-500 text-lg"
        >
          Discover how we blend elegance, function, and emotion in every space we craft.
        </motion.p>
      </div>

      {/* Carousel */}
      <CardCarousel />

      <div className="flex justify-center">
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-black hover:text-green-600 border border-gray-300 hover:border-green-600 transition-all duration-300 font-semibold py-3 px-8 rounded-xl text-lg bg-white"
          >
            Learn More
            <ArrowDown className="transform -rotate-90" size={20} />
          </Link>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default PortfolioSection;
