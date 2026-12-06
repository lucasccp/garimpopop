import { createFileRoute, redirect } from "@tanstack/react-router";
import { adminHead } from "@/lib/admin/rules";
export const Route = createFileRoute("/auth")({
  head: () =>
    adminHead(
      "Acesso administrativo",
      "Redirecionamento para o login administrativo do Garimpo Pop.",
    ),
  beforeLoad: () => {
    throw redirect({ to: "/admin/login" });
  },
});
