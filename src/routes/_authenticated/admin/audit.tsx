import { createFileRoute } from "@tanstack/react-router";
import { AdminModulePage } from "@/components/admin/AdminModulePage";
import { AdminError, AdminLoading } from "@/components/admin/AdminStates";
import { adminModuleQuery } from "@/lib/admin/queries";
import { adminHead } from "@/lib/admin/rules";
export const Route = createFileRoute("/_authenticated/admin/audit")({
  head: () => adminHead("Auditoria", "Consulta de auditoria na administração Garimpo Pop."),
  loader: ({ context }) => context.queryClient.ensureQueryData(adminModuleQuery("audit")),
  component: () => <AdminModulePage module="audit" />,
  pendingComponent: AdminLoading,
  errorComponent: AdminError,
});
