import { Palette, Ruler, Sun, LinkIcon } from "lucide-react"

export default function Tools() {
  const tools = [
    {
      icon: Palette,
      title: "Color Palette Generator",
      description: "Create harmonious color schemes for your space with our curated palette tool.",
      href: "#",
    },
    {
      icon: Ruler,
      title: "Space Planning Template",
      description: "Download our room measurement and furniture layout planning templates.",
      href: "#",
    },
    {
      icon: Sun,
      title: "Lighting Calculator",
      description: "Calculate optimal lighting levels and fixture placement for any room.",
      href: "#",
    },
  ]

  return (
    <main className="min-h-[60vh] bg-[#f5f3ef] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header Section */}
        <div className="mb-16 text-center">
          <h1 className="mb-3 text-4xl font-semibold text-[#4A8B7F] sm:text-5xl">
            Design Tools
            <span className="mt-6 block h-1 w-16 bg-[#4A8B7F] mx-auto" />
          </h1>
          <p className="text-base text-gray-500">Free resources to support your design journey</p>
        </div>

        {/* Tools Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => {
            const Icon = tool.icon
            return (
              <div
                key={tool.title}
                className="flex flex-col rounded-2xl bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
              >
                {/* Icon */}
                <div className="mb-6">
                  <div className="inline-flex rounded-lg bg-[#E8F4F1] p-3">
                    <Icon className="h-6 w-6 text-[#4A8B7F]" strokeWidth={2} />
                  </div>
                </div>

                {/* Content */}
                <div className="mb-6 flex-1">
                  <h3 className="mb-3 text-lg font-semibold text-[#4A8B7F]">{tool.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-600">{tool.description}</p>
                </div>

                {/* Button as link */}
                <a
                  href={tool.href}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#C8E6DD] py-3 text-[#4A8B7F] font-medium shadow-none transition-colors hover:bg-[#B8D9CE]"
                >
                  <LinkIcon className="h-4 w-4" />
                  <span>Try Now</span>
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </main>
  )
}
