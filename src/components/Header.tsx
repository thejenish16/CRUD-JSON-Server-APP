import { NavLink } from "react-router";

export default function Header() {
    return (
        <header className="sticky top-0 z-50 bg-gray-950 border-b border-gray-800">
            <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    <NavLink to="/" className="flex items-center gap-2">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white">
                            <span className="text-lg">🚗</span>
                        </div>
                        <span className="text-xl font-bold text-white">CarZone</span>
                    </NavLink>

                    <div className="flex items-center gap-1">
                        <NavLink end to="/" className={({ isActive }) =>
                            `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isActive ? "bg-white/10 text-white" : "text-gray-400 hover:text-white hover:bg-white/5"}`
                        }>Home</NavLink>
                        <NavLink to="/view-car" className={({ isActive }) =>
                            `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isActive ? "bg-white/10 text-white" : "text-gray-400 hover:text-white hover:bg-white/5"}`
                        }>Inventory</NavLink>
                        <NavLink to="/add-car" className={({ isActive }) =>
                            `ml-2 flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isActive ? "bg-gray-200 text-gray-900" : "bg-white hover:bg-gray-100 text-gray-900"}`
                        }>
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                            </svg>
                            Add Car
                        </NavLink>
                    </div>
                </div>
            </nav>
        </header>
    );
}
