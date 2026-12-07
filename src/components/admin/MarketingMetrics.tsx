import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getMarketingMetrics } from "@/lib/admin/marketing-metrics.functions";
import { Button } from "@/components/ui/button";

const number = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 });
function money(value: number, currency: string) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency }).format(value);
}

export function MarketingMetrics() {
  const [days, setDays] = useState<7 | 30>(7);
  const { data, isPending, isError } = useQuery({
    queryKey: ["admin", "marketing-metrics", days],
    queryFn: () => getMarketingMetrics({ data: { days } }),
    gcTime: 0,
    retry: false,
  });
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl text-primary">Métricas do Garimpo Pop</h1>
        <div className="flex gap-2">
          {([7, 30] as const).map((period) => (
            <Button
              key={period}
              variant={days === period ? "default" : "outline"}
              aria-pressed={days === period}
              onClick={() => setDays(period)}
            >
              {period} dias
            </Button>
          ))}
        </div>
      </div>
      {isPending && <p role="status">Carregando métricas…</p>}
      {isError && <p role="alert">Não foi possível carregar as métricas.</p>}
      {data && !data.authorized && <p>Acesso reservado ao administrador.</p>}
      {data?.authorized && (
        <>
          <section className="space-y-3">
            <h2 className="text-xl text-primary">Landing page</h2>
            {data.landing ? (
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ["Visualizações", data.landing.views],
                  ["Cliques no WhatsApp", data.landing.clicks],
                ].map(([label, count]) => (
                  <div key={label} className="rounded-lg border border-border bg-card p-4">
                    <p className="text-sm text-muted-foreground">{label}</p>
                    <p className="mt-2 text-2xl font-semibold text-primary">
                      {number.format(Number(count))}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">Coleta da página indisponível.</p>
            )}
            {data.landing?.sourceTotals?.some(({ count }) => count > 0) && (
              <dl className="flex flex-wrap gap-4 text-sm">
                {data.landing.sourceTotals
                  .filter(({ count }) => count > 0)
                  .map(({ source, count }) => (
                    <div key={source}>
                      <dt className="capitalize text-muted-foreground">
                        {source === "other" ? "Outras origens UTM" : source}
                      </dt>
                      <dd>{number.format(count)} visualizações</dd>
                    </div>
                  ))}
              </dl>
            )}
            <p className="text-xs text-muted-foreground">
              A contagem inclui visitantes que permitiram a coleta. O período da landing usa UTC.
            </p>
          </section>
          <section className="space-y-3">
            <h2 className="text-xl text-primary">Meta Ads por campanha</h2>
            {data.meta.status === "unconfigured" && (
              <p className="text-sm text-muted-foreground">
                Conta de anúncios aguardando configuração no servidor.
              </p>
            )}
            {data.meta.status === "unavailable" && (
              <p className="text-sm text-muted-foreground">
                Não foi possível consultar a Meta. Confira a conexão e as permissões.
              </p>
            )}
            {data.meta.status === "ready" &&
              (data.meta.rows.length ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        {[
                          "Campanha",
                          "Gasto",
                          "Impressões",
                          "Cliques no link",
                          "CTR do link",
                          "CPC do link",
                        ].map((label) => (
                          <th key={label} scope="col" className="whitespace-nowrap p-3">
                            {label}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {data.meta.rows.map((row) => (
                        <tr key={row.campaign_id} className="border-b border-border">
                          <th scope="row" className="p-3 font-medium">
                            {row.campaign_name}
                          </th>
                          <td className="whitespace-nowrap p-3">
                            {money(row.spend, row.account_currency)}
                          </td>
                          <td className="p-3">{number.format(row.impressions)}</td>
                          <td className="p-3">
                            {row.clicks === null ? "—" : number.format(row.clicks)}
                          </td>
                          <td className="p-3">
                            {row.ctr === null ? "—" : `${number.format(row.ctr)}%`}
                          </td>
                          <td className="whitespace-nowrap p-3">
                            {row.cpc === null ? "—" : money(row.cpc, row.account_currency)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">Sem campanhas com dados no período.</p>
              ))}
          </section>
        </>
      )}
    </div>
  );
}
