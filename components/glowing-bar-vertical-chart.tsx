"use client";

import { TrendingUp } from "lucide-react";
import { Bar, BarChart, XAxis, YAxis } from "recharts";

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
} from "@/components/ui/chart";
import { Badge } from "@/components/ui/badge";
import React from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const description = "Tax income vs deductions chart";

const chartData = [
  { month: "January", income: 8500, deductions: 1200, tax: 1850 },
  { month: "February", income: 7800, deductions: 980, tax: 1720 },
  { month: "March", income: 9200, deductions: 1450, tax: 1950 },
  { month: "April", income: 8100, deductions: 2100, tax: 1500 },
  { month: "May", income: 8900, deductions: 1100, tax: 1960 },
  { month: "June", income: 10200, deductions: 1350, tax: 2220 },
  { month: "July", income: 9500, deductions: 1280, tax: 2055 },
  { month: "August", income: 8700, deductions: 1420, tax: 1820 },
];

const chartConfig = {
  income: {
    label: "Income",
    color: "var(--chart-1)",
  },
  deductions: {
    label: "Deductions",
    color: "var(--chart-2)",
  },
  tax: {
    label: "Tax Paid",
    color: "var(--chart-3)",
  },
} satisfies ChartConfig;

type ActiveProperty = keyof typeof chartConfig | "all";

export function GlowingBarVerticalChart() {
  const [activeProperty, setActiveProperty] =
    React.useState<ActiveProperty>("all");

  // Calculate totals
  const totalIncome = chartData.reduce((sum, d) => sum + d.income, 0);
  const totalTax = chartData.reduce((sum, d) => sum + d.tax, 0);
  const effectiveRate = ((totalTax / totalIncome) * 100).toFixed(1);

  return (
    <Card>
      <CardHeader className="p-4">
        <div className="flex flex-row justify-between gap-2">
          <CardTitle>
            Income & Tax Overview
            <Badge
              variant="outline"
              className="text-emerald-500 bg-emerald-500/10 border-none ml-2"
            >
              <TrendingUp className="h-4 w-4" />
              <span>{effectiveRate}% eff. rate</span>
            </Badge>
          </CardTitle>
          <Select
            value={activeProperty}
            onValueChange={(value: ActiveProperty) => {
              setActiveProperty(value);
            }}
          >
            <SelectTrigger className="text-xs !h-6 !px-1.5">
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent align="end">
              <SelectGroup>
                <SelectLabel>Categories</SelectLabel>
                <SelectItem className="text-xs" value="all">
                  All
                </SelectItem>
                <SelectItem className="text-xs" value="income">
                  Income
                </SelectItem>
                <SelectItem className="text-xs" value="deductions">
                  Deductions
                </SelectItem>
                <SelectItem className="text-xs" value="tax">
                  Tax Paid
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <CardDescription>Monthly breakdown for Tax Year 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart
            accessibilityLayer
            data={chartData}
            layout="vertical"
            margin={{
              left: -15,
            }}
          >
            <YAxis
              type="category"
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <XAxis
              type="number"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              hide
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel formatter={(value) => `$${Number(value).toLocaleString()}`} />}
            />
            <Bar
              stackId="a"
              barSize={8}
              className="dark:text-[#1A1A1C] text-[#E4E4E7]"
              dataKey="deductions"
              fill="var(--color-deductions)"
              radius={4}
              shape={<CustomGradientBar activeProperty={activeProperty} />}
              background={{ fill: "currentColor", radius: 4 }}
              overflow="visible"
            />
            <Bar
              stackId="a"
              barSize={8}
              shape={<CustomGradientBar activeProperty={activeProperty} />}
              dataKey="tax"
              fill="var(--color-tax)"
              radius={4}
              overflow="visible"
            />
            <Bar
              stackId="a"
              barSize={8}
              shape={<CustomGradientBar activeProperty={activeProperty} />}
              dataKey="income"
              fill="var(--color-income)"
              radius={4}
              overflow="visible"
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

const CustomGradientBar = (
  props: React.SVGProps<SVGRectElement> & {
    dataKey?: string;
    activeProperty?: ActiveProperty | null;
    glowOpacity?: number;
  }
) => {
  const { fill, x, y, width, height, dataKey, activeProperty, radius } = props;

  const isActive = activeProperty === "all" ? true : activeProperty === dataKey;

  return (
    <>
      <rect
        x={x}
        y={y}
        rx={radius}
        width={width}
        height={height}
        stroke="none"
        fill={fill}
        opacity={isActive ? 1 : 0.1}
        filter={
          isActive && activeProperty !== "all"
            ? `url(#glow-chart-${dataKey})`
            : undefined
        }
      />
      <defs>
        <filter
          id={`glow-chart-${dataKey}`}
          x="-200%"
          y="-200%"
          width="600%"
          height="600%"
        >
          <feGaussianBlur stdDeviation="10" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
    </>
  );
};
