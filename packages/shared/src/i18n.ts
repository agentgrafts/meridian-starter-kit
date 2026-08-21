import i18n from "i18next";
import { initReactI18next } from "react-i18next";

export const locales = ["en", "zh"] as const;
export type Locale = (typeof locales)[number];

const STORAGE_KEY = "meridian.locale";

const en = {
  brand: "Meridian",
  tagline: "The opening form of a starter monorepo.",
  nav: {
    overview: "Overview",
    console: "Console",
    components: "Components",
    analytics: "Analytics",
    team: "Team",
    docs: "Docs",
    settings: "Settings",
    signIn: "Sign in",
    signOut: "Sign out",
    search: "Search",
  },
  theme: {
    label: "Color theme",
    dark: "Dark",
    paper: "Paper",
    white: "White",
    cycle: "Cycle color theme",
  },
  home: {
    kicker: "meridian-starter-kit",
    title: "Meridian",
    subtitle:
      "A starter monorepo for client apps, API services, and a Radix UI kit. Clone it, then build — typed, themed, and ready to extend.",
    enter: "Enter console",
    browse: "Browse components",
    architecture: "Workspace layout",
    architectureHint: "One repo. Clear package boundaries. Shared tokens.",
    apps: "Apps",
    packages: "Packages",
    tooling: "Tooling",
    stack: "Stack",
    tokens: "Design tokens",
    typeSystem: "Type system",
    typeSystemHint: "DM Sans + IBM Plex Mono. Nine roles, one scale.",
    displayFont: "Display font",
    codeFont: "Code font",
    pairing: "Font pairing",
    pairingTitle: "Modern Web Automation Solutions",
    pairingBody:
      "Streamline your data extraction processes with powerful tools. DM Sans offers excellent readability for all UI components.",
  },
  dash: {
    title: "Operations",
    subtitle: "A sample control plane built on the starter kit.",
    arr: "Annual run rate",
    orgs: "Active orgs",
    deploys: "Deploy success",
    latency: "p95 latency",
    revenue: "Revenue",
    health: "Service health",
    recent: "Recent deploys",
    activity: "Activity",
  },
  catalog: {
    title: "Component library",
    subtitle: "Radix primitives, Tailwind layout, semantic color tokens.",
    search: "Filter components",
    display: "Display",
    forms: "Forms & input",
    overlays: "Overlays & navigation",
    structure: "Layout & data",
  },
  login: {
    title: "Sign in to Meridian",
    subtitle: "Use email, or continue with a connected account.",
    signUpTitle: "Create a Meridian account",
    signUpSubtitle: "Email and password are stored in this app's own database.",
    signInTab: "Sign in",
    signUpTab: "Create account",
    signIn: "Sign in",
    createAccount: "Create account",
    name: "Name",
    email: "Email",
    password: "Password",
    forgot: "Forgot password?",
    or: "or",
    continueWith: "Continue with {{provider}}",
    guest: "Continue as guest",
    disabled: "Sign-in is disabled.",
    failed: "Could not sign in.",
    forgotTitle: "Reset your password",
    forgotSubtitle: "Enter the email on the account. In this starter, the reset link is shown here instead of being emailed.",
    sendReset: "Send reset link",
    resetSent: "If that account exists, a reset link was issued.",
    resetPreview: "Starter preview — no SMTP:",
    resetNow: "open the reset page",
    resetFailed: "Could not reset the password.",
    resetTitle: "Choose a new password",
    resetSubtitle: "Use at least 8 characters.",
    newPassword: "New password",
    confirmPassword: "Confirm password",
    savePassword: "Save password",
    passwordMismatch: "Passwords do not match.",
    resetMissingToken: "This reset link is missing a token. Request a new one.",
    backToSignIn: "Back to sign in",
  },
  settings: {
    title: "Settings",
    subtitle: "Workspace preferences for this starter.",
    profile: "Profile",
    language: "Language",
    theme: "Theme",
    themeHint: "Applies across the console and the marketing home.",
    notifications: "Notifications",
    save: "Save changes",
    saved: "Preferences saved",
  },
  team: {
    title: "Team",
    subtitle: "Directory of operators in this workspace.",
  },
  docs: {
    title: "Handbook",
    subtitle: "How the starter is put together.",
  },
  analytics: {
    title: "Analytics",
    subtitle: "Traffic, conversion, and reliability.",
  },
  common: {
    loading: "Loading",
    empty: "Nothing here yet",
    error: "Something went wrong",
    cancel: "Cancel",
    confirm: "Confirm",
    delete: "Delete",
    search: "Search",
    command: "Command palette",
  },
};

