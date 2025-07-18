import React from "react";

const Message = () => {
  return (
    <section className="bg-gradient-to-br from-cream-50 to-sage-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Director's Photo */}
          <div className="relative group">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              {/* Director's photo */}
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Sarah Mitchell - Creative Director"
                className="aspect-[4/5] w-full h-full object-cover"
              />

              {/* Elegant overlay effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-chromatic-green-200 rounded-full opacity-20 blur-xl"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-sage-200 rounded-full opacity-30 blur-2xl"></div>
          </div>

          {/* Message Content */}
          <div className="lg:pl-8">
            {/* Section Header */}
            <div className="mb-8">
              <div className="inline-flex items-center px-4 py-2 bg-chromatic-green-100 text-chromatic-green-700 rounded-full text-sm font-medium mb-4">
                <svg
                  className="w-4 h-4 mr-2"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                Message from Leadership
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-stone-800 leading-tight">
                A Word from Our
                <span className="block text-chromatic-green-600">
                  Creative Director
                </span>
              </h2>
            </div>

            {/* Quote */}
            <div className="mb-8">
              <svg
                className="w-12 h-12 text-chromatic-green-300 mb-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14,17H17L19,13V7H13V13H16M6,17H9L11,13V7H5V13H8L6,17Z" />
              </svg>

              <blockquote className="text-xl lg:text-2xl text-stone-700 leading-relaxed font-light italic mb-6">
                "At Keen Enterprise, we believe that exceptional interior design
                is not just about creating beautiful spaces—it's about crafting
                environments that inspire, comfort, and reflect the unique
                essence of those who inhabit them. Every project we undertake is
                a journey of discovery, where functionality meets artistry."
              </blockquote>

              <p className="text-lg text-stone-600 leading-relaxed mb-8">
                With over two decades of experience in transforming spaces
                across residential and commercial sectors, our commitment
                remains unwavering: to deliver design solutions that exceed
                expectations while honoring your vision and lifestyle. We don't
                just design spaces; we create experiences that last a lifetime.
              </p>
            </div>

            {/* Director Info */}
            <div className="flex items-center">
              <div className="mr-6">
                <h3 className="text-xl font-bold text-stone-800">
                  Sarah Mitchell
                </h3>
                <p className="text-chromatic-green-600 font-medium">
                  Creative Director & Founder
                </p>
                <p className="text-stone-500 text-sm">ASID, LEED AP</p>
              </div>

              {/* Signature placeholder */}
              <div className="flex-1 max-w-xs">
                <div className="h-16 bg-gradient-to-r from-stone-200 to-transparent rounded-lg flex items-center px-4">
                  <span className="text-stone-400 font-script text-lg italic">
                    Sarah Mitchell
                  </span>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="mt-8 pt-8 border-t border-sage-200">
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 border border-green-600">
                  Schedule Consultation
                </button>
                <button className="border-2 border-green-500 bg-white hover:bg-green-50 text-green-700 hover:text-green-800 px-8 py-3 rounded-lg font-semibold transition-all duration-300 shadow-md hover:shadow-lg">
                  View Our Portfolio
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Message;
