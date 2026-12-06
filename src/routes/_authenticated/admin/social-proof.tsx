import { createFileRoute } from "@tanstack/react-router";
import { AdminModulePage } from "@/components/admin/AdminModulePage";
import { AdminError, AdminLoading } from "@/components/admin/AdminStates";
import { adminModuleQuery } from "@/lib/admin/queries";
import { adminHead } from "@/lib/admin/rules";
export const Route = createFileRoute("/_authenticated/admin/social-proof")({
  head: () => adminHead("Prova social", "Consulta de prova social na administração Garimpo Pop."),
  loader: ({ context }) => context.queryClient.ensureQueryData(adminModuleQuery("social-proof")),
  component: () => <AdminModulePage module="social-proof" />,
  pendingComponent: AdminLoading,
  errorComponent: AdminError,
});
