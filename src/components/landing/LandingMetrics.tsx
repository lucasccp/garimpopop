import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { onAnalyticsEvent } from "@/lib/analytics";
import { classifyLandingSource } from "@/lib/landing-metrics";
import { recordLandingMetric } from "@/lib/admin/marketing-metrics.functions";

export function LandingMetrics() {
  const [consent, setConsent] = useState<"pending" | "yes" | "no">("pending");
  const viewRecorded = useRef(false);

  useEffect(() => {
    const choice = window.localStorage.getItem("garimpo-metrics");
    if (choice === "yes" || choice === "no") setConsent(choice);
  }, []);

  useEffect(() => {
    if (consent !== "yes") return;
    const utmSource = new URLSearchParams(window.location.search).get("utm_source");
    const source = classifyLandingSource(utmSource);
    function record(event: "page_view" | "whatsapp_invite_click") {
      void recordLandingMetric({ data: { id: crypto.randomUUID(), event, source } }).catch(
        () => {},
      );
    }
    if (!viewRecorded.current) {
      viewRecorded.current = true;
      record("page_view");
    }
    return onAnalyticsEvent((event) => {
      if (event.hasInviteLink && event.source !== "dev_preview") record("whatsapp_invite_click");
    });
  }, [consent]);

  function choose(value: "yes" | "no") {
    window.localStorage.setItem("garimpo-metrics", value);
    setConsent(value);
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-4 text-sm text-muted-foreground">
      {consent === "pending" ? (
        <div className="flex flex-wrap items-center gap-3">
          <p>Você permite medir visitas e cliques no WhatsApp para melhorar a página?</p>
          <Button size="sm" variant="outline" onClick={() => choose("no")}>
            Recusar
          </Button>
          <Button size="sm" onClick={() => choose("yes")}>
            Permitir
          </Button>
        </div>
      ) : (
        <Button
          variant="link"
          className="h-auto p-0"
          onClick={() => {
            window.localStorage.removeItem("garimpo-metrics");
            setConsent("pending");
          }}
        >
          Preferências de métricas
        </Button>
      )}
    </div>
  );
}
