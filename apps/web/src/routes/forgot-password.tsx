import { createFileRoute, Link } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { authClient } from "@/lib/auth/client";
import { BrandMark } from "@/components/brand-mark";
import { Button, Input, Label } from "@meridian/ui";

const peekResetLink = createServerFn({ method: "POST" })
  .validator((email: string) => email.trim().toLowerCase())
  .handler(async ({ data }) => {
    const { takeResetLink } = await import("@/lib/auth/email-password");
    return takeResetLink(data);
  });

export const Route = createFileRoute("/forgot-password")({ component: ForgotPassword });

function ForgotPassword() {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setPending(true);
    try {
      const redirectTo =
        typeof window !== "undefined" ? `${window.location.origin}/reset-password` : "/reset-password";
      const { error: err } = await authClient.requestPasswordReset({
        email: email.trim(),
        redirectTo,
      });
      if (err) throw new Error(err.message ?? t("login.resetFailed"));
      setSent(true);
      try {
        setPreviewUrl(await peekResetLink({ data: email.trim() }));
      } catch {
        setPreviewUrl(null);
      }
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
        <h1>{t("login.forgotTitle")}</h1>
        <p className="mt-1 text-muted-foreground">{t("login.forgotSubtitle")}</p>

        {sent ? (
          <div className="mt-5 space-y-3">
            <p className="type-body text-foreground">{t("login.resetSent")}</p>
            {previewUrl ? (
              <p className="type-caption text-muted-foreground">
                {t("login.resetPreview")}{" "}
                <a href={previewUrl} className="text-brass underline">
                  {t("login.resetNow")}
                </a>
              </p>
            ) : null}
            <Button asChild variant="outline" className="w-full">
              <Link to="/login">{t("login.backToSignIn")}</Link>
            </Button>
          </div>
        ) : (
          <form className="mt-5 space-y-3" onSubmit={onSubmit}>
            <div className="space-y-1.5">
              <Label htmlFor="reset-email">{t("login.email")}</Label>
              <Input
                id="reset-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            {error ? <p className="type-caption text-destructive">{error}</p> : null}
            <Button type="submit" className="w-full" disabled={pending}>
              {pending ? t("common.loading") : t("login.sendReset")}
            </Button>
            <Button asChild variant="ghost" className="w-full">
              <Link to="/login">{t("login.backToSignIn")}</Link>
            </Button>
          </form>
        )}
      </div>
    </main>
  );
}
