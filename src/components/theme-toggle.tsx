import { CloudSun, Moon, Sun } from "lucide-react";
import { useTranslation } from "react-i18next";
import { THEMES, useTheme, type Theme } from "@meridian/shared";
import { cn } from "@/lib/utils";

const ICONS = {
  dark: Moon,
  paper: CloudSun,
  white: Sun,
} as const;

export function ThemeToggle({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  const { theme, setTheme, toggleTheme } = useTheme();
  const { t } = useTranslation();

  if (compact) {
    const Icon = ICONS[theme];
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={t("theme.cycle")}
        className={cn(
          "inline-flex size-11 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
          className,
        )}
      >
        <Icon className="size-4" />
      </button>
    );
  }

  return (
    <div
      role="group"
      aria-label={t("theme.label")}
      className={cn(
        "inline-flex rounded-lg border border-border bg-muted p-0.5",
        className,
      )}
    >
      {THEMES.map((id) => {
        const Icon = ICONS[id];
        const active = theme === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => setTheme(id as Theme)}
            aria-pressed={active}
            className={cn(
              "inline-flex h-10 items-center justify-center gap-1.5 rounded-md px-2.5 type-caption font-medium transition-colors sm:px-3",
              active
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Icon className="size-3.5" />
            {t(`theme.${id}`)}
          </button>
        );
      })}
    </div>
  );
}
