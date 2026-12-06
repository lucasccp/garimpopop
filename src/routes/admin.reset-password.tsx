import { createFileRoute } from "@tanstack/react-router";
import { AuthForm } from "@/components/admin/AuthForm";
import { adminHead } from "@/lib/admin/rules";
export const Route = createFileRoute("/admin/reset-password")({
  head: () =>
    adminHead("Recuperar senha", "Recuperação segura do acesso administrativo ao Garimpo Pop."),
  component: () => <AuthForm reset />,
});
