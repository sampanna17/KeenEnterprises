export default function DesignProcess() {
    const steps = [
        {
            number: "01",
            title: "Discovery",
            description: "Understanding your vision, needs, and aspirations",
        },
        {
            number: "02",
            title: "Concept",
            description: "Creating mood boards and initial designs concepts",
        },
        {
            number: "03",
            title: "Development",
            description: "Refining details and selecting materials",
        },
        {
            number: "04",
            title: "Execution",
            description: "Bringing you vision to life with precision",
        },
    ]

    return (
        <main className="min-h-[60vh] bg-[#f5f3ef] flex items-center justify-center p-10">
            <div className="max-w-7xl w-full">
                {/* Heading */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-[#3D9B7B] mb-6">
                        Our Design Process
                    </h1>
                    <div className="flex justify-center mb-4">
                        <div className="h-1 w-16 bg-[#3D9B7B]" />
                    </div>

                </div>

                {/* Steps Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                    {steps.map((step) => (
                        <div key={step.number} className="text-center">
                            {/* Large Number */}
                            <div className=" text-6xl md:text-7xl lg:text-8xl font-bold text-[#D7EEE7] mb-4">{step.number}</div>

                            {/* Title */}
                            <h2 className="text-xl font-bold text-[#31816E] mb-3">{step.title}</h2>

                            {/* Description */}
                            <p className="text-[#5C8A7A] text-sm leading-relaxed">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    )
}
