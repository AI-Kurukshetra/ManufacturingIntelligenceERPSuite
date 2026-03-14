import { ForecastChartCard } from "@/components/charts/forecast-chart-card";
import { MetricChartCard } from "@/components/charts/metric-chart-card";
import { PageHeader } from "@/components/erp/page-header";
import { demandForecast, efficiencyTrend, inventoryTrend, salesPerformance, supplierPerformance } from "@/lib/demo-data";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Advanced analytics"
        title="Manufacturing analytics"
        description="Analyze production efficiency, inventory turnover, supplier performance, sales trends, and the AI demand forecast."
      />

      <div className="grid gap-4 xl:grid-cols-2">
        <MetricChartCard
          title="Production Efficiency"
          description="Efficiency by line over the current planning window."
          data={efficiencyTrend}
          xKey="label"
          variant="bar"
          series={[{ key: "value", color: "#67e8f9" }]}
        />
        <MetricChartCard
          title="Inventory Turnover"
          description="Inventory value movement versus target stock profile."
          data={inventoryTrend}
          xKey="label"
          variant="area"
          series={[
            { key: "value", color: "#22d3ee" },
            { key: "secondary", color: "#fbbf24" },
          ]}
        />
        <MetricChartCard
          title="Supplier Performance"
          description="On-time supplier performance benchmarked by vendor."
          data={supplierPerformance}
          xKey="label"
          variant="bar"
          series={[{ key: "value", color: "#fbbf24" }]}
        />
        <MetricChartCard
          title="Sales Trends"
          description="Bookings and shipments across the current sales cycle."
          data={salesPerformance}
          xKey="label"
          series={[
            { key: "value", color: "#67e8f9" },
            { key: "secondary", color: "#34d399" },
          ]}
        />
      </div>

      <ForecastChartCard data={demandForecast} />
    </div>
  );
}
