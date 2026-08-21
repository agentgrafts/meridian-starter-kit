import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { GROK_PROVIDERS, authClient, authEnabled, signIn } from "@/lib/auth/client";
import { emailAndPasswordEnabled } from "@/lib/auth/email-password";
import { BrandMark } from "@/components/brand-mark";
import { Button, Input, Label } from "@meridian/ui";

export const Route = createFileRoute("/login")({ component: Login });

type Mode = "signin" | "signup";

function Login() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!emailAndPasswordEnabled) return;
    setError("");
    setPending(true);
    try {
      if (mode === "signup") {
        const { error: err } = await authClient.signUp.email({
          name: name.trim() || email.split("@")[0] || "Operator",
          email: email.trim(),
          password,
          callbackURL: "/app",
        });
        if (err) throw new Error(err.message ?? t("login.failed"));
      } else {
        const { error: err } = await authClient.signIn.email({
          email: email.trim(),
          password,
          callbackURL: "/app",
        });
        if (err) throw new Error(err.message ?? t("login.failed"));
      }
      await navigate({ to: "/app" });
    } catch (err) {
      setError(err instanceof Error ? err.message : t("login.failed"));
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="relative grid min-h-svh place-items-center overflow-hidden px-6 py-10">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, color-mix(in oklab, var(--foreground) 8%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklab, var(--foreground) 8%, transparent) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="relative w-full max-w-sm rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-border)]">
        <div className="mb-6 flex flex-col items-start gap-3">
          <BrandMark className="size-10" />
          <div>
            <h1>{mode === "signup" ? t("login.signUpTitle") : t("login.title")}</h1>
            <p className="mt-1 text-muted-foreground">
              {mode === "signup" ? t("login.signUpSubtitle") : t("login.subtitle")}
            </p>
          </div>
        </div>

        {authEnabled ? (
          <div className="space-y-5">
            {emailAndPasswordEnabled ? (
              <>
                <div className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
                  <button
                    type="button"
                    className={`h-9 rounded-md type-caption font-medium ${
                      mode === "signin" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
                    }`}
                    onClick={() => {
                      setMode("signin");
                      setError("");
                    }}
                  >
                    {t("login.signInTab")}
                  </button>
                  <button
                    type="button"
                    className={`h-9 rounded-md type-caption font-medium ${
                      mode === "signup" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
                    }`}
                    onClick={() => {
                      setMode("signup");
                      setError("");
                    }}
                  >
                    {t("login.signUpTab")}
                  </button>
                </div>

                <form className="space-y-3" onSubmit={onSubmit}>
                  {mode === "signup" ? (
                    <div className="space-y-1.5">
                      <Label htmlFor="name">{t("login.name")}</Label>
                      <Input
                        id="name"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                  ) : null}
                  <div className="space-y-1.5">
                    <Label htmlFor="email">{t("login.email")}</Label>
                    <Input
                      id="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-3">
                      <Label htmlFor="password">{t("login.password")}</Label>
                      {mode === "signin" ? (
                        <Link to="/forgot-password" className="type-caption text-brass hover:underline">
                          {t("login.forgot")}
                        </Link>
                      ) : null}
                    </div>
                    <Input
                      id="password"
                      type="password"
                      autoComplete={mode === "signup" ? "new-password" : "current-password"}
                      required
                      minLength={8}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                  {error ? <p className="type-caption text-destructive">{error}</p> : null}
                  <Button type="submit" className="w-full" disabled={pending}>
                    {pending
                      ? t("common.loading")
                      : mode === "signup"
                        ? t("login.createAccount")
                        : t("login.signIn")}
                  </Button>
                </form>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-border" />
                  </div>
                  <p className="relative mx-auto w-fit bg-card px-2 type-caption text-subtle">{t("login.or")}</p>
                </div>
              </>
            ) : null}

            <div className="space-y-2">
              {GROK_PROVIDERS.map((p) => (
                <Button
                  key={p.providerId}
                  type="button"
                  className="w-full"
                  variant={p.providerId === "google" ? "default" : "outline"}
                  onClick={() => signIn(p.providerId, { callbackURL: "/app" })}
                >
                  {t("login.continueWith", { provider: p.label })}
                </Button>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">{t("login.disabled")}</p>
        )}
        <Button asChild variant="ghost" className="mt-4 w-full">
          <Link to="/app">{t("login.guest")}</Link>
        </Button>
      </div>
    </main>
  );
}
