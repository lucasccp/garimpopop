import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BudgetManager } from "@/components/admin/BudgetManager";
import { CmsPageEditor } from "@/components/admin/CmsPageEditor";
import { UtmLinkManager } from "@/components/admin/UtmLinkManager";

const { saveCampaign } = vi.hoisted(() => ({ saveCampaign: vi.fn() }));

vi.mock("@/lib/admin/mutations.server", () => ({ createCampaignMutation: saveCampaign }));
vi.mock("@tanstack/react-start", () => ({ useServerFn: () => saveCampaign }));
vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, to }: { children: string; to: string }) => <a href={to}>{children}</a>,
}));

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

function fill(label: string | RegExp, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
}

describe("Phase 03A admin forms", () => {
  it("updates UTM links as fields change, replacing duplicates and preserving the fragment", () => {
    render(<UtmLinkManager />);
    fill(
      "URL de destino",
      "https://example.com/entrada?utm_source=antigo&utm_source=outro&ref=pop&utm_term=antigo#grupo",
    );
    fill(/^Origem/, "lista pop");
    fill(/^Meio/, "social");
    fill(/^Campanha/, "dezembro");
    const output = screen.getByRole<HTMLInputElement>("textbox", { name: "Link gerado" });
    expect(output.value).toBe(
      "https://example.com/entrada?utm_source=lista+pop&ref=pop&utm_medium=social&utm_campaign=dezembro#grupo",
    );
    fill("URL de destino", output.value);
    expect(output.value).toContain("utm_source=lista+pop&ref=pop");
    fill(/^Origem/, "email");
    expect(new URL(output.value).searchParams.getAll("utm_source")).toEqual(["email"]);
    fill("URL de destino", "javascript:alert(1)");
    expect(screen.queryByRole("link", { name: "Abrir link de destino" })).toBeNull();
  });

  it("validates amounts and dates and submits the campaign once with numeric values", async () => {
    render(
      <QueryClientProvider client={new QueryClient()}>
        <BudgetManager />
      </QueryClientProvider>,
    );
    fill("Nome da campanha", "Divulgação");
    fill("Plataforma", "Meta Ads");
    fill("Orçamento (R$)", "100.50");
    fill("Gasto real (R$)", "0");
    fill("Data de início", "2026-12-06");
    fill(/^Data de término/, "2026-12-05");
    const submit = screen.getByRole("button", { name: "Salvar campanha" });
    fireEvent.click(submit);
    expect(await screen.findByText("O término não pode ser anterior ao início.")).toBeVisible();
    expect(saveCampaign).not.toHaveBeenCalled();

    fill(/^Data de término/, "");
    fill("Orçamento (R$)", "");
    fireEvent.click(submit);
    await waitFor(() => expect(submit).toBeEnabled());
    expect(saveCampaign).not.toHaveBeenCalled();
    fill("Orçamento (R$)", "100.50");
    fireEvent.click(submit);
    await waitFor(() => expect(saveCampaign).toHaveBeenCalledTimes(1));
    expect(saveCampaign).toHaveBeenCalledWith({
      data: {
        name: "Divulgação",
        platform: "Meta Ads",
        budget: 100.5,
        actual_spend: 0,
        start_date: "2026-12-06",
        end_date: null,
        status: "draft",
      },
    });
  });

  it("updates CMS preview locally and exposes no save or publish controls", () => {
    render(<CmsPageEditor />);
    fill("Título principal", "Veja as novidades do grupo");
    expect(screen.getByRole("heading", { name: "Veja as novidades do grupo" })).toBeVisible();
    expect(screen.queryByRole("button", { name: /Salvar|Publicar/i })).toBeNull();
  });
});
