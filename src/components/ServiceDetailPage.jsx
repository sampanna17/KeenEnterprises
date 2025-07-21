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
import services7 from "../assets/services7.jpg";
import services8 from "../assets/services8.jpg";
import services9 from "../assets/services9.jpg";
import services10 from "../assets/services10.jpg";
import services11 from "../assets/services11.jpg";
import services12 from "../assets/services12.jpg";
import services13 from "../assets/services13.jpg";
// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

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
          "Ceiling design, including patterns and treatments.",
          "Flooring patterns and material selection.",
          "Wall and window treatments.",
          "Partition designs for functional and aesthetic divisions.",
          "Electrical layout and strategic light placement.",
          "Placement of equipment, accessories, and decorative items.",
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
          "Color combination and palette selection.",
          "Lighting effects for ambiance and functionality.",
          "Material references and recommendations.",
          "Sample selection and approval.",
        ],
      },
      {
        title: "DOCUMENTATION",
        items: [
          "Preparation of BOQ (Bill of Quantities).",
          "Specification of materials and finishes.",
          "Cost estimation to align with the budget.",
        ],
      },
      {
        title: "WORK SUPERVISION",
        items: [
          "Provide detailed explanations to contractors or the workforce.",
          "Ensure design compliance by checking work against: Quality, Specifications, Quantities, Timeline",
          "Prepare and monitor the work schedule",
          "Recommend modifications if required by site conditions",
          "Provide periodic progress reports to the employer",
          "Verify and certify completed work",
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
          "Work planning",
          "Work administration",
          "Coordination with project-associated parties (Designer/Consultant, Supplier, Contractor, workforce)",
          "Work Supervision - verification and certification",
          "Problem Solving - Recommended modification if site/situation requires",
          "Work reports",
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
          "Undertake all interior construction work, including:",
          "Carpentry and woodwork for furniture.",
          "Civil works.",
          "Ceiling installations, including false ceilings.",
          "Electrical work.",
          "Flooring installations (tiles, carpets, parquet, etc.).",
          "Partitions and paneling.",
          "Furnishings such as blinds, curtains, and wallpapers.",
          "Painting and polishing.",
          "Decorative enhancements (e.g., pictures, paintings, statues)",
        ],
      },
    ],
  },
];

