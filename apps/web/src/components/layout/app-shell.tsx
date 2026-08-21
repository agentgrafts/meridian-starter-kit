import { Link, useRouterState } from "@tanstack/react-router";
import {
  BookOpen,
  Boxes,
  Compass,
  LayoutDashboard,
  LineChart,
  Settings,
  Users,
} from "lucide-react";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { BrandMark } from "@/components/brand-mark";
import { AccountMenu } from "@/components/layout/account-menu";
import { CommandMenu, useCommandMenu } from "@/components/layout/command-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  Button,
  Kbd,
  KbdGroup,
  Separator,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@meridian/ui";

const nav = [
  { to: "/app", icon: LayoutDashboard, key: "console" as const },
  { to: "/app/components", icon: Boxes, key: "components" as const },
  { to: "/app/analytics", icon: LineChart, key: "analytics" as const },
  { to: "/app/team", icon: Users, key: "team" as const },
  { to: "/app/docs", icon: BookOpen, key: "docs" as const },
  { to: "/app/settings", icon: Settings, key: "settings" as const },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { t } = useTranslation();
  const { open, setOpen } = useCommandMenu();

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" variant="inset">
        <SidebarHeader>
          <Link to="/" className="flex items-center gap-2 rounded-lg px-1 py-1">
            <BrandMark className="size-8 shrink-0" />
            <div className="min-w-0 group-data-[collapsible=icon]:hidden">
              <p className="truncate type-h3">{t("brand")}</p>
              <p className="truncate type-caption text-muted-foreground">Console</p>
            </div>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {nav.map((item) => {
                  const active =
                    item.to === "/app"
                      ? pathname === "/app"
                      : pathname === item.to || pathname.startsWith(`${item.to}/`);
                  return (
                    <SidebarMenuItem key={item.to}>
                      <SidebarMenuButton asChild isActive={active} tooltip={t(`nav.${item.key}`)}>
                        <Link to={item.to}>
                          <item.icon />
                          <span>{t(`nav.${item.key}`)}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip={t("nav.overview")}>
                <Link to="/">
                  <Compass />
                  <span>{t("nav.overview")}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 shrink-0 items-center gap-2 border-b border-border px-3 md:px-5">
          <SidebarTrigger />
          <Separator orientation="vertical" className="h-4" />
          <Button
            variant="outline"
            className="h-9 min-w-0 flex-1 justify-between px-3 text-muted-foreground md:max-w-sm"
            onClick={() => setOpen(true)}
          >
            <span className="truncate type-body">{t("nav.search")}</span>
            <KbdGroup>
              <Kbd>⌘</Kbd>
              <Kbd>K</Kbd>
            </KbdGroup>
          </Button>
          <div className="ml-auto flex items-center gap-2">
            <ThemeToggle compact />
            <AccountMenu />
          </div>
        </header>
        <div className="flex-1 overflow-auto">{children}</div>
      </SidebarInset>
      <CommandMenu open={open} onOpenChange={setOpen} />
    </SidebarProvider>
  );
}
