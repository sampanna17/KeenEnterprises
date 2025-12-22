import { Building2, GraduationCap, TrendingUp } from "lucide-react"
import bindra from "../../assets/about/bindra.png"
import { useInView } from "react-intersection-observer"
import { motion as Motion } from "framer-motion"
import { useEffect, useState } from "react"

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, duration: 0.8 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
}

const imageVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
}

const statsVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, duration: 0.6 } }
}

const statItemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "backOut" } }
}

// Smooth Counter using requestAnimationFrame
const AnimatedCounter = ({ value, suffix = "" }) => {
  const [count, setCount] = useState(0)
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 })

  useEffect(() => {
    if (inView) {
      let start = 0
      const duration = 2000
      const startTime = performance.now()

      const animate = (currentTime) => {
        const elapsed = currentTime - startTime
        if (elapsed < duration) {
          const progress = elapsed / duration
          const easedProgress = 1 - Math.pow(1 - progress, 3)
          setCount(Math.floor(start + (value - start) * easedProgress))
          requestAnimationFrame(animate)
        } else {
          setCount(value)
        }
      }

      requestAnimationFrame(animate)
    }
  }, [inView, value])

  return <span ref={ref}>{count}{suffix}</span>
}

export default function AboutUs() {
  const [imageRef, imageInView] = useInView({ triggerOnce: true, threshold: 0.3 })
  const [contentRef, contentInView] = useInView({ triggerOnce: true, threshold: 0.2 })
  const [statsRef, statsInView] = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <div className="min-h-screen bg-stone-50 py-18 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Main Profile Section */}
        <div className="grid lg:grid-cols-2 gap-10 md:gap-15 lg:gap-18 items-center mb-16">
          {/* Left - Image */}
          <Motion.div
            ref={imageRef}
            initial="hidden"
            animate={imageInView ? "visible" : "hidden"}
            variants={imageVariants}
            className="relative"
          >
            <Motion.div
              className="aspect-[4/4.5] relative overflow-hidden rounded-lg shadow-2xl mt-4"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <img
                src={bindra}
                alt="Bindra Pradhan - Managing Director & Principal Designer"
                className="w-full h-full object-cover"
              />
            </Motion.div>
          </Motion.div>

          {/* Right - Content */}
          <Motion.div
            ref={contentRef}
            initial="hidden"
            animate={contentInView ? "visible" : "hidden"}
            variants={containerVariants}
            className="space-y-10 p-8 md:p-0 lg:p-0"
          >
            <Motion.div variants={itemVariants}>
              <Motion.h1
                className="text-2xl lg:text-5xl font-light text-[#7C581F] mb-4 tracking-wide"
              >
                MEET BINDRA PRADHAN
              </Motion.h1>
              <Motion.p
                className="text-xl text-stone-600 font-medium"
                variants={itemVariants}
              >
                Managing Director & Principal Designer
              </Motion.p>
            </Motion.div>

            {/* Info Sections */}
            <Motion.div className="space-y-4" variants={containerVariants}>
              {/* Qualification */}
              <Motion.div className="flex gap-4" variants={itemVariants}>
                {/* <div className="flex-shrink-0">
                  <Motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}>
                    <GraduationCap className="w-6 h-6 text-[#7C581F] mt-1" />
                  </Motion.div>
                </div> */}
                {/* <div>
                  <h3 className="font-semibold text-[#7C581F] mb-2">Qualification</h3>
                  <p className="text-stone-700 leading-relaxed">
                    She gained the qualification of Interior Design from IPW, New Delhi in 1995.
                  </p>
                </div> */}
              </Motion.div>

              {/* Founder */}
              <Motion.div className="flex gap-4" variants={itemVariants}>
                <div className="flex-shrink-0">
                  <Motion.div whileHover={{ scale: 1.2 }} transition={{ type: "spring", stiffness: 300 }}>
                    <Building2 className="w-6 h-6 text-[#7C581F] mt-1" />
                  </Motion.div>
                </div>
                <div>
                  <h3 className="font-semibold text-[#7C581F] mb-2">Founder</h3>
                  <p className="text-stone-700 leading-relaxed">
                    The company was founded by Mrs. Pradhan. She has been managing and leading the company as Managing
                    Director and Principal Designer.
                  </p>
                </div>
              </Motion.div>

              {/* Pioneer */}
              <Motion.div className="flex gap-4" variants={itemVariants}>
                <div className="flex-shrink-0">
                  <Motion.div whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 400 }}>
                    <TrendingUp className="w-6 h-6 text-[#7C581F] mt-1" />
                  </Motion.div>
                </div>
                <div>
                  <h3 className="font-semibold text-[#7C581F] mb-2">Pioneer</h3>
                  <p className="text-stone-700 leading-relaxed">
                    She is one of the pioneers in the Nepal Interior Design Industry.
                  </p>
                </div>
              </Motion.div>
            </Motion.div>

            {/* About Bindra Button */}
            <Motion.div variants={itemVariants} className="flex justify-center lg:justify-start">
              <a
                href="/bindra-pradhan"
                className="inline-block px-6 py-3 bg-[#6B7F59] text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-lg hover:scale-105"
              >
                About Bindra
              </a>
            </Motion.div>

          </Motion.div>
        </div>
      </div>

      {/* Statistics */}
      <Motion.div
        ref={statsRef}
        initial="hidden"
        animate={statsInView ? "visible" : "hidden"}
        variants={statsVariants}
className="max-w-full mx-auto font-normal grid grid-cols-2 lg:grid-cols-4 gap-8 pl-4 sm:pl-8 lg:pl-10 xl:pl-80"      >
        {[
          { value: 30, label: "Years Experience" },
          { value: 500, label: "Luxury Spaces" },
          // { value: 25, label: "Awards" },
          { value: 100, label: "Projects" }
        ].map((stat, i) => (
          <Motion.div
            key={i}
            className="text-center"
            variants={statItemVariants}
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="text-4xl lg:text-5xl text-stone-800 mb-2 font-bold">
              <AnimatedCounter value={stat.value} />+
            </div>
            <div className="text-stone-600 font-medium">{stat.label}</div>
          </Motion.div>
        ))}
      </Motion.div>
    </div>
  )
}
