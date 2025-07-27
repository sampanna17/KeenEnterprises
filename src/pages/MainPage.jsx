import TopButton from "../components/common/Topbutton";
import Hero from "../components/Hero";
import Slider from "../components/Slider";
import AboutUs from "../components/AboutUs";
import Principles from "../components/Principles";
import Focus from "../components/focus";
import InteriorService from "../components/InteriorService";
import Sector from "../components/Sector";
import Team from "../components/Team";
import Client from "../components/Client";
import Project from "../components/Project";
import ConsultancyService from "../components/ConsultancyService";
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
  const [principlesRef, principlesInView] = useInView();
  const [focusRef, focusInView] = useInView();
  const [interiorServiceRef, interiorServiceInView] = useInView();
  const [sectorRef, sectorInView] = useInView();
  const [teamRef, teamInView] = useInView();
  const [clientRef, clientInView] = useInView();
  const [projectRef, projectInView] = useInView();
  const [consultancyServiceRef, consultancyServiceInView] = useInView();
  const [servicesRef, servicesInView] = useInView();
  const [portfolioRef, portfolioInView] = useInView();
  const [blogRef, blogInView] = useInView();
  const [contactRef, contactInView] = useInView();

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-sage-50 to-cream-50">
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
      <section id="interior-services" ref={interiorServiceRef}>
        <div
          className={interiorServiceInView ? "animate-fade-in-up" : "opacity-0"}
        >
          <InteriorService />
        </div>
      </section>
      <section id="consultancy-services" ref={consultancyServiceRef}>
        <div
          className={
            consultancyServiceInView ? "animate-slide-in-right" : "opacity-0"
          }
        >
          <ConsultancyService />
        </div>
      </section>
      <section id="sectors" ref={sectorRef}>
        <div className={sectorInView ? "animate-scale-in" : "opacity-0"}>
          <Sector />
        </div>
      </section>
      <section id="team" ref={teamRef}>
        <div className={teamInView ? "animate-fade-in-up" : "opacity-0"}>
          <Team />
        </div>
      </section>
      <section id="client" ref={clientRef}>
        <div className={clientInView ? "animate-slide-in-right" : "opacity-0"}>
          <Client />
        </div>
      </section>
      <section id="projects" ref={projectRef}>
        <div className={projectInView ? "animate-fade-in-up" : "opacity-0"}>
          <Project />
        </div>
      </section>
      {/* <section id="services" ref={servicesRef}>
        <div className={servicesInView ? "animate-slide-in-left" : "opacity-0"}>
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
        <div className={contactInView ? "animate-fade-in" : "opacity-0"}></div>
      </section> */}
      <TopButton />
    </div>
  );
};

export default MainPage;
