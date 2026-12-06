import { createFileRoute, redirect } from "@tanstack/react-router";
import { adminHead } from "@/lib/admin/rules";
export const Route = createFileRoute("/_authenticated/admin/")({
  head: () => adminHead("Painel", "Visão geral da administração Garimpo Pop."),
  beforeLoad: () => {
    throw redirect({ to: "/admin/dashboard" });
  },
});
