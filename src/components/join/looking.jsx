import { Leaf, Box, Network, UserCheck, Truck, Wrench } from "lucide-react"

export default function LookingFor() {
    return (
        <main className="min-h-[50vh] bg-gray-50">
            {/* Who We're Looking For section */}
            <section className="py-20 px-8 md:px-16 lg:px-24 bg-[#f5f3ef]">
                <div className="max-w-7xl mx-auto">
                    {/* Section Header */}
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-teal-700 mb-2">
                            Who We're Looking For
                        </h2>
                        <div className="w-24 h-1 bg-teal-600 mx-auto"></div>
                    </div>

                    {/* Roles Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Interior Designers */}
                        <div className="bg-white border border-gray-200 rounded-lg p-8 flex items-start gap-4">
                            <div className="w-12 h-12 rounded-full bg-teal-50 flex items-center justify-center">
                                <Leaf className="w-6 h-6 text-teal-600" />
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-teal-700">Interior Designers</h3>
                                <p className="text-gray-500 italic">with a flair for storytelling</p>
                            </div>
                        </div>

                        {/* 3D Visualizers */}
                        <div className="bg-white border border-gray-200 rounded-lg p-8 flex items-start gap-4">
                            <div className="w-12 h-12 rounded-full bg-teal-50 flex items-center justify-center">
                                <Box className="w-6 h-6 text-teal-600" />
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-teal-700">3D Visualizers</h3>
                                <p className="text-gray-500 italic">who bring concepts to life</p>
                            </div>
                        </div>

                        {/* Project Coordinators */}
                        <div className="bg-white border border-gray-200 rounded-lg p-8 flex items-start gap-4">
                            <div className="w-12 h-12 rounded-full bg-teal-50 flex items-center justify-center">
                                <Network className="w-6 h-6 text-teal-600" />
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-teal-700">Project Coordinators</h3>
                                <p className="text-gray-500 italic">Remote-friendly and hybrid schedules available</p>
                            </div>
                        </div>

                        {/* Interns */}
                        <div className="bg-white border border-gray-200 rounded-lg p-8 flex items-start gap-4">
                            <div className="w-12 h-12 rounded-full bg-teal-50 flex items-center justify-center">
                                <UserCheck className="w-6 h-6 text-teal-600" />
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-teal-700">Interns</h3>
                                <p className="text-gray-500 italic">eager to learn and contribute</p>
                            </div>
                        </div>

                        {/* Supplier */}
                        <div className="bg-white border border-gray-200 rounded-lg p-8 flex items-start gap-4">
                            <div className="w-12 h-12 rounded-full bg-teal-50 flex items-center justify-center">
                                <Truck className="w-6 h-6 text-teal-600" />
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-teal-700">Suppliers</h3>
                                <p className="text-gray-500 italic">quality materials & reliable delivery</p>
                            </div>
                        </div>

                        {/* Contractor */}
                        <div className="bg-white border border-gray-200 rounded-lg p-8 flex items-start gap-4">
                            <div className="w-12 h-12 rounded-full bg-teal-50 flex items-center justify-center">
                                <Wrench className="w-6 h-6 text-teal-600" />
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-teal-700">Contractors</h3>
                                <p className="text-gray-500 italic">skilled professionals for execution</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    )
}
