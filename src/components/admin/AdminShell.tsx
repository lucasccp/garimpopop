import { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "@tanstack/react-router";
import { useSuspenseQuery, useQueryClient } from "@tanstack/react-query";
import {
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
  LogOut,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { adminIdentityQuery } from "@/lib/admin/queries";
import { adminModules } from "@/lib/admin/modules";
import { canAccessModule } from "@/lib/admin/rules";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export function AdminShell() {
  const { data: identity } = useSuspenseQuery(adminIdentityQuery());
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const current = adminModules.find((module) => location.pathname === `/admin/${module.id}`);
  async function logout() {
    setLoggingOut(true);
    const { error } = await supabase.auth.signOut();
    setLoggingOut(false);
    if (error) {
      toast.error("Não foi possível sair. Tente novamente.");
      return;
    }
    queryClient.removeQueries({ queryKey: ["admin"] });
    await navigate({ to: "/admin/login" });
  }
  if (!identity) return null;
  const modules = adminModules.filter(
    (module) => module.id === "dashboard" && canAccessModule(identity.role, module.id),
  );
  return (
    <div className="min-h-dvh bg-background">
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-primary/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}
      <aside
        aria-label="Navegação administrativa"
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex flex-col border-r border-border bg-sidebar transition-transform motion-reduce:transition-none",
          collapsed ? "lg:w-20" : "lg:w-64",
          mobileOpen ? "translate-x-0 w-64" : "-translate-x-full w-64 lg:translate-x-0",
        )}
      >
        <div className="flex h-24 shrink-0 items-center justify-between gap-2 px-5">
          {collapsed ? (
            <img
              src="/assets/brand/favicon.svg"
              alt="Garimpo Pop"
              className="hidden size-10 lg:block"
              width="200"
              height="200"
            />
          ) : (
            <img
              src="/assets/brand/logo-primary.svg"
              alt="Garimpo Pop"
              className="w-40"
              width="620"
              height="260"
            />
          )}
          {collapsed && (
            <img
              src="/assets/brand/logo-primary.svg"
              alt="Garimpo Pop"
              className="w-40 lg:hidden"
              width="620"
              height="260"
            />
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileOpen(false)}
            aria-label="Fechar menu"
            className="lg:hidden"
          >
            <X />
          </Button>
        </div>
        <nav className="min-h-0 flex-1 overflow-y-auto px-3 pb-5">
          {modules.map((module, index) => {
            const Icon = module.icon;
            const active = location.pathname === `/admin/${module.id}`;
            const showGroup = index === 0 || modules[index - 1]?.group !== module.group;
            return (
              <div key={module.id}>
                {showGroup && (
                  <p
                    className={cn(
                      "mb-2 mt-5 px-3 text-[10px] font-semibold uppercase text-muted-foreground",
                      collapsed && "lg:sr-only",
                    )}
                  >
                    {module.group}
                  </p>
                )}
                <Button
                  asChild
                  variant="ghost"
                  title={module.title}
                  className={cn(
                    "mb-1 h-11 w-full justify-start px-3 font-medium",
                    active &&
                      "bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90 hover:text-sidebar-primary-foreground",
                    collapsed && "lg:justify-center lg:px-0",
                  )}
                >
                  <Link
                    to={`/admin/${module.id}`}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? "page" : undefined}
                  >
                    <Icon />
                    <span className={cn("truncate", collapsed && "lg:hidden")}>{module.title}</span>
                  </Link>
                </Button>
              </div>
            );
          })}
        </nav>
        <div className="border-t border-border p-3">
          <div
            className={cn(
              "mb-3 flex items-center gap-3 px-2",
              collapsed && "lg:justify-center lg:px-0",
            )}
          >
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent font-display text-sm font-bold text-accent-foreground">
              {identity.displayName.charAt(0).toUpperCase()}
            </div>
            <div className={cn("min-w-0", collapsed && "lg:hidden")}>
              <p className="truncate text-sm font-semibold">{identity.displayName}</p>
              <p className="text-xs text-muted-foreground">
                {identity.role === "admin" ? "Administrador" : "Editor"}
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            className={cn("h-11 w-full justify-start", collapsed && "lg:justify-center")}
            onClick={logout}
            disabled={loggingOut}
            title="Sair da conta"
          >
            <LogOut />
            <span className={cn(collapsed && "lg:hidden")}>Sair da conta</span>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="mx-auto mt-2 hidden lg:flex"
            onClick={() => setCollapsed(!collapsed)}
            title={collapsed ? "Expandir menu" : "Recolher menu"}
            aria-label={collapsed ? "Expandir menu" : "Recolher menu"}
          >
            {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
          </Button>
        </div>
      </aside>
      <div className={cn("min-w-0", collapsed ? "lg:ml-20" : "lg:ml-64")}>
        <header className="flex min-h-20 items-center justify-between gap-4 border-b border-border bg-card px-4 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="shrink-0 lg:hidden"
              aria-label="Abrir menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu />
            </Button>
            <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2 text-sm">
              <span className="hidden text-muted-foreground sm:inline">Administração</span>
              <ChevronRight className="hidden size-4 text-muted-foreground sm:block" />
              <span className="truncate font-medium">{current?.title ?? "Painel"}</span>
            </nav>
          </div>
          <Button
            variant="ghost"
            size="icon"
            title={`${identity.displayName} · ${identity.role === "admin" ? "Administrador" : "Editor"}`}
            aria-label="Conta administrativa"
            onClick={() =>
              toast.info(
                `${identity.displayName} · ${identity.role === "admin" ? "Administrador" : "Editor"}`,
              )
            }
          >
            <ShieldCheck />
          </Button>
        </header>
        <main id="admin-content" className="mx-auto max-w-7xl px-4 py-7 sm:px-8 sm:py-9">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
