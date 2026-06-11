import {
  LayoutDashboard,
  Sparkles,
  FlaskConical,
  FileText,
  ClipboardList,
  type LucideIcon,
} from "lucide-react";
import type { View } from "../../store/types";

export interface NavItem {
  view: View;
  label: string;
  figure: string;
  icon: LucideIcon;
  description: string;
}

export const navItems: NavItem[] = [
  {
    view: "home",
    label: "Início",
    figure: "Figura 1",
    icon: LayoutDashboard,
    description: "Visão geral da sua jornada acadêmica",
  },
  {
    view: "assistant",
    label: "Assistente IA",
    figure: "Figura 2",
    icon: Sparkles,
    description: "Atendimento acadêmico inteligente em tempo real",
  },
  {
    view: "simulation",
    label: "Simulação",
    figure: "Figura 3",
    icon: FlaskConical,
    description: "Projete cenários de formação com a IA",
  },
  {
    view: "documents",
    label: "Documentos",
    figure: "Figura 4",
    icon: FileText,
    description: "Emissão automática e assinada digitalmente",
  },
  {
    view: "tracking",
    label: "Solicitações",
    figure: "Figura 5",
    icon: ClipboardList,
    description: "Acompanhe cada pedido em tempo real",
  },
];

export function getNavItem(view: View): NavItem {
  return navItems.find((n) => n.view === view) ?? navItems[0];
}
