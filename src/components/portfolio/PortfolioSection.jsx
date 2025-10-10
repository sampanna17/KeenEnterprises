import { motion as Motion } from "framer-motion";
import { GalleryHorizontalEnd } from "lucide-react";
import CardCarousel from "./CardCarousel";

const PortfolioSection = () => {
  return (
    <Motion.section
      id="portfolio"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="relative bg-gradient-to-b from-white via-gray-50 to-white py-18 pb-5 px-6 md:px-12  overflow-hidden"
    >
      <div className="flex flex-col items-center text-center max-w-6xl mx-auto">

        {/* Top Badge */}
        <Motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex items-center gap-3 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium mb-2 shadow-sm"
        >
          <GalleryHorizontalEnd className="w-5 h-5" />
          Interior Design Showcase
        </Motion.div>

        {/* Main Heading */}
        <Motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-[2.5rem] md:text-[4rem] font-semibold leading-tight text-[#6B7F59]"
        >
          Explore Our Design Gallery
        </Motion.h2>

        {/* Subheading */}
        <Motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-gray-500 text-lg"
        >
          Discover how we blend elegance, function, and eMotion in every space we craft.
        </Motion.p>
      </div>

      {/* Carousel */}
      <CardCarousel />
    </Motion.section>
  );
};

export default PortfolioSection;
