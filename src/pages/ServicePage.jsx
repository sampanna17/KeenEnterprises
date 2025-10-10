import { useState } from "react";
import interiorDesignImg from "../assets/services1.jpg";
import consultancyImg from "../assets/services2.png";
import projectMgmtImg from "../assets/services3.jpg";
import turnkeyImg from "../assets/services4.jpg";
import ServiceDetailPage from "../components/ServiceDetailPage";
import { LayoutTemplate, Users, ClipboardList, Building2 } from "lucide-react";
import InteriorService from "../components/InteriorService";
import ConsultancyService from "../components/ConsultancyService";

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
      {currentView === "detail" ? (
        <ServiceDetailPage
          selectedServiceId={selectedServiceId}
          onBack={handleBackToServices}
        />
      ) : (
        <>
          <div className="text-center pt-12 px-6 md:px-12 bg-[#f5f3ef]">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-serif text-[#3D9B7B] transition-all duration-300">
              Our Services
            </h1>
            <div className="mt-3 mx-auto w-24 h-1 bg-[#3D9B7B] rounded-full "></div>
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
    <div className="relative px-4 overflow-hidden mb-10 bg-[#f5f3ef]">
      <InteriorService />
      <ConsultancyService />
      <div className="relative max-w-7xl mx-auto">
        <div className="relative z-10 rounded-3xl overflow-hidden px-5 py-4">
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
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row items-start lg:items-center relative">
        <div className="w-full lg:w-3/4">
          <img
            src={service.image}
            alt={service.alt}
            className="w-full h-52 lg:h-[260px] rounded-3xl object-cover"
          />
        </div>

        <div className="w-full lg:w-4/8 mt-8 lg:mt-0 lg:ml-[-130px] z-10">
          <div
            className="text-[#f5f3ef] rounded-3xl bg-[#318167] shadow-2xl p-4 lg:p-4 xl:p-5 w-full"
          >
            <div className="mb-4 text-[#f5f3ef]">{service.icon}</div>
            <h2 className="text-xs md:text-sm font-bold mb-2 font-sans">
              {service.title}
            </h2>
            <p className="text-xs md:text-sm mb-4 leading-snug font-sans">
              {service.description}
            </p>
            <div className="flex justify-end">
              <button
                onClick={() => onLearnMore(service.id)}
                className="text-[#f5f3ef] text-xs md:text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all duration-200"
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
