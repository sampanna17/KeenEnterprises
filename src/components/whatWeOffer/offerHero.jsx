import hero1 from "../../assets/join/img2.jpg"

export default function OfferHero() {
    return (
        <div className="relative lg:h-[calc(100vh-90px)] flex flex-col lg:flex-row ">
            {/* Hero Section with Background Image */}
            <div
                className="relative w-full h-screen lg:h-full bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${hero1})` }}
            >
                {/* Overlay for text readability - Increased darkness */}
                <div className="absolute inset-0 bg-black/70"></div>

                {/* Content */}
                <div className="relative z-10 flex items-center h-full px-6 sm:px-12 lg:px-16">
                    <div className="max-w-xl text-white mx-auto lg:mx-0">
                        <p className="text-amber-200/80 text-sm uppercase mb-4 tracking-[0.3em]">
                            Crafting Spaces That Reflect Your Vision
                        </p>
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
                            Transforming Ideas Into Reality
                        </h1>

                        <p className="text-white/90 text-base sm:text-lg leading-relaxed ">
                            At Keen Enterprises, we transform everyday environments into stunning, functional spaces that elevate
                            lifestyles and inspire emotion. From residential retreats to commercial havens, our design team blends
                            creativity, precision, and purpose to deliver interiors that speak to your story.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}