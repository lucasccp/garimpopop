import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { CircleAlert, RefreshCw } from "lucide-react";
import type { ErrorComponentProps } from "@tanstack/react-router";
export function AdminLoading() {
  return (
    <div className="space-y-6 p-6" role="status" aria-label="Carregando painel">
      <Skeleton className="h-8 w-48" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[1, 2, 3, 4].map((id) => (
          <Skeleton key={id} className="h-28" />
        ))}
      </div>
      <Skeleton className="h-60 w-full" />
    </div>
  );
}
export function AdminError({ reset }: ErrorComponentProps) {
  return (
    <div className="mx-auto max-w-lg px-6 py-20 text-center">
      <CircleAlert className="mx-auto mb-5 size-9 text-destructive" />
      <h1 className="text-2xl">Não foi possível carregar o painel</h1>
      <p className="mt-3 text-muted-foreground">
        Verifique sua conexão ou entre novamente se a sessão tiver expirado.
      </p>
      <Button onClick={reset} className="mt-6">
        <RefreshCw />
        Tentar novamente
      </Button>
      <Button asChild variant="link">
        <a href="/admin/login">Voltar ao login</a>
      </Button>
    </div>
  );
}
