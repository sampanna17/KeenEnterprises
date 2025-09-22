import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";

// Custom styles for modern elegant design - optimized for performance
const useStyles = () => {
  return `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&family=Playfair+Display:wght@400;500;600;700;800;900&family=Poppins:wght@100;200;300;400;500;600;700;800;900&display=swap');
  
  .font-inter { font-family: 'Inter', sans-serif; }
  .font-playfair { font-family: 'Playfair Display', serif; }
  .font-poppins { font-family: 'Poppins', sans-serif; }
  
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes slideInLeft {
    from {
      opacity: 0;
      transform: translateX(-30px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes slideInRight {
    from {
      opacity: 0;
      transform: translateX(30px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes scaleIn {
    from {
      opacity: 0;
      transform: scale(0.95);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
  
  @keyframes pulse {
    0%, 100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.03);
    }
  }
  
  @keyframes float {
    0%, 100% {
      transform: translateY(0px);
    }
    50% {
      transform: translateY(-6px);
    }
  }
  
  .animate-fade-in-up {
    animation: fadeInUp 0.6s ease-out forwards;
  }
  
  .animate-slide-in-left {
    animation: slideInLeft 0.6s ease-out forwards;
  }
  
  .animate-slide-in-right {
    animation: slideInRight 0.6s ease-out forwards;
  }
  
  .animate-scale-in {
    animation: scaleIn 0.5s ease-out forwards;
  }
  
  .animate-pulse {
    animation: pulse 3s ease-in-out infinite;
  }
  
  .animate-float {
    animation: float 4s ease-in-out infinite;
  }
  
  .animation-delay-100 { animation-delay: 0.1s; opacity: 0; }
  .animation-delay-200 { animation-delay: 0.2s; opacity: 0; }
  .animation-delay-300 { animation-delay: 0.3s; opacity: 0; }
  .animation-delay-400 { animation-delay: 0.4s; opacity: 0; }
  .animation-delay-500 { animation-delay: 0.5s; opacity: 0; }
  .animation-delay-600 { animation-delay: 0.6s; opacity: 0; }
  
  .gradient-text {
    background: linear-gradient(135deg, #10b981, #059669, #047857);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  .team-card {
    transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    backdrop-filter: blur(10px);
    position: relative;
    overflow: hidden;
    border: 1px solid rgba(16, 185, 129, 0.1);
    will-change: transform, box-shadow;
  }
  
  .team-card:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 20px 40px rgba(16, 185, 129, 0.12), 0 8px 20px rgba(0, 0, 0, 0.08);
    border-color: rgba(16, 185, 129, 0.25);
  }
  
  .team-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
    transition: left 0.7s ease-in-out;
  }
  
  .team-card:hover::before {
    left: 100%;
  }
  
  .team-avatar {
    transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    position: relative;
    overflow: hidden;
    will-change: transform;
  }
  
  .team-avatar::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 50%;
    padding: 2px;
    background: linear-gradient(135deg, #10b981, #059669, #047857, #10b981);
    mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    mask-composite: xor;
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  
  .team-card:hover .team-avatar::after {
    opacity: 1;
  }
  
  .team-card:hover .team-avatar {
    transform: scale(1.04);
  }
  
  .team-content {
    transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  }
  
  .team-card:hover .team-content {
    transform: translateY(-3px);
  }
  
  .team-name {
    transition: all 0.25s ease;
  }
  
  .team-card:hover .team-name {
    color: #047857;
    transform: translateX(3px);
  }
  
  .association-card {
    transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    backdrop-filter: blur(10px);
    position: relative;
    overflow: hidden;
    border: 1px solid rgba(16, 185, 129, 0.1);
    will-change: transform;
  }
  
  .association-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 18px 36px rgba(16, 185, 129, 0.12), 0 6px 18px rgba(0, 0, 0, 0.08);
    border-color: rgba(16, 185, 129, 0.25);
  }
  
  .accent-line {
    transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  }
  
  .team-card:hover .accent-line {
    width: 70px;
    background: linear-gradient(135deg, #10b981, #059669, #047857);
  }
  
  .section-divider {
    position: relative;
    overflow: hidden;
  }
  
  .section-divider::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(16, 185, 129, 0.25), transparent);
    transform: translateY(-50%);
  }
`;
};

