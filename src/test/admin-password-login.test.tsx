import { fireEvent, render, screen, waitFor, cleanup } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  signIn: vi.fn(),
  signOut: vi.fn(),
  identity: vi.fn(),
  navigate: vi.fn(),
}));
vi.mock("@tanstack/react-router", () => ({
  Link: ({ children }: { children: React.ReactNode }) => <span>{children}</span>,
  useNavigate: () => mocks.navigate,
}));
vi.mock("@tanstack/react-start", () => ({ useServerFn: () => mocks.identity }));
vi.mock("@/lib/admin/admin.functions", () => ({ getAdminIdentity: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({
  supabase: { auth: { signInWithPassword: mocks.signIn, signOut: mocks.signOut } },
}));
import { AuthForm } from "@/components/admin/AuthForm";

beforeEach(() => {
  vi.clearAllMocks();
  mocks.signIn.mockResolvedValue({ error: null });
  mocks.signOut.mockResolvedValue({ error: null });
});
afterEach(cleanup);

function submitPasswordLogin() {
  render(<AuthForm />);
  fireEvent.change(screen.getByLabelText("E-mail"), { target: { value: "admin@example.test" } });
  fireEvent.change(screen.getByLabelText("Senha"), { target: { value: "test-only-password" } });
  fireEvent.click(screen.getByRole("button", { name: "Entrar no painel" }));
}

describe("Administrative email/password login", () => {
  it("uses Supabase password login and navigates only after server authorization", async () => {
    mocks.identity.mockResolvedValue({ id: "authorized-admin", role: "admin" });
    submitPasswordLogin();
    await waitFor(() => expect(mocks.navigate).toHaveBeenCalledWith({ to: "/admin/dashboard" }));
    expect(mocks.signIn).toHaveBeenCalledWith({
      email: "admin@example.test",
      password: "test-only-password",
    });
    expect(mocks.identity).toHaveBeenCalledOnce();
    expect(mocks.signOut).not.toHaveBeenCalled();
  });
  it("signs out an authenticated account without active administrative authorization", async () => {
    mocks.identity.mockResolvedValue(null);
    submitPasswordLogin();
    await waitFor(() => expect(mocks.signOut).toHaveBeenCalledOnce());
    expect(mocks.navigate).not.toHaveBeenCalled();
  });
});
