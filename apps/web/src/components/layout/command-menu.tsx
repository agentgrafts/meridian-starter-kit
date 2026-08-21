import { useNavigate } from "@tanstack/react-router";
import {
  BookOpen,
  Boxes,
  LayoutDashboard,
  LineChart,
  Settings,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@meridian/ui";

const routes = [
  { to: "/app", icon: LayoutDashboard, key: "console" },
  { to: "/app/components", icon: Boxes, key: "components" },
  { to: "/app/analytics", icon: LineChart, key: "analytics" },
  { to: "/app/team", icon: Users, key: "team" },
  { to: "/app/docs", icon: BookOpen, key: "docs" },
  { to: "/app/settings", icon: Settings, key: "settings" },
] as const;

export function CommandMenu({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange} title={t("common.command")}>
      <CommandInput placeholder={t("common.search")} />
      <CommandList>
        <CommandEmpty>{t("common.empty")}</CommandEmpty>
        <CommandGroup heading={t("nav.console")}>
          {routes.map((item) => (
            <CommandItem
              key={item.to}
              value={item.key}
              onSelect={() => {
                onOpenChange(false);
                void navigate({ to: item.to });
              }}
            >
              <item.icon />
              {t(`nav.${item.key}`)}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}

export function useCommandMenu() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return { open, setOpen };
}
