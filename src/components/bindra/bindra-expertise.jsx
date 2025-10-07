import { Lightbulb, Award, Briefcase } from "lucide-react"

export default function Expertise() {
  const expertiseAreas = [
    {
      icon: Lightbulb,
      title: "Space Optimization",
      description: "Working closely with clients to maximize functionality and aesthetic appeal in every square foot.",
      highlighted: false,
    },
    {
      icon: Award,
      title: "Material & Color Consultation",
      description: "Expert guidance in selecting the perfect materials and color palettes that bring visions to life.",
      highlighted: false,
    },
    {
      icon: Briefcase,
      title: "End-to-End Project Management",
      description:
        "Overseeing projects from initial concept through to final completion, ensuring excellence at every stage.",
      highlighted: false,
    },
  ]

  return (
    <div className="px-4 py-4 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl mt-4 sm:mt-5 md:mt-6 lg:mt-7">
        {/* Header */}
        <h1 className="mb-12 text-4xl font-semibold tracking-tight text-[#2D5F4F] sm:text-5xl lg:mb-16">
          Core Expertise
        </h1>

        {/* Expertise Cards Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {expertiseAreas.map((area, index) => {
            const Icon = area.icon
            return (
              <div
                key={index}
                className={`rounded-lg p-8 shadow-sm transition-all duration-300 
                  ${
                    area.highlighted
                      ? "bg-[#E8F3ED]"
                      : "bg-white hover:bg-[#E8F3ED] hover:shadow-md"
                  }`}
              >
                {/* Icon Circle */}
                <div
                  className={`mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full 
                    ${area.highlighted ? "bg-[#D4E5DC]" : "bg-[#F0F5F1] hover:bg-[#D4E5DC]"} transition-colors duration-300`}
                >
                  <Icon
                    className={`h-7 w-7 ${
                      area.highlighted ? "text-[#2D5F4F]" : "text-[#6B7280] hover:text-[#2D5F4F]"
                    }`}
                    strokeWidth={2}
                  />
                </div>

                {/* Title */}
                <h2
                  className={`mb-4 text-xl font-semibold transition-colors duration-300 ${
                    area.highlighted
                      ? "text-[#5A8A75]"
                      : "text-[#6B7280] hover:text-[#5A8A75]"
                  }`}
                >
                  {area.title}
                </h2>

                {/* Description */}
                <p
                  className={`leading-relaxed transition-colors duration-300 ${
                    area.highlighted ? "text-[#6B7280]" : "text-[#6B7280] hover:text-[#5A8A75]"
                  }`}
                >
                  {area.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
