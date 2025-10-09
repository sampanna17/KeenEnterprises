import { Target, Users, Sparkles, Leaf } from "lucide-react";
import offer1 from "../../assets/join/offer1.jpg";
import offer2 from "../../assets/join/offer2.jpg";
import offer3 from "../../assets/join/offer3.jpg";
import offer4 from "../../assets/join/offer4.jpg";

export default function Offer() {
  return (
    <main className="bg-[#f5f3ef] py-20 px-8 md:px-16 lg:px-24">
      <section className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-teal-700 mb-2">
            What We Offer
          </h2>
          <div className="w-24 h-1 bg-teal-600 mx-auto"></div>
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4 md:px-8">
          {[
            {
              img: offer1,
              icon: <Target className="w-5 h-5 text-white" />,
              title: "Inspiring Workspace",
              desc: "Studio designed for collaboration and inspiration",
            },
            {
              img: offer2,
              icon: <Sparkles className="w-5 h-5 text-white" />,
              title: "Creative Freedom",
              desc: "Pitch bold ideas and see them come to life",
            },
            {
              img: offer3,
              icon: <Users className="w-5 h-5 text-white" />,
              title: "Growth & Learning",
              desc: "Workshops, design expos, and mentorship from industry leaders",
            },
            {
              img: offer4,
              icon: <Leaf className="w-5 h-5 text-white" />,
              title: "Diverse Projects",
              desc: "Residential, hospitality, retail—every space is a new canvas",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="relative h-[48vh] sm:h-[50vh] md:h-[52vh] lg:h-[54vh] rounded-xl overflow-hidden 
                         bg-white shadow-lg transition-all duration-500 ease-out 
                         hover:scale-[1.10] hover:shadow-2xl"
            >
              {/* Image */}
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover"
              />

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

              {/* Text Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white space-y-2">
                <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-3">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-sm text-white/90">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

