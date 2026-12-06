import { beforeEach, describe, expect, it, vi } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { googleDiagnosticSchema } from "@/lib/admin/google-diagnostics";

const mocks = vi.hoisted(() => ({ stream: vi.fn(), identity: vi.fn() }));
vi.mock("@lovable.dev/ai-gateway", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@lovable.dev/ai-gateway")>()),
  streamResponse: mocks.stream,
}));
vi.mock("@/lib/admin/repository.server", () => ({ readAdminIdentity: mocks.identity }));
import { PaymentRequiredError } from "@lovable.dev/ai-gateway";
import {
  diagnoseForAdministrator,
  generateGoogleDiagnosis,
} from "@/lib/admin/google-diagnostics.server";

const client = {} as SupabaseClient<Database>;
beforeEach(() => {
  vi.clearAllMocks();
});

describe("Google diagnostic input safety", () => {
  it("requires an error message", () => {
    expect(googleDiagnosticSchema.safeParse({ message: " " }).success).toBe(false);
  });
  it.each([
    "client_secret=GOCSPX-private-value",
    "Authorization: Bearer secret-value",
    "access_token=secret-value",
    "refresh_token=secret-value",
    "https://example.com/callback?code=private-code",
    "senha=minha-senha",
  ])("rejects credentials before inference: %s", async (message) => {
    await expect(generateGoogleDiagnosis(message)).rejects.toThrow();
    expect(mocks.stream).not.toHaveBeenCalled();
  });
  it("removes email addresses from the submitted error", () => {
    expect(
      googleDiagnosticSchema.parse({ message: "access_denied for admin@example.com" }).message,
    ).toBe("access_denied for [e-mail removido]");
  });
});

describe("Google diagnostic authorization and generation", () => {
  it.each([null, { role: "editor" }])(
    "denies missing or editor authorization before inference",
    async (identity) => {
      mocks.identity.mockResolvedValue(identity);
      expect(
        (await diagnoseForAdministrator(client, "user-id", "redirect_uri_mismatch")).error,
      ).not.toBeNull();
      expect(mocks.stream).not.toHaveBeenCalled();
    },
  );
  it("allows an active administrator and consumes the entire response", async () => {
    mocks.identity.mockResolvedValue({ role: "admin" });
    mocks.stream.mockResolvedValue(
      (async function* () {
        yield { type: "response.output_text.delta", delta: "Causa provável: " };
        yield { type: "response.output_text.delta", delta: "redirect divergente." };
        yield { type: "response.completed" };
      })(),
    );
    expect(await diagnoseForAdministrator(client, "user-id", "redirect_uri_mismatch")).toEqual({
      analysis: "Causa provável: redirect divergente.",
      error: null,
    });
    expect(mocks.stream).toHaveBeenCalledOnce();
    expect(mocks.stream.mock.calls[0]?.[0].model).toBe("openai/gpt-6-astra");
  });
  it("preserves partial text without automatically replaying failed generation", async () => {
    mocks.stream.mockResolvedValue(
      (async function* () {
        yield { type: "response.output_text.delta", delta: "Texto parcial" };
        throw new Error("Connection lost");
      })(),
    );
    const result = await generateGoogleDiagnosis("redirect_uri_mismatch");
    expect(result.analysis).toBe("Texto parcial");
    expect(result.error).not.toBeNull();
    expect(mocks.stream).toHaveBeenCalledOnce();
  });
  it("does not report an incomplete stream as successful", async () => {
    mocks.stream.mockResolvedValue(
      (async function* () {
        yield { type: "response.output_text.delta", delta: "Texto parcial" };
      })(),
    );
    expect((await generateGoogleDiagnosis("redirect_uri_mismatch")).error).not.toBeNull();
  });
  it("handles credit exhaustion without another inference call", async () => {
    mocks.stream.mockRejectedValue(new PaymentRequiredError("No credits"));
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect((await generateGoogleDiagnosis("redirect_uri_mismatch")).error).toContain("créditos");
    expect(mocks.stream).toHaveBeenCalledOnce();
    vi.restoreAllMocks();
  });
  it("ends a model refusal without replay or treating it as advice", async () => {
    mocks.stream.mockResolvedValue(
      (async function* () {
        yield { type: "response.refusal.delta", delta: "Refusal" };
        yield { type: "response.completed" };
      })(),
    );
    const result = await generateGoogleDiagnosis("redirect_uri_mismatch");
    expect(result.analysis).toBe("");
    expect(result.error).not.toBeNull();
    expect(mocks.stream).toHaveBeenCalledOnce();
  });
});
