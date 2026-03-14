import { Boxes, ClipboardList, DollarSign, ShoppingBasket } from "lucide-react";

import { ForecastChartCard } from "@/components/charts/forecast-chart-card";
import { MetricChartCard } from "@/components/charts/metric-chart-card";
import { KpiCard } from "@/components/erp/kpi-card";
import { PageHeader } from "@/components/erp/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  demandForecast,
  inventoryTrend,
  kpis,
  productionOutput,
  salesPerformance,
  transactions,
  workOrders,
} from "@/lib/demo-data";

const kpiIcons = [Boxes, ClipboardList, DollarSign, ShoppingBasket];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Operations command"
        title="Manufacturing dashboard"
        description="Monitor inventory, production orders, revenue, and supplier activity from one enterprise control room."
        action={<Badge className="bg-blue-50 text-blue-700">Live plant visibility</Badge>}
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {kpis.map((item, index) => {
          const Icon = kpiIcons[index];

          return (
            <KpiCard
              key={item.label}
              title={item.label}
              value={item.value}
              delta={item.delta}
              detail={item.detail}
              icon={Icon}
            />
          );
        })}
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <MetricChartCard
          title="Production Output"
          description="Planned versus actual output across the current production week."
          data={productionOutput}
          xKey="label"
          variant="bar"
          series={[
            { key: "value", color: "#2563eb" },
            { key: "secondary", color: "#93c5fd" },
          ]}
        />
        <MetricChartCard
          title="Inventory Trend"
          description="Inventory value growth against target inventory profile."
          data={inventoryTrend}
          xKey="label"
          variant="area"
          series={[
            { key: "value", color: "#2563eb" },
            { key: "secondary", color: "#14b8a6" },
          ]}
        />
        <MetricChartCard
          title="Sales Performance"
          description="Weekly bookings and shipment run-rate for the current month."
          data={salesPerformance}
          xKey="label"
          series={[
            { key: "value", color: "#2563eb" },
            { key: "secondary", color: "#14b8a6" },
          ]}
        />
        <ForecastChartCard data={demandForecast} />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <Card className="border-slate-200 bg-white text-slate-900 shadow-lg shadow-slate-200/60">
          <CardHeader>
            <CardTitle className="text-base font-semibold">Recent ERP transactions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {transactions.slice(0, 6).map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    {transaction.type} · {transaction.reference}
                  </p>
                  <p className="text-xs text-slate-500">
                    {transaction.facility} · {transaction.date}
                  </p>
                </div>
                <p className="text-sm font-medium text-blue-700">${transaction.amount.toLocaleString()}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-slate-200 bg-white text-slate-900 shadow-lg shadow-slate-200/60">
          <CardHeader>
            <CardTitle className="text-base font-semibold">Running work orders</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {workOrders
              .filter((order) => order.status === "Running")
              .slice(0, 5)
              .map((order) => (
                <div key={order.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-900">{order.product}</p>
                      <p className="text-xs text-slate-500">
                        {order.machine} · Qty {order.quantity}
                      </p>
                    </div>
                    <Badge className="bg-emerald-50 text-emerald-700">{order.efficiency}% efficient</Badge>
                  </div>
                </div>
              ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
