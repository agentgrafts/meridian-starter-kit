/**
 * In-memory demo store for the starter API.
 *
 * Replace this module with Postgres via `getSql()` in apps/web/src/lib/db.ts
 * (or a copy of that helper living next to this file) when you outgrow fixtures.
 */

export type Kpi = { key: string; value: string; delta: string; up: boolean };
export type RevenuePoint = { month: string; billed: number; usage: number };
export type TrafficPoint = { day: string; visits: number; conv: number };
export type HealthItem = { name: string; status: "Operational" | "Degraded"; value: number };
export type Deploy = {
  id: string;
  service: string;
  env: string;
  status: "Ready" | "Building" | "Failed";
  time: string;
};
export type ActivityItem = { actor: string; action: string; time: string };
export type Org = { id: string; name: string; plan: "starter" | "pro" | "enterprise"; seats: number };

export const kpis: Kpi[] = [
  { key: "arr", value: "$4.82M", delta: "+12.4%", up: true },
  { key: "orgs", value: "1,284", delta: "+86", up: true },
  { key: "deploys", value: "99.2%", delta: "+0.4%", up: true },
  { key: "latency", value: "142ms", delta: "−18ms", up: true },
];

export const revenue: RevenuePoint[] = [
  { month: "Jan", billed: 310, usage: 120 },
  { month: "Feb", billed: 328, usage: 132 },
  { month: "Mar", billed: 351, usage: 148 },
  { month: "Apr", billed: 364, usage: 155 },
  { month: "May", billed: 390, usage: 171 },
  { month: "Jun", billed: 412, usage: 188 },
  { month: "Jul", billed: 438, usage: 196 },
  { month: "Aug", billed: 461, usage: 210 },
];

export const traffic: TrafficPoint[] = [
  { day: "Mon", visits: 1240, conv: 86 },
  { day: "Tue", visits: 1510, conv: 102 },
  { day: "Wed", visits: 1688, conv: 121 },
  { day: "Thu", visits: 1422, conv: 94 },
  { day: "Fri", visits: 1810, conv: 140 },
  { day: "Sat", visits: 980, conv: 51 },
  { day: "Sun", visits: 870, conv: 44 },
];

export const health: HealthItem[] = [
  { name: "API gateway", status: "Operational", value: 99.98 },
  { name: "Auth broker", status: "Operational", value: 99.94 },
  { name: "Query plane", status: "Degraded", value: 98.12 },
  { name: "Object store", status: "Operational", value: 99.99 },
];

export const deploys: Deploy[] = [
  { id: "dpl_8f2a", service: "web", env: "prod", status: "Ready", time: "4m ago" },
  { id: "dpl_3c91", service: "api", env: "prod", status: "Ready", time: "18m ago" },
  { id: "dpl_aa12", service: "web", env: "preview", status: "Building", time: "22m ago" },
  { id: "dpl_77b0", service: "workers", env: "prod", status: "Ready", time: "1h ago" },
  { id: "dpl_091e", service: "api", env: "staging", status: "Failed", time: "3h ago" },
];

export const activity: ActivityItem[] = [
  { actor: "Maya Chen", action: "promoted web@dpl_8f2a to production", time: "4m" },
  { actor: "Jonas Reed", action: "rotated the staging API token", time: "41m" },
  { actor: "Amina Okonkwo", action: "invited two operators to Finance", time: "2h" },
  { actor: "System", action: "autoscaled query plane to 6 replicas", time: "3h" },
];

const orgs = new Map<string, Org>([
  ["org_acme", { id: "org_acme", name: "Acme Finance", plan: "enterprise", seats: 42 }],
  ["org_north", { id: "org_north", name: "Northwind", plan: "pro", seats: 12 }],
  ["org_lumen", { id: "org_lumen", name: "Lumen Labs", plan: "starter", seats: 3 }],
]);

export function getDashboard() {
  return { kpis, revenue, health, deploys, activity };
}

export function listOrgs(): Org[] {
  return [...orgs.values()];
}

export function getOrg(id: string): Org | undefined {
  return orgs.get(id);
}

export function createOrg(input: { name: string; plan?: Org["plan"] }): Org {
  const id = `org_${Math.random().toString(36).slice(2, 8)}`;
  const org: Org = { id, name: input.name, plan: input.plan ?? "starter", seats: 1 };
  orgs.set(id, org);
  return org;
}
