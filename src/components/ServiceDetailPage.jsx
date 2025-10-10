import { useState, useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { ArrowRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import services1 from "../assets/services1.jpg";
import services5 from "../assets/services5.jpg";
import services6 from "../assets/services6.jpg";
import services8 from "../assets/services8.jpg";
import services9 from "../assets/services9.jpg";
import services10 from "../assets/services10.jpg";
import services12 from "../assets/services12.jpg";
import services13 from "../assets/services13.jpg";

// Register GSAP plugin
gsap.registerPlugin(ScrollTrigger);

// Data
const services = [
  {
    id: "interior-design",
    title: "INTERIOR DESIGN",
    shortTitle: "Interior Design",
    images: [services5, services6, services9, services8],
    sections: [
      {
        title: "SPACE PLANNING",
        items: ["Furniture layout for optimal use of space."],
      },
      {
        title: "PRELIMINARY DRAWINGS AND VISUALIZATIONS",
        items: [
          "Development of preliminary drawings.",
          "3D visualizations for better client understanding.",
          "Revit models for detailed planning.",
          "Animated design",
        ],
      },
      {
        title: "DETAIL DESIGN",
        items: [
          "Furniture detailing and customization.",
          "Ceiling and flooring design.",
          "Wall treatments and partitions.",
          "Electrical layout and light placement.",
          "Decorative accessories and artwork placement.",
        ],
      },
    ],
  },
  {
    id: "consultancy",
    title: "CONSULTANCY",
    shortTitle: "Consultancy",
    images: [services10, services5, services13, services9],
    sections: [
      {
        title: "COLOR AND MATERIAL CONSULTATION",
        items: [
          "Color palette and material selection.",
          "Lighting effects and ambiance optimization.",
          "Material samples and references.",
        ],
      },
      {
        title: "DOCUMENTATION",
        items: [
          "Preparation of BOQ and specifications.",
          "Material cost estimation and budgeting.",
        ],
      },
      {
        title: "WORK SUPERVISION",
        items: [
          "Quality checks and specification compliance.",
          "Work progress monitoring and certification.",
        ],
      },
    ],
  },
  {
    id: "project-management",
    title: "PROJECT MANAGEMENT",
    shortTitle: "Project Management",
    images: [services1, services8, services12, services10],
    sections: [
      {
        title: "PROJECT MANAGEMENT SERVICES",
        items: [
          "Planning, coordination, and supervision.",
          "Quality and schedule control.",
          "Issue resolution and report preparation.",
        ],
      },
    ],
  },
  {
    id: "turnkey-construction",
    title: "TURNKEY PROJECT CONSTRUCTION UNDERTAKING",
    shortTitle: "Turnkey Construction",
    images: [services1, services9, services10, services5],
    sections: [
      {
        title: "CONSTRUCTION SERVICES",
        items: [
          "Complete interior construction including civil, carpentry, ceiling, and flooring works.",
          "Electrical, furnishing, and decorative installations.",
        ],
      },
    ],
  },
];

export default function ServiceDetailPage({ selectedServiceId }) {
  const [selectedService, setSelectedService] = useState(services[0]);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Refs
  const containerRef = useRef(null);
  const navigationRef = useRef(null);
  const carouselRef = useRef(null);
  const titleRef = useRef(null);
  const sectionsRef = useRef(null);
  const ctaRef = useRef(null);
  const tlRef = useRef(null);
  const navTlRef = useRef(null);

  //  Select Service
  useEffect(() => {
    const service = services.find((s) => s.id === selectedServiceId) || services[0];
    setSelectedService(service);
  }, [selectedServiceId]);

  // ✅ Page animation
  useEffect(() => {
    if (!selectedService) return;

    if (tlRef.current) tlRef.current.kill();
    const tl = gsap.timeline();
    tlRef.current = tl;

    gsap.set([carouselRef.current, titleRef.current, sectionsRef.current, ctaRef.current], {
      opacity: 0,
      y: 30,
    });

    tl.to(carouselRef.current, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" })
      .to(titleRef.current, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, "-=0.3")
      .to(sectionsRef.current, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, "-=0.2")
      .to(ctaRef.current, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, "-=0.3");

    const sectionCards = sectionsRef.current?.querySelectorAll(".section-card");
    if (sectionCards?.length) {
      gsap.fromTo(
        sectionCards,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: "power2.out", delay: 0.6 }
      );
    }
  }, [selectedService]);

  // Service switch animation
  const handleServiceChange = (service) => {
    if (isTransitioning || service.id === selectedService.id) return;
    setIsTransitioning(true);

    const tl = gsap.timeline({
      onComplete: () => {
        setSelectedService(service);
        setIsTransitioning(false);
      },
    });

    tl.to([carouselRef.current, titleRef.current, sectionsRef.current], {
      opacity: 0,
      y: -20,
      duration: 0.4,
      ease: "power2.in",
      stagger: 0.1,
    });
  };

  // Scroll-triggered animation
  useEffect(() => {
    const sectionCards = sectionsRef.current?.querySelectorAll(".section-card") || [];
    sectionCards.forEach((card) => {
      gsap.fromTo(
        card,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, [selectedService]);

  // Cleanup for refs
  useEffect(() => {
    const navTimeline = navTlRef.current;
    return () => {
      tlRef.current?.kill();
      navTimeline?.kill();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen bg-[#f5f3ef]">
      {/* Navigation */}
      <div className="w-full">
        <div
          ref={navigationRef}
          className="flex flex-wrap justify-center gap-3 pt-10"
        >
          {services.map((service) => (
            <button
              key={service.id}
              onClick={() => handleServiceChange(service)}
              disabled={isTransitioning}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 
          ${selectedService.id === service.id
                  ? "bg-green-600 text-white shadow-md scale-105 hover:bg-green-700"
                  : "text-green-700 hover:text-green-800 hover:bg-green-100"
                }`}
            >
              {service.shortTitle}
            </button>
          ))}
        </div>
      </div>

      {/* Swiper Carousel */}
      <div className="container mx-auto px-10 md:px-15 lg:px-20 py-8">
        <div ref={carouselRef} className="overflow-hidden shadow-2xl bg-white rounded-xl">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            className="h-64 sm:h-80 md:h-[32rem]"
          >
            {selectedService.images.map((img, i) => (
              <SwiperSlide key={`slide-${i}`}>
                <img
                  src={img}
                  alt={`${selectedService.shortTitle} ${i + 1}`}
                  className="w-full h-full object-cover"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Title */}
        <div ref={titleRef} className="text-center mt-12 mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-green-800 mb-3">
            {selectedService.title}
          </h1>
          <div className="w-24 h-1 bg-green-600 mx-auto rounded-full"></div>
        </div>

        {/* Sections */}
        <div ref={sectionsRef} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {selectedService.sections.map((section, i) => (
            <div
              key={`section-${i}`}
              className="section-card bg-white border border-green-200 rounded-lg p-6 shadow-md hover:shadow-xl transition-all duration-300"
            >
              <h2 className="text-lg font-semibold text-green-800 mb-3">
                {section.title}
              </h2>
              <ul className="space-y-2">
                {section.items.map((item, j) => (
                  <li key={`item-${j}`} className="flex items-start gap-2 text-green-700">
                    <ArrowRight className="w-4 h-4 flex-shrink-0 mt-1 text-green-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div ref={ctaRef} className="text-center">
          <div className="bg-green-100 border border-green-200 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-green-800 mb-3">
              Ready to Get Started?
            </h3>
            <p className="text-green-600 mb-5">
              Transform your space with our {selectedService.shortTitle.toLowerCase()} services.
            </p>
            <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full shadow-md transition-all duration-300 inline-flex items-center gap-2">
              Get Quote
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
