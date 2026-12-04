import type { LucideIcon } from "lucide-react";
import {
  AlignEndHorizontal,
  Building,
  Building2,
  ClipboardPen,
  MessageCircleQuestion,
  PersonStanding,
  ToolCase,
  User,
  UserCog,
  UserLock,
  UserPlus,
} from "lucide-react";

// Same icons as before: each one stays with the module it already represented.
export type NavItem = {
  url: string;
  text: string;
  icon: LucideIcon;
  permission?: string;
  public?: boolean;
};

export type NavGroup = {
  id: string;
  label: string;
  items: NavItem[];
};

export const NAV_GROUPS: NavGroup[] = [
  {
    id: "visits",
    label: "Control de visitas",
    items: [
      { url: "/visits", text: "Listado de visitas", icon: PersonStanding, permission: "visits:view" },
      { url: "/report", text: "Dashboard", icon: AlignEndHorizontal, permission: "visitsReports:view" },
      { url: "/people", text: "Visitantes", icon: UserPlus, permission: "people:view" },
      { url: "/company", text: "Empresas", icon: Building2, permission: "companies:view" },
      { url: "/department", text: "Departamento", icon: Building, permission: "departments:view" },
    ],
  },
  {
    id: "equipment",
    label: "Equipo de trabajo",
    items: [
      { url: "/equipment", text: "Equipo de trabajo", icon: ToolCase, permission: "equipment:view" },
      { url: "/employeeBenefited", text: "Entregar equipo", icon: ClipboardPen, public: true },
    ],
  },
  {
    id: "administration",
    label: "Administración",
    items: [
      { url: "/user", text: "Usuarios", icon: User, permission: "users:view" },
      { url: "/role", text: "Roles", icon: UserCog, permission: "roles:view" },
      { url: "/agent", text: "Agentes", icon: UserLock, permission: "agents:view" },
    ],
  },
];

export const HELP_ITEM: NavItem = { url: "/help", text: "¿Necesitás ayuda?", icon: MessageCircleQuestion, public: true };
