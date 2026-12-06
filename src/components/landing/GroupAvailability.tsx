import { Users } from "lucide-react";
import { landingConfig } from "@/config/landing";
import type { CtaSource } from "@/lib/analytics";
import {
  formatDateTime,
  type GroupAvailabilitySnapshot,
  type GroupStatus,
} from "@/lib/landing-rules";
import { cn } from "@/lib/utils";
import { WhatsAppCTA } from "./WhatsAppCTA";

const STATUS_COPY: Record<Exclude<GroupStatus, "unavailable">, { label: string; note: string }> = {
  available: { label: "Vagas disponíveis", note: "Entre agora e comece a receber as ofertas." },
  filling: { label: "Grupo enchendo", note: "A maior parte das vagas deste grupo já foi ocupada." },
  last_spots: { label: "Últimas vagas", note: "Restam poucas vagas neste grupo." },
  full: { label: "Grupo lotado", note: "Este grupo atingiu a capacidade máxima." },
};

interface GroupAvailabilityProps {
  snapshot: GroupAvailabilitySnapshot;
  ctaSource?: CtaSource;
  /** Dev previews may show the unavailable state; the public page never does. */
  showUnavailableState?: boolean;
  ctaHref?: string;
}

export function GroupAvailability({
  snapshot,
  ctaSource = "group_availability",
  showUnavailableState = false,
  ctaHref,
}: GroupAvailabilityProps) {
  if (snapshot.status === "unavailable") {
    if (!showUnavailableState) return null;
    return (
      <div className="rounded-2xl border border-dashed border-border bg-surface p-5 text-sm text-muted-foreground">
        Dados de vagas indisponíveis — o componente fica oculto na página pública.
      </div>
    );
  }

  const copy = STATUS_COPY[snapshot.status];
  const updated = snapshot.updatedAt ? formatDateTime(snapshot.updatedAt) : null;
  const urgent = snapshot.status === "last_spots" || snapshot.status === "full";

  return (
    <div
      className="rounded-2xl border border-border bg-surface p-5 shadow-soft sm:p-6"
      data-status={snapshot.status}
    >
      <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
                urgent ? "bg-primary text-primary-foreground" : "bg-accent/50 text-primary",
              )}
            >
              <Users aria-hidden className="size-3.5" />
              {copy.label}
            </span>
            {updated && (
              <span className="text-xs text-muted-foreground">Atualizado em {updated}</span>
            )}
          </div>
          <p className="mt-3 font-display text-lg font-bold text-primary">
            {snapshot.status === "full"
              ? `${snapshot.members.toLocaleString("pt-BR")} membros`
              : `${snapshot.spotsLeft.toLocaleString("pt-BR")} vagas disponíveis`}
            <span className="font-sans text-sm font-normal text-muted-foreground">
              {" "}
              de {snapshot.capacity.toLocaleString("pt-BR")}
            </span>
          </p>
          <div
            role="progressbar"
            aria-label="Ocupação do grupo"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={snapshot.occupancyPercent}
            aria-valuetext={`${snapshot.occupancyPercent}% das vagas ocupadas`}
            className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-muted"
          >
            <div
              className={cn(
                "h-full rounded-full transition-[width] duration-700 ease-premium motion-reduce:transition-none",
                urgent ? "bg-primary" : "bg-secondary",
              )}
              style={{ width: `${snapshot.occupancyPercent}%` }}
            />
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            {snapshot.occupancyPercent}% ocupado · {copy.note}
          </p>
        </div>
        {snapshot.status !== "full" && (
          <WhatsAppCTA
            source={ctaSource}
            label={landingConfig.copy.cta.availability}
            block
            className="md:w-auto"
            {...(ctaHref ? { href: ctaHref } : {})}
          />
        )}
      </div>
    </div>
  );
}
