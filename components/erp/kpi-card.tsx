import type { LucideIcon } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type KpiCardProps = {
  title: string;
  value: string;
  delta: string;
  detail: string;
  icon: LucideIcon;
};

export function KpiCard({ title, value, delta, detail, icon: Icon }: KpiCardProps) {
  const positive = delta.startsWith("+");

  return (
    <Card className="border-slate-200 bg-white text-slate-900 shadow-lg shadow-slate-200/60">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-3">
        <div className="space-y-1">
          <CardTitle className="text-sm font-medium text-slate-500">{title}</CardTitle>
          <div className="text-3xl font-semibold tracking-tight">{value}</div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
          <Icon className="h-5 w-5 text-blue-600" />
        </div>
      </CardHeader>
      <CardContent className="flex items-center justify-between pt-0">
        <p className={`text-sm ${positive ? "text-emerald-600" : "text-amber-600"}`}>{delta}</p>
        <p className="text-xs text-slate-500">{detail}</p>
      </CardContent>
    </Card>
  );
}
