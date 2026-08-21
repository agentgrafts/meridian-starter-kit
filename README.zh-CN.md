<p align="center">
  <img src="apps/web/public/favicon.svg" width="72" height="72" alt="Meridian 标识" />
</p>

<h1 align="center">Meridian Starter Kit</h1>

<p align="center">
  一套面向客户端、HTTP API 与共享 UI 组件库的<strong>类型安全 monorepo 起手式</strong>。<br />
  克隆下来，接着写。
</p>

<p align="center">
  <a href="./README.md">English</a> ·
  <a href="./README.zh-CN.md">简体中文</a>
</p>

<p align="center">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white" />
  <img alt="React 19" src="https://img.shields.io/badge/React-19-087ea4?style=flat-square&logo=react&logoColor=white" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white" />
  <img alt="License: Apache-2.0" src="https://img.shields.io/badge/License-Apache--2.0-green?style=flat-square" />
</p>

---

**Meridian** 是认真产品的起手式：一个仓库、清晰的包边界、共享设计令牌。控制台、API 和 Radix / shadcn 风格组件库一起交付，省掉从零拼工具链的时间。

由 [Grok](https://grok.com) 编写。

## 包含什么

- 可独立运行、继续扩展的 **Apps**
- 用于 UI、i18n、主题与共享类型的 **Packages**
- **三套主题**：深色、暖色（Paper）、纯白
- **字体系统**：DM Sans + IBM Plex Mono
- **登录**：Better Auth 支持 Google / X（访客模式仍可用）
- 示例 API：`/api/v1`，带实时路由目录
- **en / zh** 文案（i18next）

## 技术栈

| 层级 | 选型 |
| --- | --- |
| 控制台 | React 19、Vite、TanStack Start / Router、TypeScript |
| UI | Radix UI、Tailwind CSS v4、shadcn 风格原语 |
| 图表 / 动效 | Recharts、Framer Motion、Lucide、Sonner |
| API | `@meridian/api` 的 Fetch 处理器（Zod 校验） |
| 数据 | 预览用 PGLite；设置 `DATABASE_URL` 后走 Postgres / Neon |
| 测试 | Vitest、Node 测试运行器 |

## 仓库结构

```
apps/web            Vite + React 控制台（TanStack Start）
apps/api            产品 HTTP API，挂载在 /api/v1
packages/ui         Radix + Tailwind 原语（不含业务逻辑）
packages/shared     cn()、ThemeProvider、i18n
packages/config     TypeScript / ESLint / Vitest 共享配置
server/             预览宿主 / PWA 中间件，不是产品 API
```

以后加子项目：新建 `apps/<name>`，写入根目录 `workspaces`。不要把业务代码泄漏进 `packages/ui`。

## 快速开始

需要 **Node.js 22+** 和 npm。

```bash
git clone https://github.com/<your-org>/meridian-starter-kit.git
cd meridian-starter-kit
npm install
npm run dev
```

控制台地址：[http://localhost:8080](http://localhost:8080)。

| 命令 | 作用 |
| --- | --- |
| `npm run dev` | Web（同源提供 `/api/v1`） |
| `npm run dev:api` | 仅 API，独立进程，端口 8787 |
| `npm run build` | 生产构建 |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run test:unit` | Vitest |
| `npm run lint` | ESLint |

## 应用

### `@meridian/web`

营销首页、登录后的控制台、组件目录、设置。

常用路由：

- `/` — 首页
- `/app` — 运营控制台（请求 `GET /api/v1/dashboard`）
- `/app/components` — UI 组件目录
- `/login` — Better Auth

### `@meridian/api`

在 [`apps/api/src/app.ts`](apps/api/src/app.ts) 里复制一条分支即可加接口。同一套 `handleApi` 有两种跑法：

1. 与 Web 同源，路径 `/api/v1/*`
2. `npm run dev:api` 独立启动

打开 **`GET /api/v1`** 查看实时目录。内置示例：

| 方法 | 路径 | 用途 |
| --- | --- | --- |
| `GET` | `/api/v1/health` | 存活检查 |
| `GET` | `/api/v1/dashboard` | 控制台数据 |
| `GET` | `/api/v1/traffic` | 分析序列 |
| `GET` | `/api/v1/orgs` | 组织列表 |
| `POST` | `/api/v1/orgs` | 创建 `{ name, plan? }` |

登录仍走 Web 应用的 `/api/auth/*`。`@meridian/api` 不要依赖 React。

## 主题

`ThemeProvider` 在 `<html>` 上写入 `data-theme` 和 `dark` class，偏好保存在 `localStorage`。

| 主题 | 用途 |
| --- | --- |
| **Dark** | 近黑控制台 |
| **Paper** | 暖米色 |
| **White** | 纯白 |

可在首页顶栏、控制台或设置页切换。

## UI 组件库

`@meridian/ui` 的导出全是展示型原语（Radix + Tailwind + shadcn 风格 API）。在应用里引用；不要把业务规则放进组件库。

```ts
import { Button, Card } from "@meridian/ui";
import { cn } from "@meridian/shared";
```

## 国际化

文案在 [`packages/shared/src/i18n.ts`](packages/shared/src/i18n.ts)（`en`、`zh`）。`setLocale()` 会记住选择。

## 参与贡献

欢迎 Issue 和 Pull Request。

1. Fork 并开分支
2. `npm install`
3. 推送前跑 `npm run typecheck` 和 `npm run lint`
4. 保持 `packages/ui` 不含产品逻辑

## 许可证

[Apache-2.0](./LICENSE) © Meridian contributors

## 致谢

由 [Grok](https://grok.com) 设计并编写。
