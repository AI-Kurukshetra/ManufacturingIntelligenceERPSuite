import { NextResponse } from "next/server";

import { deleteProduct, updateProduct } from "@/lib/demo-store";

type RouteContext = {
  params: {
    id: string;
  };
};

export async function PATCH(request: Request, { params }: RouteContext) {
  const body = await request.json();

  const warehouseId = body?.warehouseId ?? body?.warehouse;

  if (!body?.name || !body?.sku || !body?.category || !warehouseId || typeof body?.unitCost !== "number") {
    return NextResponse.json({ error: "Missing required product fields." }, { status: 400 });
  }

  try {
    const product = updateProduct(params.id, {
      name: body.name,
      sku: body.sku,
      category: body.category,
      unitCost: body.unitCost,
      warehouseId,
    });

    return NextResponse.json({ data: product });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to update product." },
      { status: 400 }
    );
  }
}

export async function DELETE(_: Request, { params }: RouteContext) {
  try {
    const product = deleteProduct(params.id);
    return NextResponse.json({ data: product });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to delete product." },
      { status: 400 }
    );
  }
}
