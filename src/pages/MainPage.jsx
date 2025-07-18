import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import TopButton from "../components/common/Topbutton";
import Hero from "../components/Hero";
import Slider from "../components/Slider";
import AboutUs from "../components/AboutUs";
import Message from "../components/Message";
import BlogPreview from "../components/BlogPreview";
import { useRef, useEffect, useState } from "react";

// Simple hook for intersection observer
function useInView(threshold = 0) {
  const ref = useRef();
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);
  return [ref, inView];
}

const MainPage = () => {
  const [heroRef, heroInView] = useInView();
  const [aboutRef, aboutInView] = useInView();
  const [servicesRef, servicesInView] = useInView();
  const [portfolioRef, portfolioInView] = useInView();
  const [blogRef, blogInView] = useInView();
  const [contactRef, contactInView] = useInView();

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-sage-50 to-cream-50">
      <Navbar />
      <section id="home" ref={heroRef}>
        <div className={heroInView ? "animate-fade-in" : "opacity-0"}>
          <Hero />
        </div>
      </section>
      <section id="about" ref={aboutRef}>
        <div className={aboutInView ? "animate-slide-in-left" : "opacity-0"}>
          <AboutUs />
        </div>
      </section>
      <section id="services" ref={servicesRef}>
        <div
          className={servicesInView ? "animate-slide-in-right" : "opacity-0"}
        >
          <Slider />
        </div>
      </section>
      <section id="portfolio" ref={portfolioRef}>
        <div className={portfolioInView ? "animate-fade-in" : "opacity-0"}>
          <Message />
        </div>
      </section>
      <div ref={blogRef}>
        <div className={blogInView ? "animate-scale-in" : "opacity-0"}>
          <BlogPreview />
        </div>
      </div>
      <section id="contact" ref={contactRef}>
        <div className={contactInView ? "animate-fade-in" : "opacity-0"}>
          <Footer />
        </div>
      </section>
      <TopButton />
    </div>
  );
};

export default MainPage;
