import { createFileRoute } from "@tanstack/react-router";
import { AdminModulePage } from "@/components/admin/AdminModulePage";
import { AdminError, AdminLoading } from "@/components/admin/AdminStates";
import { adminModuleQuery } from "@/lib/admin/queries";
import { adminHead } from "@/lib/admin/rules";
export const Route = createFileRoute("/_authenticated/admin/marketplaces")({
  head: () => adminHead("Marketplaces", "Consulta de marketplaces na administração Garimpo Pop."),
  loader: ({ context }) => context.queryClient.ensureQueryData(adminModuleQuery("marketplaces")),
  component: () => <AdminModulePage module="marketplaces" />,
  pendingComponent: AdminLoading,
  errorComponent: AdminError,
});
