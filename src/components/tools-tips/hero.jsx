import vector from "../../assets/tool-tips/Vector.png"

export function GeometricHero() {
    return (
        <section className="relative h-[calc(100vh-60px)] sm:min-h-[calc(100vh-70px)] md:min-h-[calc(100vh-80px)] lg:h-[calc(100vh-90px)] bg-background overflow-hidden">
            <div className="container mx-auto px-4 lg:px-10">
                <div className="grid lg:grid-cols-2 gap-0 sm:gap-4 md:gap-8 lg:gap-16 
                                items-start lg:items-center min-h-screen py-8 lg:py-0">
                    {/* Left side - Geometric shapes */}
                    <div className="relative w-full lg:h-[600px] sm:pb-4 md:pb-6 lg:p-8 pt-18 lg:pt-0 flex items-start lg:items-center">
                        <img 
                            src={vector} 
                            className="w-full h-auto lg:h-full object-contain" 
                            alt="Geometric Vector"
                        />      
                    </div>

                    {/* Right side - Text content */}
                    <div className="space-y-4 lg:space-y-8 mt-4 lg:mt-0 flex flex-col justify-start lg:justify-center">
                        <div className="space-y-4">
                            <p className="text-xs md:text-base lg:text-sm tracking-[0.2em] uppercase text-muted-foreground text-[#7A9063] font-medium">
                                Professional Resources and Expert Insights to Help You Make Informed Design Decisions
                            </p>
                            <h1 className="text-4xl md:text-4xl lg:text-5xl xl:text-7xl text-[#414141] font-bold leading-tight text-balance">
                                Empowering Your Design Journey.
                                <br /> One Insight at a Time
                            </h1>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

