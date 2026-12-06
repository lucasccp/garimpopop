import { describe, expect, it, vi } from "vitest";
import { finishGoogleLogin, startGoogleLogin, GOOGLE_CALLBACK_PATH } from "@/lib/admin/google-auth";

vi.mock("@/integrations/supabase/client", () => ({
  supabase: { auth: { signInWithOAuth: vi.fn() } },
}));
import { supabase } from "@/integrations/supabase/client";

describe("Google administrative login", () => {
  it("denies a missing Google session without querying permissions", async () => {
    const validateIdentity = vi.fn();
    expect(
      await finishGoogleLogin({ getUser: async () => false, validateIdentity, signOut: vi.fn() }),
    ).toBe("no_session");
    expect(validateIdentity).not.toHaveBeenCalled();
  });
  it("signs out a Google user without an active administrative profile", async () => {
    const signOut = vi.fn();
    expect(
      await finishGoogleLogin({
        getUser: async () => true,
        validateIdentity: async () => null,
        signOut,
      }),
    ).toBe("denied");
    expect(signOut).toHaveBeenCalledOnce();
  });
  it("only allows a server-authorized existing administrator", async () => {
    const signOut = vi.fn();
    expect(
      await finishGoogleLogin({
        getUser: async () => true,
        validateIdentity: async () => ({ id: "authorized-user" }),
        signOut,
      }),
    ).toBe("allowed");
    expect(signOut).not.toHaveBeenCalled();
  });
  it("uses the public same-origin callback rather than a protected route", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify({ external: { google: true } })),
    );
    vi.mocked(supabase.auth.signInWithOAuth).mockResolvedValueOnce({
      data: { provider: "google", url: "https://accounts.google.com/" },
      error: null,
    });
    await startGoogleLogin("https://garimpo.example");
    expect(supabase.auth.signInWithOAuth).toHaveBeenCalledWith({
      provider: "google",
      options: {
        redirectTo: `https://garimpo.example${GOOGLE_CALLBACK_PATH}`,
        skipBrowserRedirect: true,
      },
    });
    vi.restoreAllMocks();
  });
  it("does not launch OAuth when Google is disabled", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify({ external: { google: false } })),
    );
    vi.mocked(supabase.auth.signInWithOAuth).mockClear();
    await expect(startGoogleLogin("https://garimpo.example")).rejects.toThrow(
      "ainda não foi habilitado",
    );
    expect(supabase.auth.signInWithOAuth).not.toHaveBeenCalled();
    vi.restoreAllMocks();
  });
});
