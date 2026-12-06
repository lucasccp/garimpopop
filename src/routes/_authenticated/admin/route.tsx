import { createFileRoute, redirect } from "@tanstack/react-router";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminError, AdminLoading } from "@/components/admin/AdminStates";
import { adminIdentityQuery } from "@/lib/admin/queries";
export const Route = createFileRoute("/_authenticated/admin")({
  beforeLoad: async ({ context }) => {
    const identity = await context.queryClient.fetchQuery(adminIdentityQuery());
    if (!identity) throw redirect({ to: "/admin/login" });
  },
  loader: ({ context }) => context.queryClient.ensureQueryData(adminIdentityQuery()),
  component: AdminShell,
  errorComponent: AdminError,
  pendingComponent: AdminLoading,
});
