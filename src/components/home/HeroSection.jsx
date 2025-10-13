import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom"
import frame from "../../assets/hero/Frame.png";

const HeroSection = () => {
    const [isVisible, setIsVisible] = useState(false);
    const navigate = useNavigate();

    const handleStartProject = () => {
        navigate("/contact-us")
        setTimeout(() => {
            const contactSection = document.getElementById("contact-form")
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: "smooth", block: "start" })
            }
        }, 100)
    }

    useEffect(() => {
        setIsVisible(true);
    }, []);

    return (
        <section
            className="relative min-h-[calc(100vh-60px)] sm:min-h-[calc(100vh-70px)] md:min-h-[calc(100vh-80px)]   lg:min-h-[calc(100vh-90px)] flex items-center justify-center overflow-hidden"
        >
            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src={frame}
                    alt="Luxury Interior Design Background"
                    className="w-full h-full object-cover"
                />
                {/* Dark overlay for better text readability */}
                <div className="absolute inset-0 bg-black/50"></div>
                {/* Optional gradient overlay for extra depth */}
                <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-transparent to-black/40"></div>
            </div>

            {/* Content Container */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ">
                <div className="space-y-8">
                    {/* Subtitle */}
                    <div className={`transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                        <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full">
                            <span className="w-2 h-2 bg-[#81946B] rounded-full animate-pulse"></span>
                            <span className="text-white/80 text-sm font-light tracking-widest uppercase">
                                Interior Design Studio
                            </span>
                        </div>
                    </div>

                    {/* Main Title */}
                    <div className={`transition-all duration-1000 delay-200 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                        <h1 className="text-xl sm:text-xl lg:text-3xl  font-light text-white leading-tight tracking-tight">
                            <span className="font-serif italic "> LUXURY . ELEGANT . AMBIENT</span>
                        </h1>
                    </div>

                    {/* Description */}
                    <div className={`transition-all duration-1000 delay-400 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                        <p className="text-4xl lg:text-6xl text-white font-sans font-semibold max-w-3xl mx-auto leading-relaxed -mt-6">
                            Transform Your Space Into A Masterpiece
                        </p>
                    </div>

                    {/* CTA Buttons */}
                    <div className={`transition-all duration-1000 delay-600 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                            {/* Explore Our Work Button */}
                            <Link
                                to="/portfolio"
                                className="group relative px-8 py-4 bg-transparent border-1  border-gray-300 text-white font-medium rounded-[10px] hover:bg-[#81946B] transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/25 min-w-[200px]"
                            >
                                <span className="relative z-10">Explore Our Work</span>
                                <div className="absolute rounded-[10px] inset-0 bg-[#81946B] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                            </Link>

                            {/* Book Consultation Button */}
                            <button onClick={handleStartProject} className="group relative px-8 py-4 bg-[#6B7F59] text-gray-900 font-medium rounded-[10px] hover:bg-[#81946B] transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/25 min-w-[200px]">
                                <span className="relative z-10">Book Consultation</span>
                                <div className="absolute rounded-[10px] inset-0 bg-[#81946B] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 animate-bounce">
                <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
                    <div className="w-1 h-3 bg-[#81946B] rounded-full mt-2"></div>
                </div>
            </div>


        </section>
    );
};

export default HeroSection;