export default function ServiceDetailPage({ selectedServiceId }) {
  const [selectedService, setSelectedService] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Refs for animation targets
  const containerRef = useRef(null);
  const navigationRef = useRef(null);
  const carouselRef = useRef(null);
  const titleRef = useRef(null);
  const sectionsRef = useRef(null);
  const ctaRef = useRef(null);
  const loadingRef = useRef(null);

  // Animation timeline refs
  const tlRef = useRef(null);
  const navTlRef = useRef(null);

  useEffect(() => {
    if (selectedServiceId) {
      const service = services.find((s) => s.id === selectedServiceId);
      setSelectedService(service || services[0]);
    } else {
      setSelectedService(services[0]);
    }
  }, [selectedServiceId]);

  // Initial page load animation
  useEffect(() => {
    if (selectedService && containerRef.current) {
      // Kill any existing animations
      if (tlRef.current) tlRef.current.kill();

      tlRef.current = gsap.timeline();

      // Set initial states (excluding navigation)
      gsap.set(
        [
          carouselRef.current,
          titleRef.current,
          sectionsRef.current,
          ctaRef.current,
        ],
        {
          opacity: 0,
          y: 30,
        }
      );

      // Animate elements in sequence (excluding navigation)
      tlRef.current
        .to(carouselRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
        })
        .to(
          titleRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
          },
          "-=0.3"
        )
        .to(
          sectionsRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
          },
          "-=0.2"
        )
        .to(
          ctaRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
          },
          "-=0.3"
        );

      // Keep navigation buttons visible and static
      gsap.set(navigationRef.current, { opacity: 1, y: 0 });

      // Animate section cards with stagger
      const sectionCards =
        sectionsRef.current?.querySelectorAll(".section-card");
      if (sectionCards) {
        gsap.fromTo(
          sectionCards,
          { y: 50, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: "power2.out",
            delay: 0.8,
          }
        );
      }
    }
  }, [selectedService]);

  // Service change animation
  const handleServiceChange = (service) => {
    if (service.id === selectedService?.id || isTransitioning) return;

    setIsTransitioning(true);

    // Animate out current content (excluding navigation)
    const exitTl = gsap.timeline({
      onComplete: () => {
        setSelectedService(service);
        setIsTransitioning(false);
      },
    });

    exitTl.to([carouselRef.current, titleRef.current, sectionsRef.current], {
      opacity: 0,
      y: -20,
      duration: 0.4,
      ease: "power2.in",
      stagger: 0.1,
    });
  };

  // Hover animations for interactive elements
  useEffect(() => {
    const navButtons = navigationRef.current?.querySelectorAll("button");
    const sectionCards = sectionsRef.current?.querySelectorAll(".section-card");
    const ctaButton = ctaRef.current?.querySelector("button");

    // Navigation button hover effects
    navButtons?.forEach((button) => {
      const handleMouseEnter = () => {
        gsap.to(button, {
          scale: 1.05,
          duration: 0.3,
          ease: "power2.out",
        });
      };

      const handleMouseLeave = () => {
        gsap.to(button, {
          scale: 1,
          duration: 0.3,
          ease: "power2.out",
        });
      };

      button.addEventListener("mouseenter", handleMouseEnter);
      button.addEventListener("mouseleave", handleMouseLeave);
    });

    // Section card hover effects
    sectionCards?.forEach((card) => {
      const handleMouseEnter = () => {
        gsap.to(card, {
          y: -5,
          scale: 1.02,
          duration: 0.3,
          ease: "power2.out",
        });
      };

      const handleMouseLeave = () => {
        gsap.to(card, {
          y: 0,
          scale: 1,
          duration: 0.3,
          ease: "power2.out",
        });
      };

      card.addEventListener("mouseenter", handleMouseEnter);
      card.addEventListener("mouseleave", handleMouseLeave);
    });

    // CTA button hover effect
    if (ctaButton) {
      const handleMouseEnter = () => {
        gsap.to(ctaButton, {
          scale: 1.05,
          duration: 0.3,
          ease: "back.out(1.7)",
        });
      };

      const handleMouseLeave = () => {
        gsap.to(ctaButton, {
          scale: 1,
          duration: 0.3,
          ease: "power2.out",
        });
      };

      ctaButton.addEventListener("mouseenter", handleMouseEnter);
      ctaButton.addEventListener("mouseleave", handleMouseLeave);
    }

    // Cleanup function
    return () => {
      navButtons?.forEach((button) => {
        button.removeEventListener("mouseenter", () => {});
        button.removeEventListener("mouseleave", () => {});
      });
      sectionCards?.forEach((card) => {
        card.removeEventListener("mouseenter", () => {});
        card.removeEventListener("mouseleave", () => {});
      });
      if (ctaButton) {
        ctaButton.removeEventListener("mouseenter", () => {});
        ctaButton.removeEventListener("mouseleave", () => {});
      }
    };
  }, [selectedService]);

  // Scroll-triggered animations
  useEffect(() => {
    if (sectionsRef.current && ctaRef.current) {
      // Animate sections on scroll
      const sectionCards =
        sectionsRef.current.querySelectorAll(".section-card");
      sectionCards.forEach((card, index) => {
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
              end: "bottom 15%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      // Animate CTA on scroll
      gsap.fromTo(
        ctaRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ctaRef.current,
            start: "top 90%",
            end: "bottom 10%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [selectedService]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (tlRef.current) tlRef.current.kill();
      if (navTlRef.current) navTlRef.current.kill();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  if (!selectedService) {
    return (
      <div
        ref={loadingRef}
        className="min-h-screen bg-green-50 flex items-center justify-center"
      >
        <div className="text-green-600 text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="min-h-screen bg-green-50">
      {/* Top Navigation */}
      <div className="mt-20 pl-25">
        <div
          ref={navigationRef}
          className="flex items-center gap-3 flex-wrap pt-10"
        >
          {services.map((service) => (
            <button
              key={service.id}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                selectedService.id === service.id
                  ? "bg-green-600 text-white shadow-md transform scale-105 hover:bg-green-700"
                  : "text-green-700 hover:text-green-800 hover:bg-green-100 hover:shadow"
              }`}
              onClick={() => handleServiceChange(service)}
              disabled={isTransitioning}
            >
              {service.shortTitle}
            </button>
          ))}
        </div>
      </div>

      {/* Carousel */}
      <div className="container mx-auto px-4 py-8">
        <div className="mb-12">
          <div
            ref={carouselRef}
            className="overflow-hidden shadow-2xl bg-white rounded-lg"
          >
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={0}
              slidesPerView={1}
              navigation
              pagination={{
                clickable: true,
                bulletClass: "swiper-pagination-bullet !bg-green-600",
                bulletActiveClass:
                  "swiper-pagination-bullet-active !bg-green-600",
              }}
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              className="h-96 md:h-[32rem]"
              key={selectedService.id}
            >
              {selectedService.images.map((image, index) => (
                <SwiperSlide key={index}>
                  <div
                    className="w-full h-full bg-center bg-no-repeat bg-cover relative"
                    style={{
                      backgroundImage: `url(${image})`,
                      backgroundSize: "fit",
                      backgroundPosition: "center",
                      backgroundRepeat: "no-repeat",
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-green-900/40 to-transparent"></div>
                    <div className="absolute bottom-8 left-8 text-white">
                      <span className="inline-block bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium mb-2 hover:bg-green-700 transition-colors">
                        {selectedService.shortTitle}
                      </span>
                      <h2 className="text-2xl md:text-3xl font-bold">
                        Professional {selectedService.shortTitle} Services
                      </h2>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

        {/* Service Content */}
        <div className="w-full">
          <div ref={titleRef} className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">
              {selectedService.title}
            </h1>
            <div className="w-24 h-1 bg-green-600 mx-auto rounded-full"></div>
            <p className="text-green-600 mt-4 text-lg max-w-2xl mx-auto">
              Comprehensive {selectedService.shortTitle.toLowerCase()} solutions
              tailored to your needs
            </p>
          </div>

          <div ref={sectionsRef}>
            {selectedService.id === "interior-design" ||
            selectedService.id === "consultancy" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                {selectedService.sections.map((section, sectionIndex) => (
                  <div
                    key={sectionIndex}
                    className="section-card border border-green-200 bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:border-green-300 rounded-lg p-6"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                      <h2 className="text-lg font-semibold text-green-800">
                        {section.title}
                      </h2>
                    </div>
                    <div className="space-y-3">
                      {section.items.map((item, itemIndex) => (
                        <div key={itemIndex} className="flex items-start gap-3">
                          <ArrowRight className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-green-700 text-sm leading-relaxed">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="section-card border border-green-200 bg-white shadow-lg hover:shadow-xl transition-all duration-300 rounded-lg overflow-hidden">
                  <div
                    className="w-full h-full min-h-[300px] bg-cover bg-center relative"
                    style={{
                      backgroundImage: `url(${selectedService.images[0]})`,
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-green-900/30 to-transparent"></div>
                    <div className="absolute bottom-6 left-6">
                      <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium hover:bg-green-700 transition-colors">
                        {selectedService.shortTitle}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                <div className="space-y-8">
                  {selectedService.sections.map((section, sectionIndex) => (
                    <div
                      key={sectionIndex}
                      className="section-card border border-green-200 bg-white shadow-lg hover:shadow-xl transition-all duration-300 rounded-lg p-6 h-full"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                        <h2 className="text-xl font-semibold text-green-800">
                          {section.title}
                        </h2>
                      </div>
                      <div className="space-y-3">
                        {section.items.map((item, itemIndex) => (
                          <div
                            key={itemIndex}
                            className="flex items-start gap-3"
                          >
                            <ArrowRight className="w-4 h-4 text-green-600 mt-1 flex-shrink-0" />
                            <span className="text-green-700 leading-relaxed">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="section-card border border-green-200 bg-white shadow-lg hover:shadow-xl transition-all duration-300 rounded-lg overflow-hidden">
                  <div
                    className="w-full h-full min-h-[400px] bg-cover bg-center relative"
                    style={{
                      backgroundImage: `url(${
                        selectedService.images[1] || selectedService.images[0]
                      })`,
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-green-900/30 to-transparent"></div>
                    <div className="absolute bottom-6 left-6">
                      <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium mb-2 inline-block hover:bg-green-700 transition-colors">
                        {selectedService.shortTitle}
                      </span>
                      <h3 className="text-white text-xl font-semibold">
                        Professional {selectedService.shortTitle}
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* CTA */}
          <div ref={ctaRef} className="mt-16 text-center">
            <div className="bg-green-100 rounded-2xl p-8 border border-green-200">
              <h3 className="text-2xl font-bold text-green-800 mb-4">
                Ready to Get Started?
              </h3>
              <p className="text-green-600 mb-6 max-w-2xl mx-auto">
                Transform your space with our professional{" "}
                {selectedService.shortTitle.toLowerCase()} services. Contact us
                today for a consultation.
              </p>
              <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 inline-flex items-center gap-2 font-medium">
                Get Quote
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
