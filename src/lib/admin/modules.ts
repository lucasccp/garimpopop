import {
  LayoutDashboard,
  Users,
  Bell,
  Megaphone,
  ChartNoAxesCombined,
  PanelsTopLeft,
  Settings,
  ShieldCheck,
  ScrollText,
  Link,
  CreditCard,
  ShoppingBag,
  Store,
} from "lucide-react";
import type { AdminModule } from "./rules";

export const adminModules = [
  {
    id: "dashboard",
    title: "Visão geral",
    group: "Visão geral",
    icon: LayoutDashboard,
    empty: "Ainda não há dados para acompanhar.",
  },
  {
    id: "groups",
    title: "Grupos de WhatsApp",
    group: "Operação",
    icon: Users,
    empty: "Nenhum grupo cadastrado.",
  },
  {
    id: "offers",
    title: "Ofertas",
    group: "Operação",
    icon: ShoppingBag,
    empty: "Nenhuma oferta cadastrada.",
  },
  {
    id: "marketplaces",
    title: "Marketplaces",
    group: "Operação",
    icon: Store,
    empty: "Nenhum marketplace cadastrado.",
  },
  {
    id: "social-proof",
    title: "Prova social",
    group: "Operação",
    icon: Bell,
    empty: "Nenhum evento real registrado.",
  },
  {
    id: "campaigns",
    title: "Campanhas",
    group: "Marketing",
    icon: Megaphone,
    empty: "Nenhuma campanha cadastrada.",
  },
  {
    id: "utm",
    title: "Links UTM",
    group: "Marketing",
    icon: Link,
    empty: "Nenhum link de acompanhamento gerado.",
  },
  {
    id: "budget",
    title: "Orçamento",
    group: "Marketing",
    icon: CreditCard,
    empty: "Nenhum orçamento definido.",
  },
  {
    id: "analytics",
    title: "Analytics",
    group: "Marketing",
    icon: ChartNoAxesCombined,
    empty: "A coleta de dados ainda não está ativa.",
  },
  {
    id: "content",
    title: "Landing page",
    group: "Personalização",
    icon: PanelsTopLeft,
    empty: "Nenhuma configuração administrativa cadastrada.",
  },
  {
    id: "settings",
    title: "Configurações",
    group: "Personalização",
    icon: Settings,
    empty: "Nenhuma configuração cadastrada.",
  },
  {
    id: "users",
    title: "Usuários administrativos",
    group: "Administração",
    icon: ShieldCheck,
    empty: "Nenhum perfil disponível.",
  },
  {
    id: "audit",
    title: "Auditoria",
    group: "Administração",
    icon: ScrollText,
    empty: "Nenhuma operação administrativa registrada.",
  },
] satisfies Array<{
  id: AdminModule;
  title: string;
  group: string;
  icon: typeof LayoutDashboard;
  empty: string;
}>;
