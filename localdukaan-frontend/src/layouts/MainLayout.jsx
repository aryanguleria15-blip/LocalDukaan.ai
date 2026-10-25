
import { Outlet, Link, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { MessageCircle, Truck } from "lucide-react";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { useAuth } from "@/hooks/useAuth";

const MainLayout = () => {
  const location = useLocation();
  const isAssistantPage = location.pathname === "/assistant";
  const { isDelivery } = useAuth();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />

      {isDelivery && (
        <Link
          to="/delivery/dashboard"
          aria-label="Delivery Dashboard"
          className="fixed bottom-20 right-5 z-40 flex items-center gap-2 rounded-full border border-border bg-card px-4 py-3 text-sm font-medium shadow-lg transition hover:-translate-y-1 hover:text-primary"
        >
          <Truck size={18} />
          <span>Delivery Dashboard</span>
        </Link>
      )}

      {!isAssistantPage && (
        <Link
          to="/assistant"
          aria-label="Open Chat Assistant"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-primary px-5 py-3.5 font-semibold text-white shadow-xl transition hover:-translate-y-1 hover:shadow-2xl"
        >
          <MessageCircle size={21} />
          <span>Chat Assistant</span>
        </Link>
      )}

      <Toaster
        position="bottom-center"
        toastOptions={{
          className:
            "!rounded-xl !bg-[#16171D] !text-white !text-sm !font-medium !shadow-lifted",
          duration: 2200,
        }}
      />
    </div>
  );
};

export default MainLayout;
