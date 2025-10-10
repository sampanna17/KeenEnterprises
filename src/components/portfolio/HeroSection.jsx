import { motion as Motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "../../utils/helpers";
import { useSmoothScroll } from "../../hooks/useAnimations";
import { ArrowDown } from "lucide-react";
import portfolio from "../../assets/hero/portfolio.png";

const HeroSection = () => {
  const scrollToSection = useSmoothScroll();

  // Consistent image animation
  const imageAnimation = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "linear",
      }
    }
  };

  // Smooth floating animation for arrow
  const floatAnimation = {
    float: {
      y: [0, -15, 0],
      transition: {
        duration: 2,
        ease: "easeInOut",
        repeat: Infinity,
      }
    }
  };

  return (
    <section
      id="portfolio-hero"
      className="relative p-8 h-[calc(100vh-60px)] sm:min-h-[calc(100vh-70px)] md:min-h-[calc(100vh-80px)] lg:h-[calc(100vh-90px)] flex flex-col md:flex-row items-center gap-16 justify-center overflow-hidden bg-[#F1F1F1] "
    >
      {/* Text Content */}
      <Motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="z-10 max-w-3xl text-left"
      >
        <Motion.h2
          variants={fadeInUp}
          className="text-sm uppercase tracking-widest text-[#6B7F59] mb-3"
        >
          Portfolio Highlights
        </Motion.h2>

        <Motion.h1
          variants={fadeInUp}
          className="text-2xl md:text-5xl lg:text-6xl font-bold mb-5 leading-snug text-[#6B7F59] "
        >
          Elevating Interiors,
          <br /> One Space at a Time.
        </Motion.h1>

        <Motion.p
          variants={fadeInUp}
          className="text-md md:text-lg lg:text-lg text-black mb-8 max-w-xl"
        >
          Explore our curated interior designs that merge functionality with artistic expression each crafted with deep attention to detail, light, and space.
        </Motion.p>

        {/* CTA Button */}
        <Motion.button
          onClick={() => scrollToSection("projects")}
          variants={fadeInUp}
          whileHover={{
            scale: 1.05,
            transition: { duration: 0.2, ease: "easeOut" }
          }}
          whileTap={{
            scale: 0.95,
            transition: { duration: 0.1, ease: "easeOut" }
          }}
          className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-[#6B7F59] hover:bg-[#78896A] rounded-full shadow-lg transition-all duration-100"
        >
          Browse Full Portfolio
        </Motion.button>

        {/* Mini Testimonial */}
        <Motion.p
          variants={fadeInUp}
          className="text-sm italic text-gray-500 mt-5"
        >
          "Every project is a story. We just help you tell it with space."
        </Motion.p>
      </Motion.div>

      {/* Right Side Visual */}
      <Motion.div
        variants={imageAnimation}
        initial="hidden"
        animate="visible"
        className="w-[400px] md:w-[500px] lg:w-[600px] h-auto object-cover z-10 relative"
      >
        <img src={portfolio} alt="Portfolio" className="w-full h-full object-fill" />

        <Motion.div
          className="absolute bottom-5 left-1/2 transform -translate-x-1/2 z-10 cursor-pointer"
          variants={floatAnimation}
          initial="float"
          animate="float"
          onClick={() => scrollToSection("portfolio")}
        >
          <ArrowDown size={28} className="text-[#15803d]" />
        </Motion.div>
      </Motion.div>
    </section>
  );
};

export default HeroSection;