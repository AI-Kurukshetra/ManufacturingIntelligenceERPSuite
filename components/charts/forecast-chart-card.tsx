"use client";

import { useEffect, useState } from "react";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { DemandPoint } from "@/lib/types";

export function ForecastChartCard({ data }: { data: DemandPoint[] }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <Card className="border-slate-200 bg-white text-slate-900 shadow-lg shadow-slate-200/60">
      <CardHeader className="space-y-1">
        <CardTitle className="text-base font-semibold">Demand Forecast</CardTitle>
        <p className="text-sm text-slate-500">
          Forecast uses the last 30 days of sales history to project next month demand.
        </p>
      </CardHeader>
      <CardContent>
        <div className="h-[280px]">
          {mounted ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid vertical={false} stroke="rgba(148,163,184,0.2)" />
                <XAxis dataKey="date" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} minTickGap={18} />
                <YAxis tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#ffffff", border: "1px solid rgba(226,232,240,1)", borderRadius: 16 }}
                />
                <Line type="monotone" dataKey="actual" stroke="#2563eb" strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="forecast" stroke="#0f766e" strokeDasharray="6 6" strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full rounded-2xl border border-slate-200 bg-slate-50" />
          )}
        </div>
      </CardContent>
    </Card>
  );
}
