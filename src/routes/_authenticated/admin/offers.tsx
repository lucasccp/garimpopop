import { createFileRoute } from "@tanstack/react-router";
import { AdminModulePage } from "@/components/admin/AdminModulePage";
import { AdminError, AdminLoading } from "@/components/admin/AdminStates";
import { adminModuleQuery } from "@/lib/admin/queries";
import { adminHead } from "@/lib/admin/rules";
export const Route = createFileRoute("/_authenticated/admin/offers")({
  head: () => adminHead("Ofertas", "Consulta de ofertas na administração Garimpo Pop."),
  loader: ({ context }) => context.queryClient.ensureQueryData(adminModuleQuery("offers")),
  component: () => <AdminModulePage module="offers" />,
  pendingComponent: AdminLoading,
  errorComponent: AdminError,
});
