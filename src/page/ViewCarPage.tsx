import { useEffect, useState } from "react";
import type { carFetchType } from "../utils/global";
import { deleteCar, fetchAllCars } from "../Services/CarService";
import { useNavigate, useLocation } from "react-router";
import { toast } from "react-toastify";

const CATEGORY_COLOR: Record<string, string> = {
    Sedan: "bg-blue-950 text-blue-400 border-blue-900",
    SUV: "bg-green-950 text-green-400 border-green-900",
    Sports: "bg-orange-950 text-orange-400 border-orange-900",
    Electric: "bg-purple-950 text-purple-400 border-purple-900",
    Luxury: "bg-yellow-950 text-yellow-400 border-yellow-900",
};

export default function ViewCarPage() {
    const [allCars, setAllCars] = useState<carFetchType[]>([]);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(10);
    const [deleteId, setDeleteId] = useState<string | null>(null);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => { fetchAllCars().then(setAllCars); }, []);

    useEffect(() => {
        if (location.state?.msg) {
            toast.success(location.state.msg);
            window.history.replaceState({}, "");
        }
    }, [location.state]);

    const filtered = allCars.filter((c) => c.c_name.toLowerCase().includes(search.toLowerCase()));
    const totalPages = Math.ceil(filtered.length / perPage);
    const start = (page - 1) * perPage;
    const paginated = filtered.slice(start, start + perPage);

    const handleDelete = async (id: string) => {
        const ok = await deleteCar(id);
        if (ok) { setDeleteId(null); navigate("/view-car", { state: { msg: "Car deleted!" } }); }
    };

    return (
        <div>
            {/* Top Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-white">Car Inventory</h1>
                    <p className="text-gray-500 text-sm mt-0.5">{allCars.length} cars total</p>
                </div>
                <button onClick={() => navigate("/add-car")} className="flex items-center gap-2 bg-white hover:bg-gray-100 text-gray-900 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                    </svg>
                    Add Car
                </button>
            </div>

            {/* Search */}
            <div className="relative mb-4">
                <input
                    type="text"
                    placeholder="Search by name..."
                    value={search}
                    onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-700 bg-gray-900 text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-white/10 focus:border-gray-600 transition-colors"
                />
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
            </div>

            {/* Table */}
            <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="border-b border-gray-800">
                            <tr>
                                {["#", "Car", "Category", "Price", "Stock", "Actions"].map((h) => (
                                    <th key={h} className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800">
                            {paginated.length > 0 ? paginated.map((car, i) => (
                                <tr key={car.id} className="hover:bg-gray-800/50 transition-colors">
                                    <td className="px-5 py-4 text-gray-600 font-medium">{start + i + 1}</td>
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <img src={car.c_image} alt={car.c_name} className="w-12 h-12 rounded-lg object-cover border border-gray-700" />
                                            <div>
                                                <p className="font-semibold text-white">{car.c_name}</p>
                                                <p className="text-xs text-gray-600">{car.id}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-5 py-4">
                                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${CATEGORY_COLOR[car.c_category] || "bg-gray-800 text-gray-400 border-gray-700"}`}>
                                            {car.c_category}
                                        </span>
                                    </td>
                                    <td className="px-5 py-4 font-semibold text-white">₹{Number(car.c_price).toLocaleString()}</td>
                                    <td className="px-5 py-4">
                                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                                            car.c_stock === 0 ? "bg-red-950 text-red-400" :
                                            car.c_stock < 5 ? "bg-orange-950 text-orange-400" :
                                            "bg-green-950 text-green-400"
                                        }`}>{car.c_stock} units</span>
                                    </td>
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-1">
                                            <button onClick={() => navigate(`/car-detail/${car.id}`)} className="p-2 text-gray-600 hover:text-blue-400 hover:bg-blue-950/50 rounded-lg transition-colors" title="View">
                                                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                            </button>
                                            <button onClick={() => navigate(`/edit-car/${car.id}`)} className="p-2 text-gray-600 hover:text-yellow-400 hover:bg-yellow-950/50 rounded-lg transition-colors" title="Edit">
                                                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-5M16.5 3.5a2.121 2.121 0 113 3L7 19l-4 1 1-4L16.5 3.5z" /></svg>
                                            </button>
                                            <button onClick={() => setDeleteId(car.id)} className="p-2 text-gray-600 hover:text-red-400 hover:bg-red-950/50 rounded-lg transition-colors" title="Delete">
                                                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr><td colSpan={6} className="px-5 py-16 text-center text-gray-600">No cars found</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between mt-4 bg-gray-900 border border-gray-800 rounded-xl px-5 py-3 flex-wrap gap-3">
                <div className="flex items-center gap-3 text-sm text-gray-500">
                    <span>Rows per page:</span>
                    <div className="flex items-center gap-1">
                        {[10, 20, 50].map((n) => (
                            <button key={n} onClick={() => { setPerPage(n); setPage(1); }} className={`w-9 h-7 rounded-lg text-xs font-semibold transition-colors ${
                                perPage === n ? "bg-white text-gray-900" : "border border-gray-700 text-gray-400 hover:bg-gray-800"
                            }`}>{n}</button>
                        ))}
                    </div>
                    <span className="text-gray-600">|</span>
                    <span className="text-gray-400">
                        <span className="text-white font-medium">{start + 1}</span>
                        <span> – </span>
                        <span className="text-white font-medium">{Math.min(start + perPage, filtered.length)}</span>
                        <span className="text-gray-500"> of </span>
                        <span className="text-white font-medium">{filtered.length}</span>
                        <span className="text-gray-500"> results</span>
                    </span>
                </div>
                <div className="flex items-center gap-1">
                    <button onClick={() => setPage(1)} disabled={page === 1} className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-700 text-gray-400 disabled:opacity-30 hover:bg-gray-800 transition-colors text-xs font-bold">
                        «
                    </button>
                    <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-700 text-gray-400 disabled:opacity-30 hover:bg-gray-800 transition-colors">
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                    </button>
                    {[...Array(totalPages)].map((_, i) => (
                        <button key={i} onClick={() => setPage(i + 1)} className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                            page === i + 1 ? "bg-white text-gray-900 font-bold" : "border border-gray-700 text-gray-400 hover:bg-gray-800"
                        }`}>{i + 1}</button>
                    ))}
                    <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages || totalPages === 0} className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-700 text-gray-400 disabled:opacity-30 hover:bg-gray-800 transition-colors">
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                    </button>
                    <button onClick={() => setPage(totalPages)} disabled={page === totalPages || totalPages === 0} className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-700 text-gray-400 disabled:opacity-30 hover:bg-gray-800 transition-colors text-xs font-bold">
                        »
                    </button>
                </div>
            </div>

            {/* Delete Modal */}
            {deleteId && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-xl max-w-sm w-full mx-4">
                        <div className="flex items-center justify-center w-12 h-12 bg-red-950 border border-red-900 rounded-full mx-auto mb-4">
                            <svg className="h-6 w-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-bold text-white text-center mb-1">Delete Car?</h3>
                        <p className="text-gray-500 text-sm text-center mb-5">This action cannot be undone.</p>
                        <div className="flex gap-3">
                            <button onClick={() => setDeleteId(null)} className="flex-1 py-2.5 rounded-lg border border-gray-700 text-sm font-medium text-gray-400 hover:bg-gray-800 transition-colors">Cancel</button>
                            <button onClick={() => handleDelete(deleteId)} className="flex-1 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition-colors">Delete</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
