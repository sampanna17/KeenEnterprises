import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import TopButton from "../components/common/Topbutton";
import ImageSlider from "../components/ImageSlider";
import { useEffect, useState } from "react";

// Categorize images
const interiorImages = [
  { src: "/Interior/Interior/1.jpg", alt: "Modern Living Room" },
  { src: "/Interior/Interior/2.jpg", alt: "Minimalist Bedroom" },
  { src: "/Interior/Interior/3.jpg", alt: "Elegant Hallway" },
  { src: "/Interior/Interior/4.jpg", alt: "Contemporary Kitchen" },
  { src: "/Interior/Interior/5.jpg", alt: "Cozy Dining Area" },
  { src: "/Interior/Interior/6.jpg", alt: "Luxury Bathroom" },
  { src: "/Interior/Interior/7.jpg", alt: "Classic Study Room" },
  { src: "/Interior/Interior/344.jpg", alt: "Bright Living Space" },
  { src: "/Interior/Interior/3444.jpg", alt: "Modern Parquet Floor" },
  { src: "/Interior/Interior/whiteparquet.jpg", alt: "White Parquet" },
  { src: "/Interior/Interior/img1.jpg", alt: "Artistic Wall" },
  { src: "/Interior/Interior/img2.jpg", alt: "Decorative Details" },
];
const officeImages = [
  { src: "/Interior/Interior/ll.jpg", alt: "Executive Office" },
  { src: "/Interior/Interior/plan2.jpg", alt: "Office Plan" },
  { src: "/Interior/Interior/22.jpg", alt: "Workspace" },
  { src: "/Interior/Interior/222.jpg", alt: "Conference Room" },
  { src: "/Interior/Interior/45.jpg", alt: "Reception Area" },
  { src: "/Interior/Interior/ty.jpg", alt: "Creative Office" },
  { src: "/Interior/Interior/tytyt.jpg", alt: "Open Workspace" },
  { src: "/Interior/Interior/TYTY.jpg", alt: "Team Area" },
  { src: "/Interior/Interior/top.jpg", alt: "Office Top View" },
  { src: "/Interior/Interior/errr.jpg", alt: "Office Decor" },
  { src: "/Interior/Interior/erer.jpg", alt: "Office Lounge" },
];
const visual3DImages = [
  {
    src: "/Interior/Interior/SV-Bathroom.jpg",
    alt: "3D Bathroom Visualization",
  },
  { src: "/Interior/Interior/SV-Dinning.jpg", alt: "3D Dining Visualization" },
  { src: "/Interior/Interior/SV-kitchen.jpg", alt: "3D Kitchen Visualization" },
  { src: "/Interior/Interior/SV-kitchen1.jpg", alt: "3D Kitchen Alt" },
  {
    src: "/Interior/Interior/sv-kitchendiningarea.jpg",
    alt: "3D Kitchen Dining Area",
  },
  {
    src: "/Interior/Interior/SV-living.jpg",
    alt: "3D Living Room Visualization",
  },
  { src: "/Interior/Interior/Kitchen-2.jpg", alt: "3D Kitchen 2" },
  { src: "/Interior/Interior/img3.jpg", alt: "3D Detail 1" },
  { src: "/Interior/Interior/img4.jpg", alt: "3D Detail 2" },
  { src: "/Interior/Interior/img5.jpg", alt: "3D Detail 3" },
  { src: "/Interior/Interior/img6.jpg", alt: "3D Detail 4" },
];
const video = "/Interior/Interior/Finalanimationfullhd.mp4";

