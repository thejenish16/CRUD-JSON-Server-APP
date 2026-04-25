import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { fetchSingleCar } from "../Services/CarService";
import type { carFetchType } from "../utils/global";

export default function CarDetailPage() {
    const { carId } = useParams();
    const navigate = useNavigate();
    const [car, setCar] = useState<carFetchType | null>(null);

    useEffect(() => {
        if (carId) fetchSingleCar(carId).then(setCar);
    }, [carId]);

    if (!car) return (
        <div className="flex items-center justify-center min-h-[400px]">
            <div className="w-10 h-10 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
        </div>
    );

    return (
        <div>
            <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-white mb-6 transition-colors">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Image */}
                <div className="rounded-2xl overflow-hidden bg-gray-900 border border-gray-800 aspect-[4/3]">
                    <img src={car.c_image} alt={car.c_name} className="w-full h-full object-cover" />
                </div>

                {/* Info */}
                <div className="flex flex-col gap-5">
                    <div>
                        <span className="text-xs font-semibold text-gray-400 bg-gray-800 border border-gray-700 px-3 py-1 rounded-full">{car.c_category}</span>
                        <h1 className="text-3xl font-bold text-white mt-3">{car.c_name}</h1>
                    </div>

                    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
                        <p className="text-gray-500 text-sm mb-1">Price</p>
                        <p className="text-3xl font-bold text-white">₹{Number(car.c_price).toLocaleString()}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                            <p className="text-xs text-gray-500 mb-1">Category</p>
                            <p className="font-semibold text-white">{car.c_category}</p>
                        </div>
                        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                            <p className="text-xs text-gray-500 mb-1">Stock</p>
                            <p className={`font-semibold ${car.c_stock > 0 ? "text-green-400" : "text-red-400"}`}>
                                {car.c_stock > 0 ? `${car.c_stock} units` : "Out of stock"}
                            </p>
                        </div>
                    </div>

                    <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                        <p className="text-xs text-gray-500 mb-2">Description</p>
                        <p className="text-gray-300 text-sm leading-relaxed">{car.c_description}</p>
                    </div>

                    <div className="flex gap-3 mt-auto">
                        <button
                            onClick={() => navigate(`/edit-car/${car.id}`)}
                            className="flex-1 bg-white hover:bg-gray-100 text-gray-900 font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
                        >
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-5M16.5 3.5a2.121 2.121 0 113 3L7 19l-4 1 1-4L16.5 3.5z" />
                            </svg>
                            Edit Car
                        </button>
                        <button
                            onClick={() => navigate("/view-car")}
                            className="flex-1 bg-gray-800 hover:bg-gray-700 text-gray-300 font-semibold py-3 rounded-xl transition-colors border border-gray-700"
                        >
                            View All
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
