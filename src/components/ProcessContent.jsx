import { motion as Motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useScrollAnimation } from "../hooks/useAnimations";

const ProcessContent = () => {
  const { ref, inView } = useScrollAnimation();
  const navigate = useNavigate();

  const handleStartProject = () => {
    navigate("/contact-us"); 
  };

  return (
    <section>
      <Motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.4 }}
        className="text-center mt-20 mb-20 px-20"
      >
        <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-3xl p-12 shadow-2xl max-w-4xl mx-auto">
          <h4 className="text-3xl font-bold text-white mb-4">
            Ready to Begin Your Design Journey?
          </h4>
          <p className="text-emerald-100 mb-8 text-lg max-w-2xl mx-auto">
            Let's create something extraordinary together. Schedule your
            complimentary consultation today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleStartProject}
              className="px-8 py-4 bg-white text-emerald-700 rounded-full font-semibold hover:bg-emerald-50 transition-colors duration-300 shadow-lg"
            >
              Start Your Project
            </button>
            <Link to="/portfolio">
              <button className="px-8 py-4 border-2 border-white/30 text-white rounded-full font-semibold hover:bg-white/10 transition-colors duration-300">
                Browse Portfolio
              </button>
            </Link>
          </div>
        </div>
      </Motion.div>
    </section>
  );
};

export default ProcessContent;
