import React from "react";
import { BookOpen, Ruler, Palette, Lightbulb } from "lucide-react";

const spacePlanningArticles = [
    {
        title: "The Golden Ratio in Interior Design",
        description: "Learn how to use mathematical proportions to create visually balanced spaces.",
        readTime: "5 min read",
    },
    {
        title: "Furniture Arrangement Basics",
        description: "Master the art of arranging furniture for optimal flow and functionality.",
        readTime: "7 min read",
    },
    {
        title: "Small Space Solutions",
        description: "Maximize every square foot with clever design strategies and multi-functional pieces.",
        readTime: "6 min read",
    },
];

const colorMaterialsArticles = [
    {
        title: "Creating a Cohesive Color Story",
        description: "Discover how to select and combine colors that work harmoniously throughout your home.",
        readTime: "8 min read",
    },
    {
        title: "Mixing Textures Like a Pro",
        description: "Layer different materials and textures to add depth and interest to any room.",
        readTime: "6 min read",
    },
    {
        title: "Sustainable Material Choices",
        description: "Explore eco-friendly materials that are beautiful, durable, and kind to the planet.",
        readTime: "5 min read",
    },
];

const lightingArticles = [
    {
        title: "Layered Lighting Fundamentals",
        description: "Understand ambient, task, and accent lighting to create the perfect atmosphere.",
        readTime: "7 min read",
    },
    {
        title: "Natural Light Optimization",
        description: "Make the most of natural daylight with strategic window treatments and reflective surfaces.",
        readTime: "5 min read",
    },
    {
        title: "Smart Lighting Integration",
        description: "Modern solutions for controlling mood and energy efficiency through intelligent lighting.",
        readTime: "6 min read",
    },
];

function ArticleCard({ title, description, readTime }) {
    return (
        <div className="relative border border-gray-200 rounded-lg hover:border-[#6A8889] transition-colors cursor-pointer">
            {/* Read time badge in top-right */}
            <span className="absolute top-3 right-3 text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                {readTime}
            </span>

            <div className="p-6">
                <div className="flex items-start gap-3 mb-3">
                    <BookOpen className="w-5 h-5 text-[#5C9686] flex-shrink-0 mt-0.5" />
                </div>
                <h3 className="text-lg font-semibold text-[#5C9686] mb-2">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{description}</p>
                <button className="text-sm text-[#6A8889] hover:text-blue-400 font-medium inline-flex items-center gap-1">
                    Read more <span aria-hidden="true">→</span>
                </button>
            </div>
        </div>
    );
}

function CategorySection({ icon, title, articles }) {
    const Icon = icon; 
    return (
        <section className="mb-16">
            <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-lg bg-[#448974] flex items-center justify-center">
                    <Icon className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-[#448974]">{title}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.map((article, index) => (
                    <ArticleCard key={index} {...article} />
                ))}
            </div>
        </section>
    );
}

export default function ExpertTipsGuides() {
    return (
        <div className="container mx-auto px-4 max-w-7xl pt-8">
            <header className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold text-[#438973] mb-3">
                    Expert Tips and Guides
                </h1>
                <div className="flex justify-center mb-4">
                    <div className="h-1 w-16 bg-[#3D9B7B]" />
                </div>
                <p className="text-gray-500 text-lg">Insights and knowledge from our design team</p>
            </header>

            <CategorySection icon={Ruler} title="Space Planning" articles={spacePlanningArticles} />
            <CategorySection icon={Palette} title="Color & Materials" articles={colorMaterialsArticles} />
            <CategorySection icon={Lightbulb} title="Lighting Design" articles={lightingArticles} />
        </div>
    );
}
