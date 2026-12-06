import { createFileRoute } from "@tanstack/react-router";
import { AdminModulePage } from "@/components/admin/AdminModulePage";
import { AdminError, AdminLoading } from "@/components/admin/AdminStates";
import { adminModuleQuery } from "@/lib/admin/queries";
import { adminHead } from "@/lib/admin/rules";
export const Route = createFileRoute("/_authenticated/admin/analytics")({
  head: () => adminHead("Analytics", "Consulta de analytics na administração Garimpo Pop."),
  loader: ({ context }) => context.queryClient.ensureQueryData(adminModuleQuery("analytics")),
  component: () => <AdminModulePage module="analytics" />,
  pendingComponent: AdminLoading,
  errorComponent: AdminError,
});
