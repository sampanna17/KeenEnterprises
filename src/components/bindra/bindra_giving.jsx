import { Heart, Users } from "lucide-react"

export default function GivingBack() {
  const contributions = [
    {
      icon: Heart,
      title: "Gambhirman Visho Niketan Foundation",
      description:
        "Founding member of an organization dedicated to supporting education and empowering future generations.",
    },
    {
      icon: Users,
      title: "Bidwait Samaj",
      description:
        "Active member of this social organization, committed to community development and social welfare.",
    },
  ]

  return (
    <div className="min-h-[calc(100vh-90px)] sm:min-h-[calc(100vh-80px)] md:min-h-[calc(100vh-100px)] lg:min-h-[calc(100vh-150px)] bg-[#E8E4DC] px-4 py-18 sm:px-6 lg:px-8 pt-28">
      <div className="mx-auto max-w-6xl">
        {/* Header Section */}
        <div className="mb-12 text-center">
          <h1 className="mb-3 text-4xl font-stretch-semibold text-[#2D5F4F] sm:text-5xl lg:text-6xl">
            Giving Back
          </h1>
          <p className="text-lg text-gray-500 sm:text-xl">Contributions and Inspirations</p>
        </div>

        {/* Contributions Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {contributions.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={index}
                className="rounded-lg bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#D4E5DC]">
                  <Icon className="h-6 w-6 text-[#2D5F4F]" />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-gray-800">{item.title}</h3>
                <p className="leading-relaxed text-gray-600">{item.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
