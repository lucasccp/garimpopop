import { createFileRoute } from "@tanstack/react-router";
import { AdminModulePage } from "@/components/admin/AdminModulePage";
import { AdminError, AdminLoading } from "@/components/admin/AdminStates";
import { adminModuleQuery } from "@/lib/admin/queries";
import { adminHead } from "@/lib/admin/rules";
export const Route = createFileRoute("/_authenticated/admin/dashboard")({
  head: () => adminHead("Visão geral", "Consulta de visão geral na administração Garimpo Pop."),
  loader: ({ context }) => context.queryClient.ensureQueryData(adminModuleQuery("dashboard")),
  component: () => <AdminModulePage module="dashboard" />,
  pendingComponent: AdminLoading,
  errorComponent: AdminError,
});
