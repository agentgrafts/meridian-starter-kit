import { useEffect } from "react";
import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { ThemeProvider, setLocale, useTheme, type Locale } from "@meridian/shared";
import { Toaster, TooltipProvider } from "@meridian/ui";
import appCss from "../styles.css?url";

const APP_NAME = "Meridian";

function publicShareHost() {
  const fromEnv = String(process.env.VITE_PUBLIC_HOSTNAME ?? "")
    .split(",")[0]
    .trim()
    .split(":")[0]
    .toLowerCase();
  if (!fromEnv || !fromEnv.includes(".") || /^\d{1,3}(?:\.\d{1,3}){3}$/.test(fromEnv)) {
    return "";
  }
  return fromEnv;
}

const shareHost = publicShareHost();
const xBanner = shareHost ? `https://${shareHost}/x-banner.jpg` : undefined;

const THEME_BOOTSTRAP = `(function(){try{var t=localStorage.getItem("meridian.theme");if(t==="light")t="paper";if(t!=="paper"&&t!=="white"&&t!=="dark")t="dark";var r=document.documentElement;r.classList.toggle("dark",t==="dark");r.setAttribute("data-theme",t);r.style.colorScheme=t==="dark"?"dark":"light";var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",t==="dark"?"#0a0a0b":t==="paper"?"#f4f2ec":"#ffffff");}catch(e){}})();`;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      { name: "theme-color", content: "#0a0a0b" },
      {
        name: "description",
        content: "Meridian Starter Kit is a starter monorepo for client apps, APIs, and a shared UI kit. Clone it, then build. Written by Grok.",
      },
      ...(xBanner
        ? [
            { property: "x:game:image", content: xBanner },
            { property: "x:game:image:width", content: "1200" },
            { property: "x:game:image:height", content: "264" },
          ]
        : []),
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=IBM+Plex+Mono:wght@400;500&display=swap",
      },
    ],
  }),
  component: RootDocument,
});

function RootDocument() {
  return (
    <html lang="en" className="dark antialiased" data-theme="dark" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP }} />
      </head>
      <body>
        <PreviewHostBridge />
        <ThemeProvider defaultTheme="dark">
          <TooltipProvider>
            <AuthProvider>
              <LocaleSync />
              <Outlet />
            </AuthProvider>
            <ThemedToaster />
          </TooltipProvider>
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  );
}

function ThemedToaster() {
  const { theme } = useTheme();
  return <Toaster theme={theme === "dark" ? "dark" : "light"} position="bottom-right" />;
}

function LocaleSync() {
  useEffect(() => {
    const stored = window.localStorage.getItem("meridian.locale");
    if (stored === "en" || stored === "zh") {
      setLocale(stored);
      return;
    }
    if (navigator.language.toLowerCase().startsWith("zh")) {
      setLocale("zh" satisfies Locale);
    }
  }, []);
  return null;
}
