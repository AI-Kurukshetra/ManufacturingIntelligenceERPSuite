"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Series = {
  key: string;
  color: string;
};

type MetricChartCardProps<T> = {
  title: string;
  description: string;
  data: T[];
  xKey: keyof T;
  series: Series[];
  variant?: "line" | "area" | "bar";
  footer?: ReactNode;
};

export function MetricChartCard<T extends Record<string, string | number | undefined>>({
  title,
  description,
  data,
  xKey,
  series,
  variant = "line",
  footer,
}: MetricChartCardProps<T>) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <Card className="border-slate-200 bg-white text-slate-900 shadow-lg shadow-slate-200/60">
      <CardHeader className="space-y-1">
        <CardTitle className="text-base font-semibold">{title}</CardTitle>
        <p className="text-sm text-slate-500">{description}</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="h-[280px]">
          {mounted ? (
            <ResponsiveContainer width="100%" height="100%">
              {variant === "bar" ? (
                <BarChart data={data}>
                  <CartesianGrid vertical={false} stroke="rgba(148,163,184,0.2)" />
                  <XAxis dataKey={xKey as string} tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    cursor={{ fill: "rgba(148, 163, 184, 0.08)" }}
                    contentStyle={{ backgroundColor: "#ffffff", border: "1px solid rgba(226,232,240,1)", borderRadius: 16 }}
                  />
                  {series.map((entry) => (
                    <Bar key={entry.key} dataKey={entry.key} fill={entry.color} radius={[10, 10, 0, 0]} />
                  ))}
                </BarChart>
              ) : variant === "area" ? (
                <AreaChart data={data}>
                  <defs>
                    {series.map((entry) => (
                      <linearGradient key={entry.key} id={`fill-${entry.key}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={entry.color} stopOpacity={0.4} />
                        <stop offset="95%" stopColor={entry.color} stopOpacity={0.03} />
                      </linearGradient>
                    ))}
                  </defs>
                  <CartesianGrid vertical={false} stroke="rgba(148,163,184,0.2)" />
                  <XAxis dataKey={xKey as string} tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#ffffff", border: "1px solid rgba(226,232,240,1)", borderRadius: 16 }}
                  />
                  {series.map((entry) => (
                    <Area
                      key={entry.key}
                      type="monotone"
                      dataKey={entry.key}
                      stroke={entry.color}
                      fill={`url(#fill-${entry.key})`}
                      strokeWidth={2}
                    />
                  ))}
                </AreaChart>
              ) : (
                <LineChart data={data}>
                  <CartesianGrid vertical={false} stroke="rgba(148,163,184,0.2)" />
                  <XAxis dataKey={xKey as string} tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#ffffff", border: "1px solid rgba(226,232,240,1)", borderRadius: 16 }}
                  />
                  {series.map((entry) => (
                    <Line key={entry.key} type="monotone" dataKey={entry.key} stroke={entry.color} strokeWidth={2.5} dot={false} />
                  ))}
                </LineChart>
              )}
            </ResponsiveContainer>
          ) : (
            <div className="h-full rounded-2xl border border-slate-200 bg-slate-50" />
          )}
        </div>
        {footer}
      </CardContent>
    </Card>
  );
}
