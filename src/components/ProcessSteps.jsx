import React from "react";
import { motion as Motion } from "framer-motion";
import aab from "../assets/ourprocess/aab.jpg";
import erer from "../assets/ourprocess/erer.jpg";
import cc from "../assets/ourprocess/cc.jpg";
import conference from "../assets/ourprocess/conference.webp";
import { useScrollAnimation } from "../hooks/useAnimations"; 
import { Search, PenTool, Layers, CheckCircle } from "lucide-react"; 

const steps = [
  {
    step: "01",
    title: "Discovery & Vision",
    description:
      "Deep dive into your lifestyle, preferences, and aspirations through comprehensive consultations and detailed space analysis.",
    icon: Search,
    color: "from-emerald-500 to-emerald-600",
    image: aab,
  },
  {
    step: "02",
    title: "Creative Conceptualization",
    description:
      "Transform insights into stunning visual concepts with mood boards, 3D renders, and curated design elements.",
    icon: PenTool,
    color: "from-emerald-600 to-teal-600",
    image: erer,
  },
  {
    step: "03",
    title: "Design Development",
    description:
      "Refine every detail with technical drawings, material specifications, and photorealistic visualizations.",
    icon: Layers,
    color: "from-teal-600 to-emerald-700",
    image: cc,
  },
  {
    step: "04",
    title: "Flawless Execution",
    description:
      "Seamless project coordination with trusted craftspeople and suppliers to bring your vision to life.",
    icon: CheckCircle,
    color: "from-emerald-700 to-emerald-800",
    image: conference,
  },
];

const ProcessSteps = () => {
  const { ref, inView } = useScrollAnimation();

  return (
    <section id="process-steps">
      <Motion.div
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.2, duration: 0.8 }}
        className=" px-4"
      >
        <div className="text-center mb-16">
          <h3 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-emerald-800 to-stone-700 bg-clip-text text-transparent mb-6">
            How We Transform Spaces
          </h3>
          <p className="text-stone-600 max-w-3xl mx-auto text-lg md:text-xl leading-relaxed">
            Our proven methodology ensures exceptional results through careful
            planning, creative design, and meticulous execution.
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-[38.5rem] top-12 bottom-12 w-1 bg-gradient-to-b from-emerald-200 via-emerald-300 to-emerald-400 rounded-full z-0" />

          <div className="space-y-24 relative z-10">
            {steps.map((item, index) => (
              <Motion.div
                key={item.step}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.5 + index * 0.2, duration: 0 }}
                className={`relative flex flex-col md:flex-row items-center gap-20 mb-10 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Card Content */}
                <div className="flex-1 md:max-w-[50%]">
                  <div
                    className={`bg-white/90 backdrop-blur-sm p-8 md:p-10 rounded-3xl shadow-xl border border-emerald-100/50 hover:shadow-2xl transition-all duration-500 ${
                      index % 2 === 0 ? "ml-20 md:ml-0" : "ml-20 md:mr-0"
                    }`}
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div
                        className={`w-14 h-14 bg-gradient-to-r ${item.color} rounded-2xl flex items-center justify-center text-white text-3xl shadow-lg`}
                      >
                         <item.icon className="w-7 h-7" stroke="currentColor" strokeWidth={1.5} />
                      </div>
                      <span className="px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full text-sm font-bold">
                        Step {item.step}
                      </span>
                    </div>
                    <h4 className="text-2xl md:text-3xl font-bold text-stone-800 mb-4">
                      {item.title}
                    </h4>
                    <p className="text-stone-600 leading-relaxed text-lg md:text-xl">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Image */}
                <Motion.div
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.8 + index * 0.2, duration: 0.6 }}
                  className="flex-1 md:max-w-[40%] mt-8 md:mt-0"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-60 md:h-100 object-cover rounded-3xl shadow-xl"
                  />
                </Motion.div>

                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-[38.6rem] transform -translate-x-1/2 w-8 h-8 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full border-4 border-white shadow-xl flex items-center justify-center z-20">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
              </Motion.div>
            ))}
          </div>
        </div>
      </Motion.div>
    </section>
  );
};

export default ProcessSteps;
