import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Boxes, Layers3, Server } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { ReactNode } from "react";
import { BrandMark } from "@/components/brand-mark";
import { AccountMenu } from "@/components/layout/account-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { Badge, Button } from "@meridian/ui";

export const Route = createFileRoute("/")({ component: Home });

const typeRows = [
  { role: "Display", spec: "36px Bold", sample: "web-scraper", className: "type-display whitespace-nowrap text-foreground" },
  { role: "H1", spec: "28px Bold", sample: "Dashboard", className: "type-h1 whitespace-nowrap text-foreground" },
  { role: "H2", spec: "20px SemiBold", sample: "Top 20 Ranking", className: "type-h2 whitespace-nowrap text-foreground" },
  { role: "H3", spec: "16px SemiBold", sample: "python-automation", className: "type-h3 whitespace-nowrap text-foreground" },
  {
    role: "Body",
    spec: "14px Regular",
    sample: "Extracts data from websites efficiently.",
    className: "type-body text-muted-foreground",
  },
  { role: "Caption", spec: "12px Regular", sample: "2 minutes ago", className: "type-caption text-subtle" },
] as const;

const SAMPLE_CODE = `import requests
from bs4 import BeautifulSoup

url = "https://example.com"
response = requests.get(url)
soup = BeautifulSoup(response.text, "html.parser")
print(soup.title.string)`;

