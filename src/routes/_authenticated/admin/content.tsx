import { createFileRoute } from "@tanstack/react-router";
import { AdminModulePage } from "@/components/admin/AdminModulePage";
import { AdminError, AdminLoading } from "@/components/admin/AdminStates";
import { adminModuleQuery } from "@/lib/admin/queries";
import { adminHead } from "@/lib/admin/rules";
export const Route = createFileRoute("/_authenticated/admin/content")({
  head: () => adminHead("Landing page", "Consulta de landing page na administração Garimpo Pop."),
  loader: ({ context }) => context.queryClient.ensureQueryData(adminModuleQuery("content")),
  component: () => <AdminModulePage module="content" />,
  pendingComponent: AdminLoading,
  errorComponent: AdminError,
});
