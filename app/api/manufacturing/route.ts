import { NextResponse } from "next/server";

import { machines, workOrders } from "@/lib/demo-data";

export async function GET() {
  return NextResponse.json({ data: { workOrders, machines } });
}
