export default function Awards() {
  return (
    <div className="">
      {/* Awards Section */}
      <section className="px-6 py-6 md:py-8 lg:py-6 ">
        <div className="mx-auto max-w-7xl">
          {/* Section Header */}
          <div className="mb-12 text-center md:mb-16">
            <h1 className="mb-3 text-4xl font-bold tracking-tight text-[#2D5F4F] md:text-5xl lg:text-6xl">Contributions</h1>
            <p className="text-lg text-gray-600 md:text-xl">Recognition and contributions</p>
          </div>

          {/* Contributions Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
            {/* APSDA Design Awards */}
            <div className="rounded-lg border border-gray-200 bg-white p-8 shadow-sm transition-shadow hover:shadow-md">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-[#C8E6D7]">
                <svg className="h-6 w-6 text-[#2D5F4F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                  />
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold text-gray-800">APSDA Design Awards</h3>
              <p className="leading-relaxed text-gray-600">
                Served as juror for the prestigious Asia Pacific Space Designers Association Design Awards.
              </p>
            </div>

            {/* AYDA Design Awards */}
            <div className="rounded-lg border border-gray-200 bg-white p-8 shadow-sm transition-shadow hover:shadow-md">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-[#C8E6D7]">
                <svg className="h-6 w-6 text-[#2D5F4F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                  />
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold text-gray-800">AYDA Design Awards</h3>
              <p className="leading-relaxed text-gray-600">
                Juror at the AYDA Design Awards in Tokyo, recognizing excellence in design across Asia.
              </p>
            </div>

            {/* IDEA Nepal Awards */}
            {/* <div className="rounded-lg border border-gray-200 bg-white p-8 shadow-sm transition-shadow hover:shadow-md">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-[#C8E6D7]">
                <svg className="h-6 w-6 text-[#2D5F4F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                  />
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold text-gray-800">IDEA Nepal Awards</h3>
              <p className="leading-relaxed text-gray-600">
                Founded design awards at IDEA Nepal to recognize and encourage local talent.
              </p>
            </div> */}
          </div>
        </div>
      </section>

      {/* Mentorship & Education Section */}
      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          {/* Section Header */}
          <h2 className="mb-12 text-3xl font-bold text-[#2D5F4F] md:text-4xl lg:text-5xl">Mentorship & Education</h2>

          {/* Timeline */}
          <div className="space-y-12">
            {/* Educator & Motivational Speaker */}
            <div className="flex gap-6">
              {/* Timeline Indicator */}
              <div className="flex flex-col items-center">
                <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#2D5F4F]" />
                <div className=" w-0.5 flex-1 bg-[#2D5F4F]" />
              </div>

              {/* Content */}
              <div className="">
                <h3 className="mb-3 text-xl font-semibold text-gray-800 md:text-2xl">
                  Educator & Motivational Speaker
                </h3>
                <p className="leading-relaxed text-gray-600">
                  Passionate about inspiring the next generation through classes at institutions like Kantipur
                  International College and guest lectures at JIMS in New Delhi.
                </p>
              </div>
            </div>

            {/* Former Columnist */}
            <div className="flex gap-6">
              {/* Timeline Indicator */}
              <div className="flex flex-col items-center">
                <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#2D5F4F]" />
                <div className=" w-0.5 flex-1 bg-[#2D5F4F]" />
              </div>

              {/* Content */}
              <div>
                <h3 className="mb-3 text-xl font-semibold text-gray-800 md:text-2xl">Former Columnist</h3>
                <p className="leading-relaxed text-gray-600">
                  Shared expertise through regular articles in 'Naari' magazine, making design knowledge accessible to
                  all.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
