import office from "../../assets/about/office-project.jpg";
import par from "../../assets/about/par-project.png";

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
                                <svg className="h-10 w-10 text-[#2D5F4F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={1.5}
                                        d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z"
                                    />
                                </svg>
                            </div>
                            <h3 className="mb-3 text-xl font-semibold text-gray-900 md:text-2xl">WHO Nepal Office</h3>
                            <p className="leading-relaxed text-gray-600">
                                Created inspiring work environments for the World Health Organization's Nepal operations.
                            </p>
                        </div>

                        {/* Nepal Telecom - White Card */}
                        <div className="flex flex-col justify-end rounded-lg bg-white p-8 shadow-lg md:p-10 h-full">
                            <div className="mb-4">
                                <svg className="h-10 w-10 text-[#2D5F4F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={1.5}
                                        d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z"
                                    />
                                </svg>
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
