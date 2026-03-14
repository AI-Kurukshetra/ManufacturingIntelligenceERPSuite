import { NextResponse } from "next/server";

import { transferStock } from "@/lib/demo-store";

export async function POST(request: Request) {
  const body = await request.json();

  if (!body?.productId || !body?.fromWarehouseId || !body?.toWarehouseId || typeof body?.quantity !== "number") {
    return NextResponse.json({ error: "Missing required transfer fields." }, { status: 400 });
  }

  try {
    const transfer = transferStock({
      productId: body.productId,
      fromWarehouseId: body.fromWarehouseId,
      toWarehouseId: body.toWarehouseId,
      quantity: body.quantity,
    });

    return NextResponse.json({ data: transfer });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to transfer stock." },
      { status: 400 }
    );
  }
}
