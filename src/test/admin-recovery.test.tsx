import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { AuthChangeEvent, Session } from "@supabase/supabase-js";

const mocks = vi.hoisted(() => ({
  listener: null as ((event: AuthChangeEvent, session: Session | null) => void) | null,
  updateUser: vi.fn(),
  signOut: vi.fn(),
  reset: vi.fn(),
  invalidate: vi.fn(),
  unsubscribe: vi.fn(),
}));
vi.mock("@tanstack/react-router", () => ({
  Link: ({ children }: { children: React.ReactNode }) => <span>{children}</span>,
  useNavigate: () => vi.fn(),
  useRouter: () => ({ invalidate: mocks.invalidate }),
}));
vi.mock("@tanstack/react-query", () => ({
  useQueryClient: () => ({ invalidateQueries: vi.fn(), removeQueries: vi.fn() }),
}));
vi.mock("@tanstack/react-start", () => ({ useServerFn: () => vi.fn() }));
vi.mock("@/lib/admin/admin.functions", () => ({ getAdminIdentity: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: {
      onAuthStateChange: (listener: typeof mocks.listener) => {
        mocks.listener = listener;
        return { data: { subscription: { unsubscribe: mocks.unsubscribe } } };
      },
      updateUser: mocks.updateUser,
      signOut: mocks.signOut,
      resetPasswordForEmail: mocks.reset,
    },
  },
}));
import { AdminAuthObserver } from "@/hooks/admin-auth";
import { AuthForm } from "@/components/admin/AuthForm";

// Synthetic session only; never used against the real backend.
const session = {
  access_token: "synthetic-test-token",
  refresh_token: "synthetic-test-refresh",
  expires_in: 3600,
  token_type: "bearer",
  user: {
    id: "test-admin",
    app_metadata: {},
    user_metadata: {},
    aud: "authenticated",
    created_at: "2026-12-06T00:00:00Z",
  },
} satisfies Session;

beforeEach(() => {
  vi.clearAllMocks();
  mocks.updateUser.mockResolvedValue({ error: null });
  mocks.signOut.mockResolvedValue({ error: null });
});
afterEach(cleanup);
function openReset(event: AuthChangeEvent, value: Session | null) {
  render(
    <AdminAuthObserver>
      <AuthForm reset />
    </AdminAuthObserver>,
  );
  act(() => mocks.listener?.(event, value));
}
describe("Password setup after invitation and recovery", () => {
  it.each(["SIGNED_IN", "INITIAL_SESSION", "PASSWORD_RECOVERY"] as const)(
    "%s permits updating only the authenticated account without sending another email",
    async (event) => {
      openReset(event, session);
      fireEvent.change(screen.getByLabelText("Nova senha"), {
        target: { value: "test-only-new-password" },
      });
      fireEvent.change(screen.getByLabelText("Confirme a nova senha"), {
        target: { value: "test-only-new-password" },
      });
      fireEvent.click(screen.getByRole("button", { name: "Salvar nova senha" }));
      await waitFor(() => expect(mocks.signOut).toHaveBeenCalledOnce());
      expect(mocks.updateUser).toHaveBeenCalledWith({ password: "test-only-new-password" });
      expect(mocks.reset).not.toHaveBeenCalled();
    },
  );
  it("requires a session and does not update a password for a visitor", () => {
    openReset("INITIAL_SESSION", null);
    expect(screen.getByLabelText("E-mail")).toBeInTheDocument();
    expect(mocks.updateUser).not.toHaveBeenCalled();
  });
  it("clears password setup when the user signs out", () => {
    openReset("SIGNED_IN", session);
    act(() => mocks.listener?.("SIGNED_OUT", null));
    expect(screen.getByLabelText("E-mail")).toBeInTheDocument();
    expect(mocks.updateUser).not.toHaveBeenCalled();
  });
  it("does not sign out when Supabase rejects the password update", async () => {
    mocks.updateUser.mockResolvedValue({ error: { code: "same_password" } });
    openReset("INITIAL_SESSION", session);
    fireEvent.change(screen.getByLabelText("Nova senha"), {
      target: { value: "test-only-new-password" },
    });
    fireEvent.change(screen.getByLabelText("Confirme a nova senha"), {
      target: { value: "test-only-new-password" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Salvar nova senha" }));
    await waitFor(() => expect(mocks.updateUser).toHaveBeenCalledOnce());
    expect(mocks.signOut).not.toHaveBeenCalled();
  });
});
