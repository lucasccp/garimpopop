import { createFileRoute } from "@tanstack/react-router";
import { MarketingMetrics } from "@/components/admin/MarketingMetrics";
import { AdminError, AdminLoading } from "@/components/admin/AdminStates";
import { adminHead } from "@/lib/admin/rules";
export const Route = createFileRoute("/_authenticated/admin/dashboard")({
  head: () => adminHead("Visão geral", "Consulta de visão geral na administração Garimpo Pop."),
  component: MarketingMetrics,
  pendingComponent: AdminLoading,
  errorComponent: AdminError,
});
