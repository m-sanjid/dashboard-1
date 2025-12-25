"use client"

import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from './ui/chart'
import {
  Area,
  AreaChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts"

import { TrendingUp, CheckCircle2, AlertCircle, FileText, Clock } from 'lucide-react'
import { Badge } from './ui/badge'

const chartConfig = {
  filings: {
    label: "Filings",
    color: "var(--chart-1)",
  },
  reviews: {
    label: "Reviews",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

const weeklyTrendsData = [
  { day: "Mon", filings: 120, reviews: 80 },
  { day: "Tue", filings: 150, reviews: 100 },
  { day: "Wed", filings: 130, reviews: 90 },
  { day: "Thu", filings: 140, reviews: 110 },
  { day: "Fri", filings: 160, reviews: 120 },
  { day: "Sat", filings: 170, reviews: 130 },
  { day: "Sun", filings: 180, reviews: 140 },
];

const metrics = [
  {
    label: "Accuracy Score",
    value: 98,
    color: "bg-emerald-500",
    icon: CheckCircle2,
    description: "Top 5% of users",
  },
  {
    label: "Document Processing",
    value: 72,
    color: "bg-blue-500",
    icon: FileText,
    description: "1,234 processed",
  },
  {
    label: "Review Velocity",
    value: 85,
    color: "bg-violet-500",
    icon: Clock,
    description: "Avg 12m response",
  },
  {
    label: "Audit Function",
    value: 45,
    color: "bg-amber-500",
    icon: AlertCircle,
    description: "Low risk detected",
  },
]

const CustomProgressBar = ({
  value,
  color,
  label,
  icon: Icon,
  description
}: {
  value: number
  color: string
  label: string
  icon: any
  description: string
}) => (
  <div className="group space-y-2">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className={`p-1.5 rounded-md ${color} bg-opacity-10 text-${color.split('-')[1]}-600 dark:text-${color.split('-')[1]}-400`}>
          <Icon className="h-3.5 w-3.5" />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-medium leading-none">{label}</span>
          <span className="text-[10px] text-muted-foreground mt-0.5">{description}</span>
        </div>
      </div>
      <span className="text-sm font-bold opacity-80 group-hover:opacity-100 transition-opacity">
        {value}%
      </span>
    </div>
    <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
      <div
        className={`h-full ${color} transition-all duration-500 ease-out group-hover:brightness-110`}
        style={{ width: `${value}%` }}
      />
    </div>
  </div>
)

export const LineChartContainer = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      {/* Chart Section */}
      <Card className="lg:col-span-2 border-slate-200 dark:border-slate-800">
        <CardHeader className='p-4 border-none'>
          <div className='flex flex-col gap-2'>
            <CardTitle>Weekly Filing Trends</CardTitle>
            <CardDescription>Comparative activity analysis</CardDescription>
          </div>
          <Badge variant="outline" className="bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-900 dark:text-emerald-400">
            <TrendingUp className="mr-1 h-3 w-3" />
            +12.5%
          </Badge>
        </CardHeader>
        <CardContent className="pt-6 pl-0">
          <ChartContainer config={chartConfig}>

            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={weeklyTrendsData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorFilings" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorReviews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis
                  dataKey="day"
                  tick={{ fill: "#64748b", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  tickMargin={10}
                />
                <YAxis
                  tick={{ fill: "#64748b", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(value) => `${value}`}
                  width={40}
                />
                <ChartTooltip content={<ChartTooltipContent indicator="dot" />} />
                <Area
                  type="monotone"
                  dataKey="filings"
                  stroke="#0ea5e9"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorFilings)"
                />
                <Area
                  type="monotone"
                  dataKey="reviews"
                  stroke="#8b5cf6"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorReviews)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartContainer>

        </CardContent>
      </Card>

      {/* Metrics Section */}
      <Card >
        <CardHeader className='p-4 flex flex-col gap-2 border-none'>
          <CardTitle>Performance Metrics</CardTitle>
          <CardDescription>System efficiency & quality</CardDescription>
        </CardHeader>
        <CardContent className="pt-6 space-y-6">
          {metrics.map((metric) => (
            <CustomProgressBar
              key={metric.label}
              {...metric}
            />
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
