"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
// import ellipse4 from "../assets/shape.png";
import ellipse4 from "../assets/shape2.png";
// import ellipse4 from "../assets/Ellipse 4.png"
import interiorDesignImg from "../assets/services1.jpg";
import consultancyImg from "../assets/services2.png";
import projectMgmtImg from "../assets/services3.jpg";
import Footer from "../components/common/Footer";
import Navbar from "../components/common/Navbar";

gsap.registerPlugin(ScrollTrigger);

export default function JobListing() {
  const cardsRef = useRef([]);
  const titleRef = useRef(null);
  const leftTextRef = useRef([]);
  const ellipseRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(
      ellipseRef.current,
      { scale: 0, rotation: -180, opacity: 0 },
      {
        scale: 1,
        rotation: 0,
        opacity: 1,
        duration: 1.5,
        ease: "back.out(1.7)",
      }
    )
      .fromTo(
        leftTextRef.current,
        { x: -200, opacity: 0, rotationY: 90 },
        {
          x: 0,
          opacity: 1,
          rotationY: 0,
          duration: 1.2,
          stagger: 0.2,
          ease: "power3.out",
        },
        "-=1"
      )
      .fromTo(
        titleRef.current,
        { y: -100, opacity: 0, scale: 0.8 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "elastic.out(1, 0.5)",
        },
        "-=0.5"
      );

    gsap.to(ellipseRef.current, {
      y: "+=20",
      duration: 3,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });

    gsap.to(leftTextRef.current, {
      textShadow:
        "0 0 20px rgba(255,255,255,0.8), 0 0 40px rgba(255,255,255,0.6)",
      duration: 2,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });

    cardsRef.current.forEach((el, index) => {
      if (!el) return;

      gsap.fromTo(
        el,
        { opacity: 0, y: 100, rotationX: 45, scale: 0.8 },
        {
          opacity: 1,
          y: 0,
          rotationX: 0,
          scale: 1,
          duration: 1.2,
          delay: index * 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      const cardImage = el.querySelector(".card-image");
      const cardContent = el.querySelector(".card-content");
      const applyButton = el.querySelector(".apply-button");

      el.addEventListener("mouseenter", () => {
        gsap.to(el, { scale: 1.05, y: -10, duration: 0.4, ease: "power2.out" });
        gsap.to(cardImage, { scale: 1.1, duration: 0.6, ease: "power2.out" });
        gsap.to(cardContent, { y: -5, duration: 0.3, ease: "power2.out" });
        gsap.to(applyButton, {
          scale: 1.1,
          boxShadow: "0 10px 25px rgba(34, 197, 94, 0.4)",
          duration: 0.3,
          ease: "power2.out",
        });
      });

      el.addEventListener("mouseleave", () => {
        gsap.to(el, { scale: 1, y: 0, duration: 0.4, ease: "power2.out" });
        gsap.to(cardImage, { scale: 1, duration: 0.6, ease: "power2.out" });
        gsap.to(cardContent, { y: 0, duration: 0.3, ease: "power2.out" });
        gsap.to(applyButton, {
          scale: 1,
          boxShadow: "0 4px 15px rgba(34, 197, 94, 0.2)",
          duration: 0.3,
          ease: "power2.out",
        });
      });

      applyButton?.addEventListener("click", (e) => {
        e.preventDefault();

        gsap.to(applyButton, {
          scale: 0.95,
          duration: 0.1,
          ease: "power2.out",
          onComplete: () => {
            gsap.to(applyButton, {
              scale: 1.1,
              duration: 0.2,
              ease: "back.out(1.7)",
            });
          },
        });

        const ripple = document.createElement("div");
        ripple.className = "ripple-effect";
        applyButton.appendChild(ripple);

        gsap.fromTo(
          ripple,
          { scale: 0, opacity: 1 },
          {
            scale: 4,
            opacity: 0,
            duration: 0.6,
            ease: "power2.out",
            onComplete: () => ripple.remove(),
          }
        );
      });
    });

    gsap.to(ellipseRef.current, {
      yPercent: -50,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  }, []);

  const jobListings = [
    {
      category: "Supervisor",
      title: "Site Supervisor",
      description:
        "Oversees on-site implementation to ensure the design is executed properly.",
      location: "Sanepa, Lalitpur",
      type: "Full Time",
      image: interiorDesignImg,
    },
    {
      category: "Visual Artist",
      title: "3D Visualizer / Renderer",
      description:
        "Translates concepts into 3D models or renders for client approval.",
      location: "Sanepa, Lalitpur",
      type: "Full Time",
      image: consultancyImg,
    },
    {
      category: "Client Manager",
      title: "Client Relationship Manager",
      description: "Manages client communication, feedback, and satisfaction.",
      location: "Sanepa, Lalitpur",
      type: "Full Time",
      image: projectMgmtImg,
    },
  ];

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-300 relative overflow-hidden"
    >
      <Navbar />

      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-green-50/20 to-transparent"></div>

      <img
        ref={ellipseRef}
        src={ellipse4}
        alt="Green Ellipse"
        className="absolute left-0 top-[26%] -translate-y-1/2 -translate-x-1/4 w-[1000px] h-[650px] object-contain z-0 drop-shadow-2xl"
      />

      <div className="absolute left-15 top-[26%] transform -translate-y-1/2 z-10">
        <div className="text-white font-bold text-8xl leading-tight">
          {["Learn.", "Plan.", "Design."].map((text, index) => (
            <div
              key={index}
              ref={(el) => (leftTextRef.current[index] = el)}
              className="drop-shadow-2xl hover:scale-105 transition-transform duration-300 cursor-default"
              style={{
                background: "linear-gradient(45deg, #ffffff, #f0f9ff)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {text}
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-20 pt-25 pb-16">
        <div className="text-center mb-16 overflow-hidden">
          <h1
            ref={titleRef}
            className="text-6xl font-bold drop-shadow-lg animate-fade-in-up"
          >
            Join{" "}
            <span className="relative inline-block text-green-700">
              Our Team
            </span>
          </h1>
        </div>

        <div className="max-w-2xl ml-auto mr-14 space-y-8">
          {jobListings.map((job, index) => (
            <div
              key={index}
              ref={(el) => (cardsRef.current[index] = el)}
              className="relative h-[240px] rounded-2xl overflow-hidden shadow-2xl cursor-pointer transform-gpu"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              <img
                src={job.image}
                alt={job.title}
                className="card-image w-full h-full object-cover transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-transparent"></div>

              <div className="card-content absolute inset-0 p-6 flex flex-col justify-between text-white z-10">
                <div className="backdrop-blur-md bg-white/10 rounded-xl p-4 border border-white/20">
                  <div className="text-sm font-medium opacity-90 text-green-300 uppercase tracking-wider">
                    {job.category}
                  </div>
                  <h3 className="text-2xl font-bold mb-2 drop-shadow-lg">
                    {job.title}
                  </h3>
                  <p className="text-sm opacity-90 drop-shadow leading-relaxed">
                    {job.description}
                  </p>
                </div>
                <div className="flex items-center justify-between text-sm mt-4">
                  <div className="flex space-x-6 opacity-90">
                    <div className="flex items-center backdrop-blur-sm bg-white/10 px-3 py-1 rounded-full">
                      📍 {job.location}
                    </div>
                    <div className="flex items-center backdrop-blur-sm bg-white/10 px-3 py-1 rounded-full">
                      🕐 {job.type}
                    </div>
                  </div>

                  <button className="apply-button relative bg-gradient-to-r from-green-700 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 shadow-lg overflow-hidden">
                    <span className="relative z-10">Apply Now →</span>
                    <div className="absolute inset-0 bg-white/20 transform scale-x-0 origin-left transition-transform duration-300 hover:scale-x-100"></div>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />

      <style jsx>{`
        .ripple-effect {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 10px;
          height: 10px;
          background: rgba(255, 255, 255, 0.6);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
        }
      `}</style>
    </div>
  );
}