// TeamMemberCard component for better reusability and performance
const TeamMemberCard = ({
  id,
  name,
  role,
  qualification,
  avatar,
  delay,
  isVisible,
  type = "team"
}) => {
  return (
    <div
      id={`${type}-${id}`}
      className={`${type === "team" ? "team-card" : "association-card"} bg-white/80 backdrop-blur-xl rounded-xl p-4 text-center h-full ${isVisible
        ? `animate-fade-in-up ${delay}`
        : "opacity-0"
        }`}
    >
      <div className="team-avatar w-16 h-16 mx-auto mb-3 rounded-full overflow-hidden bg-gradient-to-br from-green-100 to-emerald-100">
        <img
          src={avatar}
          alt={name}
          className="w-full h-full object-cover"
          loading="lazy"
          onError={(e) => {
            e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
              name
            )}&background=10b981&color=fff&size=150`;
          }}
        />
      </div>

      <div className="team-content">
        <div className="accent-line w-8 h-0.5 bg-gradient-to-r from-green-500 to-green-600 mx-auto mb-2 rounded-full"></div>

        <h3 className="team-name font-playfair text-sm font-bold text-gray-800 mb-1 leading-tight">
          {name}
        </h3>

        <p className="font-inter text-green-600 font-semibold text-xs mb-2 uppercase tracking-wide">
          {role}
        </p>

        {qualification && (
          <p className="font-inter text-gray-600 text-xs leading-relaxed">
            {qualification}
          </p>
        )}
      </div>
    </div>
  );
};

const Team = () => {
  const [isVisible, setIsVisible] = useState({});
  const observerRef = useRef(null);
  const customStyles = useStyles();

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = customStyles;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, [customStyles]);

  // Memoized data to prevent unnecessary re-renders
  const avatarUrls = useMemo(() => [
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1494790108755-2616b612b4fd?w=150&h=150&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=150&h=150&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face",
    "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=150&h=150&fit=crop&crop=face",
  ], []);

  const teamMembers = useMemo(() => [
    {
      id: "samir",
      name: "MR. SAMIR SHRESTHA",
      role: "DESIGNER",
      qualification: "Interior Designer qualification from KIC",
      avatar: avatarUrls[0],
      delay: "animation-delay-100",
    },
    {
      id: "riya",
      name: "MS. RIYA TANDUKAR",
      role: "DESIGNER",
      qualification: "Interior Designer qualification from KIC",
      avatar: avatarUrls[1],
      delay: "animation-delay-200",
    },
    {
      id: "tanyaa",
      name: "MS. TANYAA CHAUDHARI",
      role: "DESIGNER",
      qualification: "Interior Designer",
      avatar: avatarUrls[2],
      delay: "animation-delay-300",
    },
    {
      id: "rojina",
      name: "MS. ROJINA KHATOON",
      role: "JR. DESIGNER",
      qualification: "Diploma in Architecture Engineering from Kathmandu Institute of Technology, Bachelor in Architecture (Final Year)",
      avatar: avatarUrls[3],
      delay: "animation-delay-400",
    },
    {
      id: "sujan",
      name: "MR. SUJAN SEDHAIN",
      role: "PROJECT SUPERVISOR",
      qualification: "Civil Overseer",
      avatar: avatarUrls[4],
      delay: "animation-delay-500",
    },
  ], [avatarUrls]);

  const consultants = useMemo(() => [
    {
      id: "ram",
      name: "MR. RAM SINGH DANGOL",
      role: "FINANCE AND AUDIT CONSULTANT",
      qualification: "",
      avatar: avatarUrls[5],
      delay: "animation-delay-300",
    },
    {
      id: "deeppesh",
      name: "MR. DEEPPESH PRADHAN",
      role: "CONSULTANT, BUSINESS MANAGEMENT",
      qualification: "Experience in management for about 3 decades",
      avatar: avatarUrls[6],
      delay: "animation-delay-400",
    },
    {
      id: "balaram",
      name: "MR. BALARAM NAGA",
      role: "OFFICER ADMINISTRATIONS",
      qualification: "",
      avatar: avatarUrls[7],
      delay: "animation-delay-500",
    },
  ], [avatarUrls]);

  const associationExperts = useMemo(() => [
    "Electrical Engineers",
    "Sanitary Engineers",
    "HAVC experts",
    "Artists",
    "Exhibitors",
    "Experienced and highly skilled workforce",
  ], []);

  const craftsmen = useMemo(() => [
    "Carpentry",
    "Flooring",
    "Ceiling",
    "Paint",
    "All other interior construction & furnishing and decoration",
  ], []);

  // Intersection Observer callback with useCallback to prevent recreation
  const handleIntersection = useCallback((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
        // Unobserve after animation triggers to improve performance
        observerRef.current?.unobserve(entry.target);
      }
    });
  }, []);

  useEffect(() => {
    const options = { threshold: 0.15, rootMargin: "20px" };

    observerRef.current = new IntersectionObserver(handleIntersection, options);

    const elements = document.querySelectorAll('[id^="team-"], [id^="consultant-"]');
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, [handleIntersection]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-green-50/30 to-emerald-50/50 py-12 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-green-200/20 to-emerald-200/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-float"></div>
      <div
        className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-green-200/20 to-emerald-200/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 animate-float"
        style={{ animationDelay: "1s" }}
      ></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center px-3 py-1.5 bg-green-100/50 rounded-full mb-4">
            <span className="font-inter text-green-700 text-xs font-medium tracking-wide uppercase">
              KEEN ENTERPRISES
            </span>
          </div>

          <h2 className="font-playfair text-3xl lg:text-4xl font-bold mb-4">
            <span className="gradient-text">RESOURCES</span>
          </h2>

          <div className="w-16 h-0.5 bg-gradient-to-r from-green-500 to-emerald-600 mx-auto rounded-full mb-6"></div>

          <p className="font-inter text-gray-600 text-base max-w-2xl mx-auto leading-relaxed">
            Meet our talented team of professionals and discover our extensive
            network of skilled craftsmen and industry experts.
          </p>
        </div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 mb-12">
          {teamMembers.map((member) => (
            <TeamMemberCard
              key={member.id}
              id={member.id}
              name={member.name}
              role={member.role}
              qualification={member.qualification}
              avatar={member.avatar}
              delay={member.delay}
              isVisible={isVisible[`team-${member.id}`]}
            />
          ))}
        </div>

        {/* Section Divider */}
        <div className="section-divider h-8 mb-10 flex items-center justify-center">
          <div className="inline-flex items-center space-x-2">
            <div className="w-8 h-0.5 bg-gradient-to-r from-transparent to-green-500"></div>
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <div className="w-8 h-0.5 bg-gradient-to-l from-transparent to-green-500"></div>
          </div>
        </div>

        {/* Association Section */}
        <div className="mb-10">
          <div className="text-center mb-8">
            <h3 className="font-playfair text-2xl lg:text-3xl font-bold mb-4">
              <span className="gradient-text">ASSOCIATION</span>
            </h3>
            <div className="w-16 h-0.5 bg-gradient-to-r from-green-500 to-emerald-600 mx-auto rounded-full mb-4"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Left Column - Consultants */}
            <div>
              <h4 className="font-playfair text-xl font-bold text-gray-800 mb-6 text-center lg:text-left">
                Key Consultants
              </h4>
              <div className="space-y-4">
                {consultants.map((consultant) => (
                  <TeamMemberCard
                    key={consultant.id}
                    id={consultant.id}
                    name={consultant.name}
                    role={consultant.role}
                    qualification={consultant.qualification}
                    avatar={consultant.avatar}
                    delay={consultant.delay}
                    isVisible={isVisible[`consultant-${consultant.id}`]}
                    type="consultant"
                  />
                ))}
              </div>
            </div>

            {/* Right Column - Experts & Craftsmen */}
            <div className="space-y-6">
              <div
                id="team-experts"
                className={`association-card bg-white/80 backdrop-blur-xl rounded-xl p-6 ${isVisible["team-experts"]
                  ? "animate-slide-in-right animation-delay-200"
                  : "opacity-0"
                  }`}
              >
                <h4 className="font-playfair text-xl font-bold text-gray-800 mb-4">
                  Expert Network
                </h4>
                <p className="font-inter text-gray-600 mb-3 text-sm">
                  Experts in related fields such as:
                </p>
                <ul className="space-y-2">
                  {associationExperts.map((expert, index) => (
                    <li key={index} className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2 flex-shrink-0"></div>
                      <span className="font-inter text-gray-700 text-xs">
                        {expert}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                id="team-craftsmen"
                className={`association-card bg-white/80 backdrop-blur-xl rounded-xl p-6 ${isVisible["team-craftsmen"]
                  ? "animate-slide-in-right animation-delay-400"
                  : "opacity-0"
                  }`}
              >
                <h4 className="font-playfair text-xl font-bold text-gray-800 mb-4">
                  Skilled Craftsmen
                </h4>
                <p className="font-inter text-gray-600 mb-3 text-sm">
                  Craftsmen specialized in:
                </p>
                <ul className="space-y-2">
                  {craftsmen.map((craft, index) => (
                    <li key={index} className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2 flex-shrink-0"></div>
                      <span className="font-inter text-gray-700 text-xs">
                        {craft}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom decorative element */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center space-x-2">
            <div className="w-8 h-0.5 bg-gradient-to-r from-transparent to-green-500"></div>
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <div className="w-8 h-0.5 bg-gradient-to-l from-transparent to-green-500"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Team;