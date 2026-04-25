import { useEffect, useState } from "react";
import { fetchAllCars } from "../Services/CarService";
import type { carFetchType } from "../utils/global";
import { Link } from "react-router";

const CATEGORY_ICONS: Record<string, string> = {
    All: "🚗", Sedan: "🚙", SUV: "🚐", Sports: "🏎️", Electric: "⚡", Luxury: "💎",
};

export default function HomePage() {
    const [allCars, setAllCars] = useState<carFetchType[]>([]);
    const [categories, setCategories] = useState<string[]>([]);
    const [activeCategory, setActiveCategory] = useState("All");
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetchAllCars().then((data) => {
            setAllCars(data);
            const cats = Array.from(new Set<string>(data.map((c: carFetchType) => c.c_category)));
            setCategories(["All", ...cats]);
        });
    }, []);

    const filtered = allCars
        .filter((c) => activeCategory === "All" || c.c_category === activeCategory)
        .filter((c) => c.c_name.toLowerCase().includes(search.toLowerCase()));

    return (
        <div>
            {/* Hero */}
            <div className="bg-gray-900 border border-gray-800 rounded-2xl px-8 py-12 mb-8 text-center">
                <h1 className="text-4xl font-bold text-white mb-2">Find Your Dream Car</h1>
                <p className="text-gray-400 mb-6">Browse our premium collection of {allCars.length}+ vehicles</p>
                <div className="max-w-lg mx-auto relative">
                    <input
                        type="text"
                        placeholder="Search cars..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full px-5 py-3 pl-12 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-gray-600 text-sm transition-colors"
                    />
                    <svg className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>
            </div>

            {/* Category Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                            activeCategory === cat
                                ? "bg-white text-gray-900"
                                : "bg-gray-900 text-gray-400 border border-gray-800 hover:border-gray-600 hover:text-white"
                        }`}
                    >
                        <span>{CATEGORY_ICONS[cat] || "🚗"}</span>
                        {cat}
                        <span className={`text-xs px-1.5 py-0.5 rounded-full ${activeCategory === cat ? "bg-gray-200 text-gray-700" : "bg-gray-800 text-gray-500"}`}>
                            {cat === "All" ? allCars.length : allCars.filter((c) => c.c_category === cat).length}
                        </span>
                    </button>
                ))}
            </div>

            {/* Car Grid */}
            {filtered.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {filtered.map((car) => (
                        <Link key={car.id} to={`car-detail/${car.id}`} className="group bg-gray-900 border border-gray-800 rounded-xl overflow-hidden hover:border-gray-600 hover:-translate-y-1 transition-all duration-300">
                            <div className="relative aspect-[4/3] overflow-hidden bg-gray-800">
                                <img src={car.c_image} alt={car.c_name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100" />
                                <span className="absolute top-2 left-2 bg-gray-950/80 text-gray-300 text-xs font-medium px-2.5 py-1 rounded-full border border-gray-700">
                                    {CATEGORY_ICONS[car.c_category]} {car.c_category}
                                </span>
                                <span className={`absolute top-2 right-2 text-xs font-medium px-2.5 py-1 rounded-full ${car.c_stock > 5 ? "bg-green-950 text-green-400 border border-green-900" : "bg-orange-950 text-orange-400 border border-orange-900"}`}>
                                    {car.c_stock} left
                                </span>
                            </div>
                            <div className="p-4">
                                <h2 className="font-semibold text-white mb-1 group-hover:text-gray-300 transition-colors">{car.c_name}</h2>
                                <p className="text-gray-500 text-xs line-clamp-2 mb-3">{car.c_description}</p>
                                <div className="flex items-center justify-between">
                                    <span className="text-white font-bold text-lg">₹{(car.c_price / 100000).toFixed(1)}L</span>
                                    <span className="text-xs text-gray-400 font-medium group-hover:text-white transition-colors">View Details →</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 text-gray-600">
                    <div className="text-5xl mb-3">🔍</div>
                    <p className="font-medium text-gray-400">No cars found</p>
                </div>
            )}
        </div>
    );
}
