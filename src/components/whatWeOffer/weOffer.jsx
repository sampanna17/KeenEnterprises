import { Target, Sparkles, Users, LayoutTemplate } from "lucide-react";

export default function WhatWeOffer() {
    // Custom Bookmark + Tick Icon as SVG
    const BookmarkTick = () => (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 text-[#3D9B7B]"
            viewBox="0 0 24 24"
            fill="currentColor"
        >
            <path d="M6 2a2 2 0 0 0-2 2v18l8-5.333L20 22V4a2 2 0 0 0-2-2H6z" />
            <path
                d="M9 10l2 2 4-4"
                stroke="#fff"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );

    const cards = [
        {
            icon: <LayoutTemplate className="w-8 h-8 text-[#3D9B7B]" />,
            title: "Interior Design",
            description:
                "Transform your home into a personalized sanctuary that reflects your lifestyle and personality",
            items: [
                "Space planning & layout optimization",
                "Custom furniture & fixture selection",
                "Color palette & material curation",
                "Lighting design & ambiance creation",
            ],
        },
        {
            icon: <Sparkles className="w-7 h-7 text-[#3D9B7B]" />,
            title: "Consultancy",
            description:
                "Craft memorable guest experiences through thoughtful design in hotels, restaurants, and cafes.",
            items: [
                "Guest journey mapping",
                "Atmosphere & mood design",
                "Functional luxury solutions",
                "Signature space creation",
            ],
        },
        {
            icon: <Users className="w-7 h-7 text-[#3D9B7B]" />,
            title: "Project Management",
            description:
                "Create inspiring workspaces that boost productivity and embody your brand identity.",
            items: [
                "Office layout & ergonomic design",
                "Brand integration & visual identity",
                "Flexible workspace solutions",
                "Collaborative area design",
            ],
        },
    ];

    return (
        <main className="min-h-[60vh] bg-[#f5f3ef] py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">

                    <h1 className="text-4xl md:text-5xl font-bold text-[#3D9B7B] mb-4">
                        What We Offer
                    </h1>
                    <div className="flex justify-center mb-4">
                        <div className="h-1 w-16 bg-[#3D9B7B]" />
                    </div>
                    <p className="text-gray-500 text-base md:text-lg max-w-2xl mx-auto">
                        Comprehensive design solutions tailored to transform your vision into reality
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {cards.map((card, idx) => (
                        <div
                            key={idx}
                            className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 p-8 flex flex-col"
                        >
                            <div className="w-14 h-14 rounded-full bg-[#3D9B7B]/10 flex items-center justify-center mb-6">
                                {card.icon}
                            </div>
                            <h2 className="text-2xl font-bold text-[#3D9B7B] mb-4">{card.title}</h2>
                            <p className="text-gray-500 text-sm leading-relaxed mb-6">{card.description}</p>

                            <ul className="space-y-3">
                                {card.items.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <BookmarkTick />
                                        <span className="text-gray-600 text-sm">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
