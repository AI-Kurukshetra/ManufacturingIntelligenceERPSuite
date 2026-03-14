import { addDays, format } from "date-fns";

import type { DemandPoint } from "@/lib/types";

export function forecastDemand(points: DemandPoint[]) {
  const actualPoints = points.filter((point) => typeof point.actual === "number");

  if (actualPoints.length === 0) {
    return [];
  }

  const lastThirty = actualPoints.slice(-30);
  const total = lastThirty.reduce((sum, point) => sum + (point.actual ?? 0), 0);
  const average = total / lastThirty.length;
  const firstHalf =
    lastThirty.slice(0, 15).reduce((sum, point) => sum + (point.actual ?? 0), 0) / 15;
  const secondHalf =
    lastThirty.slice(15).reduce((sum, point) => sum + (point.actual ?? 0), 0) / 15;
  const trendFactor = Math.max(0.92, Math.min(1.12, secondHalf / firstHalf));
  const baseline = average * trendFactor;
  const lastDate = new Date(lastThirty[lastThirty.length - 1].date);

  return Array.from({ length: 30 }, (_, index) => {
    const weeklySeasonality = 1 + (Math.sin((index / 7) * Math.PI) * 0.08);
    const forecast = Math.round(baseline * weeklySeasonality);

    return {
      date: format(addDays(lastDate, index + 1), "MMM d"),
      forecast,
    };
  });
}
