import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const Project = () => {
  const [isVisible, setIsVisible] = useState({});
  const [showMoreWorks, setShowMoreWorks] = useState(false);
  const [selectedSector, setSelectedSector] = useState("All");
  const [displayCount, setDisplayCount] = useState(10);
  const observerRef = useRef(null);
  const navigate = useNavigate();

  const handleStartProject = () => {
    navigate("/contact-us");
    setTimeout(() => {
      const contactSection = document.getElementById("contact-form");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 100);
  };

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('[id^="work-"]');
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, [showMoreWorks]);

  // Valued Clients data with sectors
  const valuedClients = [
    // FINANCIAL SECTOR
    { 
      name: "MEGA BANK NEPAL LIMITED", 
      description: "Corporate Office, Kantipath, Kathmandu",
      sector: "Financial Sector"
    },
    { 
      name: "Shangrilla Development Bank Limited", 
      description: "Head Office, Bharatpur Branch & New Road Branch",
      sector: "Financial Sector"
    },
    { 
      name: "SUNRISE BANK LIMITED", 
      description: "Sankhamul Branch, Sita Paila Branch, Hetauda Branch, & priority banking lounge at Main Branch Gairidhara and Gabahal Branch",
      sector: "Financial Sector"
    },
    { 
      name: "PRUDENTIAL INSURANCE CO LTD", 
      description: "Corporate Office, Kamaladi, Kathmandu, Nepal",
      sector: "Financial Sector"
    },
    { 
      name: "GURANS INSURANCE CO LTD", 
      description: "Corporate Office, Tin Kune, Kathmandu",
      sector: "Financial Sector"
    },
    { 
      name: "IME FINANCIAL INSTITUTION LTD", 
      description: "Corporate Office and Main Branch at Pani Pokhari, Kathmandu, Nepal",
      sector: "Financial Sector"
    },
    { 
      name: "ORIENTAL INSURANCE OFFICE", 
      description: "Kantipath, Kathmandu, Nepal",
      sector: "Financial Sector"
    },
    { 
      name: "DCBL BANK LTD", 
      description: "Head Office, Kamaladi, Kathmandu & extension work at Head Office at Kathmandu Plaza, Banepa Branch, Gabahal Branch and Bhairahawa Branch",
      sector: "Financial Sector"
    },
    { 
      name: "KASTHAMANDAP DEVELOPMENT BANK LTD", 
      description: "Corporate Office and Main Branch at Tamarakar Plaza, New Road, Kathmandu & Branch Offices Chabahil Branch, Gongabu Branch, Satdobato Branch, and Pulchowk Branch",
      sector: "Financial Sector"
    },
    
    // PRIVATE SECTORS - ADDITIONAL CLIENTS
    { 
      name: "Sunshine Resort", 
      description: "Pokhara (Hospitality)",
      sector: "Private Sectors"
    },
    { 
      name: "Eos Web Solutions Pvt Ltd", 
      description: "Kathmandu (Private Organization)",
      sector: "Private Sectors"
    },
    { 
      name: "GP Constructions Pvt Ltd", 
      description: "Kathmandu (Private Organization)",
      sector: "Private Sectors"
    },
    { 
      name: "Lord Buddha Education Foundation", 
      description: "Kathmandu (Private Organization - Education)",
      sector: "Private Sectors"
    },
    { 
      name: "Astra Development Network", 
      description: "Shuvam Housing - Dhapasi",
      sector: "Private Sectors"
    },
    { 
      name: "Perfetti Van Melle Nepal Pvt Ltd", 
      description: "Lalitpur (Private organization) - Also in Multinationals",
      sector: "Private Sectors"
    },
    // Existing Private Sector clients
    { 
      name: "NEUPANE LAW ASSOCIATES", 
      description: "Central Business Plaza, Thapathali, Kathmandu",
      sector: "Private Sectors"
    },
    { 
      name: "EVENT SOLUTIONS P LTD", 
      description: "Jwagal, Lalitpur",
      sector: "Private Sectors"
    },
    { 
      name: "HONGSHAI SHIVAM CEMENT P LTD", 
      description: "Head Office, Naxal, Kathmandu, Nepal",
      sector: "Private Sectors"
    },
    { 
      name: "OPPO MOBILE P LTD", 
      description: "Kamal Pokhari, Nepal",
      sector: "Private Sectors"
    },
    { 
      name: "DIREC NEPAL P LTD", 
      description: "Tripureshwor, Kathmandu, Nepal",
      sector: "Private Sectors"
    },
    { 
      name: "CALL MOBILITY P LTD - HUAWEI MOBILE", 
      description: "Putali Sadak, Kathmandu, Nepal",
      sector: "Private Sectors"
    },
    { 
      name: "V. G. AUTOMOBILE P LTD", 
      description: "Teku, Kathmandu, Nepal",
      sector: "Private Sectors"
    },
    { 
      name: "SMART TELECOM P LTD", 
      description: "Corporate Office, Kumaripati, Lalitpur, Nepal",
      sector: "Private Sectors"
    },
    { 
      name: "AIR KASTHAMANDAP", 
      description: "Sinamangal, Kathmandu, Nepal",
      sector: "Private Sectors"
    },
    { 
      name: "MOUNTAIN ENERGY P LTD", 
      description: "IME Complex, Pani Pokhari, Kathmandu",
      sector: "Private Sectors"
    },
    { 
      name: "POKHARA TRAVELS AND TOURS P LTD", 
      description: "Hatisar, Kathmandu, Nepal",
      sector: "Private Sectors"
    },
    { 
      name: "HIMALAYAN SNACKS P LTD", 
      description: "Naxal, Kathmandu",
      sector: "Private Sectors"
    },
    { 
      name: "TRIVENI BYAPAR CO LTD", 
      description: "Triveni Complex, Putali Sadak, Kathmandu",
      sector: "Private Sectors"
    },
    { 
      name: "SKY BROADBAND PVT. LTD", 
      description: "An Internet Service Provider, Lagankhel, Lalitpur",
      sector: "Private Sectors"
    },
    
    // GOVERNMENT, INGO, AND NGO
    { 
      name: "FHI", 
      description: "An USAID Project, Baluwatar",
      sector: "Government, INGO, and NGO"
    },
    { 
      name: "AED", 
      description: "An USAID Project, Baluwatar, Kathmandu",
      sector: "Government, INGO, and NGO"
    },
    { 
      name: "NEPAL OIL CORPORATION", 
      description: "Head Office, Babarmahal, Kathmandu",
      sector: "Government, INGO, and NGO"
    },
    { 
      name: "WORLD HEALTH ORGANIZATION (WHO)", 
      description: "Nepal Country Office, Kopundole, Lalitpur",
      sector: "Government, INGO, and NGO"
    },
    { 
      name: "UNDP – ELECTORAL SYSTEM – ELECTION COMMISSION", 
      description: "Media Center, Kantipath, Kathmandu",
      sector: "Government, INGO, and NGO"
    },
    { 
      name: "NEPAL EXPORT AND TRADE PROMOTION CENTER", 
      description: "Pulchowk, Lalitpur",
      sector: "Government, INGO, and NGO"
    },
    { 
      name: "NEPAL TELECOM", 
      description: "Computer Department, Jawalakhel",
      sector: "Government, INGO, and NGO"
    },
    { 
      name: "Chinese Cultural Center", 
      description: "Maharajgunj Kathmandu, Nepal",
      sector: "Government, INGO, and NGO"
    },
    
    // HOTEL, RETAIL SHOPS, AND RESTAURANTS
    { 
      name: "MIT HOLDINGS NEPAL LIMITED (HOTEL SHERATON)", 
      description: "Thamel, Nepal - Consultancy for MEP drawing, Re-arrange of design of SPA, Guest Rooms, Suite Rooms, Handicap rooms, Preparation of Bill of Quantity",
      sector: "Hotel, Retail Shops, and Restaurants"
    },
    { 
      name: "YALA KOSHELI GHAR", 
      description: "Handicraft Showroom, Patan Dhoka, Lalitpur",
      sector: "Hotel, Retail Shops, and Restaurants"
    },
    { 
      name: "SWASTIK SWEETS AND SNACKS", 
      description: "New Road, Kathmandu, Nepal",
      sector: "Hotel, Retail Shops, and Restaurants"
    },
    { 
      name: "ABSOLUTE BAR P LTD", 
      description: "Pulchowk, Lalitpur",
      sector: "Hotel, Retail Shops, and Restaurants"
    },
    { 
      name: "PERIWINKLE CHILDREN GARMENT OUTLET", 
      description: "Blue Star Complex, Thapathali, Sherpa Mall Durbar Marg and City Center, Kamal Pokhari",
      sector: "Hotel, Retail Shops, and Restaurants"
    },
    { 
      name: "VIRGIN MOBILE SHOWROOM", 
      description: "Tamrakar Complex, Pako, New Road, Kathmandu, Nepal",
      sector: "Hotel, Retail Shops, and Restaurants"
    },
    { 
      name: "ABHINANDAN", 
      description: "Exclusive Ladies Saari Showroom, City Centre, Kamal Pokhari",
      sector: "Hotel, Retail Shops, and Restaurants"
    },
    { 
      name: "FRENCH GALLERY", 
      description: "Gents Garment Shop, City Centre, Kamal Pokhari",
      sector: "Hotel, Retail Shops, and Restaurants"
    },
    { 
      name: "GYLURXL", 
      description: "Gents Garment Shop, Basantapur, Kathmandu, Nepal",
      sector: "Hotel, Retail Shops, and Restaurants"
    },
    { 
      name: "SHRESTHA OPTICALS", 
      description: "Pulchowk, Lalitpur, Nepal",
      sector: "Hotel, Retail Shops, and Restaurants"
    },
    { 
      name: "IMS PVT. LTD", 
      description: "Various SIS (smartphone displays) of Samsung Brand mobile",
      sector: "Hotel, Retail Shops, and Restaurants"
    },
    { 
      name: "TRIVENI BYAPAR CO PVT. LTD", 
      description: "Yasuda brand home appliances showcase at various stores in various cities",
      sector: "Hotel, Retail Shops, and Restaurants"
    },
    
    // HOSPITALS AND RECREATION CENTER
    { 
      name: "SPARSH DENTAL AND SKIN CLINIC", 
      description: "Pulchowk, Lalitpur, Nepal",
      sector: "Hospitals and Recreation Center"
    },
    { 
      name: "MIDAT HOSPITAL", 
      description: "Lagankhel, Lalitpur, Nepal",
      sector: "Hospitals and Recreation Center"
    },
    { 
      name: "KIST MEDICAL COLLEGE", 
      description: "Imdadoole, Lalitpur, Nepal - Nursing Counters, Private Wards rooms, Pharmacy, Offices, meeting room, Classrooms, Auditorium",
      sector: "Hospitals and Recreation Center"
    },
    { 
      name: "CHAITANYA WELLNESS SPA", 
      description: "Bakundole, Lalitpur",
      sector: "Hospitals and Recreation Center"
    },
    { 
      name: "Annapurna Health Care Center", 
      description: "Banepa, Kavre, Nepal",
      sector: "Hospitals and Recreation Center"
    },
    
    // MULTINATIONALS - Added the multinational clients here as well
    { 
      name: "Sita World Travels Pvt Ltd", 
      description: "Kopundole, Lalitpur",
      sector: "Multinationals"
    },
    { 
      name: "Perfetti Van Melle Nepal Pvt. Ltd", 
      description: "Pulchowk, Lalitpur, Nepal",
      sector: "Multinationals"
    },
    { 
      name: "Oppo Mobile Pvt Ltd", 
      description: "Various locations",
      sector: "Multinationals"
    },
    { 
      name: "Hongsi Shivam Cement Pvt. Ltd", 
      description: "Various locations",
      sector: "Multinationals"
    },
    
    // RESIDENTIAL PROJECT
    { 
      name: "DEEP HOUSING AT POKHARA", 
      description: "Developed by Roadshow Real Estate Private Limited - Design & planning of 4 different types of houses, Design & planning of apartments, Design and planning of Grocery shop, Interior construction and furnishing of 4 mockup Houses",
      sector: "Residential Project"
    },
    { 
      name: "NUMEROUS RESIDENTIAL PROJECTS", 
      description: "Individual Houses, Apartments, and Quarters",
      sector: "Residential Project"
    },
  ];

  const sectors = [
    "All",
    "Financial Sector",
    "Private Sectors",
    "Government, INGO, and NGO",
    "Hotel, Retail Shops, and Restaurants",
    "Hospitals and Recreation Center",
    "Multinationals",
    "Residential Project"
  ];

  const filteredClients = selectedSector === "All" 
    ? valuedClients 
    : valuedClients.filter(client => client.sector === selectedSector);

  const displayedClients = filteredClients.slice(0, displayCount);
  const hasMoreClients = displayCount < filteredClients.length;

  const handleShowMore = () => {
    setDisplayCount(prev => prev + 10);
  };

  const handleShowLess = () => {
    setDisplayCount(10);
  };

  // Reset display count when sector changes
  useEffect(() => {
    setDisplayCount(10);
  }, [selectedSector]);

  const featuredWorks = [
    {
      id: "corporate-office",
      type: "CORPORATE OFFICE DESIGN",
      description: "Complete interior design and renovation for leading financial institutions",
      icon: "🏢",
      color: "bg-gradient-to-br from-blue-50 to-blue-100",
      borderColor: "border-blue-200",
      textColor: "text-blue-600",
      iconBg: "bg-blue-100"
    },
    {
      id: "bank-branches",
      type: "BANK BRANCH DESIGN",
      description: "Modern branch offices and priority banking lounges with optimal workflow",
      icon: "🏦",
      color: "bg-gradient-to-br from-emerald-50 to-green-100",
      borderColor: "border-emerald-200",
      textColor: "text-emerald-600",
      iconBg: "bg-emerald-100"
    },
    {
      id: "head-office",
      type: "HEAD OFFICE DESIGN",
      description: "Executive offices and administrative spaces for corporate headquarters",
      icon: "🎯",
      color: "bg-gradient-to-br from-purple-50 to-purple-100",
      borderColor: "border-purple-200",
      textColor: "text-purple-600",
      iconBg: "bg-purple-100"
    },
    {
      id: "insurance-office",
      type: "INSURANCE OFFICE DESIGN",
      description: "Professional spaces for insurance companies with client meeting areas",
      icon: "🛡️",
      color: "bg-gradient-to-br from-amber-50 to-amber-100",
      borderColor: "border-amber-200",
      textColor: "text-amber-600",
      iconBg: "bg-amber-100"
    },
  ];

  const additionalWorks = [
    {
      id: "financial-institution",
      type: "FINANCIAL INSTITUTION DESIGN",
      description: "Complete design solutions for various financial service providers",
      icon: "💰",
      color: "bg-gradient-to-br from-teal-50 to-cyan-100",
      borderColor: "border-teal-200",
      textColor: "text-teal-600",
      iconBg: "bg-teal-100"
    },
    {
      id: "development-bank",
      type: "DEVELOPMENT BANK DESIGN",
      description: "Modern banking facilities for development banks across regions",
      icon: "📈",
      color: "bg-gradient-to-br from-rose-50 to-pink-100",
      borderColor: "border-rose-200",
      textColor: "text-rose-600",
      iconBg: "bg-rose-100"
    },
    {
      id: "multi-branch",
      type: "MULTI-BRANCH PROJECTS",
      description: "Consistent design implementation across multiple branch locations",
      icon: "🌐",
      color: "bg-gradient-to-br from-violet-50 to-violet-100",
      borderColor: "border-violet-200",
      textColor: "text-violet-600",
      iconBg: "bg-violet-100"
    },
    {
      id: "premium-lounges",
      type: "PREMIUM BANKING LOUNGES",
      description: "Exclusive VIP and priority banking areas with luxury finishes",
      icon: "⭐",
      color: "bg-gradient-to-br from-yellow-50 to-yellow-100",
      borderColor: "border-yellow-200",
      textColor: "text-yellow-600",
      iconBg: "bg-yellow-100"
    },
  ];

  const workTypes = ["Corporate Office", "Bank Branches", "Head Office", "Insurance Office", "Financial Institutions"];

  const renderWorkCard = (work, index, isFeatured = false) => (
    <div
      key={work.id}
      id={`work-${work.id}`}
      className={`
        group relative overflow-hidden rounded-2xl 
        ${work.color} ${work.borderColor} border
        transition-all duration-500 hover:scale-[1.02] hover:-translate-y-2
        shadow-lg hover:shadow-2xl
        ${isVisible[`work-${work.id}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
      `}
      style={{ 
        transitionDelay: `${index * 100}ms`,
        transitionProperty: 'opacity, transform'
      }}
    >
      {/* Accent border on left */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#6B7F59] to-[#8AA67A]"></div>
      
      <div className="p-8 flex flex-col h-full">
        {/* Icon Section */}
        <div className="mb-6">
          <div className={`inline-flex p-4 rounded-xl ${work.iconBg} mb-4 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
            <span className="text-3xl">{work.icon}</span>
          </div>
        </div>

        {/* Work Type */}
        <h3 className={`font-playfair text-2xl font-bold ${work.textColor} mb-4 leading-tight`}>
          {work.type}
        </h3>

        {/* Description */}
        <p className="font-inter text-gray-600 text-sm leading-relaxed mb-6 flex-1">
          {work.description}
        </p>

        {/* Bottom indicator */}
        <div className="mt-auto pt-6 border-t border-gray-200/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></div>
              <span className="font-inter text-xs text-gray-500">
                Specialized Service
              </span>
            </div>
            <svg className="w-5 h-5 text-gray-400 group-hover:text-[#6B7F59] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-[#6B7F59]/10 to-[#8AA67A]/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-[#6B7F59]/10 to-[#8AA67A]/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12">
        {/* Header Section - FEATURED WORK CATEGORIES */}
        {/* <div className="text-center mb-16">
          <div className="mb-8">
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#6B7F59]/10 to-[#8AA67A]/10 rounded-full mb-6">
              <span className="font-inter text-[#6B7F59] text-sm font-semibold tracking-wide uppercase">
                OUR EXPERTISE PORTFOLIO
              </span>
            </div> */}

            {/* <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6B7F59] to-[#8AA67A]">
                FEATURED WORK
              </span>
              <br />
              <span className="text-gray-800">CATEGORIES</span>
            </h1>

            <div className="w-32 h-1.5 bg-gradient-to-r from-[#6B7F59] to-[#8AA67A] mx-auto rounded-full mb-8"></div>

            <p className="font-inter text-gray-600 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed">
              Specializing in sophisticated commercial interiors for Nepal's leading financial sector. 
              Our portfolio showcases diverse expertise in creating functional, beautiful spaces.
            </p>
          </div>
        </div> */}

        {/* Valued Clients Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#6B7F59]/10 to-[#8AA67A]/10 rounded-full mb-6">
              <span className="font-inter text-[#6B7F59] text-sm font-semibold tracking-wide uppercase">
                TRUSTED BY INDUSTRY LEADERS
              </span>
            </div>
            
            <h2 className="font-playfair text-5xl font-bold text-gray-800 mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6B7F59] to-[#8AA67A]">
                VALUED CLIENTS
              </span>
            </h2>
            
            <p className="font-inter text-gray-600 text-lg max-w-2xl mx-auto">
              We're proud to have worked with diverse organizations across Nepal, delivering exceptional interior solutions.
            </p>
          </div>

          {/* Sector Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {sectors.map((sector) => (
              <button
                key={sector}
                onClick={() => setSelectedSector(sector)}
                className={`px-5 py-2.5 rounded-full font-inter font-medium transition-all duration-300 ${
                  selectedSector === sector
                    ? "bg-gradient-to-r from-[#6B7F59] to-[#8AA67A] text-white shadow-lg"
                    : "bg-white backdrop-blur-sm border border-[#6B7F59]/20 text-gray-700 hover:bg-[#6B7F59] hover:text-white hover:border-[#6B7F59]"
                }`}
              >
                {sector}
              </button>
            ))}
          </div>

          {/* Clients Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {displayedClients.map((client, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl p-6 border border-gray-200 hover:border-[#6B7F59] transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="flex items-start mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#6B7F59]/20 to-[#8AA67A]/20 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                    <span className="font-inter font-bold text-[#6B7F59] text-lg">
                      {client.name.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-inter font-bold text-gray-800 text-lg mb-2">
                      {client.name}
                    </h3>
                    <p className="font-inter text-gray-600 text-sm leading-relaxed mb-3">
                      {client.description}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600 group-hover:bg-[#6B7F59]/10 group-hover:text-[#6B7F59] transition-colors duration-300">
                    {client.sector}
                  </span>
                  
                  <svg className="w-5 h-5 text-gray-400 group-hover:text-[#6B7F59] transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            ))}
          </div>

          {/* Show More/Less Buttons */}
          <div className="text-center pt-6 border-t border-gray-200">
            <div className="flex flex-col items-center justify-center gap-4">
              <p className="font-inter text-gray-500 text-sm">
                Showing <span className="font-bold text-[#6B7F59]">{displayedClients.length}</span> of <span className="font-bold text-[#6B7F59]">{filteredClients.length}</span> clients in <span className="font-bold text-[#6B7F59]">{selectedSector}</span>
              </p>
              
              {hasMoreClients && (
                <button
                  onClick={handleShowMore}
                  className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#6B7F59] to-[#8AA67A] text-white font-inter font-semibold rounded-full hover:shadow-xl hover:scale-105 transition-all duration-300"
                >
                  <span className="mr-2">Show More Clients</span>
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
              )}

              {displayCount > 10 && (
                <button
                  onClick={handleShowLess}
                  className="inline-flex items-center px-6 py-3 bg-gray-100 text-gray-700 font-inter font-semibold rounded-full hover:bg-gray-200 hover:scale-105 transition-all duration-300"
                >
                  <span className="mr-2">Show Less</span>
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 15l7-7 7 7"
                    />
                  </svg>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Featured Works Grid */}
        {/* <div className="mb-16">
          <h2 className="font-playfair text-3xl font-bold text-center text-gray-800 mb-12">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6B7F59] to-[#8AA67A]">
              FEATURED PROJECT TYPES
            </span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
            {featuredWorks.map((work, index) =>
              renderWorkCard(work, index, true)
            )}
          </div>
        </div> */}

        {/* Show More Button for Work Types */}
        {/* <div className="text-center mb-16">
          <button
            onClick={() => setShowMoreWorks(!showMoreWorks)}
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-[#6B7F59] to-[#8AA67A] text-white font-inter font-semibold rounded-full hover:shadow-xl hover:scale-105 transition-all duration-300"
          >
            <span className="mr-3">
              {showMoreWorks ? "Show Less Categories" : "View More Work Types"}
            </span>
            <svg
              className={`w-5 h-5 transition-transform duration-300 ${showMoreWorks ? "rotate-180" : ""
                }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
        </div> */}

        {/* Additional Works - Expandable */}
        <div className={`transition-all duration-500 overflow-hidden ${showMoreWorks ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"}`}>
          <h3 className="font-playfair text-3xl font-bold text-center text-gray-800 mb-12">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6B7F59] to-[#8AA67A]">
              ADDITIONAL EXPERTISE
            </span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {additionalWorks.map((work, index) =>
              renderWorkCard(work, index + 4, false)
            )}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-[#6B7F59] to-[#8AA67A] rounded-3xl p-8 sm:p-12 mb-16">
          <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-white mb-4">
            Transform Your Commercial Space
          </h3>
          <p className="font-inter text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Experience the same professional excellence that has made us the preferred choice for Nepal's leading financial institutions.
          </p>
          <button 
            onClick={handleStartProject} 
            className="inline-flex items-center px-8 py-4 bg-white text-[#6B7F59] font-inter font-semibold rounded-full hover:bg-gray-50 transition-all duration-300 hover:scale-105 shadow-lg"
          >
            Start Your Project
            <svg
              className="w-5 h-5 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </button>
        </div>

        {/* Bottom decorative element */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center justify-center space-x-3">
            <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-[#6B7F59]"></div>
            <div className="w-3 h-3 bg-[#6B7F59] rounded-full"></div>
            <div className="font-inter text-[#6B7F59] text-sm font-medium tracking-wider">
              KEEN ENTERPRISES • PROFESSIONAL INTERIORS
            </div>
            <div className="w-3 h-3 bg-[#6B7F59] rounded-full"></div>
            <div className="w-12 h-0.5 bg-gradient-to-l from-transparent to-[#6B7F59]"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Project;