import { useState, useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { gsap } from "gsap";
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

export default function ServiceDetailPage({ selectedServiceId, onBack }) {
  const [selectedService, setSelectedService] = useState(() =>
    services.find((s) => s.id === selectedServiceId) || services[0]
  );
  const [isTransitioning, setIsTransitioning] = useState(false);

  const containerRef = useRef(null);
  const carouselRef = useRef(null);
  const titleRef = useRef(null);
  const sectionsRef = useRef(null);
  const ctaRef = useRef(null);

  // Animate page on mount or when service changes
  useEffect(() => {
    animatePageIn();
  }, [selectedService]);

  const animatePageIn = () => {
    const tl = gsap.timeline();

    gsap.set([carouselRef.current, titleRef.current, sectionsRef.current, ctaRef.current], {
      opacity: 0,
      y: 30,
    });

    tl.to(carouselRef.current, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" })
      .to(titleRef.current, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, "-=0.2")
      .to(sectionsRef.current, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, "-=0.2")
      .to(ctaRef.current, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, "-=0.2");

    const sectionCards = sectionsRef.current?.querySelectorAll(".section-card");
    if (sectionCards?.length) {
      gsap.fromTo(
        sectionCards,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power2.out", delay: 0.4 }
      );
    }
  };

  const handleServiceChange = (service) => {
    if (isTransitioning || service.id === selectedService.id) return;
    setIsTransitioning(true);

    gsap.to([carouselRef.current, titleRef.current, sectionsRef.current, ctaRef.current], {
      opacity: 0,
      y: -30,
      duration: 0.4,
      ease: "power2.in",
      stagger: 0.05,
      onComplete: () => {
        setSelectedService(service);
        setIsTransitioning(false);
      },
    });
  };

  const handleBackClick = () => {
    gsap.to(containerRef.current, {
      opacity: 0,
      y: 20,
      duration: 0.4,
      ease: "power2.inOut",
      onComplete: onBack,
    });
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-[#f5f3ef]">
      {/* Back Button */}
      <div className="container mx-auto px-6 pt-8">
        <button
          onClick={handleBackClick}
          className="flex items-center gap-2 text-[#318167] hover:text-[#2a6f58] font-medium transition-all duration-200 group mb-6"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          Back to Services
        </button>
      </div>

      {/* Navigation */}
      <div className="flex flex-wrap justify-center gap-3 px-6 mb-8">
        {services.map((service) => (
          <button
            key={service.id}
            onClick={() => handleServiceChange(service)}
            disabled={isTransitioning}
            className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 
              ${selectedService.id === service.id
                ? "bg-[#318167] text-white shadow-md scale-105 hover:bg-[#2a6f58]"
                : "text-[#318167] hover:text-[#2a6f58] hover:bg-[#318167]/10"
              } ${isTransitioning ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            {service.shortTitle}
          </button>
        ))}
      </div>

      {/* Swiper Carousel */}
      <div className="container mx-auto px-6 py-8">
        <div ref={carouselRef} className="overflow-hidden shadow-2xl bg-white rounded-xl">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            className="h-64 sm:h-80 md:h-[32rem]"
          >
            {selectedService.images.map((img, i) => (
              <SwiperSlide key={i}>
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
          <h1 className="text-3xl md:text-4xl font-bold text-[#318167] mb-3">
            {selectedService.title}
          </h1>
          <div className="w-24 h-1 bg-[#318167] mx-auto rounded-full"></div>
        </div>

        {/* Sections */}
        <div ref={sectionsRef} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {selectedService.sections.map((section, i) => (
            <div
              key={i}
              className="section-card bg-white border border-[#318167]/20 rounded-lg p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:border-[#318167]/40"
            >
              <h2 className="text-lg font-semibold text-[#318167] mb-3">{section.title}</h2>
              <ul className="space-y-2">
                {section.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-2 text-[#318167]">
                    <ArrowRight className="w-4 h-4 flex-shrink-0 mt-1 text-[#318167]" />
                    <span className="text-[#2d2d2d]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
