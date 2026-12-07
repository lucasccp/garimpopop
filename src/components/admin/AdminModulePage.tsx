import { useSuspenseQuery } from "@tanstack/react-query";
import { ShieldX, ChartNoAxesCombined, Users, Megaphone, ScrollText } from "lucide-react";
import { adminModuleQuery } from "@/lib/admin/queries";
import { adminModules } from "@/lib/admin/modules";
import { formatDateTime } from "@/lib/landing-rules";
import type { AdminModule } from "@/lib/admin/rules";
import { BudgetManager } from "./BudgetManager";
import { UtmLinkManager } from "./UtmLinkManager";
import { CmsPageEditor } from "./CmsPageEditor";

export function AdminModulePage({ module }: { module: AdminModule }) {
  const { data } = useSuspenseQuery(adminModuleQuery(module));
  const config = adminModules.find((item) => item.id === module);
  if (!data.authorized)
    return (
      <div className="py-20 text-center">
        <ShieldX className="mx-auto mb-5 size-9 text-muted-foreground" />
        <h1 className="text-2xl">Acesso não autorizado</h1>
        <p className="mt-3 text-muted-foreground">
          Seu perfil não tem permissão para consultar esta área.
        </p>
      </div>
    );
  if (!config) return null;
  const Icon = config.icon;

  // Módulos operacionais da Fase 3 com componentes dedicados
  if (module === "budget") return <BudgetManager />;
  if (module === "utm") return <UtmLinkManager />;
  if (module === "content") return <CmsPageEditor />;

  return (
    <>
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase text-secondary">{config.group}</p>
          <h1 className="text-3xl text-primary">
            {module === "dashboard" ? "Seu garimpo, em perspectiva." : config.title}
          </h1>
        </div>
        <span className="rounded-md border border-border bg-card px-3 py-2 text-xs text-muted-foreground">
          {module === "dashboard" ? "Dados reais" : "Consulta · Fase 3 pendente"}
        </span>
      </div>
      {module === "dashboard" ? (
        <>
          <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            {data.metrics.map((metric) => (
              <div
                key={metric.label}
                className="min-w-0 rounded-lg border border-border bg-card p-4 sm:p-5"
              >
                <p className="min-h-10 text-xs font-medium text-muted-foreground">{metric.label}</p>
                <p className="mt-3 font-display text-3xl font-extrabold text-primary">
                  {metric.value === null
                    ? "—"
                    : metric.value.toLocaleString(
                        "pt-BR",
                        metric.currency ? { style: "currency", currency: "BRL" } : undefined,
                      )}
                </p>
                <p className="mt-3 text-[11px] text-muted-foreground">
                  {metric.value === null
                    ? "Indisponível"
                    : metric.currency
                      ? "Valor registrado"
                      : "Contagem conhecida"}
                </p>
              </div>
            ))}
          </div>
          <section className="mt-10 border-t border-border pt-7">
            <h2 className="text-xl text-primary">Evolução da comunidade</h2>
            <div className="flex min-h-48 flex-col items-center justify-center gap-3 text-center text-muted-foreground">
              <ChartNoAxesCombined className="size-7" />
              <p className="text-sm">Ainda não há histórico suficiente para exibir a evolução.</p>
            </div>
          </section>
          <div className="grid gap-8 border-t border-border pt-7 md:grid-cols-3">
            {[
              {
                title: "Ocupação dos grupos",
                empty: "Sem ocupação atualizada para acompanhar.",
                icon: Users,
              },
              {
                title: "Resumo de campanhas",
                empty: "Sem resultados de campanha disponíveis.",
                icon: Megaphone,
              },
            ].map((item) => (
              <section key={item.title}>
                <h2 className="text-lg text-primary">{item.title}</h2>
                <div className="flex min-h-36 items-center gap-3 text-muted-foreground">
                  <item.icon className="size-5 shrink-0" />
                  <p className="text-sm">{item.empty}</p>
                </div>
              </section>
            ))}
          </div>
          <section className="mt-3 border-t border-border pt-7">
            <h2 className="mb-5 text-xl text-primary">Atividade administrativa</h2>
            {data.rows.length ? (
              <RecordList rows={data.rows} />
            ) : (
              <div className="flex items-center gap-3 py-8 text-sm text-muted-foreground">
                <ScrollText className="size-5" />
                {data.identity?.role === "editor"
                  ? "Disponível apenas para administradores."
                  : "Nenhuma atividade registrada."}
              </div>
            )}
          </section>
        </>
      ) : (
        <>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            <h2 className="text-lg">
              Registros{data.count !== null ? ` (${data.count.toLocaleString("pt-BR")})` : ""}
            </h2>
            <p className="text-xs text-muted-foreground">
              {module === "analytics"
                ? "Coleta prevista para a Fase 4"
                : "Gerenciamento previsto para a Fase 3"}
            </p>
          </div>
          {data.rows.length ? (
            <>
              <RecordList rows={data.rows} />
              {(data.count ?? 0) > data.rows.length && (
                <p className="mt-4 text-sm text-muted-foreground">
                  Exibindo os 20 registros mais recentes.
                </p>
              )}
            </>
          ) : (
            <div className="flex min-h-72 flex-col items-center justify-center px-4 text-center">
              <Icon className="mb-5 size-9 text-secondary" />
              <h2 className="text-lg text-primary">{config.empty}</h2>
              <p className="mt-3 max-w-sm text-sm text-muted-foreground">
                {module === "analytics"
                  ? "Os indicadores serão disponibilizados quando a coleta for implementada."
                  : "O gerenciamento deste módulo será disponibilizado na próxima fase."}
              </p>
            </div>
          )}
        </>
      )}
    </>
  );
}
function RecordList({
  rows,
}: {
  rows: Array<{ id: string; title: string; detail: string; date: string }>;
}) {
  return (
    <div className="divide-y divide-border">
      {rows.map((row) => (
        <div key={row.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
          <div className="min-w-0">
            <p className="break-words text-sm font-medium">{row.title}</p>
            {row.detail && <p className="mt-1 text-xs text-muted-foreground">{row.detail}</p>}
          </div>
          <time dateTime={row.date} className="text-xs text-muted-foreground">
            {formatDateTime(row.date)}
          </time>
        </div>
      ))}
    </div>
  );
}
