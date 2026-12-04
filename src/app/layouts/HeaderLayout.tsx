import {Menu,X,Bell, Settings,UserCircle,LogOut,ChevronRight,ChevronDown,User,} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import {useAuth} from "@/hooks/useAuth"
import {useGreetingGT} from "@/shared/helpers/useGreetingGT"
import ChristmasMarquee from "@/app/layouts/ChristmasHeadlines";

type HeaderProps = {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
};

export default function Header({mobileMenuOpen,setMobileMenuOpen,}: HeaderProps) {
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const { user, logout } = useAuth();
  const greetingMessage = useGreetingGT();
  // "BUENAS TARDES" -> "Buenas tardes"
  const greeting = greetingMessage.charAt(0) + greetingMessage.slice(1).toLowerCase();

  useEffect(() => {
    const handlePointerOutside = (e: MouseEvent | TouchEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(e.target as Node)
      ) {
        setProfileDropdownOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setProfileDropdownOpen(false);
    };
    document.addEventListener("mousedown", handlePointerOutside);
    document.addEventListener("touchstart", handlePointerOutside, {
      passive: true,
    });
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handlePointerOutside);
      document.removeEventListener("touchstart", handlePointerOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);
  const handleProfile = () => {
    setProfileDropdownOpen(false);
  };
  const handleLogout = () => {
    setProfileDropdownOpen(false);
    logout();
  };

   return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-slate-900/95 backdrop-blur border-b border-slate-800 z-50 shadow-lg shadow-slate-950/20 lg:left-64">

      <div className="relative h-full flex items-center justify-between px-4 lg:px-6">

        <div className="flex items-center gap-4 min-w-0 flex-1">

          <button
            type="button"
            // Only needed below lg: on desktop the sidebar is always visible.
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-controls="app-sidebar"
            aria-expanded={mobileMenuOpen || undefined}
            className="p-2 hover:bg-slate-700/50 rounded-lg transition-all hover:scale-105 lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 text-slate-200" />
            ) : (
              <Menu className="w-5 h-5 text-slate-200" />
            )}
          </button>

          <div className="flex items-center gap-3 min-w-0">

            {/* The sidebar already shows the logo on desktop; keep this one for mobile. */}
            <div className="lg:hidden">
              <img
                src={import.meta.env.VITE_IMAGE_LOGO}
                alt="LegumexLogo"
                className="w-20 h-12 text-white"
              />
            </div>

            <div className="hidden sm:block min-w-0 overflow-hidden whitespace-nowrap lg:ml-0 ml-4">
              <ChristmasMarquee />
            </div>

          </div>
        </div>
        <div className="flex items-center gap-1 shrink-0 pl-4">

          <button
            type="button"
            aria-label="Notificaciones"
            className="relative p-2.5 rounded-full text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-amber-500 rounded-full ring-2 ring-slate-900"></span>
          </button>

          <button
            type="button"
            aria-label="Configuración"
            className="hidden sm:block p-2.5 rounded-full text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            <Settings className="w-5 h-5" />
          </button>

          <div className="mx-2 h-8 w-px bg-slate-700/70" aria-hidden="true" />

          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => setProfileDropdownOpen((v) => !v)}
              className="group flex items-center gap-3 rounded-xl py-1.5 pl-2 pr-3 hover:bg-white/5 transition-colors"
              aria-haspopup="menu"
              aria-expanded={profileDropdownOpen}
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-md shadow-orange-500/25">
                <User className="w-5 h-5 text-white" />
              </div>

              <div className="hidden lg:flex flex-col items-start leading-tight text-left">
                <span className="text-xs text-slate-400">{greeting}</span>
                <span className="text-sm font-semibold text-white capitalize">{user?.name}</span>
                <span className="text-[11px] text-slate-500">{user?.role}</span>
              </div>

              <ChevronDown className={`hidden lg:block w-4 h-4 text-slate-500 group-hover:text-slate-300 transition-transform ${profileDropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {profileDropdownOpen && (
              <div
                className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-2xl border border-slate-200 py-2 animate-in fade-in slide-in-from-top-2 duration-200"
                role="menu"
              >
                <div className="px-4 py-3 border-b border-slate-100">
                  <p className="text-sm font-semibold text-slate-900">
                    {user?.name}
                  </p>
                  <p className="text-xs text-slate-500">{user?.role}</p>
                </div>

                <button
                  onClick={handleProfile}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-slate-700 hover:bg-slate-50 transition-colors group"
                >
                  <UserCircle className="w-4 h-4 text-slate-400 group-hover:text-amber-600" />

                  <span className="text-sm font-medium">
                    Mi Perfil
                  </span>

                  <ChevronRight className="w-4 h-4 ml-auto text-slate-300" />
                </button>

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-red-600 hover:bg-red-50 transition-colors group"
                >
                  <LogOut className="w-4 h-4 text-red-500" />

                  <span className="text-sm font-semibold">
                    Cerrar Sesión
                  </span>
                </button>

              </div>
            )}

          </div>
        </div>

      </div>
    </header>
  );
}
