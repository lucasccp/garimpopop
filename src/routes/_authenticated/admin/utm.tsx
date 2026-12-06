import { createFileRoute } from "@tanstack/react-router";
import { AdminModulePage } from "@/components/admin/AdminModulePage";
import { AdminError, AdminLoading } from "@/components/admin/AdminStates";
import { adminModuleQuery } from "@/lib/admin/queries";
import { adminHead } from "@/lib/admin/rules";
export const Route = createFileRoute("/_authenticated/admin/utm")({
  head: () => adminHead("Links UTM", "Geração de links de acompanhamento com parâmetros UTM."),
  loader: ({ context }) => context.queryClient.ensureQueryData(adminModuleQuery("utm")),
  component: () => <AdminModulePage module="utm" />,
  pendingComponent: AdminLoading,
  errorComponent: AdminError,
});
