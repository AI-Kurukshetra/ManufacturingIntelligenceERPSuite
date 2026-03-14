import { NextResponse } from "next/server";

import { purchaseOrders, salesOrders } from "@/lib/demo-data";

export async function GET() {
  return NextResponse.json({ data: { purchaseOrders, salesOrders } });
}
