export default function Quote() {
  return (
    <main className="min-h-[60vh] bg-[#318167] flex items-center justify-center p-8">
      <div className="max-w-3xl w-full text-center">
        {/* Small heading */}
        <p className="text-white text-lg md:text-xl lg:text-2xl font-light  mb-4">Get a Quote</p>

        {/* Main heading */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-white mb-6">Build Your Future Today</h1>

        {/* Description */}
        <p className="text-white text-base md:text-lg lg:text-xl leading-relaxed mb-8 max-w-2xl mx-auto">
          We bring visionary designs to life with expert craftsmanship and lasting quality. Every project is built with
          purpose, precision, and a future focused mindset.
        </p>

        {/* CTA Button */}
        <button className="bg-white text-teal-700 px-8 py-3 rounded font-semibold hover:bg-gray-50 transition-colors">
          Learn more
        </button>
      </div>
    </main>
  )
}
