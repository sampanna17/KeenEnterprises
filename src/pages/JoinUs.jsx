"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import ellipse4 from "../assets/shape2.png";
import interiorDesignImg from "../assets/services1.jpg";
import consultancyImg from "../assets/services2.png";
import projectMgmtImg from "../assets/services3.jpg";
import Team from "../components/Team";

gsap.registerPlugin(ScrollTrigger);

export default function JobListing() {
  const containerRef = useRef(null);
  const ellipseRef = useRef(null);
  const titleRef = useRef(null);
  const leftTextRefs = useRef([]);

  useEffect(() => {
    // Only run animations on desktop
    if (window.innerWidth >= 768) {
      // Intro animation timeline
      const introTl = gsap.timeline();
      introTl
        .fromTo(
          ellipseRef.current,
          { scale: 0, rotation: -180, opacity: 0 },
          {
            scale: 1,
            rotation: 0,
            opacity: 1,
            duration: 0.5, // faster
            ease: "back.out(0.5)",
          }
        )
        .fromTo(
          leftTextRefs.current,
          { x: -150, opacity: 0, rotationY: 90 },
          {
            x: 0,
            opacity: 1,
            rotationY: 0,
            duration: 0.5, // faster
            stagger: 0.1, // snappier
            ease: "power3.out",
          },
          "-=0.7"
        )
        .fromTo(
          titleRef.current,
          { y: -60, opacity: 0, scale: 0.85 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6, // faster
            ease: "elastic.out(1, 0.4)",
          },
          "-=0.5"
        );

      // Smooth floating ellipse
      gsap.to(ellipseRef.current, {
        y: "+=12",
        duration: 2, // faster
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      // Parallax for ellipse
      gsap.to(ellipseRef.current, {
        yPercent: -50,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7, // smoother parallax
        },
      });
    }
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
      description:
        "Manages client communication, feedback, and satisfaction.",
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
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-green-50/20 to-transparent"></div>

      <img
        ref={ellipseRef}
        src={ellipse4}
        alt="Green Ellipse"
        className="hidden md:block absolute left-0 top-[12%] -translate-y-1/2 -translate-x-1/4 w-[1000px] h-[650px] object-contain z-0 drop-shadow-2xl"
      />

      <div className="hidden md:block absolute left-15 top-[15%] transform -translate-y-1/2 z-10">
        <div className="text-white font-bold text-8xl leading-tight">
          {["Learn.", "Plan.", "Design."].map((text, index) => (
            <div
              key={index}
              ref={(el) => (leftTextRefs.current[index] = el)}
              className="drop-shadow-2xl cursor-default"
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

      <div className="relative z-20 pt-8 md:pt-12 pb-12 md:pb-16 px-4 md:px-0">
        <div className="text-center mb-8 md:mb-16 overflow-hidden">
          <h1
            ref={titleRef}
            className="text-4xl md:text-6xl font-bold drop-shadow-lg"
          >
            Join <span className="relative inline-block text-green-700">Our Team</span>
          </h1>
        </div>

        <div className="max-w-2xl mx-auto md:ml-auto md:mr-14 space-y-6 md:space-y-8">
          {jobListings.map((job, index) => (
            <div
              key={index}
              className="relative h-[320px] md:h-[240px] rounded-2xl overflow-hidden shadow-2xl cursor-pointer transform-gpu"
              style={{
                background: "linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              <img
                src={job.image}
                alt={job.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-transparent"></div>

              <div className="absolute inset-0 p-4 md:p-6 flex flex-col justify-between text-white z-10">
                <div className="backdrop-blur-md bg-white/10 rounded-xl p-3 md:p-4 border border-white/20">
                  <div className="text-xs md:text-sm font-medium opacity-90 text-green-300 uppercase tracking-wider">
                    {job.category}
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold mb-1 md:mb-2 drop-shadow-lg">{job.title}</h3>
                  <p className="text-xs md:text-sm opacity-90 drop-shadow leading-relaxed">{job.description}</p>
                </div>
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 md:gap-0 mt-4">
                  <div className="flex flex-col md:flex-row md:space-x-6 space-y-2 md:space-y-0 opacity-90">
                    <div className="flex items-center backdrop-blur-sm bg-white/10 px-3 py-1 rounded-full text-xs md:text-sm">📍 {job.location}</div>
                    <div className="flex items-center backdrop-blur-sm bg-white/10 px-3 py-1 rounded-full text-xs md:text-sm">🕐 {job.type}</div>
                  </div>
                  <button className="apply-button relative bg-gradient-to-r from-green-700 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-4 py-2 md:px-6 md:py-3 rounded-full text-xs md:text-sm font-medium transition-all duration-300 shadow-lg overflow-hidden">
                    Apply Now →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Team />
    </div>
  );
}