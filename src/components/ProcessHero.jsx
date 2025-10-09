import { motion as Motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "../utils/helpers";
import { useSmoothScroll } from "../hooks/useAnimations";
import { ArrowDown } from "lucide-react";
import homepage from "../assets/hero/homepage.png";

const ProcessHero = () => {
  const scrollToSection = useSmoothScroll();

  return (
    <section
      id="portfolio-hero"
      className="relative min-h-screen flex flex-col md:flex-row items-center gap-16 justify-center overflow-hidden bg-gradient-to-br from-[#e6f2ed] via-[#f5f5f5] to-[#ffffff] px-6 py-10"
    >
      {/* Decorative Shape / Blob */}
      <div className="absolute -top-20 -left-20 w-[500px] h-[500px] bg-[#00A86B]/10 rounded-full filter blur-3xl opacity-70"></div>
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-[#00A86B]/20 rounded-full filter blur-2xl opacity-70"></div>
      <div className="absolute bottom-100 left-190 w-[500px] h-[300px] bg-[#00A86B]/20 rounded-full filter blur-2xl opacity-70"></div>
      {/* Left Side*/}
      <Motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="z-10 max-w-3xl text-left "
      >
        <Motion.h2
          variants={fadeInUp}
          className="text-sm uppercase tracking-widest text-[#15803d] mb-3"
        >
          Our Design Steps
        </Motion.h2>

        <Motion.h1
          variants={fadeInUp}
          className="text-xl md:text-5xl lg:text-6xl font-serif font-normal mb-5 leading-snug bg-[#6B7F59] text-transparent bg-clip-text"
        >
          Start to Finish,
          <br /> Our Design Process.
        </Motion.h1>

        <Motion.p
          variants={fadeInUp}
          className="text-md md:text-lg text-[#2f2f2f] mb-8 max-w-xl text-justify"
        >
          From initial discovery to final execution, we craft each space with
          intention. Discover how we turn your vision into stunning reality
          one thoughtful step at a time.
        </Motion.p>

        {/* CTA Button */}
        <Motion.button
          onClick={() => scrollToSection("process-steps")}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-[#15803d] hover:bg-[#166534] rounded-full shadow-lg transition-all duration-300"
        >
          View Our Steps
        </Motion.button>

        {/* Mini Testimonial */}
        <Motion.p
          variants={fadeInUp}
          className="text-sm italic text-gray-500 mt-5"
        >
          “Every project is a story. We just help you tell it with space.”
        </Motion.p>
      </Motion.div>

      {/* Right Side */}
      <Motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.5 }}
        className="w-[700px] h-auto  md:w-[50] object-cover z-10"
      >
        <img
          src={homepage}
          alt="Portfolio"
          className="w-full h-full object-fill"
        />
      </Motion.div>
    </section>
  );
};

export default ProcessHero;
