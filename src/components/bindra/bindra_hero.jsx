import Image from "../../assets/about/bindra.png"

export default function Home() {
  return (
    <main className="flex flex-col justify-center min-h-[calc(100vh-60px)] sm:min-h-[calc(100vh-70px)] md:min-h-[calc(100vh-80px)] lg:min-h-[calc(100vh-80px)] bg-[#E8E4DC] px-4 py-10 md:py-16 lg:py-10 ">


      <div className="mx-auto max-w-7xl">
        {/* Badge */}
        <div className="mb-6 flex justify-center md:mb-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-gray-400 bg-white/50 px-4 py-2 text-sm text-gray-700">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span>Pioneer in Interior Design</span>
          </div>
        </div>

        {/* Name and Title */}
        <div className="mb-10 text-center md:mb-14">
          <h1 className="mb-3 text-4xl font-bold tracking-wider text-[#2D5F4F] md:text-5xl lg:text-6xl">
            BINDRA PRADHAN
          </h1>
          <p className="text-base text-gray-600 md:text-lg">Managing Director & Principle Designer</p>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 xl:gap-16 items-center">
          {/* Image Section */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-sm p-8 lg:p-0">
              <div className="rounded-lg bg-white p-4 shadow-lg md:p-6 lg:p-4">
                <div className="overflow-hidden rounded-md">
                  <img
                  src={Image}
                    alt="Bindra Pradhan"
                    width={450}
                    height={600}
                    className="h-auto w-full object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="flex items-center ">
            <div className="relative w-full max-w-xl rounded-3xl  border-l-3 border-gray-800 p-8 md:p-10 lg:p-12">
              
              
              <h2 className="mb-6 text-2xl font-bold text-gray-900 md:text-3xl ml-4">The Roots: Where it all began</h2>

              <div className="space-y-4 text-gray-700 ml-4">
                <p className="leading-relaxed">
                  Meet Bindra Pradhan, one of the true pioneers in the world of interior design in Nepal. As the
                  visionary Founder, Principal Designer, and Director of Keen Enterprises, she has been shaping spaces
                  and influencing the design landscape since 1995.
                </p>

                <p className="leading-relaxed">
                  Bindra's extensive portfolio showcases her versatility, with projects spanning a wide array of
                  sectors. From government and multinational offices to hotels, restaurants, and private residences, she
                  brings a unique blend of creativity and practicality to every project.
                </p>
              </div>

              <div className="mt-8 ml-4">
                <button
                  className="border-2 border-gray-900 bg-transparent px-8 py-4 text-base font-medium text-gray-900 hover:bg-gray-900 hover:text-white transition-colors duration-300 rounded-lg"
                >
                  Read more
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}