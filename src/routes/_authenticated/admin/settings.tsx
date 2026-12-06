import { createFileRoute } from "@tanstack/react-router";
import { AdminModulePage } from "@/components/admin/AdminModulePage";
import { AdminError, AdminLoading } from "@/components/admin/AdminStates";
import { adminModuleQuery } from "@/lib/admin/queries";
import { adminHead } from "@/lib/admin/rules";
export const Route = createFileRoute("/_authenticated/admin/settings")({
  head: () =>
    adminHead(
      "Configurações",
      "Configurações e diagnóstico seguro do login Google com IA na administração Garimpo Pop.",
    ),
  loader: ({ context }) => context.queryClient.ensureQueryData(adminModuleQuery("settings")),
  component: () => <AdminModulePage module="settings" />,
  pendingComponent: AdminLoading,
  errorComponent: AdminError,
});
