import { createFileRoute } from "@tanstack/react-router";
import { AdminModulePage } from "@/components/admin/AdminModulePage";
import { AdminError, AdminLoading } from "@/components/admin/AdminStates";
import { adminModuleQuery } from "@/lib/admin/queries";
import { adminHead } from "@/lib/admin/rules";
export const Route = createFileRoute("/_authenticated/admin/budget")({
  head: () =>
    adminHead("Orçamento manual", "Definição de orçamento para campanhas de divulgação."),
  loader: ({ context }) => context.queryClient.ensureQueryData(adminModuleQuery("budget")),
  component: () => <AdminModulePage module="budget" />,
  pendingComponent: AdminLoading,
  errorComponent: AdminError,
});
