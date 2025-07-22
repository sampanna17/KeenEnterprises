import { useState, useEffect, useRef } from "react";
import keenImg from "../assets/keen.png";

const AboutUs = () => {
  const [counters, setCounters] = useState({
    experience: 0,
    projects: 0,
    clients: 0,
    awards: 0,
  });
  const [isVisible, setIsVisible] = useState({});
  const [currentReview, setCurrentReview] = useState(0);
  const observerRef = useRef(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1, rootMargin: "50px" }
    );

    const elements = document.querySelectorAll("[data-animate]");
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible.stats) {
      const timer = setTimeout(() => {
        setCounters({
          experience: 12,
          projects: 150,
          clients: 250,
          awards: 15,
        });
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isVisible.stats]);

  // Auto-rotate testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % clientReviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Auto-rotate awards
  const [currentAward, setCurrentAward] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentAward((prev) => (prev + 1) % awards.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const services = [
    {
      icon: "�",
      title: "Brand Strategy & Design",
      description:
        "Comprehensive brand development from strategy to visual identity",
    },
    {
      icon: "�",
      title: "Digital Transformation",
      description:
        "End-to-end digital solutions that modernize and optimize business operations",
    },
    {
      icon: "�",
      title: "Business Consulting",
      description:
        "Strategic guidance to accelerate growth and improve operational efficiency",
    },
    {
      icon: "🚀",
      title: "Product Development",
      description:
        "From concept to launch, we bring innovative products to market",
    },
    {
      icon: "🎯",
      title: "Marketing & Growth",
      description:
        "Data-driven marketing strategies that deliver measurable results",
    },
    {
      icon: "🔧",
      title: "Technical Solutions",
      description:
        "Custom software and technology solutions tailored to your needs",
    },
  ];

  const clientReviews = [
    {
      name: "Sarah Johnson",
      position: "CEO, TechFlow Inc.",
      image:
        "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=100&h=100&fit=crop&crop=face",
      rating: 5,
      review:
        "Keen Enterprise transformed our entire business model. Their strategic approach and attention to detail exceeded all expectations. The ROI was evident within the first quarter.",
    },
    {
      name: "Michael Chen",
      position: "Founder, GreenTech Solutions",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      rating: 5,
      review:
        "Working with Keen Enterprise was a game-changer. They didn't just deliver a solution; they became our strategic partner in growth. Exceptional professionalism and results.",
    },
    {
      name: "Emily Rodriguez",
      position: "Marketing Director, Luxe Brands",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      rating: 5,
      review:
        "The team's creativity and strategic thinking helped us achieve a 300% increase in brand recognition. Their methodology is truly innovative and results-driven.",
    },
    {
      name: "David Park",
      position: "VP Operations, Industrial Corp",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      rating: 5,
      review:
        "Keen Enterprise delivered beyond our wildest expectations. Their process optimization strategies saved us 40% in operational costs while improving quality significantly.",
    },
  ];

  const workDepartments = [
    { name: "Strategy & Consulting", projects: 45, icon: "🎯" },
    { name: "Digital Development", projects: 62, icon: "💻" },
    { name: "Brand & Design", projects: 38, icon: "🎨" },
    { name: "Marketing & Growth", projects: 55, icon: "📈" },
    { name: "Product Innovation", projects: 28, icon: "🚀" },
    { name: "Operations Optimization", projects: 42, icon: "⚙️" },
  ];

  const awards = [
    {
      year: "2024",
      title: "Business Excellence Award",
      organization: "International Business Council",
      category: "Innovation Leadership",
    },
    {
      year: "2023",
      title: "Digital Transformation Leader",
      organization: "Tech Innovation Awards",
      category: "Enterprise Solutions",
    },
    {
      year: "2023",
      title: "Client Satisfaction Excellence",
      organization: "Service Quality Institute",
      category: "Consulting Services",
    },
    {
      year: "2022",
      title: "Sustainable Business Practices",
      organization: "Green Business Alliance",
      category: "Environmental Impact",
    },
    {
      year: "2022",
      title: "Innovation in Design",
      organization: "Creative Excellence Awards",
      category: "Brand Strategy",
    },
    {
      year: "2021",
      title: "Outstanding Growth Achievement",
      organization: "Business Growth Association",
      category: "SME Excellence",
    },
  ];

  const methodology = [
    {
      step: "01",
      title: "Discovery & Research",
      description:
        "Deep dive into your business, market, and challenges through comprehensive analysis and stakeholder interviews.",
      duration: "1-2 weeks",
    },
    {
      step: "02",
      title: "Strategy Development",
      description:
        "Craft a tailored strategy based on insights, defining clear objectives and measurable outcomes.",
      duration: "1-2 weeks",
    },
    {
      step: "03",
      title: "Design & Prototyping",
      description:
        "Create innovative solutions with iterative design processes and rapid prototyping for validation.",
      duration: "2-4 weeks",
    },
    {
      step: "04",
      title: "Implementation",
      description:
        "Execute the strategy with precision, maintaining quality standards and timeline commitments.",
      duration: "4-12 weeks",
    },
    {
      step: "05",
      title: "Optimization & Growth",
      description:
        "Continuous monitoring, optimization, and scaling to ensure sustained success and growth.",
      duration: "Ongoing",
    },
  ];

  return (
    <div className="relative bg-white overflow-hidden">
      {/* Hero Section - About Us */}
      <section className="relative py-32 bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 text-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 25% 25%, #10b981 2px, transparent 2px)",
              backgroundSize: "80px 80px",
            }}
          ></div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-20 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-green-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <div className="space-y-8" data-animate id="hero">
              <div className="space-y-6">
                <div className="inline-flex items-center px-6 py-3 bg-emerald-500/20 border border-emerald-400/30 rounded-full text-emerald-300 text-sm font-medium backdrop-blur-sm">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full mr-3 animate-pulse"></span>
                  Founded in 2012 • 12+ Years of Excellence
                </div>

                <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                  About{" "}
                  <span className="bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent">
                    Keen Enterprise
                  </span>
                </h1>

                <p className="text-xl lg:text-2xl text-slate-300 leading-relaxed max-w-2xl">
                  Transforming businesses through strategic innovation,
                  exceptional design, and cutting-edge technology solutions that
                  drive measurable growth and lasting impact.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-8">
                <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
                  <div
                    className="text-3xl font-bold text-emerald-400 mb-2"
                    id="stats"
                    data-animate
                  >
                    {counters.clients}+
                  </div>
                  <div className="text-slate-300 text-sm font-medium">
                    Happy Clients
                  </div>
                </div>
                <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
                  <div className="text-3xl font-bold text-emerald-400 mb-2">
                    {counters.projects}+
                  </div>
                  <div className="text-slate-300 text-sm font-medium">
                    Projects Delivered
                  </div>
                </div>
              </div>
            </div>

            {/* Owner Section */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 w-full">
              {/* Left: Owner Text */}
              <div className="md:w-1/2 w-full flex flex-col justify-center items-start p-4">
                <h2 className="text-2xl font-bold mb-2 text-emerald-400">
                  Meet Our Owner
                </h2>
                <p className="text-lg text-slate-200 mb-2">
                  <span className="font-semibold text-emerald-300">
                    Ms. Jane Smith
                  </span>{" "}
                  is the visionary behind Keen Enterprise. With over 20 years of
                  experience, she is renowned for her
                  <span className="font-bold text-emerald-300">
                    {" "}
                    exceptional leadership
                  </span>
                  ,
                  <span className="font-bold text-emerald-300">
                    {" "}
                    innovative thinking
                  </span>
                  , and
                  <span className="font-bold text-emerald-300">
                    {" "}
                    unwavering commitment to quality
                  </span>
                  .
                </p>
                <p className="text-lg text-slate-200">
                  Her dedication to client satisfaction and her passion for
                  excellence have set new standards in the field. Under her
                  guidance, our team consistently delivers outstanding results
                  and creative solutions.
                </p>
              </div>
              {/* Right: Owner Image */}
              <div className="md:w-1/2 w-full flex justify-center items-center p-4">
                <img
                  src={keenImg}
                  alt="Owner"
                  className="w-56 h-56 object-cover rounded-full border-4 border-emerald-400 shadow-lg bg-white/0"
                  style={{ background: "transparent" }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Awards Section */}
      <section className="py-24 lg:py-32 bg-gradient-to-br from-gray-50 via-white to-slate-50 relative overflow-hidden">
        {/* Sophisticated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Geometric patterns */}
          <div className="absolute top-0 left-0 w-full h-full">
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: `
                  linear-gradient(90deg, #e2e8f0 1px, transparent 1px),
                  linear-gradient(180deg, #e2e8f0 1px, transparent 1px)
                `,
                backgroundSize: "40px 40px",
              }}
            />
          </div>

          {/* Floating gradient orbs */}
          <div className="absolute -top-32 -left-32 w-96 h-96 bg-gradient-to-br from-emerald-100/40 via-green-100/30 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-gradient-to-tl from-slate-100/50 via-emerald-50/40 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-gradient-to-br from-emerald-200/20 to-transparent rounded-full blur-2xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          {/* Premium Header Section */}
          <div className="text-center mb-20" data-animate id="awards-header">
            {/* Badge */}
            <div className="inline-flex items-center gap-3 px-8 py-4 bg-white/90 backdrop-blur-xl border border-slate-200/60 rounded-2xl text-slate-700 text-sm font-semibold mb-12 shadow-lg shadow-slate-900/5">
              <div className="flex items-center justify-center w-6 h-6 bg-emerald-500 rounded-full">
                <svg
                  className="w-3 h-3 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              Industry Recognition & Awards Excellence
            </div>

            {/* Main Title */}
            <div className="space-y-6 mb-12">
              <h2 className="text-5xl lg:text-7xl xl:text-8xl font-black text-slate-900 leading-[0.85] tracking-tight">
                <span className="block">Awards &</span>
                <span className="bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-700 bg-clip-text text-transparent">
                  Excellence
                </span>
              </h2>

              <div className="max-w-4xl mx-auto space-y-6">
                <p className="text-2xl lg:text-3xl text-slate-700 font-light leading-relaxed">
                  Our unwavering commitment to innovation and excellence has
                  earned recognition from the world's most prestigious industry
                  organizations
                </p>
                <p className="text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto">
                  Each award represents our dedication to transformative
                  results, exceptional quality, and measurable business impact
                  for our clients across diverse industries
                </p>
              </div>
            </div>

            {/* Premium Stats Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {[
                { number: "15+", label: "Awards Won", icon: "🏆" },
                { number: "6", label: "Categories", icon: "🎯" },
                { number: "4", label: "Years Running", icon: "📈" },
                { number: "100%", label: "Recognition Rate", icon: "⭐" },
              ].map((stat, index) => (
                <div key={index} className="group text-center">
                  <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/60 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                    <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                      {stat.icon}
                    </div>
                    <div className="text-3xl font-black text-emerald-600 mb-2">
                      {stat.number}
                    </div>
                    <div className="text-slate-600 font-semibold text-sm">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Elegant Awards Showcase */}
          <div className="relative mb-16" data-animate>
            <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-xl shadow-slate-900/5 border border-slate-200/40 overflow-hidden">
              <div
                className="flex transition-transform duration-1000 ease-out"
                style={{ transform: `translateX(-${currentAward * 100}%)` }}
              >
                {awards.map((award, index) => (
                  <div key={index} className="w-full flex-shrink-0 relative">
                    <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 p-8 lg:p-12 text-white overflow-hidden h-[350px] flex items-center">
                      {/* Minimalist Background */}
                      <div className="absolute inset-0">
                        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/20 via-transparent to-green-900/10"></div>

                        {/* Subtle pattern */}
                        <div
                          className="absolute inset-0 opacity-[0.03]"
                          style={{
                            backgroundImage:
                              "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.8) 1px, transparent 1px)",
                            backgroundSize: "40px 40px",
                          }}
                        />

                        {/* Clean light accent */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-400/10 rounded-full blur-3xl"></div>
                      </div>

                      <div className="relative w-full grid lg:grid-cols-12 gap-6 items-center">
                        {/* Compact Icon Section */}
                        <div className="lg:col-span-3 text-center lg:text-left">
                          <div className="relative inline-block">
                            {/* Smaller, cleaner award container */}
                            <div className="relative w-24 h-24 lg:w-28 lg:h-28 bg-white/[0.08] backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/10 shadow-lg">
                              {/* Minimalist icons */}
                              <div className="text-center">
                                {index === 0 && (
                                  <svg
                                    className="w-10 h-10 lg:w-12 lg:h-12 text-yellow-400 mx-auto"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                  >
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                  </svg>
                                )}

                                {index === 1 && (
                                  <svg
                                    className="w-10 h-10 lg:w-12 lg:h-12 text-emerald-400 mx-auto"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                  >
                                    <path
                                      fillRule="evenodd"
                                      d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                                      clipRule="evenodd"
                                    />
                                  </svg>
                                )}

                                {index === 2 && (
                                  <svg
                                    className="w-10 h-10 lg:w-12 lg:h-12 text-blue-400 mx-auto"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                  >
                                    <path
                                      fillRule="evenodd"
                                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z"
                                      clipRule="evenodd"
                                    />
                                  </svg>
                                )}

                                {index === 3 && (
                                  <svg
                                    className="w-10 h-10 lg:w-12 lg:h-12 text-green-400 mx-auto"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                  >
                                    <path
                                      fillRule="evenodd"
                                      d="M17.778 8.222c-4.296-4.296-11.26-4.296-15.556 0A1 1 0 01.808 6.808c5.076-5.077 13.308-5.077 18.384 0a1 1 0 01-1.414 1.414zM14.95 11.05a7 7 0 00-9.9 0 1 1 0 01-1.414-1.414 9 9 0 0112.728 0 1 1 0 01-1.414 1.414zM12.12 13.88a3 3 0 00-4.242 0 1 1 0 01-1.415-1.415 5 5 0 017.072 0 1 1 0 01-1.415 1.415zM9 16a1 1 0 112 0 1 1 0 01-2 0z"
                                      clipRule="evenodd"
                                    />
                                  </svg>
                                )}

                                {index === 4 && (
                                  <svg
                                    className="w-10 h-10 lg:w-12 lg:h-12 text-purple-400 mx-auto"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                  >
                                    <path
                                      fillRule="evenodd"
                                      d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z"
                                      clipRule="evenodd"
                                    />
                                  </svg>
                                )}

                                {index === 5 && (
                                  <svg
                                    className="w-10 h-10 lg:w-12 lg:h-12 text-orange-400 mx-auto"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                  >
                                    <path
                                      fillRule="evenodd"
                                      d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z"
                                      clipRule="evenodd"
                                    />
                                  </svg>
                                )}
                              </div>
                            </div>

                            {/* Subtle year badge */}
                            <div className="absolute -top-2 -right-2 bg-emerald-500 text-white px-2 py-1 rounded-lg font-semibold text-xs shadow-lg">
                              {award.year}
                            </div>
                          </div>
                        </div>

                        {/* Clean Content Section */}
                        <div className="lg:col-span-7 text-center lg:text-left space-y-3">
                          <div className="space-y-2">
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-400/20 text-emerald-200 rounded-lg text-xs font-semibold border border-emerald-300/20 backdrop-blur-sm">
                              <svg
                                className="w-3 h-3"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                  clipRule="evenodd"
                                />
                              </svg>
                              {index === 0
                                ? "Latest Achievement"
                                : "Excellence Award"}{" "}
                              • {award.year}
                            </div>

                            <h3 className="text-2xl lg:text-3xl font-bold leading-tight text-white">
                              {award.title}
                            </h3>

                            <p className="text-emerald-100 text-base lg:text-lg font-medium">
                              {award.organization}
                            </p>
                          </div>

                          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-xl text-white font-medium border border-white/10 shadow-md text-sm">
                            <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                            {award.category}
                          </div>
                        </div>

                        {/* Minimal Number Section */}
                        <div className="lg:col-span-2 text-center lg:text-right">
                          <div className="space-y-2">
                            <div className="text-5xl lg:text-6xl font-black text-white/10 leading-none">
                              {String(index + 1).padStart(2, "0")}
                            </div>
                            <div className="space-y-1">
                              <div className="text-emerald-300 text-sm font-semibold">
                                #{index + 1}
                              </div>
                              <div className="text-emerald-200/60 text-xs">
                                of {awards.length}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Minimalist Navigation */}
            <div className="flex items-center justify-center mt-6 space-x-4">
              {/* Clean Previous Button */}
              <button
                onClick={() =>
                  setCurrentAward((prev) =>
                    prev === 0 ? awards.length - 1 : prev - 1
                  )
                }
                className="group w-12 h-12 bg-white/90 backdrop-blur-xl rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl border border-slate-200/60 hover:bg-white hover:scale-105 transition-all duration-300"
              >
                <svg
                  className="w-5 h-5 text-slate-600 group-hover:text-emerald-600 transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>

              {/* Elegant Progress Dots */}
              <div className="flex space-x-3">
                {awards.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentAward(index)}
                    className={`h-2 rounded-full transition-all duration-500 ${
                      index === currentAward
                        ? "w-8 bg-emerald-500 shadow-md shadow-emerald-500/30"
                        : "w-2 bg-slate-300 hover:bg-slate-400 hover:scale-125"
                    }`}
                  />
                ))}
              </div>

              {/* Clean Next Button */}
              <button
                onClick={() =>
                  setCurrentAward((prev) => (prev + 1) % awards.length)
                }
                className="group w-12 h-12 bg-white/90 backdrop-blur-xl rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl border border-slate-200/60 hover:bg-white hover:scale-105 transition-all duration-300"
              >
                <svg
                  className="w-5 h-5 text-slate-600 group-hover:text-emerald-600 transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>

            {/* Simple Progress Indicator */}
            <div className="text-center mt-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/70 backdrop-blur-xl rounded-xl text-slate-600 font-medium border border-slate-200/40 shadow-sm text-sm">
                <span className="text-emerald-600 font-semibold">
                  {currentAward + 1}
                </span>
                <span className="text-slate-400">/</span>
                <span className="text-emerald-600 font-semibold">
                  {awards.length}
                </span>
              </div>
            </div>
          </div>

          {/* Compact Achievement Analytics */}
          <div className="mb-0" data-animate>
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg border border-slate-200/50 overflow-hidden">
              {/* Compact Header */}
              <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-8 py-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/20 to-green-600/20"></div>
                <div className="relative text-center">
                  <h3 className="text-2xl lg:text-3xl font-black text-white mb-2">
                    Recognition Analytics
                  </h3>
                  <p className="text-slate-300 text-sm lg:text-base font-medium">
                    Our achievements quantified across excellence metrics
                  </p>
                </div>
              </div>

              {/* Compact Stats Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    number: counters.awards + "+",
                    label: "Total Awards",
                    sublabel: "Industry Recognition",
                    icon: (
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ),
                    color: "emerald",
                  },
                  {
                    number: "4",
                    label: "Consecutive Years",
                    sublabel: "Award Winning",
                    icon: (
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                          clipRule="evenodd"
                        />
                      </svg>
                    ),
                    color: "blue",
                  },
                  {
                    number: "6",
                    label: "Award Categories",
                    sublabel: "Excellence Domains",
                    icon: (
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" />
                      </svg>
                    ),
                    color: "purple",
                  },
                  {
                    number: "100%",
                    label: "Quality Standard",
                    sublabel: "Excellence Rate",
                    icon: (
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                    ),
                    color: "green",
                  },
                ].map((stat, index) => (
                  <div
                    key={index}
                    className="group p-6 lg:p-8 text-center hover:bg-gradient-to-br hover:from-slate-50 hover:to-emerald-50/30 transition-all duration-500 border-r border-slate-100 last:border-r-0"
                  >
                    <div className="space-y-4">
                      {/* Smaller Icon */}
                      <div
                        className={`inline-flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-500 group-hover:scale-110 ${
                          stat.color === "emerald"
                            ? "bg-emerald-100 text-emerald-600"
                            : stat.color === "blue"
                            ? "bg-blue-100 text-blue-600"
                            : stat.color === "purple"
                            ? "bg-purple-100 text-purple-600"
                            : "bg-green-100 text-green-600"
                        }`}
                      >
                        {stat.icon}
                      </div>

                      {/* Smaller Number */}
                      <div
                        className={`text-3xl lg:text-4xl font-black transition-all duration-500 group-hover:scale-105 ${
                          stat.color === "emerald"
                            ? "text-emerald-600"
                            : stat.color === "blue"
                            ? "text-blue-600"
                            : stat.color === "purple"
                            ? "text-purple-600"
                            : "text-green-600"
                        }`}
                      >
                        {stat.number}
                      </div>

                      {/* Compact Labels */}
                      <div className="space-y-1">
                        <div className="text-slate-800 font-bold text-sm lg:text-base">
                          {stat.label}
                        </div>
                        <div className="text-slate-500 text-xs lg:text-sm font-medium">
                          {stat.sublabel}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Design Methodology */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div
            className="text-center mb-20"
            data-animate
            id="methodology-header"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Our Design{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent">
                Methodology
              </span>
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              A proven 5-step process that ensures every project is delivered
              with precision, creativity, and measurable results.
            </p>
          </div>

          <div className="space-y-4">
            {methodology.map((step, index) => (
              <div key={index} className="group" data-animate>
                <div className="grid lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-2 text-center lg:text-left">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-emerald-500 to-green-600 rounded-3xl text-3xl font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
                      {step.step}
                    </div>
                  </div>

                  <div className="lg:col-span-8">
                    <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 group-hover:bg-white/20 transition-all duration-300">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                        <h3 className="text-2xl font-bold text-white mb-2 md:mb-0">
                          {step.title}
                        </h3>
                        <div className="inline-flex items-center px-4 py-2 bg-emerald-500/20 text-emerald-300 rounded-full text-sm font-medium border border-emerald-400/30">
                          {step.duration}
                        </div>
                      </div>
                      <p className="text-slate-300 leading-relaxed text-lg">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-2 text-center lg:text-right">
                    <div className="text-6xl text-emerald-400/20 font-bold">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                  </div>
                </div>

                {/* Connecting line */}
                {index < methodology.length - 1 && (
                  <div className="flex justify-center lg:justify-start lg:ml-10 mt-8">
                    <div className="w-px h-16 bg-gradient-to-b from-emerald-400 to-transparent"></div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA within methodology */}
          <div className="mt-20 text-center" data-animate>
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-12 border border-white/20">
              <h3 className="text-3xl font-bold mb-6">
                Ready to Experience Our Process?
              </h3>
              <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
                Let's discuss how our proven methodology can transform your
                vision into reality.
              </p>
              <button className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-emerald-500 to-green-500 text-white font-semibold rounded-2xl hover:shadow-lg hover:shadow-emerald-500/25 transition-all duration-300 transform hover:-translate-y-1">
                Start Your Project
                <svg
                  className="ml-2 w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* What We Provide - Redesigned */}
      <section className="py-24 lg:py-32 bg-gradient-to-br from-white via-slate-50/50 to-emerald-50/30 relative overflow-hidden">
        {/* Sophisticated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Geometric patterns */}
          <div className="absolute top-0 left-0 w-full h-full">
            <div
              className="absolute inset-0 opacity-[0.015]"
              style={{
                backgroundImage: `
                  linear-gradient(90deg, #475569 1px, transparent 1px),
                  linear-gradient(180deg, #475569 1px, transparent 1px)
                `,
                backgroundSize: "80px 80px",
              }}
            />
          </div>

          {/* Floating gradient orbs */}
          <div className="absolute -top-32 -right-32 w-80 h-80 bg-gradient-to-br from-emerald-100/40 via-green-100/20 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] bg-gradient-to-tl from-slate-100/50 via-emerald-50/30 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-gradient-to-br from-green-200/15 to-transparent rounded-full blur-2xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          {/* Premium Header Section */}
          <div className="text-center mb-20" data-animate id="services-header">
            {/* Badge */}
            <div className="inline-flex items-center gap-3 mb-8">
              <div className="w-16 h-px bg-gradient-to-r from-transparent via-emerald-500 to-transparent"></div>
              <span className="text-emerald-600 font-semibold text-sm uppercase tracking-[0.2em] px-4 py-2 bg-emerald-50 rounded-full border border-emerald-200">
                Comprehensive Solutions
              </span>
              <div className="w-16 h-px bg-gradient-to-r from-transparent via-emerald-500 to-transparent"></div>
            </div>

            {/* Main Title */}
            <div className="space-y-6 mb-12">
              <h2 className="text-5xl lg:text-6xl xl:text-7xl font-black text-slate-900 leading-[0.9] tracking-tight">
                <span className="block">What We</span>
                <span className="bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-700 bg-clip-text text-transparent">
                  Provide
                </span>
              </h2>

              <div className="max-w-4xl mx-auto space-y-6">
                <p className="text-2xl lg:text-3xl text-slate-700 font-light leading-relaxed">
                  Comprehensive solutions designed to elevate your business,
                  streamline operations, and drive sustainable growth through
                  innovation and strategic excellence
                </p>
                <p className="text-lg text-slate-500 leading-relaxed max-w-3xl mx-auto">
                  From strategic consulting to technical implementation, we
                  deliver end-to-end solutions that transform challenges into
                  competitive advantages
                </p>
              </div>
            </div>

            {/* Premium Stats Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {[
                {
                  number: "6",
                  label: "Core Services",
                  icon: "🎯",
                  color: "emerald",
                },
                {
                  number: "360°",
                  label: "Full Coverage",
                  icon: "🔄",
                  color: "blue",
                },
                {
                  number: "24/7",
                  label: "Support",
                  icon: "🚀",
                  color: "purple",
                },
                {
                  number: "100%",
                  label: "Custom Solutions",
                  icon: "⚡",
                  color: "green",
                },
              ].map((stat, index) => (
                <div key={index} className="group text-center">
                  <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/40 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 hover:rotate-1">
                    <div className="text-3xl mb-3 group-hover:scale-125 transition-transform duration-300">
                      {stat.icon}
                    </div>
                    <div
                      className={`text-3xl font-black mb-2 ${
                        stat.color === "emerald"
                          ? "text-emerald-600"
                          : stat.color === "blue"
                          ? "text-blue-600"
                          : stat.color === "purple"
                          ? "text-purple-600"
                          : "text-green-600"
                      }`}
                    >
                      {stat.number}
                    </div>
                    <div className="text-slate-600 font-semibold text-sm">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Services Grid - Redesigned */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="group relative" data-animate>
                {/* Card */}
                <div className="relative h-full bg-gradient-to-br from-white/95 to-white/85 border border-slate-200/40 rounded-3xl p-8 hover:bg-gradient-to-br hover:from-white hover:to-emerald-50/40 transition-all duration-700 backdrop-blur-md overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-3 hover:rotate-1">
                  {/* Floating Accent */}
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-emerald-400/10 to-green-400/10 rounded-full blur-xl group-hover:scale-150 group-hover:opacity-80 transition-all duration-700"></div>

                  {/* Enhanced Icon Section */}
                  <div className="relative mb-8">
                    <div className="relative inline-block">
                      {/* Icon Container */}
                      <div className="relative w-20 h-20 rounded-2xl border-2 border-emerald-300/30 bg-gradient-to-br from-emerald-100/50 to-green-100/30 group-hover:border-emerald-400/60 group-hover:bg-gradient-to-br group-hover:from-emerald-200/40 group-hover:to-green-200/40 transition-all duration-500 group-hover:scale-110 group-hover:rotate-12 flex items-center justify-center">
                        <span className="text-4xl group-hover:scale-110 transition-transform duration-300">
                          {service.icon}
                        </span>
                      </div>

                      {/* Service number badge */}
                      <div className="absolute -top-2 -right-2 bg-emerald-500 text-white px-2 py-1 rounded-lg font-bold text-xs shadow-lg group-hover:bg-emerald-600 transition-colors duration-300">
                        {String(index + 1).padStart(2, "0")}
                      </div>
                    </div>

                    {/* Quality indicator */}
                    <div className="absolute top-0 right-0">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <div
                            key={i}
                            className="w-1.5 h-1.5 rounded-full bg-emerald-400 opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                            style={{ animationDelay: `${i * 100}ms` }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="relative z-10 space-y-6">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-emerald-700 transition-colors duration-300 leading-tight">
                        {service.title}
                      </h3>
                      <p className="text-slate-600 leading-relaxed group-hover:text-slate-700 transition-colors duration-300">
                        {service.description}
                      </p>
                    </div>

                    {/* Enhanced Features */}
                    <div className="space-y-3">
                      <div className="text-xs text-slate-500 font-medium uppercase tracking-wider">
                        Key Benefits
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {[
                          index === 0
                            ? ["Strategy", "Identity", "Growth"]
                            : index === 1
                            ? ["Digital", "Optimization", "Innovation"]
                            : index === 2
                            ? ["Consulting", "Growth", "Efficiency"]
                            : index === 3
                            ? ["Development", "Launch", "Market"]
                            : index === 4
                            ? ["Marketing", "Data-driven", "Results"]
                            : ["Custom", "Technology", "Solutions"],
                        ].map((benefit, benefitIndex) => (
                          <span
                            key={benefitIndex}
                            className="px-2 py-1 bg-emerald-100/50 text-emerald-700 rounded-lg text-xs font-medium border border-emerald-200/50 group-hover:bg-emerald-100 group-hover:border-emerald-300 transition-all duration-300"
                          >
                            {benefit}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Link */}
                    <div className="flex items-center gap-2 text-emerald-600 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-2 pt-2">
                      <span>Learn More</span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="group-hover:translate-x-1 transition-transform duration-300"
                      >
                        <path
                          d="M7 17L17 7M17 7H7M17 7V17"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Subtle gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
                </div>

                {/* Connection line for visual flow */}
                {index < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-px bg-gradient-to-r from-emerald-400/30 to-transparent transform -translate-y-1/2 group-hover:from-emerald-400/60 transition-colors duration-500"></div>
                )}
              </div>
            ))}
          </div>

          {/* Enhanced Service Process Flow */}
          <div className="mt-20" data-animate>
            <div className="text-center mb-12">
              <h3 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-4">
                Our Service{" "}
                <span className="bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
                  Process
                </span>
              </h3>
              <p className="text-slate-600 max-w-2xl mx-auto">
                From initial consultation to final delivery, our streamlined
                process ensures exceptional results every time
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {[
                {
                  step: "01",
                  title: "Consultation",
                  desc: "Understanding your needs",
                  icon: "💬",
                },
                {
                  step: "02",
                  title: "Strategy",
                  desc: "Crafting the perfect plan",
                  icon: "🎯",
                },
                {
                  step: "03",
                  title: "Implementation",
                  desc: "Bringing ideas to life",
                  icon: "⚡",
                },
                {
                  step: "04",
                  title: "Support",
                  desc: "Ongoing optimization",
                  icon: "🚀",
                },
              ].map((phase, index) => (
                <div key={index} className="group text-center">
                  <div className="relative bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/40 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                    {/* Step number */}
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center text-sm font-bold shadow-lg">
                      {phase.step}
                    </div>

                    <div className="pt-4 space-y-4">
                      <div className="text-3xl group-hover:scale-110 transition-transform duration-300">
                        {phase.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 mb-2">
                          {phase.title}
                        </h4>
                        <p className="text-sm text-slate-600">{phase.desc}</p>
                      </div>
                    </div>

                    {/* Connection arrow */}
                    {index < 3 && (
                      <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-6 transform -translate-y-1/2">
                        <svg
                          className="w-full h-full text-emerald-400"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Client Reviews */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20" data-animate id="reviews-header">
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              Client{" "}
              <span className="bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
                Reviews
              </span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Don't just take our word for it. Here's what our clients say about
              their experience working with us.
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Main review display */}
            <div
              className="bg-gradient-to-br from-slate-50 to-emerald-50 rounded-3xl p-12 text-center shadow-lg border border-slate-100"
              data-animate
            >
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-6 h-6 text-yellow-400 fill-current"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                ))}
              </div>

              <blockquote className="text-xl lg:text-2xl text-slate-700 leading-relaxed mb-8 italic">
                "{clientReviews[currentReview].review}"
              </blockquote>

              <div className="flex items-center justify-center space-x-4">
                <img
                  src={clientReviews[currentReview].image}
                  alt={clientReviews[currentReview].name}
                  className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-lg"
                />
                <div className="text-left">
                  <div className="font-bold text-slate-900 text-lg">
                    {clientReviews[currentReview].name}
                  </div>
                  <div className="text-emerald-600 font-medium">
                    {clientReviews[currentReview].position}
                  </div>
                </div>
              </div>
            </div>

            {/* Review indicators */}
            <div className="flex justify-center mt-8 space-x-3">
              {clientReviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentReview(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentReview
                      ? "bg-emerald-500 w-8"
                      : "bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>

            {/* Client logos */}
            <div className="mt-16 text-center">
              <p className="text-slate-500 mb-8 font-medium">
                Trusted by leading companies
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
                {[
                  "TechFlow",
                  "GreenTech",
                  "Luxe Brands",
                  "Industrial Corp",
                ].map((company, index) => (
                  <div
                    key={index}
                    className="text-2xl font-bold text-slate-400 hover:text-emerald-500 transition-colors cursor-pointer"
                  >
                    {company}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Expertise Section - Redesigned */}
      <section className="py-24 lg:py-32 bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 relative overflow-hidden">
        {/* Sophisticated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Geometric patterns */}
          <div className="absolute top-0 left-0 w-full h-full">
            <div
              className="absolute inset-0 opacity-[0.02]"
              style={{
                backgroundImage: `
                  linear-gradient(90deg, #64748b 1px, transparent 1px),
                  linear-gradient(180deg, #64748b 1px, transparent 1px)
                `,
                backgroundSize: "60px 60px",
              }}
            />
          </div>

          {/* Floating gradient orbs */}
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-gradient-to-br from-emerald-100/50 via-green-100/30 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-gradient-to-tl from-slate-100/60 via-emerald-50/50 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-gradient-to-br from-emerald-200/20 to-transparent rounded-full blur-2xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          {/* Premium Header Section */}
          <div
            className="text-center mb-20"
            data-animate
            id="departments-header"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-3 mb-8">
              <div className="w-16 h-px bg-gradient-to-r from-transparent via-emerald-500 to-transparent"></div>
              <span className="text-emerald-600 font-semibold text-sm uppercase tracking-[0.2em] px-4 py-2 bg-emerald-50 rounded-full border border-emerald-200">
                Specialized Excellence
              </span>
              <div className="w-16 h-px bg-gradient-to-r from-transparent via-emerald-500 to-transparent"></div>
            </div>

            {/* Main Title */}
            <div className="space-y-6 mb-12">
              <h2 className="text-5xl lg:text-6xl xl:text-7xl font-black text-slate-900 leading-[0.9] tracking-tight">
                <span className="block">Our</span>
                <span className="bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-700 bg-clip-text text-transparent">
                  Expertise
                </span>
              </h2>

              <div className="max-w-4xl mx-auto space-y-6">
                <p className="text-2xl lg:text-3xl text-slate-700 font-light leading-relaxed">
                  Specialized departments working in perfect harmony to deliver
                  comprehensive solutions across every facet of your business
                  transformation
                </p>
                <p className="text-lg text-slate-500 leading-relaxed max-w-3xl mx-auto">
                  Each department brings deep domain expertise, innovative
                  methodologies, and proven track records to ensure exceptional
                  outcomes
                </p>
              </div>
            </div>

            {/* Premium Stats Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {[
                {
                  number: "270+",
                  label: "Total Projects",
                  icon: "📊",
                  color: "emerald",
                },
                {
                  number: "6",
                  label: "Departments",
                  icon: "🏢",
                  color: "blue",
                },
                {
                  number: "98%",
                  label: "Success Rate",
                  icon: "🎯",
                  color: "purple",
                },
                {
                  number: "24/7",
                  label: "Support",
                  icon: "🚀",
                  color: "green",
                },
              ].map((stat, index) => (
                <div key={index} className="group text-center">
                  <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-6 border border-slate-200/40 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 hover:rotate-1">
                    <div className="text-3xl mb-3 group-hover:scale-125 transition-transform duration-300">
                      {stat.icon}
                    </div>
                    <div
                      className={`text-3xl font-black mb-2 ${
                        stat.color === "emerald"
                          ? "text-emerald-600"
                          : stat.color === "blue"
                          ? "text-blue-600"
                          : stat.color === "purple"
                          ? "text-purple-600"
                          : "text-green-600"
                      }`}
                    >
                      {stat.number}
                    </div>
                    <div className="text-slate-600 font-semibold text-sm">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Expertise Grid - Redesigned */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {workDepartments.map((dept, index) => (
              <div key={index} className="group relative" data-animate>
                {/* Card */}
                <div className="relative h-full bg-gradient-to-br from-white/95 to-white/85 border border-slate-200/50 rounded-3xl p-8 hover:bg-gradient-to-br hover:from-white hover:to-emerald-50/30 transition-all duration-700 backdrop-blur-md overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 hover:rotate-1">
                  {/* Floating Accent */}
                  <div className="absolute -top-3 -right-3 w-20 h-20 bg-gradient-to-br from-emerald-400/15 to-green-400/15 rounded-full blur-xl group-hover:scale-150 group-hover:opacity-75 transition-all duration-700"></div>

                  {/* Icon & Projects Header */}
                  <div className="relative mb-8">
                    <div className="flex items-start justify-between">
                      {/* Icon Badge */}
                      <div className="relative">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl border-2 border-emerald-300/30 bg-gradient-to-br from-emerald-100/50 to-green-100/30 group-hover:border-emerald-400/60 group-hover:bg-gradient-to-br group-hover:from-emerald-200/40 group-hover:to-green-200/40 transition-all duration-500 group-hover:scale-110 group-hover:rotate-12">
                          <span className="text-3xl group-hover:scale-110 transition-transform duration-300">
                            {dept.icon}
                          </span>
                        </div>
                        {/* Project count badge */}
                        <div className="absolute -top-2 -right-2 bg-emerald-500 text-white px-2 py-1 rounded-lg font-bold text-xs shadow-lg group-hover:bg-emerald-600 transition-colors duration-300">
                          {dept.projects}
                        </div>
                      </div>

                      {/* Performance indicator */}
                      <div className="text-right space-y-1">
                        <div className="text-xs text-slate-500 font-medium uppercase tracking-wider">
                          Performance
                        </div>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <div
                              key={i}
                              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                                i < Math.ceil((dept.projects / 62) * 5)
                                  ? "bg-emerald-500 group-hover:bg-emerald-400"
                                  : "bg-slate-200"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="relative z-10 space-y-6">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-emerald-700 transition-colors duration-300 leading-tight">
                        {dept.name}
                      </h3>

                      {/* Projects completed info */}
                      <div className="flex items-center gap-2 text-sm text-slate-600 mb-4">
                        <svg
                          className="w-4 h-4 text-emerald-500"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="font-medium">
                          {dept.projects} projects completed
                        </span>
                      </div>
                    </div>

                    {/* Enhanced Progress visualization */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600 font-medium">
                          Project Capacity
                        </span>
                        <span className="text-emerald-600 font-bold">
                          {Math.round((dept.projects / 62) * 100)}%
                        </span>
                      </div>

                      {/* Modern progress bar */}
                      <div className="relative w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-emerald-500 via-green-500 to-emerald-600 rounded-full transition-all duration-1000 ease-out relative overflow-hidden"
                          style={{ width: `${(dept.projects / 62) * 100}%` }}
                        >
                          {/* Shimmer effect */}
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 animate-pulse"></div>
                        </div>
                      </div>
                    </div>

                    {/* Action Link */}
                    <div className="flex items-center gap-2 text-emerald-600 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-2 pt-2">
                      <span>View Projects</span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="group-hover:translate-x-1 transition-transform duration-300"
                      >
                        <path
                          d="M7 17L17 7M17 7H7M17 7V17"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Subtle gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
                </div>

                {/* Connection dots for visual flow */}
                <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2">
                  <div className="w-2 h-2 bg-emerald-300 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
