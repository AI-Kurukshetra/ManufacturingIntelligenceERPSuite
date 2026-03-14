import { NextResponse } from "next/server";

import { deleteInventoryRecord, updateInventoryRecord } from "@/lib/demo-store";

type RouteContext = {
  params: {
    id: string;
  };
};

export async function PATCH(request: Request, { params }: RouteContext) {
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
    const inventoryItem = updateInventoryRecord(params.id, {
      productId: body.productId,
      warehouseId: body.warehouseId,
      stockQuantity: body.stockQuantity,
      reorderLevel: body.reorderLevel,
    });

    return NextResponse.json({ data: inventoryItem });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to update stock record." },
      { status: 400 }
    );
  }
}

export async function DELETE(_: Request, { params }: RouteContext) {
  try {
    const inventoryItem = deleteInventoryRecord(params.id);
    return NextResponse.json({ data: inventoryItem });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to delete stock record." },
      { status: 400 }
    );
  }
}
