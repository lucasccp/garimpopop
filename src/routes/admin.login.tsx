import { createFileRoute } from "@tanstack/react-router";
import { AuthForm } from "@/components/admin/AuthForm";
import { adminHead } from "@/lib/admin/rules";
export const Route = createFileRoute("/admin/login")({
  head: () => adminHead("Entrar", "Acesso à administração do Garimpo Pop."),
  component: AuthForm,
});
