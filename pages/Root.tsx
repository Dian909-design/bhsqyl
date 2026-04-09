import { Outlet } from "react-router";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { useApp } from "../context/AppContext";
import { Toaster } from "sonner";

export function Root() {
  const { isElderlyMode } = useApp();

  return (
    <div className={`min-h-screen flex flex-col ${isElderlyMode ? 'elderly-mode' : ''}`}>
      <Header />
      <main className="flex-1 bg-slate-50">
        <Outlet />
      </main>
      <Footer />
      <Toaster position="top-center" richColors />
    </div>
  );
}