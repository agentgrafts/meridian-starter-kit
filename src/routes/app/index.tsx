import { createFileRoute } from "@tanstack/react-router";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import { useTranslation } from "react-i18next";
import { getDashboard } from "@meridian/api";
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  Progress,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  type ChartConfig,
} from "@meridian/ui";

export const Route = createFileRoute("/app/")({
  loader: () => getDashboard(),
  component: Dashboard,
});

const chartConfig = {
  billed: { label: "Billed", color: "var(--chart-1)" },
  usage: { label: "Usage", color: "var(--chart-3)" },
} satisfies ChartConfig;

function Dashboard() {
  const { t } = useTranslation();
  const { kpis, revenue, health, deploys, activity } = Route.useLoaderData();
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 p-4 md:p-6 lg:p-8">
      <header>
        <h1>{t("dash.title")}</h1>
        <p className="mt-1 text-muted-foreground">{t("dash.subtitle")}</p>
      </header>

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => (
          <Card key={kpi.key} className="gap-2 py-4">
            <CardHeader className="px-4">
              <CardDescription>{t(`dash.${kpi.key}`)}</CardDescription>
              <CardTitle className="type-stat">
                {kpi.value}
              </CardTitle>
            </CardHeader>
            <CardContent className="px-4">
              <span className="type-caption text-muted-foreground">{kpi.delta}</span>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>{t("dash.revenue")}</CardTitle>
            <CardDescription>Last eight months · thousands USD</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-64 w-full">
              <AreaChart data={revenue}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area
                  dataKey="billed"
                  type="monotone"
                  fill="var(--color-billed)"
                  fillOpacity={0.18}
                  stroke="var(--color-billed)"
                  strokeWidth={1.5}
                />
                <Area
                  dataKey="usage"
                  type="monotone"
                  fill="var(--color-usage)"
                  fillOpacity={0.12}
                  stroke="var(--color-usage)"
                  strokeWidth={1.5}
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t("dash.health")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {health.map((item) => (
              <div key={item.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span>{item.name}</span>
                  <Badge variant={item.status === "Degraded" ? "warning" : "success"}>
                    {item.status}
                  </Badge>
                </div>
                <Progress value={item.value} />
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>{t("dash.recent")}</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Service</TableHead>
                  <TableHead>Env</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">When</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {deploys.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell className="type-code">{row.id}</TableCell>
                    <TableCell>{row.service}</TableCell>
                    <TableCell>{row.env}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          row.status === "Failed"
                            ? "destructive"
                            : row.status === "Building"
                              ? "warning"
                              : "success"
                        }
                      >
                        {row.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground">{row.time}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>{t("dash.activity")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {activity.map((item) => (
              <div key={item.action} className="space-y-0.5">
                <p className="text-sm">{item.action}</p>
                <p className="type-caption text-muted-foreground">
                  {item.actor} · {item.time}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