function Home() {
  const { t } = useTranslation();
  return (
    <div className="relative min-h-svh overflow-x-hidden bg-background">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, color-mix(in oklab, var(--foreground) 6%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklab, var(--foreground) 6%, transparent) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, black, transparent)",
        }}
      />
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-5 md:px-8">
        <Link to="/" className="flex items-center gap-2">
          <BrandMark className="size-8" />
          <span className="type-h3">{t("brand")}</span>
        </Link>
        <nav className="flex flex-wrap items-center justify-end gap-2">
          <ThemeToggle className="hidden sm:inline-flex" />
          <ThemeToggle compact className="sm:hidden" />
          <Button asChild variant="ghost" size="sm" className="hidden md:inline-flex">
            <Link to="/app/components">{t("nav.components")}</Link>
          </Button>
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
            <Link to="/app">{t("nav.console")}</Link>
          </Button>
          <AccountMenu />
        </nav>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-5 pb-24 pt-10 md:px-8 md:pt-16">
        <div>
          <p className="type-caption font-medium tracking-kicker text-subtle uppercase">
            {t("home.kicker")}
          </p>
          <h1 className="type-display mt-4 max-w-3xl">{t("home.title")}</h1>
          <p className="type-body mt-5 max-w-xl text-muted-foreground">{t("home.subtitle")}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link to="/app">
                {t("home.enter")}
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/app/components">{t("home.browse")}</Link>
            </Button>
          </div>
        </div>

        <section className="mt-20 md:mt-28">
          <div className="mb-6">
            <p className="type-caption font-medium tracking-kicker text-subtle uppercase">{t("home.typeSystem")}</p>
            <h2 className="mt-2">{t("home.typeSystemHint")}</h2>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <article className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-border)] md:p-6">
              <p className="type-caption font-medium tracking-kicker text-subtle uppercase">Type hierarchy</p>
              <ul className="mt-4 divide-y divide-border">
                {typeRows.map((row) => (
                  <TypeRow key={row.role} role={row.role} spec={row.spec}>
                    <p className={row.className}>{row.sample}</p>
                  </TypeRow>
                ))}
                <TypeRow role="Code" spec="13px IBM Plex Mono">
                  <code className="type-code inline-flex max-w-full overflow-x-auto rounded-md bg-code-bg px-3 py-1.5 text-foreground">
                    pip install skill-sdk
                  </code>
                </TypeRow>
                <TypeRow role="Badge" spec="11px Medium">
                  <span className="type-badge inline-flex w-fit rounded-full bg-brass/15 px-2 py-0.5 text-brass">
                    automation
                  </span>
                </TypeRow>
                <TypeRow role="Stat" spec="48px Bold">
                  <p className="type-stat">279</p>
                </TypeRow>
              </ul>
            </article>

            <article className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-border)] md:p-6">
              <p className="type-caption font-medium tracking-kicker text-subtle uppercase">{t("home.pairing")}</p>
              <div className="mt-5 flex flex-1 flex-col gap-6">
                <div>
                  <p className="type-caption text-subtle">
                    {t("home.displayFont")}: DM Sans
                  </p>
                  <h3 className="type-display mt-2">{t("home.pairingTitle")}</h3>
                  <p className="type-body mt-3 text-muted-foreground">{t("home.pairingBody")}</p>
                </div>
                <div>
                  <p className="type-caption text-subtle">
                    {t("home.codeFont")}: IBM Plex Mono
                  </p>
                  <pre className="type-code mt-2 overflow-x-auto rounded-xl bg-code-bg p-4 text-foreground">
                    {SAMPLE_CODE}
                  </pre>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="mt-20 md:mt-28">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <h2>{t("home.architecture")}</h2>
              <p className="type-body mt-1 text-muted-foreground">{t("home.architectureHint")}</p>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <ArchCard
              icon={Layers3}
              title={t("home.apps")}
              items={[
                ["apps/web", "Vite + React 19 console (this app)"],
                ["apps/api", "Product HTTP at /api/v1"],
                ["packages/*", "UI kit, shared, config"],
              ]}
            />
            <ArchCard
              icon={Boxes}
              title={t("home.packages")}
              items={[
                ["packages/ui", "Radix + Tailwind + shadcn style"],
                ["packages/shared", "cn(), ThemeProvider, i18n"],
                ["packages/config", "tsconfig / eslint / vitest"],
              ]}
            />
            <ArchCard
              icon={Server}
              title={t("home.tooling")}
              items={[
                ["TypeScript", "Strict, path aliases"],
                ["Vitest", "Unit tests next to source"],
                ["i18next", "en / zh dictionaries"],
              ]}
            />
          </div>
        </section>

        <section className="mt-16">
          <h2>{t("home.stack")}</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              "React 19",
              "Vite",
              "TypeScript",
              "Radix UI",
              "Tailwind CSS",
              "Recharts",
              "Framer Motion",
              "Lucide",
              "Streamdown",
              "i18next",
              "Sonner",
              "Vitest",
            ].map((item) => (
              <Badge key={item} variant="outline" className="rounded-md px-2.5 py-1 type-badge">
                {item}
              </Badge>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2>{t("home.tokens")}</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ["background", "bg-background"],
              ["foreground", "bg-foreground"],
              ["primary", "bg-primary"],
              ["brass", "bg-brass"],
            ].map(([name, cls]) => (
              <div key={name} className="overflow-hidden rounded-2xl border border-border">
                <div className={`h-16 ${cls}`} />
                <p className="type-code px-3 py-2 text-subtle">{name}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function TypeRow({
  role,
  spec,
  children,
}: {
  role: string;
  spec: string;
  children: ReactNode;
}) {
  return (
    <li className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:gap-3">
      <div className="sm:w-32 sm:shrink-0">
        <p className="type-caption font-medium text-foreground">{role}</p>
        <p className="type-caption text-subtle">{spec}</p>
      </div>
      <div className="min-w-0 flex-1 overflow-x-auto">{children}</div>
    </li>
  );
}

function ArchCard({
  icon: Icon,
  title,
  items,
}: {
  icon: typeof Boxes;
  title: string;
  items: [string, string][];
}) {
  return (
    <article className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-border)]">
      <div className="mb-4 flex size-9 items-center justify-center rounded-lg bg-secondary">
        <Icon className="size-4" />
      </div>
      <h3>{title}</h3>
      <ul className="mt-4 space-y-3">
        {items.map(([path, desc]) => (
          <li key={path}>
            <p className="type-code text-foreground">{path}</p>
            <p className="type-caption text-muted-foreground">{desc}</p>
          </li>
        ))}
      </ul>
    </article>
  );
}
