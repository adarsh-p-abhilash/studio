"use client";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const chartData = [
  { time: "1m ago", packets: 186, anomalies: 80 },
  { time: "50s ago", packets: 305, anomalies: 200 },
  { time: "40s ago", packets: 237, anomalies: 120 },
  { time: "30s ago", packets: 73, anomalies: 190 },
  { time: "20s ago", packets: 209, anomalies: 130 },
  { time: "10s ago", packets: 214, anomalies: 140 },
  { time: "now", packets: 345, anomalies: 220 },
];

const chartConfig = {
  packets: {
    label: "Packets",
    color: "hsl(var(--chart-1))",
  },
  anomalies: {
    label: "Anomalies",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

export function TrafficChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Real-time Traffic</CardTitle>
        <CardDescription>
          Showing packet and anomaly counts for the last minute.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
          <AreaChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="time"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <defs>
              <linearGradient id="fillPackets" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-packets)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-packets)"
                  stopOpacity={0.1}
                />
              </linearGradient>
              <linearGradient id="fillAnomalies" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-anomalies)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-anomalies)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <Area
              dataKey="anomalies"
              type="natural"
              fill="url(#fillAnomalies)"
              fillOpacity={0.4}
              stroke="var(--color-anomalies)"
              stackId="a"
            />
            <Area
              dataKey="packets"
              type="natural"
              fill="url(#fillPackets)"
              fillOpacity={0.4}
              stroke="var(--color-packets)"
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
