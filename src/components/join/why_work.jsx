import { Target, Users, Sparkles } from "lucide-react"

export default function WhyWork() {
    return (
        <main className="min-h-[50vh] bg-[#f5f3ef]">
            {/* Why Work With Us section */}
            <section className="py-20 px-8 md:px-16 lg:px-24">
                <div className="max-w-7xl mx-auto">
                    {/* Section Header */}
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-teal-700 mb-2">Why Work With Us?</h2>
                        <div className="w-24 h-1 bg-teal-600 mx-auto"></div>
                    </div>

                    {/* Benefits Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Card 1: Design with Purpose */}
                        <div className="bg-white border border-gray-200 rounded-lg p-8 space-y-4">
                            <div className="w-12 h-12 rounded-full bg-teal-50 flex items-center justify-center">
                                <Target className="w-6 h-6 text-teal-600" />
                            </div>
                            <h3 className="text-xl font-semibold text-teal-700">Design with Purpose</h3>
                            <p className="text-gray-500 leading-relaxed">
                                We don't just decorate we transform spaces into stories. Join a team that values creativity,
                                functionality, and emotional impact.
                            </p>
                        </div>

                        {/* Card 2: Collaborative Culture */}
                        <div className="bg-white border border-gray-200 rounded-lg p-8 space-y-4">
                            <div className="w-12 h-12 rounded-full bg-teal-50 flex items-center justify-center">
                                <Users className="w-6 h-6 text-teal-600" />
                            </div>
                            <h3 className="text-xl font-semibold text-teal-700">Collaborative Culture</h3>
                            <p className="text-gray-500 leading-relaxed">
                                Work alongside architects, stylists, and visual thinkers who push boundaries and support each other.
                            </p>
                        </div>

                        {/* Card 3: Real Projects, Real Impact */}
                        <div className="bg-white border border-gray-200 rounded-lg p-8 space-y-4">
                            <div className="w-12 h-12 rounded-full bg-teal-50 flex items-center justify-center">
                                <Sparkles className="w-6 h-6 text-teal-600" />
                            </div>
                            <h3 className="text-xl font-semibold text-teal-700">Real Projects, Real Impact</h3>
                            <p className="text-gray-500 leading-relaxed">
                                From luxury residences to boutique commercial spaces, your work will shape how people live and feel.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}
