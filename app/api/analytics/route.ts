import { NextResponse } from "next/server";

import { demandForecast, efficiencyTrend, inventoryTrend, kpis, salesPerformance, supplierPerformance } from "@/lib/demo-data";

export async function GET() {
  return NextResponse.json({
    data: {
      kpis,
      charts: {
        efficiencyTrend,
        inventoryTrend,
        supplierPerformance,
        salesPerformance,
        demandForecast,
      },
    },
  });
}
