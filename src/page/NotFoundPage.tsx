import { useNavigate } from "react-router";

export default function NotFoundPage() {
    const navigate = useNavigate();
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
            <h1 className="text-9xl font-black text-red-500">404</h1>
            <h2 className="text-3xl font-bold text-slate-700">Page Not Found</h2>
            <button
                onClick={() => navigate('/')}
                className="mt-4 px-6 py-3 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition-all active:scale-95"
            >
                Go to Home
            </button>
        </div>
    );
}
