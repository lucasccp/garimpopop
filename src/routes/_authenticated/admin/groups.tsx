import { createFileRoute } from "@tanstack/react-router";
import { AdminModulePage } from "@/components/admin/AdminModulePage";
import { AdminError, AdminLoading } from "@/components/admin/AdminStates";
import { adminModuleQuery } from "@/lib/admin/queries";
import { adminHead } from "@/lib/admin/rules";
export const Route = createFileRoute("/_authenticated/admin/groups")({
  head: () =>
    adminHead("Grupos de WhatsApp", "Consulta de grupos de whatsapp na administração Garimpo Pop."),
  loader: ({ context }) => context.queryClient.ensureQueryData(adminModuleQuery("groups")),
  component: () => <AdminModulePage module="groups" />,
  pendingComponent: AdminLoading,
  errorComponent: AdminError,
});
