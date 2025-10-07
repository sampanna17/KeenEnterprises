export default function LeadershipPage() {
  return (
    <div className=" px-4 py-18 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        {/* Header Section */}
        <div className="mb-16 text-center">
          <h1 className="mb-3 text-4xl font-semibold tracking-tight text-[#2D5F4F] sm:text-5xl lg:text-6xl">
            A Leader and Advocate for Design
          </h1>
          <p className="text-lg text-gray-600">Reaching out to lead and inspire</p>
        </div>

        {/* Timeline Section */}
        <div className="mb-12">
          <h2 className="mb-12 text-3xl font-stretch-semi-condensed text-[#2D5F4F] sm:text-4xl">Leadership & Advocacy</h2>

          <div className="space-y-12">
            {/* Timeline Item 1 */}
            <div className="relative flex gap-6">
              {/* Timeline Line */}
              <div className="flex flex-col items-center">
                <div className="h-6 w-6 rounded-full bg-[#2D5F4F]" />
                <div className="w-[0.15rem] flex-1 bg-[#2D5F4F]" />
              </div>

              {/* Content */}
              <div className="flex-1 ">
                <p className="mb-2 text-sm text-gray-500">2019 - 2023</p>
                <h3 className="mb-3 text-xl font-semibold text-gray-800">President of IDEA Nepal</h3>
                <p className="leading-relaxed text-gray-600">
                  Spearheaded the re-establishment of the Interior Designers Association of Nepal, leading it to new
                  heights and gaining national recognition.
                </p>
              </div>
            </div>

            {/* Timeline Item 2 */}
            <div className="relative flex gap-6">
              {/* Timeline Line */}
              <div className="flex flex-col items-center">
                <div className="h-6 w-6 rounded-full bg-[#2D5F4F]" />
                <div className="w-[0.15rem]  flex-1 bg-[#2D5F4F]" />
              </div>

              {/* Content */}
              <div className="flex-1">
                <p className="mb-2 text-sm text-gray-500">2019 - 2023</p>
                <h3 className="mb-3 text-xl font-semibold text-gray-800">Board Member of APSDA</h3>
                <p className="leading-relaxed text-gray-600">
                  Served on the Asia Pacific Space Designers Association board and led the Membership Department as one
                  of the most active members.
                </p>
              </div>
            </div>

            {/* Timeline Item 3 */}
            <div className="relative flex gap-6">
              {/* Timeline Line */}
              <div className="flex flex-col items-center">
                <div className="h-6 w-6 rounded-full bg-[#2D5F4F]" />
                <div className="w-[0.15rem]  flex-1 bg-[#2D5F4F]" />
              </div>

              {/* Content */}
              <div className="flex-1 pb-8">
                <h3 className="mb-3 text-xl font-semibold text-gray-800">International Recognition</h3>
                <p className="leading-relaxed text-gray-600">
                  Under her leadership, IDEA Nepal became a proud member of the Asia Pacific Space Designers Association
                  (APSDA)
                </p>
              </div>
            </div>

            {/* Timeline Item 4 */}
            <div className="relative flex gap-6">
              {/* Timeline Line */}
              <div className="flex flex-col items-center">
                <div className="h-6 w-6 rounded-full bg-[#2D5F4F]" />
                <div className="w-[0.15rem] flex-1 bg-[#2D5F4F]" />
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="mb-3 text-xl font-semibold text-gray-800">Ambassador - Asia Designers Directory</h3>
                <p className="leading-relaxed text-gray-600">
                  Holds the prestigious title of Ambassador for the Asia Designers Directory, showcasing leading
                  interior designers across the continent.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
