import { Outlet } from "react-router";
import Header from "./components/Header";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-950">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  );
}
