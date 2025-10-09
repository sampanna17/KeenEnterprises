export default function Join() {
    return (
        <div className="min-h-[80vh] flex items-center justify-center bg-[#318167] p-4">
            <div className="w-full max-w-lg">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-white text-4xl font-semibold mb-3">Ready to Design the future?</h1>
                    <p className="text-white/90 text-sm">Send you portfolio and resume</p>
                </div>

                {/* Form Card */}
                <div className="bg-[#f5f3ef] rounded-3xl p-6 sm:p-8 md:p-10 shadow-xl max-w-xl mx-auto">
                    <form className="space-y-6">
                        {/* Email Section */}
                        <div className="text-center">
                            <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 bg-[#f5f3ef] rounded-2xl px-6 py-4 border border-teal-100 hover:border-teal-300 transition-all duration-300 hover:shadow-md w-full sm:w-auto">
                                <svg
                                    className="w-6 h-6 text-teal-600 flex-shrink-0"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                    />
                                </svg>
                                <p className="text-teal-700 font-medium text-base sm:text-lg break-all sm:break-normal">
                                    director@designbybindra.com
                                </p>
                            </div>

                            <p className="text-gray-500 text-sm sm:text-base mt-4">
                                We'll get back to you within 24 hours
                            </p>
                        </div>
                    </form>
                </div>

            </div>
        </div>
    )
}