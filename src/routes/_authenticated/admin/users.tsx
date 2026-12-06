import { createFileRoute } from "@tanstack/react-router";
import { AdminModulePage } from "@/components/admin/AdminModulePage";
import { AdminError, AdminLoading } from "@/components/admin/AdminStates";
import { adminModuleQuery } from "@/lib/admin/queries";
import { adminHead } from "@/lib/admin/rules";
export const Route = createFileRoute("/_authenticated/admin/users")({
  head: () =>
    adminHead(
      "Usuários administrativos",
      "Consulta de usuários administrativos na administração Garimpo Pop.",
    ),
  loader: ({ context }) => context.queryClient.ensureQueryData(adminModuleQuery("users")),
  component: () => <AdminModulePage module="users" />,
  pendingComponent: AdminLoading,
  errorComponent: AdminError,
});
