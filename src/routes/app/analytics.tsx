import { createFileRoute } from "@tanstack/react-router";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis } from "recharts";
import { useTranslation } from "react-i18next";
import { traffic } from "@/data/metrics";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@meridian/ui";

export const Route = createFileRoute("/app/analytics")({ component: Analytics });

const config = {
  visits: { label: "Visits", color: "var(--chart-1)" },
  conv: { label: "Conversions", color: "var(--chart-3)" },
} satisfies ChartConfig;

function Analytics() {
  const { t } = useTranslation();
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 p-4 md:p-6 lg:p-8">
      <header>
        <h1>{t("analytics.title")}</h1>
        <p className="mt-1 text-muted-foreground">{t("analytics.subtitle")}</p>
      </header>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Weekly visits</CardTitle>
            <CardDescription>Sample series for the chart wrapper.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={config} className="h-64 w-full">
              <BarChart data={traffic}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="day" tickLine={false} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar dataKey="visits" fill="var(--color-visits)" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Conversions</CardTitle>
            <CardDescription>Quiet line, tabular numbers in the tooltip.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={config} className="h-64 w-full">
              <LineChart data={traffic}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="day" tickLine={false} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line dataKey="conv" stroke="var(--color-conv)" strokeWidth={1.75} dot={false} type="monotone" />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
