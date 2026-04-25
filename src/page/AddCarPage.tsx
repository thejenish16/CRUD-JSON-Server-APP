import { useState } from "react";
import type { carType } from "../utils/global";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";
import { addCar } from "../Services/CarService";

const CATEGORIES = ["Sedan", "SUV", "Sports", "Electric", "Luxury"];
const INPUT = "w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-gray-600 transition-colors";
const LABEL = "block text-sm font-medium text-gray-400 mb-1.5";

export default function AddCarPage() {
    const navigate = useNavigate();
    const [carData, setCarData] = useState<carType>({ c_name: "", c_price: 0, c_stock: 0, c_image: "", c_category: "", c_description: "" });

    const onChange = (e: any) => {
        const { name, value } = e.target;
        setCarData(prev => ({ ...prev, [name]: name === "c_price" || name === "c_stock" ? Number(value) : value }));
    };

    const onSubmit = async (e: any) => {
        e.preventDefault();
        if (!carData.c_name || !carData.c_price || !carData.c_stock || !carData.c_image || !carData.c_category || !carData.c_description) {
            toast.error("All fields are required!");
            return;
        }
        const ok = await addCar(carData);
        if (ok) { navigate("/view-car", { state: { msg: "Car added!" } }); }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-white">Add New Car</h1>
                <p className="text-gray-500 text-sm mt-1">Fill in the details to add a car to inventory.</p>
            </div>

            <div className="bg-gray-900 rounded-2xl border border-gray-800 p-6">
                <form className="space-y-5" onSubmit={onSubmit}>
                    <div>
                        <label className={LABEL}>Car Name</label>
                        <input type="text" name="c_name" onChange={onChange} placeholder="e.g. Toyota Camry 2024" className={INPUT} />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className={LABEL}>Price (₹)</label>
                            <input type="number" name="c_price" onChange={onChange} placeholder="2800000" className={INPUT} />
                        </div>
                        <div>
                            <label className={LABEL}>Stock</label>
                            <input type="number" name="c_stock" onChange={onChange} placeholder="10" className={INPUT} />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className={LABEL}>Image URL</label>
                            <input type="text" name="c_image" onChange={onChange} placeholder="https://..." className={INPUT} />
                        </div>
                        <div>
                            <label className={LABEL}>Category</label>
                            <select name="c_category" onChange={onChange} className={`${INPUT} cursor-pointer`}>
                                <option value="" className="bg-gray-800">Select category</option>
                                {CATEGORIES.map((c) => <option key={c} value={c} className="bg-gray-800">{c}</option>)}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className={LABEL}>Description</label>
                        <textarea name="c_description" rows={3} onChange={onChange} placeholder="Describe the car..." className={`${INPUT} resize-none`} />
                    </div>

                    <div className="flex justify-end gap-3 pt-2">
                        <button type="button" onClick={() => navigate(-1)} className="px-5 py-2.5 text-sm font-medium text-gray-500 hover:text-white transition-colors">Cancel</button>
                        <button type="submit" className="px-6 py-2.5 bg-white hover:bg-gray-100 text-gray-900 text-sm font-medium rounded-lg transition-colors">Add Car</button>
                    </div>
                </form>
            </div>
        </div>
    );
}
