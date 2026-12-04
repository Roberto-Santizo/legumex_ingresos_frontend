import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { X } from "lucide-react";
import Navegation from "@/app/layouts/Navegation";
import { LegumexLogoStacked } from "@/shared/components/LegumexLogoStacked";

interface SidebarProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

const DESKTOP_QUERY = "(min-width: 1024px)";

export default function Sidebar({ mobileMenuOpen, setMobileMenuOpen }: SidebarProps) {
  const { pathname } = useLocation();
  const drawerRef = useRef<HTMLElement>(null);

  // Close the mobile drawer after navigating.
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname, setMobileMenuOpen]);

  // Mobile drawer behaviour: lock page scroll, Escape closes, Tab stays inside, focus returns on close.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const close = () => setMobileMenuOpen(false);
    const breakpoint = window.matchMedia(DESKTOP_QUERY);
    if (breakpoint.matches) {
      close();
      return;
    }
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => drawerRef.current?.querySelector<HTMLButtonElement>("button")?.focus(), 210);

    const handleResize = () => {
      if (breakpoint.matches) close();
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key !== "Tab") return;
      const controls = Array.from(drawerRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []).filter(
        element => element.getClientRects().length && !element.closest("[inert]")
      );
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    breakpoint.addEventListener("change", handleResize);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      breakpoint.removeEventListener("change", handleResize);
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [mobileMenuOpen, setMobileMenuOpen]);

  const mobileVisibility = mobileMenuOpen ? "visible translate-x-0" : "invisible -translate-x-full";

  return (
    <>
      {mobileMenuOpen && (
        <button
          type="button"
          aria-label="Cerrar menú"
          className="fixed inset-0 z-55 bg-slate-950/60 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <aside
        id="app-sidebar"
        ref={drawerRef}
        aria-label="Menú principal"
        className={`fixed inset-y-0 left-0 z-60 flex w-64 max-w-[calc(100vw-2rem)] flex-col border-r border-slate-700 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 pt-[env(safe-area-inset-top)] shadow-xl transition-[transform,visibility] duration-200 motion-reduce:transition-none lg:z-40 ${mobileVisibility} lg:visible lg:translate-x-0`}
      >
        <div className="relative flex shrink-0 items-center justify-center border-b border-slate-700/80 px-6 py-5">
          <LegumexLogoStacked />
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Cerrar menú"
            className="absolute right-2 top-2 rounded-lg p-2 text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 lg:hidden"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="flex min-h-0 flex-1 flex-col pt-4">
          <Navegation />
        </div>
      </aside>
    </>
  );
}
