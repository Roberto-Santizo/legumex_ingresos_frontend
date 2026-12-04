import { NavLink } from "react-router-dom";
import { ChevronRight } from "lucide-react";

interface NavLinkComponentProps {
  url: string;
  text: string;
  children: React.ReactNode; // el icono
}

export default function NavLinkComponent({ url, text, children }: NavLinkComponentProps) {
  return (
    <NavLink
      to={url}
      className={({ isActive }) =>
        `group relative flex min-h-11 items-center gap-3 overflow-hidden rounded-xl px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
          isActive
            ? "bg-gradient-to-r from-amber-50 to-orange-50 text-amber-900 shadow-sm"
            : "text-slate-300 hover:bg-white/5 hover:text-white"
        }`
      }
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <span aria-hidden="true" className="absolute inset-y-2 left-0 w-1 rounded-r-full bg-gradient-to-b from-amber-500 to-orange-600" />
          )}
          <span
            className={`flex h-5 w-5 shrink-0 items-center justify-center transition-colors ${
              isActive ? "text-amber-600" : "text-slate-400 group-hover:text-amber-400"
            }`}
          >
            {children}
          </span>
          <span className="min-w-0 truncate">{text}</span>
          {isActive && <ChevronRight aria-hidden="true" className="ml-auto h-4 w-4 shrink-0 text-amber-600" />}
        </>
      )}
    </NavLink>
  );
}