const zh: typeof en = {
  brand: "Meridian",
  tagline: "一套 starter monorepo 起手式。",
  nav: {
    overview: "概览",
    console: "控制台",
    components: "组件",
    analytics: "分析",
    team: "团队",
    docs: "文档",
    settings: "设置",
    signIn: "登录",
    signOut: "退出",
    search: "搜索",
  },
  theme: {
    label: "色彩主题",
    dark: "深色",
    paper: "暖色",
    white: "纯白",
    cycle: "循环切换色彩主题",
  },
  home: {
    kicker: "meridian-starter-kit",
    title: "Meridian",
    subtitle:
      "面向客户端、服务端与 UI 组件库的 starter monorepo。类型安全、三种主题，打开就能继续写。",
    enter: "进入控制台",
    browse: "浏览组件",
    architecture: "工作区结构",
    architectureHint: "单一仓库。清晰的包边界。共享设计令牌。",
    apps: "应用",
    packages: "包",
    tooling: "工具链",
    stack: "技术栈",
    tokens: "设计令牌",
    typeSystem: "字体系统",
    typeSystemHint: "DM Sans + IBM Plex Mono。九种角色，一套字号。",
    displayFont: "展示字体",
    codeFont: "代码字体",
    pairing: "字体搭配",
    pairingTitle: "现代 Web 自动化方案",
    pairingBody: "用可靠的工具理顺数据采集流程。DM Sans 在全部界面组件上都有出色的可读性。",
  },
  dash: {
    title: "运营",
    subtitle: "基于起手式搭建的示例控制平面。",
    arr: "年经常性收入",
    orgs: "活跃组织",
    deploys: "发布成功率",
    latency: "p95 延迟",
    revenue: "收入",
    health: "服务健康",
    recent: "最近发布",
    activity: "动态",
  },
  catalog: {
    title: "组件库",
    subtitle: "Radix 原语、Tailwind 布局、语义化颜色令牌。",
    search: "筛选组件",
    display: "基础展示",
    forms: "表单与输入",
    overlays: "弹层与导航",
    structure: "布局与数据",
  },
  login: {
    title: "登录 Meridian",
    subtitle: "使用邮箱，或继续用已绑定账号。",
    signUpTitle: "创建 Meridian 账号",
    signUpSubtitle: "邮箱和密码保存在本应用自己的数据库里。",
    signInTab: "登录",
    signUpTab: "注册",
    signIn: "登录",
    createAccount: "创建账号",
    name: "名称",
    email: "邮箱",
    password: "密码",
    forgot: "忘记密码？",
    or: "或",
    continueWith: "使用 {{provider}} 继续",
    guest: "以访客继续",
    disabled: "登录已关闭。",
    failed: "无法登录。",
    forgotTitle: "重置密码",
    forgotSubtitle: "输入账号邮箱。此起手式不发邮件，重置链接会直接显示在本页。",
    sendReset: "发送重置链接",
    resetSent: "如果该账号存在，已生成重置链接。",
    resetPreview: "起手式预览 — 没有 SMTP：",
    resetNow: "打开重置页",
    resetFailed: "无法重置密码。",
    resetTitle: "设置新密码",
    resetSubtitle: "至少 8 个字符。",
    newPassword: "新密码",
    confirmPassword: "确认密码",
    savePassword: "保存密码",
    passwordMismatch: "两次输入的密码不一致。",
    resetMissingToken: "重置链接缺少 token，请重新申请。",
    backToSignIn: "返回登录",
  },
  settings: {
    title: "设置",
    subtitle: "此起手式的工作区偏好。",
    profile: "资料",
    language: "语言",
    theme: "主题",
    themeHint: "同时作用于控制台与首页。",
    notifications: "通知",
    save: "保存更改",
    saved: "偏好已保存",
  },
  team: {
    title: "团队",
    subtitle: "当前工作区的成员目录。",
  },
  docs: {
    title: "手册",
    subtitle: "起手式如何组织。",
  },
  analytics: {
    title: "分析",
    subtitle: "流量、转化与可靠性。",
  },
  common: {
    loading: "加载中",
    empty: "暂无内容",
    error: "出现问题",
    cancel: "取消",
    confirm: "确认",
    delete: "删除",
    search: "搜索",
    command: "命令面板",
  },
};

function detectLocale(): Locale {
  if (typeof window === "undefined") return "en";
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === "en" || stored === "zh") return stored;
  return navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
}

if (!i18n.isInitialized) {
  void i18n.use(initReactI18next).init({
    resources: {
      en: { translation: en },
      zh: { translation: zh },
    },
    lng: detectLocale(),
    fallbackLng: "en",
    interpolation: { escapeValue: false },
  });
} else {
  i18n.addResourceBundle("en", "translation", en, true, true);
  i18n.addResourceBundle("zh", "translation", zh, true, true);
}

export function setLocale(locale: Locale) {
  void i18n.changeLanguage(locale);
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, locale);
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  }
}

export { i18n };
export default i18n;
