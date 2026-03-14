import { NextResponse } from "next/server";

import { addInventoryRecord, getInventorySnapshot } from "@/lib/demo-store";

export async function GET() {
  return NextResponse.json({ data: getInventorySnapshot() });
}

export async function POST(request: Request) {
  const body = await request.json();

  if (
    !body?.productId ||
    !body?.warehouseId ||
    typeof body?.stockQuantity !== "number" ||
    typeof body?.reorderLevel !== "number"
  ) {
    return NextResponse.json({ error: "Missing required stock fields." }, { status: 400 });
  }

  try {
    const inventoryItem = addInventoryRecord({
      productId: body.productId,
      warehouseId: body.warehouseId,
      stockQuantity: body.stockQuantity,
      reorderLevel: body.reorderLevel,
    });

    return NextResponse.json({ data: inventoryItem }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to create stock record." },
      { status: 400 }
    );
  }
}
