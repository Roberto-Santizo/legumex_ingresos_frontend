import { useState } from "react";
import { useLocation } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import NavLinkComponent from "@/shared/components/NavLinkComponent";
import { useAuth } from "@/hooks/useAuth";
import { HELP_ITEM, NAV_GROUPS } from "@/app/layouts/navigationItems";
import type { NavItem } from "@/app/layouts/navigationItems";

type NavGroupSectionProps = {
  id: string;
  label: string;
  items: NavItem[];
  isOpen: boolean;
  onToggle: () => void;
};

function NavGroupSection({ id, label, items, isOpen, onToggle }: Readonly<NavGroupSectionProps>) {
  const panelId = `nav-group-panel-${id}`;

  return (
    <div className="mt-3 border-t border-slate-700/60 pt-3 first:mt-0 first:border-t-0 first:pt-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="flex min-h-10 w-full items-center justify-between rounded-lg px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 transition-colors hover:bg-white/5 hover:text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
      >
        {label}
        <ChevronDown size={14} aria-hidden="true" className={`shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
      </button>

      <div
        id={panelId}
        inert={!isOpen}
        className={`grid transition-[grid-template-rows] duration-200 ease-in-out motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden">
          <div className="space-y-1 pt-1">
            {items.map(({ url, text, icon: Icon }) => (
              <NavLinkComponent key={url} url={url} text={text}>
                <Icon size={18} aria-hidden="true" />
              </NavLinkComponent>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Navegation() {
  const { permissions } = useAuth();
  const { pathname } = useLocation();

  const canSee = (item: NavItem) => item.public || (item.permission !== undefined && permissions.includes(item.permission));

  const visibleGroups = NAV_GROUPS.map(group => ({ ...group, items: group.items.filter(canSee) })).filter(group => group.items.length > 0);

  const activeGroupId = visibleGroups.find(group =>
    group.items.some(item => pathname === item.url || pathname.startsWith(`${item.url}/`))
  )?.id;

  // Every group starts open; we only remember the ones the user collapsed.
  const [collapsedIds, setCollapsedIds] = useState<Set<string>>(() => new Set());
  const [lastActiveGroupId, setLastActiveGroupId] = useState(activeGroupId);

  // When navigation lands in a collapsed group, reopen it (state adjusted during render, no effect needed).
  if (activeGroupId !== lastActiveGroupId) {
    setLastActiveGroupId(activeGroupId);
    if (activeGroupId && collapsedIds.has(activeGroupId)) {
      const next = new Set(collapsedIds);
      next.delete(activeGroupId);
      setCollapsedIds(next);
    }
  }

  function toggleGroup(groupId: string): void {
    setCollapsedIds(prev => {
      const next = new Set(prev);
      if (next.has(groupId)) next.delete(groupId);
      else next.add(groupId);
      return next;
    });
  }

  const HelpIcon = HELP_ITEM.icon;

  return (
    <nav className="sidebar-scroll flex min-h-0 flex-1 flex-col overflow-y-auto px-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
      <div className="flex-1">
        {visibleGroups.map(group => (
          <NavGroupSection
            key={group.id}
            id={group.id}
            label={group.label}
            items={group.items}
            isOpen={!collapsedIds.has(group.id)}
            onToggle={() => toggleGroup(group.id)}
          />
        ))}
      </div>

      <div className="mt-4 border-t border-slate-700/60 pt-3">
        <NavLinkComponent url={HELP_ITEM.url} text={HELP_ITEM.text}>
          <HelpIcon size={18} aria-hidden="true" />
        </NavLinkComponent>
      </div>
    </nav>
  );
}
