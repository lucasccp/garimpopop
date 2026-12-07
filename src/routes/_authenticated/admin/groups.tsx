import { createFileRoute } from "@tanstack/react-router";
import { CommunityGroups } from "@/components/admin/CommunityGroups";
import { communityGroupsQuery } from "@/lib/admin/queries";
import { AdminError, AdminLoading } from "@/components/admin/AdminStates";
import { adminHead } from "@/lib/admin/rules";
export const Route = createFileRoute("/_authenticated/admin/groups")({
  head: () =>
    adminHead("Grupos de WhatsApp", "Consulta de grupos de whatsapp na administração Garimpo Pop."),
  loader: ({ context }) => context.queryClient.ensureQueryData(communityGroupsQuery()),
  component: CommunityGroups,
  pendingComponent: AdminLoading,
  errorComponent: AdminError,
});
