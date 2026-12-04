import { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "./HeaderLayout";
import Sidebar from "./SidebarLayout";
// import AnnouncementBanner from "./AnnouncementBanner";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AppLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Header
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      <Sidebar
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      <main className="pt-16 px-6 pb-6 lg:pl-70">
        {/* <AnnouncementBanner /> */}
        <Outlet />
      </main>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        pauseOnHover={false}
        pauseOnFocusLoss={false}
      />
    </div>
  );
}
