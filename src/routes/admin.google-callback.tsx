import { createFileRoute } from "@tanstack/react-router";
import { GoogleCallback } from "@/components/admin/GoogleCallback";
import { adminHead } from "@/lib/admin/rules";

export const Route = createFileRoute("/admin/google-callback")({
  head: () =>
    adminHead(
      "Acesso com Google",
      "Confirmação segura de acesso administrativo com Google no Garimpo Pop.",
    ),
  component: GoogleCallback,
});
