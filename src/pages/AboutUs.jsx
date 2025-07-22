import { motion } from "framer-motion";
import {
  Award,
  Users,
  Calendar,
  Target,
  ArrowRight,
  CheckCircle,
  Sparkles,
  Star,
  Heart,
  Zap,
} from "lucide-react";
import { siteData } from "../data/siteData";
import { useScrollAnimation } from "../hooks/useAnimations";
import {
  fadeInUp,
  fadeInLeft,
  fadeInRight,
  staggerContainer,
} from "../utils/helpers";

const AboutUs = () => {
  const { ref, inView } = useScrollAnimation();

  const achievements = [
    {
      icon: <Award className="w-7 h-7" />,
      title: "Award Winning Excellence",
      description:
        "Recognized globally for innovative design and exceptional craftsmanship in luxury spaces",
      metric: "25+ Awards",
      color: "from-emerald-500 to-emerald-600",
      bgColor: "from-emerald-50 to-emerald-100",
    },
    {
      icon: <Users className="w-7 h-7" />,
      title: "Elite Design Team",
      description:
        "Master craftspeople and visionary designers with decades of experience",
      metric: "Expert Team",
      color: "from-emerald-600 to-teal-600",
      bgColor: "from-teal-50 to-emerald-100",
    },
    {
      icon: <Calendar className="w-7 h-7" />,
      title: "Established Legacy",
      description:
        "Building sophisticated spaces with timeless appeal since our founding",
      metric: `${siteData.company.founded}+ Years`,
      color: "from-teal-600 to-emerald-700",
      bgColor: "from-emerald-50 to-teal-100",
    },
    {
      icon: <Target className="w-7 h-7" />,
      title: "Uncompromising Quality",
      description:
        "Every detail perfected to exceed expectations with 100% client satisfaction",
      metric: "100% Satisfaction",
      color: "from-emerald-700 to-emerald-800",
      bgColor: "from-emerald-100 to-stone-100",
    },
  ];

  return (
    <section
      id="about"
      className="py-20 lg:py-32 bg-gradient-to-br from-stone-50 via-white to-emerald-50 relative overflow-hidden"
    >
      {/* Enhanced background elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-emerald-200/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-tl from-stone-200/30 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-emerald-100/20 to-teal-100/20 rounded-full blur-2xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Enhanced Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <motion.div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-100 to-emerald-200 text-emerald-800 rounded-full text-sm font-semibold mb-8 border border-emerald-200/50 shadow-lg">
            <Sparkles className="w-4 h-4" />
            <span>About Our Design Studio</span>
          </motion.div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-emerald-800 via-emerald-700 to-stone-700 bg-clip-text text-transparent mb-8 leading-tight">
            Crafting{" "}
            <span className="block text-emerald-600">Exceptional Spaces</span>
          </h2>

          <p className="text-xl text-stone-600 max-w-4xl mx-auto leading-relaxed">
            Where timeless elegance meets contemporary innovation, creating
            bespoke environments that reflect your unique vision and elevate
            your everyday lifestyle.
          </p>
        </motion.div>
        {/* Enhanced Main Content Grid */}
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-32"
        >
          {/* Redesigned Image Section */}
          <motion.div
            variants={fadeInLeft}
            className="relative order-2 lg:order-1"
          >
            <div className="relative group">
              {/* Enhanced main image container */}
              <div className="relative overflow-hidden rounded-3xl shadow-2xl bg-gradient-to-br from-emerald-100/50 to-stone-100/30 p-3">
                <img
                  src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
                  alt="Luxurious modern living space showcasing our sophisticated design approach"
                  className="w-full h-[550px] lg:h-[650px] object-cover rounded-2xl transition-transform duration-700 group-hover:scale-105"
                />

                {/* Enhanced gradient overlay */}
                <div className="absolute inset-3 rounded-2xl bg-gradient-to-t from-emerald-900/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Top decorative accent */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-400 via-emerald-500 to-emerald-600 rounded-t-3xl" />
              </div>

              {/* Enhanced floating achievement card */}
              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="absolute -bottom-10 -right-10 bg-white/95 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-emerald-100"
              >
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-stone-800 mb-1">
                      500+
                    </div>
                    <div className="text-stone-600 font-medium">
                      Luxury Projects
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Enhanced floating rating card */}
              <motion.div
                initial={{ opacity: 0, y: -30, scale: 0.9 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="absolute -top-8 -left-8 bg-emerald-600 text-white p-6 rounded-2xl shadow-xl"
              >
                <div className="flex items-center gap-3 mb-2">
                  <Star className="w-5 h-5 fill-current text-amber-300" />
                  <Star className="w-5 h-5 fill-current text-amber-300" />
                  <Star className="w-5 h-5 fill-current text-amber-300" />
                  <Star className="w-5 h-5 fill-current text-amber-300" />
                  <Star className="w-5 h-5 fill-current text-amber-300" />
                </div>
                <div className="text-white/90 text-sm font-medium">
                  5.0 Client Rating
                </div>
              </motion.div>

              {/* Enhanced decorative elements */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={inView ? { scale: 1, rotate: 0 } : {}}
                transition={{
                  delay: 1,
                  duration: 1,
                  ease: [0.68, -0.55, 0.265, 1.55],
                }}
                className="absolute -top-8 right-8 w-24 h-24 bg-gradient-to-br from-stone-200 to-emerald-200 rounded-3xl opacity-60 blur-sm"
              />
              <motion.div
                initial={{ scale: 0, rotate: 180 }}
                animate={inView ? { scale: 1, rotate: 0 } : {}}
                transition={{
                  delay: 1.2,
                  duration: 1,
                  ease: [0.68, -0.55, 0.265, 1.55],
                }}
                className="absolute -bottom-6 left-8 w-20 h-20 bg-gradient-to-br from-emerald-200 to-teal-200 rounded-full opacity-50 blur-sm"
              />
            </div>
          </motion.div>

          {/* Enhanced Content Section */}
          <motion.div variants={fadeInRight} className="order-1 lg:order-2">
            <div className="max-w-2xl">
              <motion.div variants={fadeInUp} className="mb-10">
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-emerald-800 to-stone-700 bg-clip-text text-transparent mb-8 leading-tight">
                  Elevating Lifestyles Through
                  <span className="block text-emerald-600">
                    Thoughtful Design
                  </span>
                </h3>
                <div className="w-20 h-1 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full mb-8" />
              </motion.div>

              <motion.div
                variants={fadeInUp}
                className="space-y-8 text-stone-600 text-lg leading-relaxed mb-12"
              >
                <p>
                  We believe exceptional design transcends mere aesthetics—it
                  transforms how you experience your world. Our philosophy
                  centers on creating harmonious environments that seamlessly
                  blend luxury with livability, sophistication with comfort.
                </p>
                <p>
                  Each project is a meticulously crafted journey where your
                  vision meets our expertise. From concept to completion, we
                  ensure every detail reflects your unique personality while
                  maintaining the highest standards of design excellence.
                </p>
              </motion.div>

              {/* Enhanced values showcase */}
              <motion.div
                variants={fadeInUp}
                className="grid grid-cols-2 gap-6 mb-12"
              >
                {[
                  {
                    icon: Heart,
                    text: "Timeless Elegance",
                    color: "text-emerald-600",
                  },
                  {
                    icon: Zap,
                    text: "Sustainable Materials",
                    color: "text-emerald-600",
                  },
                  {
                    icon: CheckCircle,
                    text: "Personalized Service",
                    color: "text-emerald-600",
                  },
                  {
                    icon: Star,
                    text: "Attention to Detail",
                    color: "text-emerald-600",
                  },
                ].map((value, index) => (
                  <motion.div
                    key={value.text}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                    className="flex items-center gap-4 p-4 bg-white/70 backdrop-blur-sm rounded-2xl border border-emerald-100/50 hover:border-emerald-200 hover:shadow-lg transition-all duration-300"
                  >
                    <div
                      className={`w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center ${value.color}`}
                    >
                      <value.icon className="w-5 h-5" />
                    </div>
                    <span className="text-stone-700 font-semibold">
                      {value.text}
                    </span>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div
                variants={fadeInUp}
                className="flex flex-col sm:flex-row gap-4"
              >
                <motion.button
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative px-8 py-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-2xl font-semibold transition-all duration-300 overflow-hidden shadow-lg hover:shadow-xl"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-emerald-700 to-emerald-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="relative flex items-center justify-center gap-2">
                    Discover Our Story
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                </motion.button>

                <motion.button
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 py-4 border-2 border-emerald-200 text-emerald-700 rounded-2xl font-semibold hover:bg-emerald-50 hover:border-emerald-300 transition-all duration-300"
                >
                  View Portfolio
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Enhanced Achievement Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-32"
        >
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              variants={fadeInUp}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-emerald-100/50 overflow-hidden"
            >
              {/* Decorative top border */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${achievement.color}`}
              />

              {/* Background gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${achievement.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              <div className="relative z-10">
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${achievement.color} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                >
                  <div className="text-white">{achievement.icon}</div>
                </div>

                <div className="text-3xl font-bold text-emerald-700 mb-3">
                  {achievement.metric}
                </div>

                <h4 className="font-bold text-stone-800 mb-4 text-xl">
                  {achievement.title}
                </h4>

                <p className="text-stone-600 leading-relaxed">
                  {achievement.description}
                </p>
              </div>

              {/* Enhanced decorative element */}
              <div
                className={`absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br ${achievement.color} opacity-5 rounded-full blur-xl group-hover:opacity-20 transition-opacity duration-500`}
              />
            </motion.div>
          ))}
        </motion.div>
        {/* Enhanced Process Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="relative bg-gradient-to-br from-emerald-50 via-white to-stone-50 rounded-3xl p-12 lg:p-20 shadow-xl border border-emerald-100/50 overflow-hidden"
        >
          {/* Enhanced background decoration */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-emerald-100/30 to-transparent rounded-full -translate-y-40 translate-x-40" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-stone-100/40 to-transparent rounded-full translate-y-32 -translate-x-32" />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-emerald-50/20 to-teal-50/20 rounded-full blur-3xl" />

          <div className="relative z-10">
            {/* Enhanced Section Header */}
            <div className="text-center mb-20">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1, duration: 0.6 }}
                className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-emerald-100 to-emerald-200 text-emerald-800 rounded-full text-sm font-semibold mb-8 border border-emerald-200/50 shadow-lg"
              >
                <Target className="w-5 h-5" />
                <span>Our Design Process</span>
              </motion.div>

              <h3 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-emerald-800 to-stone-700 bg-clip-text text-transparent mb-8">
                From <span className="text-emerald-600">Inspiration</span> to
                Reality
              </h3>

              <p className="text-stone-600 max-w-4xl mx-auto text-xl leading-relaxed">
                A meticulously crafted journey where every step is designed to
                transform your vision into an extraordinary living space
              </p>
            </div>

            {/* Enhanced Process Steps */}
            <div className="grid lg:grid-cols-2 gap-12 mb-20">
              {[
                {
                  step: "01",
                  title: "Discovery & Vision",
                  subtitle: "Understanding Your World",
                  desc: "We begin with an intimate exploration of your lifestyle, aspirations, and the unique story you want your space to tell. Through detailed consultations and lifestyle mapping, we uncover the essence of your perfect environment.",
                  features: [
                    "Lifestyle Analysis",
                    "Style Exploration",
                    "Space Assessment",
                    "Budget Planning",
                  ],
                  color: "from-emerald-500 to-emerald-600",
                  bgColor: "from-emerald-50 to-emerald-100",
                  icon: "🔍",
                },
                {
                  step: "02",
                  title: "Concept Creation",
                  subtitle: "Bringing Ideas to Life",
                  desc: "Our creative team translates your vision into stunning design concepts. Using mood boards, material palettes, and initial sketches, we create a visual narrative that captures your dream space.",
                  features: [
                    "Mood Boards",
                    "Material Selection",
                    "Color Palettes",
                    "Initial Concepts",
                  ],
                  color: "from-emerald-600 to-teal-600",
                  bgColor: "from-teal-50 to-emerald-100",
                  icon: "✨",
                },
                {
                  step: "03",
                  title: "Design Development",
                  subtitle: "Refining Perfection",
                  desc: "Every detail is carefully considered and refined. Through 3D visualizations, technical drawings, and collaborative reviews, we ensure your design exceeds expectations before implementation begins.",
                  features: [
                    "3D Visualizations",
                    "Technical Drawings",
                    "Material Samples",
                    "Design Reviews",
                  ],
                  color: "from-teal-600 to-emerald-700",
                  bgColor: "from-emerald-50 to-teal-100",
                  icon: "🎨",
                },
                {
                  step: "04",
                  title: "Flawless Execution",
                  subtitle: "Masterful Implementation",
                  desc: "With white-glove project management, we orchestrate every aspect of your transformation. From sourcing premium materials to coordinating skilled craftspeople, we ensure perfection in every detail.",
                  features: [
                    "Project Management",
                    "Quality Control",
                    "Timeline Coordination",
                    "Final Styling",
                  ],
                  color: "from-emerald-700 to-emerald-800",
                  bgColor: "from-stone-50 to-emerald-100",
                  icon: "🏆",
                },
              ].map((process, index) => (
                <motion.div
                  key={process.step}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 1.2 + index * 0.2, duration: 0.6 }}
                  className="group relative"
                >
                  {/* Enhanced Step Card */}
                  <div
                    className={`relative bg-gradient-to-br ${process.bgColor} rounded-3xl p-10 border border-emerald-100/50 hover:border-emerald-200 hover:shadow-xl transition-all duration-500 group-hover:-translate-y-2`}
                  >
                    {/* Step Header */}
                    <div className="flex items-start gap-6 mb-8">
                      <div
                        className={`flex-shrink-0 w-20 h-20 bg-gradient-to-br ${process.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                      >
                        <span className="text-3xl">{process.icon}</span>
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-3">
                          <span
                            className={`px-4 py-2 bg-gradient-to-r ${process.color} text-white rounded-full text-sm font-bold shadow-lg`}
                          >
                            Step {process.step}
                          </span>
                        </div>
                        <h4 className="text-2xl font-bold text-stone-800 mb-2">
                          {process.title}
                        </h4>
                        <p className="text-emerald-700 font-semibold text-lg">
                          {process.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-stone-600 leading-relaxed mb-8 text-lg">
                      {process.desc}
                    </p>

                    {/* Enhanced Features */}
                    <div className="grid grid-cols-2 gap-4">
                      {process.features.map((feature, idx) => (
                        <motion.div
                          key={feature}
                          initial={{ opacity: 0, x: -10 }}
                          animate={inView ? { opacity: 1, x: 0 } : {}}
                          transition={{
                            delay: 1.4 + index * 0.2 + idx * 0.1,
                            duration: 0.3,
                          }}
                          className="flex items-center gap-3 p-3 bg-white/70 backdrop-blur-sm rounded-xl border border-emerald-100/50 hover:border-emerald-200 transition-colors duration-300"
                        >
                          <div className="w-3 h-3 bg-emerald-500 rounded-full" />
                          <span className="text-stone-700 font-medium">
                            {feature}
                          </span>
                        </motion.div>
                      ))}
                    </div>

                    {/* Enhanced decorative gradient */}
                    <div
                      className={`absolute -bottom-2 -right-2 w-32 h-32 bg-gradient-to-tr ${process.color} opacity-5 rounded-3xl blur-xl group-hover:opacity-10 transition-opacity duration-500`}
                    />
                  </div>

                  {/* Enhanced Connection Arrow */}
                  {index % 2 === 0 && index < 3 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 1.6 + index * 0.2, duration: 0.5 }}
                      className="hidden lg:flex absolute top-1/2 -right-6 w-12 h-12 bg-white rounded-full shadow-xl border border-emerald-200 items-center justify-center z-10"
                    >
                      <ArrowRight className="w-6 h-6 text-emerald-600" />
                    </motion.div>
                  )}

                  {index % 2 === 1 && index < 3 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 1.6 + index * 0.2, duration: 0.5 }}
                      className="hidden lg:flex absolute top-1/2 -left-6 w-12 h-12 bg-white rounded-full shadow-xl border border-emerald-200 items-center justify-center z-10"
                    >
                      <ArrowRight className="w-6 h-6 text-emerald-600 rotate-180" />
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Enhanced Call to Action */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 2.5, duration: 0.6 }}
              className="text-center"
            >
              <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-3xl p-12 shadow-2xl">
                <h4 className="text-3xl font-bold text-white mb-4">
                  Ready to Begin Your Design Journey?
                </h4>
                <p className="text-emerald-100 mb-8 text-lg max-w-2xl mx-auto">
                  Let's create something extraordinary together. Schedule your
                  complimentary consultation today.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.button
                    whileHover={{ y: -3, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-8 py-4 bg-white text-emerald-700 rounded-full font-semibold hover:bg-emerald-50 transition-colors duration-300 shadow-lg"
                  >
                    Start Your Project
                  </motion.button>
                  <button className="px-8 py-4 border-2 border-white/30 text-white rounded-full font-semibold hover:bg-white/10 transition-colors duration-300">
                    Browse Portfolio
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;