const Images = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="relative min-h-screen font-[Inter] bg-gradient-to-br from-white via-emerald-50 to-emerald-100">
      <Navbar />
      {/* Hero Section with background image and overlay */}
      <section
        className="relative flex flex-col items-center justify-center min-h-[70vh] py-24 px-4 overflow-hidden bg-center bg-cover"
        style={{ backgroundImage: 'url("/Interior/Interior/SV-living.jpg")' }}
      >
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm z-0" />
        <div className="relative z-10 text-center animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-emerald-400 via-emerald-700 to-emerald-500 bg-clip-text text-transparent font-[Playfair Display] drop-shadow-2xl mb-8 tracking-tight">
            Elevate Your Space
            <br className="hidden md:block" /> with Timeless Design
          </h1>
          <p className="text-2xl md:text-3xl text-white/90 max-w-3xl mx-auto font-light mb-10 animate-slide-in-right drop-shadow-lg">
            Discover the art of modern interiors, bespoke office spaces, and
            immersive 3D visualizations crafted for elegance and inspiration.
          </p>
          <a
            href="#gallery"
            className="inline-block px-10 py-4 bg-gradient-to-r from-emerald-600 to-emerald-400 text-white font-semibold rounded-full shadow-lg hover:from-emerald-700 hover:to-emerald-600 transition-all duration-300 text-xl tracking-wide animate-scale-in border-2 border-white/30 hover:scale-105"
          >
            View Our Portfolio
          </a>
        </div>
      </section>

      {/* Section Divider */}
      <div className="w-full flex justify-center items-center py-4">
        <span className="block w-24 h-1 rounded-full bg-gradient-to-r from-emerald-400 via-emerald-600 to-emerald-400 opacity-60 animate-pulse-slow" />
      </div>

      {/* Gallery Sections */}
      <main
        id="gallery"
        className="max-w-7xl mx-auto px-4 sm:px-8 py-8 md:py-20 space-y-36"
      >
        {/* Interior Design Section - Horizontal Card Layout with Dynamic Preview */}
        {(() => {
          const [interiorPreview, setInteriorPreview] = useState(0);
          return (
            <section className="relative rounded-3xl overflow-hidden shadow-2xl bg-white/95 py-12 px-2 md:px-8 animate-fade-in group border border-emerald-100 flex flex-col md:flex-row items-center gap-0 md:gap-8">
              <div className="hidden md:block absolute -top-24 -left-24 w-96 h-96 bg-gradient-to-br from-emerald-200/40 to-emerald-100/0 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-700" />
              <div className="hidden md:block absolute bottom-0 right-0 w-72 h-72 bg-gradient-to-tr from-emerald-100/40 to-emerald-50/0 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-700" />
              {/* Left: Dynamic Image Preview - Larger and More Prominent */}
              <div className="flex-[1.5] flex items-center justify-center min-w-[340px] max-w-[700px] p-4">
                <img
                  src={interiorImages[interiorPreview].src}
                  alt={interiorImages[interiorPreview].alt}
                  className="rounded-3xl shadow-2xl w-full h-[420px] object-cover border-4 border-emerald-100 transition-all duration-300"
                  style={{ boxShadow: "0 12px 48px 0 rgba(16,185,129,0.16)" }}
                />
              </div>
              {/* Right: Text and Modern Slider - Improved Readability */}
              <div className="flex-1 flex flex-col justify-center z-10 px-2 md:px-8 bg-white/80 md:bg-white/70 rounded-2xl md:rounded-3xl shadow-lg md:shadow-xl p-4 md:p-8 backdrop-blur-sm">
                <h2 className="text-4xl md:text-5xl font-bold font-[Playfair Display] gradient-text mb-4 md:mb-6 text-left tracking-tight animate-slide-in-left">
                  Interior Design
                </h2>
                <p className="text-xl text-stone-700 mb-8 animate-fade-in text-left max-w-xl font-medium">
                  Modern, elegant, and functional spaces for living and
                  relaxing. Our interiors blend comfort with sophistication,
                  tailored to your lifestyle.
                </p>
                {/* Modern Elegant Slider Thumbnails */}
                <div className="w-full flex gap-3 overflow-x-auto pb-2 custom-scrollbar">
                  {interiorImages.map((img, idx) => (
                    <button
                      key={img.src}
                      onMouseEnter={() => setInteriorPreview(idx)}
                      onFocus={() => setInteriorPreview(idx)}
                      className={`group relative border-2 rounded-xl transition-all duration-200 focus:outline-none ${
                        interiorPreview === idx
                          ? "border-emerald-500 shadow-lg scale-105"
                          : "border-transparent hover:border-emerald-300"
                      } bg-white`}
                      style={{ minWidth: 72, minHeight: 72 }}
                      tabIndex={0}
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        className="w-20 h-20 object-cover rounded-lg group-hover:opacity-90 group-focus:opacity-90 transition-opacity duration-200"
                        draggable="false"
                      />
                      {interiorPreview === idx && (
                        <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white shadow" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </section>
          );
        })()}

        {/* Section Divider */}
        <div className="w-full flex justify-center items-center py-4">
          <span className="block w-16 h-1 rounded-full bg-gradient-to-r from-emerald-400 via-emerald-600 to-emerald-400 opacity-40 animate-pulse-slow" />
        </div>

        {/* Office Spaces Section - Horizontal Card Layout with Dynamic Preview and Enhanced Text Area */}
        {(() => {
          const [officePreview, setOfficePreview] = useState(0);
          return (
            <section className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-white via-emerald-50 to-emerald-100 py-12 px-2 md:px-8 animate-fade-in group border border-emerald-100 flex flex-col md:flex-row-reverse items-center gap-0 md:gap-8">
              <div className="hidden md:block absolute -top-24 -right-24 w-96 h-96 bg-gradient-to-br from-emerald-200/40 to-emerald-100/0 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-700" />
              <div className="hidden md:block absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-emerald-100/40 to-emerald-50/0 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-700" />
              {/* Left: Dynamic Image Preview - Larger and More Prominent */}
              <div className="flex-[1.5] flex items-center justify-center min-w-[340px] max-w-[700px] p-4">
                <img
                  src={officeImages[officePreview].src}
                  alt={officeImages[officePreview].alt}
                  className="rounded-3xl shadow-2xl w-full h-[420px] object-cover border-4 border-emerald-100 transition-all duration-300"
                  style={{ boxShadow: "0 12px 48px 0 rgba(16,185,129,0.16)" }}
                />
              </div>
              {/* Right: Text and Modern Slider - Improved Readability */}
              <div className="flex-1 flex flex-col justify-center z-10 px-2 md:px-8 bg-white/80 md:bg-white/70 rounded-2xl md:rounded-3xl shadow-lg md:shadow-xl p-4 md:p-8 backdrop-blur-sm">
                <h2 className="text-4xl md:text-5xl font-bold font-[Playfair Display] gradient-text mb-4 md:mb-6 text-left tracking-tight animate-slide-in-right">
                  Office Spaces
                </h2>
                <p className="text-xl text-stone-700 mb-8 animate-fade-in text-left max-w-xl font-medium">
                  Productive, creative, and inspiring work environments for
                  teams and leaders. We design offices that foster innovation
                  and collaboration.
                </p>
                {/* Modern Elegant Slider Thumbnails */}
                <div className="w-full flex gap-3 overflow-x-auto pb-2 custom-scrollbar">
                  {officeImages.map((img, idx) => (
                    <button
                      key={img.src}
                      onMouseEnter={() => setOfficePreview(idx)}
                      onFocus={() => setOfficePreview(idx)}
                      className={`group relative border-2 rounded-xl transition-all duration-200 focus:outline-none ${
                        officePreview === idx
                          ? "border-emerald-500 shadow-lg scale-105"
                          : "border-transparent hover:border-emerald-300"
                      } bg-white`}
                      style={{ minWidth: 72, minHeight: 72 }}
                      tabIndex={0}
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        className="w-20 h-20 object-cover rounded-lg group-hover:opacity-90 group-focus:opacity-90 transition-opacity duration-200"
                        draggable="false"
                      />
                      {officePreview === idx && (
                        <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white shadow" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </section>
          );
        })()}

        {/* Section Divider */}
        <div className="w-full flex justify-center items-center py-4">
          <span className="block w-16 h-1 rounded-full bg-gradient-to-r from-emerald-400 via-emerald-600 to-emerald-400 opacity-40 animate-pulse-slow" />
        </div>

        {/* 3D Visual Design Section */}
        <section className="relative rounded-3xl overflow-hidden shadow-2xl bg-white/95 py-20 px-4 md:px-16 animate-fade-in group border border-emerald-100">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-gradient-to-br from-emerald-200/40 to-emerald-100/0 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-700" />
          <div className="absolute bottom-0 right-0 w-72 h-72 bg-gradient-to-tr from-emerald-100/40 to-emerald-50/0 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-700" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold font-[Playfair Display] gradient-text mb-6 text-center tracking-tight animate-slide-in-left">
              3D Visual Design
            </h2>
            <p className="text-xl text-stone-600 max-w-2xl mx-auto text-center mb-10 animate-fade-in">
              Immersive 3D visualizations and animations for next-level
              presentations. Experience your future space before it’s built.
            </p>
            <ImageSlider images={visual3DImages} title={null} />
            <div className="mt-14 rounded-3xl overflow-hidden shadow-xl bg-black flex items-center justify-center min-h-[340px] animate-fade-in border-4 border-emerald-200">
              <video
                src={video}
                controls
                className="w-full h-80 object-cover rounded-2xl border-emerald-200 shadow-green-lg"
                poster="/Interior/Interior/SV-living.jpg"
              />
            </div>
          </div>
        </section>

        {/* Section Divider */}
        <div className="w-full flex justify-center items-center py-4">
          <span className="block w-16 h-1 rounded-full bg-gradient-to-r from-emerald-400 via-emerald-600 to-emerald-400 opacity-40 animate-pulse-slow" />
        </div>

        {/* Testimonials Section */}
        <section className="relative rounded-3xl overflow-hidden shadow-xl bg-gradient-to-br from-emerald-50 via-white to-emerald-100 py-16 px-4 md:px-16 animate-fade-in group border border-emerald-100">
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold font-[Playfair Display] gradient-text mb-8 text-center tracking-tight animate-slide-in-left">
              What Our Clients Say
            </h2>
            <div className="flex flex-col md:flex-row gap-8 justify-center items-stretch max-w-4xl mx-auto">
              <div className="bg-white/90 border border-emerald-100 rounded-2xl p-8 shadow-lg flex-1 hover:scale-[1.03] transition-transform duration-300">
                <p className="text-lg text-stone-700 italic mb-4">
                  “The Keen Enterprise team transformed our home into a
                  sanctuary. Every detail was thoughtfully designed and the
                  result is simply stunning.”
                </p>
                <span className="block text-emerald-700 font-semibold">
                  — Priya S., Homeowner
                </span>
              </div>
              <div className="bg-white/90 border border-emerald-100 rounded-2xl p-8 shadow-lg flex-1 hover:scale-[1.03] transition-transform duration-300">
                <p className="text-lg text-stone-700 italic mb-4">
                  “Our new office is both beautiful and functional. Productivity
                  and morale have never been higher. Highly recommended!”
                </p>
                <span className="block text-emerald-700 font-semibold">
                  — Rahul M., CEO
                </span>
              </div>
              <div className="bg-white/90 border border-emerald-100 rounded-2xl p-8 shadow-lg flex-1 hover:scale-[1.03] transition-transform duration-300">
                <p className="text-lg text-stone-700 italic mb-4">
                  “The 3D visualizations helped us make confident decisions. The
                  final result matched the renders perfectly!”
                </p>
                <span className="block text-emerald-700 font-semibold">
                  — Anjali T., Project Manager
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center animate-fade-in mt-24">
          <h2 className="text-4xl md:text-5xl font-bold font-[Playfair Display] gradient-text mb-6">
            Ready to Transform Your Space?
          </h2>
          <p className="text-stone-700 mb-10 text-xl max-w-2xl mx-auto">
            Contact us for a free consultation and let’s create something
            beautiful together. Your dream space is just a conversation away.
          </p>
          <a
            href="/contact-us"
            className="inline-block px-12 py-5 bg-gradient-to-r from-emerald-600 to-emerald-400 text-white font-semibold rounded-full shadow-lg hover:from-emerald-700 hover:to-emerald-600 transition-all duration-300 text-2xl tracking-wide animate-scale-in border-2 border-emerald-200 hover:scale-105"
          >
            Get in Touch
          </a>
        </section>
      </main>
      <Footer />
      <TopButton />
      {/* Custom Animations & Gradient Text & Custom Scrollbar */}
      <style>{`
        @keyframes pulse-slow { 0%, 100% { opacity: 0.7; } 50% { opacity: 1; } }
        .animate-pulse-slow { animation: pulse-slow 6s ease-in-out infinite; }
        .gradient-text { background: linear-gradient(90deg, #059669, #10b981, #34d399, #059669); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; color: transparent; }
        @keyframes fade-in { from { opacity: 0; transform: translateY(30px);} to { opacity: 1; transform: none; } }
        .animate-fade-in { animation: fade-in 1.2s cubic-bezier(.4,0,.2,1) both; }
        @keyframes slide-in-left { from { opacity: 0; transform: translateX(-40px);} to { opacity: 1; transform: none; } }
        .animate-slide-in-left { animation: slide-in-left 1.1s cubic-bezier(.4,0,.2,1) both; }
        @keyframes slide-in-right { from { opacity: 0; transform: translateX(40px);} to { opacity: 1; transform: none; } }
        .animate-slide-in-right { animation: slide-in-right 1.1s cubic-bezier(.4,0,.2,1) both; }
        @keyframes scale-in { from { opacity: 0; transform: scale(0.95);} to { opacity: 1; transform: scale(1); } }
        .animate-scale-in { animation: scale-in 1.1s cubic-bezier(.4,0,.2,1) both; }
        .custom-scrollbar::-webkit-scrollbar { height: 8px; background: #e0f2f1; border-radius: 8px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #34d399; border-radius: 8px; }
        .custom-scrollbar { scrollbar-color: #34d399 #e0f2f1; scrollbar-width: thin; }
      `}</style>
    </div>
  );
};

export default Images;
