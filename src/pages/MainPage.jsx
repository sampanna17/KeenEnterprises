import Hero from "../components/home/Hero";
import Principles from "../components/home/Principles";
import Focus from "../components/home/focus";
import Sector from "../components/home/Sector";
import { useRef, useEffect, useState } from "react";
import Bindra from "../components/about/bindra";
import HeroSection from "../components/home/HeroSection";

// hook for intersection observer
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
  const [heroSectionRef, heroSectionInView] = useInView();
  const [aboutRef, aboutInView] = useInView();
  const [principlesRef, principlesInView] = useInView();
  const [focusRef, focusInView] = useInView();
  const [sectorRef, sectorInView] = useInView();

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-sage-50 to-cream-50">
      <section id="about" ref={heroSectionRef}>
        <div className={heroSectionInView ? "animate-fade-in" : "opacity-0"}>
          <HeroSection />
        </div>
      </section>
      <section id="about" ref={aboutRef}>
        <div className={aboutInView ? "animate-fade-in" : "opacity-0"}>
          <Bindra />
        </div>
      </section>
      
      <section id="home" ref={heroRef}>
        <div className={heroInView ? "animate-fade-in" : "opacity-0"}>
          <Hero />
        </div>
      </section>

      <section id="principles" ref={principlesRef}>
        <div className={principlesInView ? "animate-fade-in-up" : "opacity-0"}>
          <Principles />
        </div>
      </section>
      <section id="focus" ref={focusRef}>
        <div className={focusInView ? "animate-slide-in-left" : "opacity-0"}>
          <Focus />
        </div>
      </section>

      <section id="sectors" ref={sectorRef}>
        <div className={sectorInView ? "animate-scale-in" : "opacity-0"}>
          <Sector />
        </div>
      </section>

    </div>
  );
};

export default MainPage;
