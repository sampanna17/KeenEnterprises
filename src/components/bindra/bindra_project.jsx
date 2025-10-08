import office from "../../assets/about/office-project.jpg";
import par from "../../assets/about/par-project.png";
import who from "../../assets/about/who-logo.png";
import telecom from "../../assets/about/tele.png";

export default function Project() {
    return (
        <main className="min-h-screen">
            <section className="px-4 py-10 md:py-16 lg:py-18">
                <div className="mx-auto max-w-7xl">
                    {/* Section Header */}
                    <div className="mb-12 text-center md:mb-16">
                        <h2 className="mb-3 text-3xl font-semibold text-[#2D5F4F] md:text-4xl lg:text-5xl">
                            Building Strength through Excellence
                        </h2>
                        <p className="text-base text-gray-600 md:text-lg">Notable Projects</p>
                    </div>

                    {/* Projects Grid */}
                    <div className="grid gap-6 md:grid-cols-2 md:gap-8 auto-rows-fr">
                        {/* Parliament Office - Image Card */}
                        <div className="group relative overflow-hidden rounded-lg shadow-lg h-100 flex flex-col">
                            <img
                                src={par}
                                alt="Parliament Office"
                                className="w-full h-full md:h-72 lg:h-100 object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/50 to-transparent flex flex-col justify-end p-6 md:p-8">
                                <h3 className="mb-2 text-xl font-bold text-white md:text-2xl">Parliament Office</h3>
                                <p className="text-sm leading-relaxed text-gray-200 md:text-base">
                                    Designed spaces for Nepal's highest legislative body, bringing functionality and elegance to
                                    government infrastructure.
                                </p>
                            </div>
                        </div>

                        {/* WHO Nepal Office - White Card */}
                        <div className="flex flex-col justify-end rounded-lg bg-white p-8 shadow-lg md:p-10 h-full min-h-[20rem] md:min-h-[24rem] lg:min-h-[100]">
                            <div className="mb-4">
                                <img src={who} className="h-18 w-18">
                                </img>
                            </div>
                            <h3 className="mb-3 text-xl font-semibold text-gray-900 md:text-2xl">WHO Nepal Office</h3>
                            <p className="leading-relaxed text-gray-600">
                                Created inspiring work environments for the World Health Organization's Nepal operations.
                            </p>
                        </div>

                        {/* Nepal Telecom - White Card */}
                        <div className="flex flex-col justify-end rounded-lg bg-white p-8 shadow-lg md:p-10 h-full">
                            <div className="mb-4">
                                <img src={telecom} className="h-26 w-30 ">
                                </img>
                            </div>
                            <h3 className="mb-3 text-xl font-semibold text-gray-900 md:text-2xl">Nepal Telecom</h3>
                            <p className="leading-relaxed text-gray-600">
                                Transformed corporate spaces for Nepal's leading telecommunications provider.
                            </p>
                        </div>

                        {/* Triveni Group - Image Card */}
                        <div className="group relative overflow-hidden rounded-lg shadow-lg h-100 flex flex-col">
                            <img
                                src={office}
                                alt="Triveni Group"
                                className="w-full h-full md:h-72 lg:h-100 object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/50 to-transparent flex flex-col justify-end p-6 md:p-8">
                                <h3 className="mb-2 text-xl font-bold text-white md:text-2xl">Triveni Group</h3>
                                <p className="text-sm leading-relaxed text-gray-200 md:text-base">
                                    Designed sophisticated commercial spaces for major corporate clients.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
