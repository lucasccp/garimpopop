import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { saveChoices, readChoice, type Purpose, type Choice } from "@/lib/consent";
import { Cookie, ShieldCheck, X } from "lucide-react";

export function CookieBanner() {
  const [show, setShow] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [analyticsChoice, setAnalyticsChoice] = useState<Choice>("granted");
  const [advertisingChoice, setAdvertisingChoice] = useState<Choice>("granted");

  useEffect(() => {
    const adChoice = readChoice("advertising");
    const analyticsChoiceSaved = readChoice("analytics");
    if (adChoice === null || analyticsChoiceSaved === null) {
      setShow(true);
    }
  }, []);

  if (!show) return null;

  const handleAcceptAll = () => {
    saveChoices({ analytics: "granted", advertising: "granted" });
    setShow(false);
  };

  const handleRejectNonEssential = () => {
    saveChoices({ analytics: "denied", advertising: "denied" });
    setShow(false);
  };

  const handleSaveCustom = () => {
    saveChoices({ analytics: analyticsChoice, advertising: advertisingChoice });
    setShow(false);
  };

  return (
    <aside
      aria-label="Consentimento de Cookies"
      className="fixed inset-x-0 bottom-0 z-50 p-4 sm:p-6"
    >
      <div className="mx-auto max-w-4xl rounded-2xl border border-border bg-card p-4 sm:p-6 text-card-foreground shadow-2xl backdrop-blur-md">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-primary/10 p-2 text-primary shrink-0 mt-0.5">
              <Cookie className="size-6" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-foreground">Sua privacidade é importante</h2>
              <p className="mt-1 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Utilizamos cookies e tecnologias semelhantes para analisar o tráfego, personalizar ofertas e melhorar sua experiência com o Popinho. Você pode aceitar todos, recusar os não essenciais ou gerenciar suas preferências.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowDetails(!showDetails)}
              className="text-xs sm:text-sm"
            >
              {showDetails ? "Ocultar detalhes" : "Personalizar"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleRejectNonEssential}
              className="text-xs sm:text-sm"
            >
              Apenas essenciais
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={handleAcceptAll}
              className="text-xs sm:text-sm bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Aceitar todos
            </Button>
          </div>
        </div>

        {showDetails && (
          <div className="mt-4 border-t border-border pt-4 text-xs sm:text-sm text-muted-foreground flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Cookies de Anúncios e Marketing</p>
                <p className="text-xs">Necessários para medir conversões e exibir ofertas relevantes (Meta Pixel).</p>
              </div>
              <input
                type="checkbox"
                checked={advertisingChoice === "granted"}
                onChange={(e) => setAdvertisingChoice(e.target.checked ? "granted" : "denied")}
                className="size-4 rounded border-input accent-primary cursor-pointer"
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Cookies de Análise e Desempenho</p>
                <p className="text-xs">Ajudam a entender como os visitantes interagem com o site.</p>
              </div>
              <input
                type="checkbox"
                checked={analyticsChoice === "granted"}
                onChange={(e) => setAnalyticsChoice(e.target.checked ? "granted" : "denied")}
                className="size-4 rounded border-input accent-primary cursor-pointer"
              />
            </div>
            <div className="flex justify-end pt-2">
              <Button
                variant="default"
                size="sm"
                onClick={handleSaveCustom}
                className="text-xs"
              >
                Salvar preferências
              </Button>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
