/**
 * Meridian product API.
 *
 * Copy a branch in `route()` to add an endpoint. The same handler is used by:
 *   1. The web app at `/api/v1/*` (TanStack Start, same origin, live preview)
 *   2. `npm run dev:api` — standalone Node server on :8787
 *
 * Auth stays in apps/web (`/api/auth/*`). Keep this package free of React.
 */
import { z } from "zod";
import { createOrg, getDashboard, getOrg, listOrgs, traffic } from "./data";

export { getDashboard, listOrgs, getOrg, createOrg, traffic, kpis, revenue, health, deploys, activity } from "./data";
export type {
  ActivityItem,
  Deploy,
  HealthItem,
  Kpi,
  Org,
  RevenuePoint,
  TrafficPoint,
} from "./data";

export const API_PREFIX = "/api/v1";

const createOrgSchema = z.object({
  name: z.string().trim().min(2).max(80),
  plan: z.enum(["starter", "pro", "enterprise"]).optional(),
});

export async function handleApi(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const raw = url.pathname.replace(/\/+$/, "") || "/";
  const route = raw.startsWith(API_PREFIX) ? raw.slice(API_PREFIX.length) || "/" : raw;
  const method = request.method.toUpperCase();

  try {
    return await dispatch(method, route, request);
  } catch (err) {
    if (err instanceof z.ZodError) {
      return json({ error: "invalid_body", issues: err.issues }, { status: 400 });
    }
    console.error("[@meridian/api]", err);
    return json({ error: "internal_error" }, { status: 500 });
  }
}

async function dispatch(method: string, route: string, request: Request): Promise<Response> {
  // GET /api/v1 — living catalog so the starter documents itself.
  if (method === "GET" && route === "/") {
    return json({
      name: "@meridian/api",
      hint: "Copy a branch in apps/api/src/app.ts to add a route.",
      routes: [
        { method: "GET", path: "/api/v1", desc: "This catalog" },
        { method: "GET", path: "/api/v1/health", desc: "Liveness" },
        { method: "GET", path: "/api/v1/dashboard", desc: "Console payload (kpis, charts, deploys)" },
        { method: "GET", path: "/api/v1/traffic", desc: "Analytics series" },
        { method: "GET", path: "/api/v1/orgs", desc: "List organizations" },
        { method: "GET", path: "/api/v1/orgs/:id", desc: "Get one organization" },
        { method: "POST", path: "/api/v1/orgs", desc: "Create organization { name, plan? }" },
      ],
    });
  }

  if (method === "GET" && route === "/health") {
    return json({ ok: true, service: "meridian-api", now: new Date().toISOString() });
  }

  if (method === "GET" && route === "/dashboard") {
    return json(getDashboard());
  }

  if (method === "GET" && route === "/traffic") {
    return json({ items: traffic });
  }

  if (method === "GET" && route === "/orgs") {
    return json({ items: listOrgs() });
  }

  if (method === "GET" && route.startsWith("/orgs/")) {
    const id = route.slice("/orgs/".length);
    const org = getOrg(id);
    if (!org) return json({ error: "org_not_found" }, { status: 404 });
    return json(org);
  }

  if (method === "POST" && route === "/orgs") {
    const body = createOrgSchema.parse(await request.json());
    return json(createOrg(body), { status: 201 });
  }

  return json(
    { error: "not_found", hint: "GET /api/v1 for the route catalog" },
    { status: 404 },
  );
}

function json(body: unknown, init: { status?: number } = {}): Response {
  return new Response(JSON.stringify(body), {
    status: init.status ?? 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}
