"use client";

import { Bar, BarChart, XAxis, Cell } from "recharts";
import React from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "./ui/chart";
import { Badge } from "./ui/badge";
import { TrendingUp } from "lucide-react";

const chartData = [
  { quarter: "Q1 2023", federal: 3200, state: 850 },
  { quarter: "Q2 2023", federal: 3450, state: 920 },
  { quarter: "Q3 2023", federal: 3100, state: 780 },
  { quarter: "Q4 2023", federal: 3800, state: 1050 },
  { quarter: "Q1 2024", federal: 3650, state: 940 },
  { quarter: "Q2 2024", federal: 3900, state: 1020 },
];

const chartConfig = {
  federal: {
    label: "Federal Tax",
    color: "var(--chart-1)",
  },
  state: {
    label: "State Tax",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

export function HighlightedMultipleBarChart() {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

  const activeData = React.useMemo(() => {
    if (activeIndex === null) return null;
    return chartData[activeIndex];
  }, [activeIndex]);

  // Calculate total taxes
  const totalFederal = chartData.reduce((sum, d) => sum + d.federal, 0);
  const totalState = chartData.reduce((sum, d) => sum + d.state, 0);
  const totalTax = totalFederal + totalState;

  return (
    <Card>
      <CardHeader className="p-4">
        <CardTitle>
          Tax Payments by Quarter
          <Badge
            variant="outline"
            className="text-emerald-500 bg-emerald-500/10 border-none ml-2"
          >
            <TrendingUp className="h-4 w-4" />
            <span>${(totalTax / 1000).toFixed(1)}K total</span>
          </Badge>
        </CardTitle>
        <CardDescription>
          {activeData ? (
            <div>
              {activeData.quarter} - Federal: ${activeData.federal.toLocaleString()}, State: ${activeData.state.toLocaleString()}
            </div>
          ) : (
            <span>Federal & State tax payments comparison</span>
          )}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart
            accessibilityLayer
            data={chartData}
            onMouseLeave={() => setActiveIndex(null)}
          >
            <rect
              x="0"
              y="0"
              width="100%"
              height="85%"
              fill="url(#default-multiple-pattern-dots)"
            />
            <defs>
              <DottedBackgroundPattern />
            </defs>
            <XAxis
              dataKey="quarter"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.replace(" ", "\n")}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dashed" formatter={(value) => `$${Number(value).toLocaleString()}`} />}
            />
            <Bar dataKey="federal" fill="var(--color-federal)" radius={4}>
              {chartData.map((_, index) => (
                <Cell
                  key={`cell-federal-${index}`}
                  fillOpacity={
                    activeIndex === null ? 1 : activeIndex === index ? 1 : 0.3
                  }
                  stroke={activeIndex === index ? "var(--color-federal)" : ""}
                  onMouseEnter={() => setActiveIndex(index)}
                  className="duration-200"
                />
              ))}
            </Bar>
            <Bar dataKey="state" fill="var(--color-state)" radius={4}>
              {chartData.map((_, index) => (
                <Cell
                  key={`cell-state-${index}`}
                  fillOpacity={
                    activeIndex === null ? 1 : activeIndex === index ? 1 : 0.3
                  }
                  stroke={activeIndex === index ? "var(--color-state)" : ""}
                  onMouseEnter={() => setActiveIndex(index)}
                  className="duration-200"
                />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>
        <ChartContainer config={chartConfig}>
          <BarChart
            accessibilityLayer
            data={chartData}
            onMouseLeave={() => setActiveIndex(null)}
          >
            <rect
              x="0"
              y="0"
              width="100%"
              height="85%"
              fill="url(#default-multiple-pattern-dots)"
            />
            <defs>
              <DottedBackgroundPattern />
            </defs>
            <XAxis
              dataKey="quarter"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.replace(" ", "\n")}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dashed" formatter={(value) => `$${Number(value).toLocaleString()}`} />}
            />
            <Bar dataKey="federal" fill="var(--color-federal)" radius={4}>
              {chartData.map((_, index) => (
                <Cell
                  key={`cell-federal-${index}`}
                  fillOpacity={
                    activeIndex === null ? 1 : activeIndex === index ? 1 : 0.3
                  }
                  stroke={activeIndex === index ? "var(--color-federal)" : ""}
                  onMouseEnter={() => setActiveIndex(index)}
                  className="duration-200"
                />
              ))}
            </Bar>
            <Bar dataKey="state" fill="var(--color-state)" radius={4}>
              {chartData.map((_, index) => (
                <Cell
                  key={`cell-state-${index}`}
                  fillOpacity={
                    activeIndex === null ? 1 : activeIndex === index ? 1 : 0.3
                  }
                  stroke={activeIndex === index ? "var(--color-state)" : ""}
                  onMouseEnter={() => setActiveIndex(index)}
                  className="duration-200"
                />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

const DottedBackgroundPattern = () => {
  return (
    <pattern
      id="default-multiple-pattern-dots"
      x="0"
      y="0"
      width="10"
      height="10"
      patternUnits="userSpaceOnUse"
    >
      <circle
        className="dark:text-muted/40 text-muted"
        cx="2"
        cy="2"
        r="1"
        fill="currentColor"
      />
    </pattern>
  );
};
