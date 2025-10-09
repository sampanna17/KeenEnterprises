import hero from "../../assets/join/hero.png";

export default function JoinHero() {
    return (
        <main className="relative h-[calc(100vh-60px)] sm:min-h-[calc(100vh-90px)] md:h-[calc(100vh-60px)]
        lg:h-[calc(100vh-90px)] flex items-center justify-center overflow-hidden bg-[#F1F1F1]">
            <section className="h-screen w-full flex items-center justify-center px-6 md:px-14 lg:px-18">
                <div className=" w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left Content */}
                    <div className="flex items-center justify-center md:justify-end h-full text-center md:text-right px-4">
                        <div className="space-y-4 max-w-xl">
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#438973] leading-tight">
                                Join Our Team
                            </h1>
                            <p className="text-lg md:text-xl text-gray-900 font-light">
                                Shape spaces, inspire lives, create beauty
                            </p>
                        </div>
                    </div>

                    {/* Right Illustration */}
                    <div className="flex justify-center lg:justify-end">
                        <img
                            src={hero}
                            alt="3D isometric illustration of modern interior design"
                            className="w-full max-w-7xl h-auto object-cover"
                        />
                    </div>
                </div>
            </section>
        </main>
    )
}
