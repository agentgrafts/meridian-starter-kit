import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { authClient } from "@/lib/auth/client";
import { BrandMark } from "@/components/brand-mark";
import { Button, Input, Label } from "@meridian/ui";

export function ResetForm({ token }: { token: string }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    if (password !== confirm) {
      setError(t("login.passwordMismatch"));
      return;
    }
    if (!token) {
      setError(t("login.resetMissingToken"));
      return;
    }
    setPending(true);
    try {
      const { error: err } = await authClient.resetPassword({
        newPassword: password,
        token,
      });
      if (err) throw new Error(err.message ?? t("login.resetFailed"));
      await navigate({ to: "/login" });
    } catch (err) {
      setError(err instanceof Error ? err.message : t("login.resetFailed"));
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="relative grid min-h-svh place-items-center overflow-hidden px-6">
      <div className="relative w-full max-w-sm rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-border)]">
        <BrandMark className="mb-4 size-10" />
        <h1>{t("login.resetTitle")}</h1>
        <p className="mt-1 text-muted-foreground">{t("login.resetSubtitle")}</p>
        <form className="mt-5 space-y-3" onSubmit={onSubmit}>
          <div className="space-y-1.5">
            <Label htmlFor="new-password">{t("login.newPassword")}</Label>
            <Input
              id="new-password"
              type="password"
              autoComplete="new-password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="confirm-password">{t("login.confirmPassword")}</Label>
            <Input
              id="confirm-password"
              type="password"
              autoComplete="new-password"
              required
              minLength={8}
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
            />
          </div>
          {error ? <p className="type-caption text-destructive">{error}</p> : null}
          <Button type="submit" className="w-full" disabled={pending}>
            {pending ? t("common.loading") : t("login.savePassword")}
          </Button>
          <Button asChild variant="ghost" className="w-full">
            <Link to="/login">{t("login.backToSignIn")}</Link>
          </Button>
        </form>
      </div>
    </main>
  );
}

export const Route = createFileRoute("/reset-password")({
  validateSearch: (search: Record<string, unknown>) => ({
    token: typeof search.token === "string" ? search.token : "",
  }),
  component: function ResetPasswordSearch() {
    const { token } = Route.useSearch();
    return <ResetForm token={token} />;
  },
});
