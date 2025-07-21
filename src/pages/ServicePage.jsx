import { useState } from "react";
import photohero from "../assets/services-bg.jpg";
import interiorDesignImg from "../assets/services1.jpg";
import consultancyImg from "../assets/services2.png";
import projectMgmtImg from "../assets/services3.jpg";
import turnkeyImg from "../assets/services4.jpg";
import Navbar from "../components/common/Navbar";
import ServiceDetailPage from "../components/ServiceDetailPage";

import { LayoutTemplate, Users, ClipboardList, Building2 } from "lucide-react";

function ServicePage() {
  const [currentView, setCurrentView] = useState("services");
  const [selectedServiceId, setSelectedServiceId] = useState(null);

  const handleLearnMore = (serviceId) => {
    setSelectedServiceId(serviceId);
    setCurrentView("detail");
  };

  const handleBackToServices = () => {
    setCurrentView("services");
    setSelectedServiceId(null);
  };

  return (
    <>
      <Navbar />
      {currentView === "detail" ? (
        <ServiceDetailPage
          selectedServiceId={selectedServiceId}
          onBack={handleBackToServices}
        />
      ) : (
        <>
          <div className="text-center pt-22 pb-6 px-6 md:px-12">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-serif bg-gradient-to-r from-green-900 via-green-700 to-emerald-600 text-transparent bg-clip-text drop-shadow-md transition-all duration-300">
              Our Services
            </h1>

            <div className="mt-3 mx-auto w-24 h-1 bg-gradient-to-r from-green-800 via-green-600 to-emerald-500 rounded-full shadow-md"></div>
          </div>

          <ServicesSection onLearnMore={handleLearnMore} />
        </>
      )}
    </>
  );
}

export default ServicePage;

function ServicesSection({ onLearnMore }) {
  const services = [
    {
      id: "interior-design",
      title: "Interior Design",
      description:
        "Transform your space with our creative and functional design solutions.",
      image: interiorDesignImg,
      icon: <LayoutTemplate size={24} />,
      alt: "Modern interior design with built-in shelving and comfortable seating",
    },
    {
      id: "consultancy",
      title: "Interior Consultancy",
      description:
        "Transform your space with our creative and functional design solutions.",
      image: consultancyImg,
      icon: <Users size={24} />,
      alt: "Professional consultation meeting with two men discussing plans",
    },
    {
      id: "project-management",
      title: "Project Management",
      description:
        "Transform your space with our creative and End-to-end coordination.",
      image: projectMgmtImg,
      icon: <ClipboardList size={24} />,
      alt: "Construction team with hard hats reviewing project plans",
    },
    {
      id: "turnkey-construction",
      title: "Turnkey Construction",
      description:
        "Transform your space with our creative and functional design solutions.",
      image: turnkeyImg,
      icon: <Building2 size={24} />,
      alt: "Finished interior space with modern furniture and built-in storage",
    },
  ];

  return (
    // <div className="relative py-5 px-6 md:px-12 overflow-hidden">
    //   <div
    //     className="absolute inset-0 z-0 rounded-3xl overflow-hidden py-5 sm:px-12"
    //     style={{
    //       filter: "blur(8px)",
    //       backgroundImage: `url(${photohero})`,
    //       backgroundSize: "cover",
    //       backgroundPosition: "center",
    //       backgroundRepeat: "no-repeat",
    //       transform: "scale(1.05)",
    //     }}
    //   ></div>

    //   <div className="relative z-10 max-w-7xl mx-auto rounded-3xl overflow-hidden">
    //     <div className="grid grid-cols-1 lg:grid-cols-2 overflow-visible">
    //       {services.map((service, index) => (
    //         <div
    //           key={service.id}
    //           className={`animate-fade-in animate-delay-${(index + 1) * 100}`}
    //         >
    //           <ServiceCard service={service} onLearnMore={onLearnMore} />
    //         </div>
    //       ))}
    //     </div>
    //   </div>
    // </div>
    <div className="relative py-5 px-4 overflow-hidden">
      <div className="relative max-w-7xl mx-auto">
        <div className="absolute inset-0 z-0 rounded-3xl overflow-hidden">
          <img
            src={photohero}
            alt="blurred background"
            className="w-full h-full object-cover filter blur-lg scale-x-110"
          />
        </div>

        <div className="relative z-10 rounded-3xl overflow-hidden px-15 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {services.map((service, index) => (
              <div
                key={service.id}
                className={`animate-fade-in animate-delay-${(index + 1) * 100}`}
              >
                <ServiceCard service={service} onLearnMore={onLearnMore} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ServiceCard({ service, onLearnMore }) {
  return (
    <div className="max-w-6xl mx-auto px-4 py-7">
      <div className="flex flex-col lg:flex-row items-start lg:items-center relative">
        <div className="w-full lg:w-3/4">
          <img
            src={service.image}
            alt={service.alt}
            className="w-full h-52 lg:h-[240px] rounded-3xl object-cover"
          />
        </div>

        <div className="w-full lg:w-5/8 mt-8 lg:mt-0 lg:ml-[-130px] z-10">
          <div
            className="text-black rounded-3xl shadow-2xl p-4 lg:p-4 xl:p-5 w-full"
            style={{
              backgroundColor: "#0DC941",
              background:
                "radial-gradient(circle, rgba(13, 201, 65, 1) 0%, rgba(41, 150, 73, 1) 49%)",
            }}
          >
            <div className="mb-4 text-black">{service.icon}</div>
            <h2 className="text-xs md:text-sm font-bold mb-2 font-sans">
              {service.title}
            </h2>
            <p className="text-xs md:text-sm mb-4 leading-snug font-sans">
              {service.description}
            </p>
            <div className="flex justify-end">
              <button
                onClick={() => onLearnMore(service.id)}
                className="text-black text-xs md:text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all duration-200"
              >
                Learn More
                <svg
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                >
                  <line x1="5" y1="8" x2="11" y2="8" />
                  <polyline points="8 5 11 8 8 11" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
